import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quickTraits } from '../src/lib/quick.ts';

const order = ['a', 'b', 'c', 'd', 'e'];

test('most common traits come first, ties in taxonomy order', () => {
  const brands = [['a', 'b'], ['b', 'c'], ['b', 'c'], ['a', 'd'], ['e']];
  assert.deepEqual(quickTraits(brands, order, { limit: 3 }), ['b', 'a', 'c']);
});

test('a trait on one brand only, or on nearly all, is left in the panel', () => {
  const brands = [['a', 'b'], ['a', 'b'], ['a', 'c'], ['a', 'd'], ['a']];
  // a is on all five brands: it would not narrow anything. c and d are on one each.
  assert.deepEqual(quickTraits(brands, order), ['b']);
});
