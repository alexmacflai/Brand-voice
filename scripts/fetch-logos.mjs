// Fetches a logo for every brand that Simple Icons doesn't cover, from the
// brand's own site: an SVG icon if it has one, else its largest touch icon.
// When a site only has tiny favicons, it falls back to the brand's logo on
// Wikidata (Wikimedia Commons), then the logo in the site's header. Those are
// usually wordmarks, so they are saved as <slug>.mark.<ext> and shown whole.
// Runs in CI (see .github/workflows/logos.yml); files land in public/logos/.
// Existing files are kept, so a hand-picked logo is never overwritten.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const out = 'public/logos';
mkdirSync(out, { recursive: true });
const sourcesFile = `${out}/sources.json`;
const sources = existsSync(sourcesFile) ? JSON.parse(readFileSync(sourcesFile, 'utf8')) : {};
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

const field = (text, key) => text.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1]?.trim();
const attr = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, 'i'))?.[1];

// Pixel width of a PNG, WebP or JPEG, or 0 when it can't be read.
function width(buf) {
  if (buf.subarray(1, 4).toString() === 'PNG') return buf.readUInt32BE(16);
  if (buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') {
    const kind = buf.subarray(12, 16).toString();
    if (kind === 'VP8X') return 1 + buf.readUIntLE(24, 3);
    if (kind === 'VP8 ') return buf.readUInt16LE(26) & 0x3fff;
    if (kind === 'VP8L') return 1 + (((buf[22] & 0x3f) << 8) | buf[21]);
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    for (let i = 2; i < buf.length - 9; ) {
      if (buf[i] !== 0xff) break;
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xc3) return buf.readUInt16BE(i + 7);
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return 0;
}
const kindOf = (buf) =>
  buf.subarray(1, 4).toString() === 'PNG' ? 'png'
  : buf.subarray(8, 12).toString() === 'WEBP' ? 'webp'
  : buf[0] === 0xff && buf[1] === 0xd8 ? 'jpg'
  : buf.subarray(0, 600).toString().includes('<svg') ? 'svg'
  : undefined;
// An ICO file can hold PNG images: return the largest one, if any.
function fromIco(buf) {
  if (buf.readUInt16LE(0) !== 0 || buf.readUInt16LE(2) !== 1) return undefined;
  let best;
  for (let i = 0; i < buf.readUInt16LE(4); i++) {
    const e = 6 + i * 16;
    const size = buf[e] || 256;
    const data = buf.subarray(buf.readUInt32LE(e + 12), buf.readUInt32LE(e + 12) + buf.readUInt32LE(e + 8));
    if (data.subarray(1, 4).toString() === 'PNG' && (!best || size > best.size)) best = { size, data };
  }
  return best?.data;
}

// Wikimedia asks scripts to name themselves, and rate-limits ones that don't.
const BOT = 'BrandVoiceLogoFetcher/1.0 (https://github.com/alexmacflai/Brand-voice)';

async function get(url) {
  const ua = /wiki(pedia|data|media)\.org/.test(url) ? BOT : UA;
  const res = await fetch(url, { headers: { 'user-agent': ua, accept: '*/*' }, redirect: 'follow', signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

function candidates(html, base) {
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  const list = [];
  for (const tag of links) {
    const rel = (attr(tag, 'rel') ?? '').toLowerCase();
    const href = attr(tag, 'href');
    if (!href || !/icon/.test(rel)) continue;
    const url = new URL(href.replace(/&amp;/g, '&'), base).href;
    const size = Number((attr(tag, 'sizes') ?? '').split('x')[0]) || 0;
    const svg = /\.svg(\?|$)/i.test(url) || /svg/i.test(attr(tag, 'type') ?? '');
    const touch = rel.includes('apple-touch-icon');
    if (rel.includes('mask-icon')) continue; // single-colour outline, often unusable on its own
    // Prefer a vector icon, then a touch icon (designed as a full tile), then the largest raster.
    const score = svg ? 3000 : touch ? 2000 + size : size;
    list.push({ url, ext: svg ? 'svg' : 'png', score, size, touch });
  }
  list.push({ url: new URL('/apple-touch-icon.png', base).href, ext: 'png', score: 1500, size: 180, touch: true });
  return list.sort((a, b) => b.score - a.score);
}

// Wikipedia titles where the brand's name alone finds the wrong article.
const wikiTitles = { Lush: 'Lush (company)', Surreal: 'Surreal (company)' };

// The brand's logo (P154) on Wikidata, if the item's official website matches.
async function wikidataLogo(name, domain, tried) {
  try {
    const title = wikiTitles[name] ?? name;
    const page = await (await get(`https://en.wikipedia.org/w/api.php?action=query&prop=pageprops&redirects=1&format=json&titles=${encodeURIComponent(title)}`)).json();
    const qid = Object.values(page.query?.pages ?? {})[0]?.pageprops?.wikibase_item;
    if (!qid) { tried.push(`wikidata: no item for ${title}`); return []; }
    const claims = (await (await get(`https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`)).json()).entities[qid].claims;
    const sites = (claims.P856 ?? []).map((c) => c.mainsnak.datavalue?.value ?? '');
    const label = domain.split('.')[0];
    if (!sites.some((u) => u.includes(label))) { tried.push(`wikidata ${qid}: website ${sites.join(' ') || 'missing'}`); return []; }
    return (claims.P154 ?? []).map((c) => ({ url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(c.mainsnak.datavalue.value)}`, mark: true }));
  } catch (e) { tried.push(`wikidata (${e.message})`); return []; }
}

// The logo in the site's header: an image or inline SVG marked as the logo.
function headerLogo(html, base) {
  const list = [];
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const src = attr(tag, 'src');
    // Skip white versions, drawn for dark headers: they vanish on a white tile.
    if (src && !src.startsWith('data:') && /logo/i.test(`${attr(tag, 'class')} ${attr(tag, 'alt')} ${attr(tag, 'id')} ${src}`) && !/white|light|inverse|reverse/i.test(src)) {
      list.push({ url: new URL(src.replace(/&amp;/g, '&').replace(/\{width\}/g, '600'), base).href, mark: true });
    }
  }
  const svgs = [
    ...[...html.matchAll(/<svg\b[^>]*(?:logo|brand)[^>]*>[\s\S]*?<\/svg>/gi)].map((m) => m[0]),
    ...[...html.matchAll(/<(?:a|div|span|h1)\b[^>]*(?:logo|brand)[^>]*>\s*(?:<[^s>][^>]*>\s*)*(<svg\b[\s\S]*?<\/svg>)/gi)].map((m) => m[1]),
  ];
  for (let svg of svgs) {
    // A small square icon (account, menu, basket) isn't the logo.
    const w = Number(attr(svg.match(/<svg\b[^>]*>/)[0], 'width')) || 0;
    if (w && w <= 32) continue;
    if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    list.push({ url: `${base} (inline svg)`, body: Buffer.from(svg), mark: true });
  }
  return list.slice(0, 4);
}

// Hand-picked logos for brands the search can't find, checked by eye.
// `ink` marks a white logo, which the site shows in ink on a white tile.
const picked = {
  tangle: { url: 'https://www.tangle.music/brand/tangle-mark-flat.svg' },
  glossier: { url: 'https://glossier-prod.imgix.net/files/Cropped_logo_white.png?auto=compress,format&cs=srgb&w=600', mark: true, ink: true },
};

const results = [];
for (const file of readdirSync('brands').filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const text = readFileSync(`brands/${file}`, 'utf8');
  if (field(text, 'logo')) continue; // Simple Icons covers it
  if (readdirSync(out).some((f) => f.startsWith(`${slug}.`))) continue;
  const domain = field(text, 'domain');
  let saved = false;
  let html = '';
  const tried = [];
  let base = `https://${domain}/`;
  const sourceHost = text.match(/url:\s*"https:\/\/([^/"]+)/)?.[1];
  for (const b of [`https://${domain}/`, `https://www.${domain}/`, ...(sourceHost ? [`https://${sourceHost}/`] : [])]) {
    try { html = await (await get(b)).text(); base = b; break; } catch {}
  }
  // If the site blocks us, Google's favicon service often still has its large icon.
  const fallbacks = [
    `https://www.google.com/s2/favicons?domain=${domain}&sz=256`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
  ].map((url) => ({ url, ext: 'png', score: 0 }));
  try {
    const name = field(text, 'name');
    const marks = [...(await wikidataLogo(name, domain, tried)), ...(html ? headerLogo(html, base) : [])];
    const first = picked[slug] ? [picked[slug]] : [];
    for (const c of [...first, ...(html ? candidates(html, base) : []), ...marks, ...fallbacks]) {
      try {
        let buf = c.body;
        let type = 'inline svg';
        if (!buf) {
          const res = await get(c.url);
          type = res.headers.get('content-type') ?? '';
          buf = Buffer.from(await res.arrayBuffer());
        }
        buf = fromIco(buf) ?? buf;
        const ext = type.includes('svg') ? 'svg' : kindOf(buf);
        if (!ext) { tried.push(`${c.url} (${type || 'unknown type'})`); continue; }
        if (ext !== 'svg' && !c.mark && width(buf) < 96) { tried.push(`${c.url} (${width(buf)}px)`); continue; } // too small to show at 112px
        if (ext !== 'svg' && c.mark && width(buf) < 200) { tried.push(`${c.url} (${width(buf)}px wide)`); continue; }
        if (ext === 'svg' && /<use\b/.test(buf.toString())) { tried.push(`${c.url} (svg points elsewhere)`); continue; }
        writeFileSync(`${out}/${slug}${c.mark ? '.mark' : ''}${c.ink ? '.ink' : ''}.${ext}`, buf);
        sources[slug] = c.url;
        results.push(`ok   ${slug} ${c.url}`);
        saved = true;
        break;
      } catch (e) { tried.push(`${c.url} (${e.message})`); }
    }
    if (!saved) results.push(`none ${slug}: ${html ? 'page read' : 'page blocked'}; ${tried.join('; ')}`);
  } catch (e) {
    saved = false;
    results.push(`fail ${slug} ${e.message}`);
  }
}
writeFileSync(sourcesFile, JSON.stringify(sources, null, 2) + '\n');
console.log(results.join('\n'));
