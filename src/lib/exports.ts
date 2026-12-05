/**
 * Builds a brand's guideline download in Markdown. A pure function, so it
 * can be tested without building the site.
 */
import { basisNote, dimensions, positionLabel, traitById, type Basis, type DimensionId, type Position } from './taxonomy.ts';

export interface BrandData {
  name: string;
  domain: string;
  industry: string;
  summary: string;
  basis: Basis;
  dimensions: Record<DimensionId, number>;
  traits: string[];
  do: string[];
  dont: string[];
  tone: { situation: string; shift: string }[];
  examples: { text: string; kind: 'quoted' | 'illustrative'; source?: string }[];
  sources: { title: string; url: string }[];
  reviewed: Date;
}

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

const scaleBar = (p: number) => Array.from({ length: 5 }, (_, i) => (i + 1 === p ? '●' : '○')).join('');

function dimensionLines(b: BrandData): string[] {
  return dimensions.map((d) => {
    const p = b.dimensions[d.id] as Position;
    const means = p < 3 ? d.leftMeans : p > 3 ? d.rightMeans : `between "${d.leftMeans}" and "${d.rightMeans}"`;
    return `| ${d.left} ↔ ${d.right} | ${scaleBar(p)} | ${positionLabel(d, p)}: ${means} |`;
  });
}

function traitLines(b: BrandData): string[] {
  return b.traits.map((id) => {
    const t = traitById.get(id);
    return `- **${t?.label ?? id}**: ${t?.means ?? ''}`;
  });
}

function exampleLines(b: BrandData): string[] {
  return b.examples.map((e) =>
    e.kind === 'quoted'
      ? `- "${e.text}" (quoted${e.source ? `, ${e.source}` : ''})`
      : `- "${e.text}" (illustrative: written by us in this style, not by ${b.name})`,
  );
}

const sourceLines = (b: BrandData) => b.sources.map((s) => `- [${s.title}](${s.url})`);

/** The human-readable guideline. */
export function guidelineMarkdown(b: BrandData, body: string): string {
  return [
    `# ${b.name}: tone of voice`,
    '',
    `> ${basisNote[b.basis]} Not affiliated with or endorsed by ${b.name}. Last reviewed ${isoDate(b.reviewed)}.`,
    '',
    b.summary,
    '',
    body.trim(),
    '',
    '## Dimensions',
    '',
    '| Dimension | Position | What it means |',
    '|---|---|---|',
    ...dimensionLines(b),
    '',
    '## Traits',
    '',
    ...traitLines(b),
    '',
    '## Do',
    '',
    ...b.do.map((x) => `- ${x}`),
    '',
    "## Don't",
    '',
    ...b.dont.map((x) => `- ${x}`),
    '',
    '## Tone by situation',
    '',
    '| Situation | How the voice shifts |',
    '|---|---|',
    ...b.tone.map((t) => `| ${t.situation} | ${t.shift} |`),
    '',
    '## Examples',
    '',
    ...exampleLines(b),
    '',
    '## Sources',
    '',
    ...sourceLines(b),
    '',
  ].join('\n');
}
