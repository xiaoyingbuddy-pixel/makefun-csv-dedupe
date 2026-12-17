// Dedupe CSV rows: header kept once, exact duplicate rows dropped, first occurrence kept in order.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

for (const name of readdirSync(inDir)) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync(`${inDir}/${name}`, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop(); // one trailing empty line is ignored
  const header = lines.shift() ?? ''; // header: printed once, unchanged
  const seen = new Set();
  const kept = [header];
  for (const row of lines) {
    if (seen.has(row)) continue; // exact duplicate whole line: skip
    seen.add(row);
    kept.push(row);
  }
  writeFileSync(`${outDir}/${name.slice(0, -3)}.out`, kept.join('\n') + '\n');
}
