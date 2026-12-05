// Fetches a logo for every brand that Simple Icons doesn't cover, from the
// brand's own site: an SVG icon if it has one, else its largest touch icon.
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

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': UA, accept: '*/*' }, redirect: 'follow', signal: AbortSignal.timeout(15000) });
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

const results = [];
for (const file of readdirSync('brands').filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const text = readFileSync(`brands/${file}`, 'utf8');
  if (field(text, 'logo')) continue; // Simple Icons covers it
  if (['svg', 'png'].some((e) => existsSync(`${out}/${slug}.${e}`))) continue;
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
    `https://icon.horse/icon/${domain}`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
  ].map((url) => ({ url, ext: 'png', score: 0 }));
  try {
    for (const c of [...(html ? candidates(html, base) : []), ...fallbacks]) {
      try {
        const res = await get(c.url);
        const type = res.headers.get('content-type') ?? '';
        const buf = Buffer.from(await res.arrayBuffer());
        const isSvg = type.includes('svg') || buf.subarray(0, 300).toString().includes('<svg');
        const isPng = buf.subarray(1, 4).toString() === 'PNG';
        if (!isSvg && !isPng) { tried.push(`${c.url} (${type || 'unknown type'})`); continue; }
        if (isPng && buf.readUInt32BE(16) < 96) { tried.push(`${c.url} (${buf.readUInt32BE(16)}px)`); continue; } // too small to show at 112px
        const ext = isSvg ? 'svg' : 'png';
        writeFileSync(`${out}/${slug}.${ext}`, buf);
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
