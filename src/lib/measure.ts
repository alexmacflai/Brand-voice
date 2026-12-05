/**
 * Plain counts over a sample of a brand's copy, used to back up the Formal and
 * Plain scores and to compare a brand with its neighbours. They inform a score;
 * the anchors in knowledge/product/method.md decide it.
 */
export interface Measures {
  words: number;
  sentences: number;
  /** Average words per sentence. */
  sentenceLength: number;
  /** Contractions, such as "don't" or "we're", per 100 words. */
  contractions: number;
  /** "you" and its forms per "we" and its forms; Infinity when there is no "we". */
  youPerWe: number;
  /** Share of words with three or more syllables, as a percentage. */
  longWords: number;
  /** Flesch-Kincaid grade level. */
  grade: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

export function syllables(word: string): number {
  let w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  return Math.max(1, (w.match(/[aeiouy]{1,2}/g) ?? []).length);
}

const contraction = /^[a-z]+(?:n't|'re|'ve|'ll|'m|'d)$|^(?:it|that|there|here|what|who|where|let|he|she)'s$/i;
const you = /^(?:you|your|yours|yourself|yourselves)$/i;
const we = /^(?:we|our|ours|ourselves|us)$/i;

export function measure(text: string): Measures {
  const clean = text.replace(/[‘’]/g, "'");
  // A line break ends a sentence too: headings and buttons rarely end in a full stop.
  const sentences = clean
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[a-z]/i.test(s));
  const words = clean.match(/[a-z]+(?:'[a-z]+)?/gi) ?? [];
  const n = words.length;
  if (!n || !sentences.length) {
    return { words: 0, sentences: 0, sentenceLength: 0, contractions: 0, youPerWe: 0, longWords: 0, grade: 0 };
  }
  const syl = words.map(syllables);
  const total = syl.reduce((a, b) => a + b, 0);
  // "we're" and "you'll" count as "we" and "you".
  const stems = words.map((w) => w.split("'")[0]);
  const youCount = stems.filter((w) => you.test(w)).length;
  const weCount = stems.filter((w) => we.test(w)).length;
  return {
    words: n,
    sentences: sentences.length,
    sentenceLength: round(n / sentences.length),
    contractions: round((words.filter((w) => contraction.test(w)).length / n) * 100),
    youPerWe: weCount ? round(youCount / weCount) : youCount ? Infinity : 0,
    longWords: round((syl.filter((s) => s >= 3).length / n) * 100),
    grade: round(0.39 * (n / sentences.length) + 11.8 * (total / n) - 15.59),
  };
}
