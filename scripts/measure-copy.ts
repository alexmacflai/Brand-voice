// Measures a sample of a brand's copy. Pass text files, or pipe text in:
//   npm run measure -- sample.txt
//   pbpaste | npm run measure
import { readFileSync } from 'node:fs';
import { measure } from '../src/lib/measure.ts';

const files = process.argv.slice(2);
const text = files.length
  ? files.map((f) => readFileSync(f, 'utf8')).join('\n')
  : readFileSync(0, 'utf8');
const m = measure(text);

if (m.words < 300) console.warn(`Only ${m.words} words: the measures are rough below about 300.`);
console.log(`Words                    ${m.words}
Sentences                ${m.sentences}
Words per sentence       ${m.sentenceLength}
Contractions per 100     ${m.contractions}
"You" per "we"           ${m.youPerWe === Infinity ? 'no "we"' : m.youPerWe}
Words of 3+ syllables    ${m.longWords}%
Reading grade            ${m.grade}`);
