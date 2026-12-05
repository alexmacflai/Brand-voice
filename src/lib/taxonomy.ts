/**
 * The tone-of-voice taxonomy. Every brand is described the same way:
 * a position on five dimensions, plus a few traits from a fixed list.
 * See knowledge/product/taxonomy.md for why it looks like this.
 */

export type DimensionId = 'humour' | 'formality' | 'respect' | 'energy' | 'language';

export interface Dimension {
  id: DimensionId;
  /** The pole at position 1. */
  left: string;
  /** The pole at position 5. */
  right: string;
  /** One line on what the dimension measures. */
  question: string;
  /** What each pole sounds like, for guideline exports. */
  leftMeans: string;
  rightMeans: string;
}

/** Positions run 1–5: 1 is fully the left pole, 3 is balanced, 5 is fully the right pole. */
export type Position = 1 | 2 | 3 | 4 | 5;

export const dimensions: Dimension[] = [
  {
    id: 'humour',
    left: 'Serious',
    right: 'Funny',
    question: 'How much does it joke?',
    leftMeans: 'no jokes; the subject is treated with gravity',
    rightMeans: 'humour is part of most messages',
  },
  {
    id: 'formality',
    left: 'Formal',
    right: 'Casual',
    question: 'How does it address you?',
    leftMeans: 'complete sentences, no contractions or slang, institutional distance',
    rightMeans: 'contractions, everyday words, talks like a person',
  },
  {
    id: 'respect',
    left: 'Respectful',
    right: 'Irreverent',
    question: 'How does it treat its subject and conventions?',
    leftMeans: 'takes the subject and the category at face value',
    rightMeans: 'pokes at the category, itself or convention',
  },
  {
    id: 'energy',
    left: 'Matter-of-fact',
    right: 'Enthusiastic',
    question: 'How much emotion does it show?',
    leftMeans: 'states facts and steps; little emotion',
    rightMeans: 'shows excitement and feeling openly',
  },
  {
    id: 'language',
    left: 'Plain',
    right: 'Expressive',
    question: 'How crafted are the words?',
    leftMeans: 'short, common, functional words chosen for clarity',
    rightMeans: 'vivid, sensory or literary words chosen for effect',
  },
];

export const positionLabel = (d: Dimension, p: Position): string =>
  p === 3 ? 'Balanced' : `${p === 1 || p === 5 ? 'Very' : 'Leans'} ${(p < 3 ? d.left : d.right).toLowerCase()}`;

export interface Trait {
  id: string;
  label: string;
  /** One line, used in tooltips and exports. */
  means: string;
}

/** A closed list, so filters stay useful. Add a trait only when a brand needs one that none of these covers. */
export const traits: Trait[] = [
  { id: 'plainspoken', label: 'Plainspoken', means: 'says the thing directly, without hype' },
  { id: 'warm', label: 'Warm', means: 'kind and personal; the reader feels looked after' },
  { id: 'witty', label: 'Witty', means: 'clever, light humour that rewards attention' },
  { id: 'dry', label: 'Dry', means: 'understated humour delivered with a straight face' },
  { id: 'playful', label: 'Playful', means: 'silly on purpose; enjoys itself' },
  { id: 'bold', label: 'Bold', means: 'confident claims, strong opinions' },
  { id: 'humble', label: 'Humble', means: 'self-deprecating; never brags' },
  { id: 'optimistic', label: 'Optimistic', means: 'looks at what is possible' },
  { id: 'calm', label: 'Calm', means: 'unhurried; lowers the reader’s pulse' },
  { id: 'precise', label: 'Precise', means: 'exact words, no vagueness' },
  { id: 'helpful', label: 'Helpful', means: 'teaches and points to the next step' },
  { id: 'inclusive', label: 'Inclusive', means: 'written for everyone; no in-jokes or jargon' },
  { id: 'conversational', label: 'Conversational', means: 'reads like one person talking to another' },
  { id: 'sensory', label: 'Sensory', means: 'evokes texture, scent, sound or place' },
  { id: 'rebellious', label: 'Rebellious', means: 'picks a fight with the category' },
  { id: 'minimal', label: 'Minimal', means: 'as few words as possible; lets the product speak' },
];

export const traitById = new Map(traits.map((t) => [t.id, t]));

/**
 * How we know what we say about a brand.
 * - published: the brand publishes its own voice guide; we summarise and cite it.
 * - analysis: no public guide; we describe the voice from the brand's public copy.
 */
export type Basis = 'published' | 'analysis';

export const basisLabel: Record<Basis, string> = {
  published: 'Verified',
  analysis: 'Analysis',
};
/** One line for the label's tooltip. */
export const basisTip: Record<Basis, string> = {
  published: 'Based on the brand’s own published voice guide. The summary is ours.',
  analysis: 'The brand hasn’t published a voice guide. This is our reading of its public copy.',
};
export const basisNote: Record<Basis, string> = {
  published:
    'Checked against the brand’s own published voice guidelines, linked below. The summary and examples are ours.',
  analysis:
    'The brand doesn’t publish voice guidelines. This is our reading of its public copy, not an official guide.',
};
