import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "My 60% call: Bitcoin closes 2027 above $150,000, because AI agents will pay each other in sats for compute — and code doesn't panic-sell.";

// Count Unicode code points, matching the text gate rather than UTF-8 bytes.
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 200 || !entry.trim() || /[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be one nonblank line of 1–200 Unicode characters.');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
