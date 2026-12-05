import { test } from 'node:test';
import assert from 'node:assert/strict';
import { voiceShapePath } from '../src/lib/shape.ts';

const quiet = { humour: 1, formality: 1, respect: 1, energy: 1, language: 1 };
const loud = { humour: 5, formality: 5, respect: 5, energy: 5, language: 5 };

const topY = (d: string) => Number(d.match(/^M[\d.]+,([\d.]+)/)![1]);

test('shape is a closed path with five segments', () => {
  const d = voiceShapePath(quiet);
  assert.match(d, /^M[\d.]+,[\d.]+( C[\d.,\s-]+){5}Z$/);
});

test('a louder voice reaches further out', () => {
  assert.ok(topY(voiceShapePath(loud)) < topY(voiceShapePath(quiet)));
});
