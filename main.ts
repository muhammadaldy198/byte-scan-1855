// Fastest top-10 word frequency.
//
// One latin1 read, one regex match pass over lowercase words,
// counts in a Map (exact words, so hash-collision pairs and
// the word constructor count right), then a single sort by
// count descending and word ascending, top ten lines out.

// Only the fs calls the run needs.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const words = readFileSync('/input/' + name, 'latin1').match(/[a-z]+/g) || [];
const counts = new Map<string, number>();
for (const w of words) counts.set(w, (counts.get(w) || 0) + 1);
const top = [...counts.entries()]
  .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
  .slice(0, 10)
  .map(([w, c]) => w + ' ' + c)
  .join('\n');
// Ten lines at most, each word space count.
writeFileSync('/output/' + name.slice(0, -3) + '.out', top ? top + '\n' : '');
