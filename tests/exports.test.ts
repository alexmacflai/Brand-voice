import { test } from 'node:test';
import assert from 'node:assert/strict';
import { guidelineMarkdown, type BrandData } from '../src/lib/exports.ts';

const brand: BrandData = {
  name: 'Acme & Co',
  domain: 'acme.test',
  industry: 'Testing',
  summary: 'Clear and kind.',
  basis: 'analysis',
  dimensions: { humour: 1, formality: 3, respect: 2, energy: 5, language: 4 },
  traits: ['warm', 'precise'],
  do: ['Say what happens next.'],
  dont: ["Don't shout."],
  tone: [{ situation: 'Errors', shift: 'Plain.' }],
  examples: [
    { text: 'Hello.', kind: 'quoted', source: 'https://acme.test/' },
    { text: 'Hi there.', kind: 'illustrative' },
  ],
  sources: [{ title: 'Home', url: 'https://acme.test/' }],
  reviewed: new Date('2026-12-05'),
};

test('dimension positions are drawn on the right step', () => {
  const s = guidelineMarkdown(brand, '');
  assert.match(s, /Serious ↔ Funny \| ●○○○○ \| Very serious/);
  assert.match(s, /Formal ↔ Casual \| ○○●○○ \| Balanced/);
  assert.match(s, /Matter-of-fact ↔ Enthusiastic \| ○○○○● \| Very enthusiastic/);
});

test('examples are labelled quoted or illustrative', () => {
  const g = guidelineMarkdown(brand, 'Body.');
  assert.match(g, /"Hello\." \(quoted, https:\/\/acme\.test\/\)/);
  assert.match(g, /"Hi there\." \(illustrative: written by us in this style, not by Acme & Co\)/);
  assert.match(g, /Not affiliated with or endorsed by Acme & Co\. Last reviewed 2026-12-05\./);
});
