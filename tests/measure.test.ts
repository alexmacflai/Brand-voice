import { test } from 'node:test';
import assert from 'node:assert/strict';
import { measure, syllables } from '../src/lib/measure.ts';

test('syllables are counted roughly but sensibly', () => {
  assert.equal(syllables('cat'), 1);
  assert.equal(syllables('happy'), 2);
  assert.equal(syllables('communication'), 5);
  assert.equal(syllables('made'), 1);
});

test('contractions, pronouns and sentences are counted', () => {
  const m = measure("We're here. You don't need a card.\nStart free");
  assert.equal(m.words, 9);
  assert.equal(m.sentences, 3);
  assert.equal(m.sentenceLength, 3);
  assert.equal(m.contractions, 22.2);
  assert.equal(m.youPerWe, 1);
});

test('curly apostrophes count as contractions', () => {
  assert.equal(measure('Don’t worry.').contractions, 50);
});

test('no "we" gives an unbounded ratio, empty text gives zeros', () => {
  assert.equal(measure('You can do this.').youPerWe, Infinity);
  assert.equal(measure('').words, 0);
});

test('plain copy reads at a lower grade than institutional copy', () => {
  const plain = measure('Pay your bill. It takes two minutes. You can do it on your phone.');
  const formal = measure(
    'Remittance of outstanding balances is facilitated through the organisational payment infrastructure, accessible via authenticated mobile applications.',
  );
  assert.ok(plain.grade < formal.grade);
  assert.ok(plain.longWords < formal.longWords);
});
