/**
 * Builds the two downloads for a brand: a guideline in Markdown, and a
 * Claude skill (SKILL.md) that writes in a similar voice. Pure functions,
 * so they can be tested without building the site.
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

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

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

/** A Claude skill that writes in a voice like this brand's, without pretending to be it. */
export function skillMarkdown(b: BrandData): string {
  const name = `write-like-${slugify(b.name)}`;
  const traits = b.traits.map((id) => traitById.get(id)?.label.toLowerCase() ?? id).join(', ');
  const description = `Write or edit copy in a voice like ${b.name}'s: ${traits}. Use when asked for copy in the style of ${b.name}, or when this project's voice is set to it.`;
  return [
    '---',
    `name: ${name}`,
    `description: ${JSON.stringify(description)}`,
    '---',
    '',
    `# Write like ${b.name}`,
    '',
    `Write in a voice inspired by ${b.name}: ${b.summary.charAt(0).toLowerCase()}${b.summary.slice(1)}`,
    '',
    `${basisNote[b.basis]} This skill borrows the voice's qualities. It must never present the text as written by ${b.name}, use ${b.name}'s trademarks or slogans, or copy its lines.`,
    '',
    '## The voice',
    '',
    'Hold these positions on each dimension:',
    '',
    '| Dimension | Position | What it means |',
    '|---|---|---|',
    ...dimensionLines(b),
    '',
    'Traits:',
    '',
    ...traitLines(b),
    '',
    '## Rules',
    '',
    ...b.do.map((x) => `- ${x}`),
    ...b.dont.map((x) => `- ${x}`),
    '',
    '## Tone by situation',
    '',
    'Keep the voice; shift the tone:',
    '',
    ...b.tone.map((t) => `- **${t.situation}:** ${t.shift}`),
    '',
    '## Reference lines',
    '',
    'For calibration only. Do not reuse them.',
    '',
    ...exampleLines(b),
    '',
    '## Steps',
    '',
    '1. Work out the situation the text is for, and pick its row in "Tone by situation" (or the nearest).',
    '2. Draft the text in the reader\'s product and words, not the brand\'s.',
    '3. Check every sentence against the rules, and each dimension against its position. Fix what drifts.',
    '4. Cut words until cutting more would lose meaning.',
    '5. Return the text, and in one line say which situation you wrote for.',
    '',
    '## Sources',
    '',
    ...sourceLines(b),
    '',
  ].join('\n');
}
