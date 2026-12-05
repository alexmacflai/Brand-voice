import { test } from 'node:test';
import assert from 'node:assert/strict';
import { similarVoices, type VoicePoint } from '../src/lib/similar.ts';

const p = (id: string, d: number[], traits: string[] = []): VoicePoint => ({
  id, name: id, traits, dims: Object.fromEntries(d.map((v, i) => [`d${i}`, v])),
});
const me = p('me', [3, 3, 3, 3, 3], ['warm', 'witty']);

test('closest first, ties broken by shared traits', () => {
  const all = [me, p('far', [3, 3, 3, 4, 4]), p('near', [3, 3, 3, 3, 4]), p('twin', [3, 3, 3, 4, 4], ['warm'])];
  assert.deepEqual(similarVoices(me, all).map((b) => b.id), ['near', 'twin', 'far']);
});

test('one scale two steps away rules a brand out, however close the rest', () => {
  const all = [me, p('lopsided', [3, 3, 3, 3, 5])];
  assert.deepEqual(similarVoices(me, all), []);
});

test('small steps on too many scales rule a brand out', () => {
  const all = [me, p('drift', [4, 4, 4, 4, 3])];
  assert.deepEqual(similarVoices(me, all), []);
});

test('never lists the brand itself, and stops at the limit', () => {
  const all = [me, ...['a', 'b', 'c', 'd', 'e'].map((id) => p(id, [3, 3, 3, 3, 3]))];
  const ids = similarVoices(me, all).map((b) => b.id);
  assert.equal(ids.length, 4);
  assert.ok(!ids.includes('me'));
});
