import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
copyFileSync(join(here, 'entry', 'main.mjs'), target);
const size = statSync(target).size;
if (size === 0 || size > 4000) throw new Error(`entry text out of range: ${size} bytes`);
console.error(`entry.txt written: ${size} bytes`);
