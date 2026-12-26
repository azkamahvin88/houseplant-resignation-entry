// I Resigned in the Sunniest Window — entry for make.fun bounty u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1
// Deterministic, no network: builds the text, validates it against the
// gate (1..200 chars, one line), writes /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = "Three weeks, one ice cube, and a neighbour instructed to 'keep an eye on me' \u2014 I didn't die, I resigned, in the sunniest window, so you'd have to see what your holiday cost.";
const CAP = 200;

function validate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > CAP) throw new Error(`length ${n} outside 1..${CAP}`);
  if (text.includes('\\n')) throw new Error('must be one line');
  if (!text.trim()) throw new Error('empty entry');
}

validate(TEXT);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT + '\n', 'utf8');
console.log(TEXT);
