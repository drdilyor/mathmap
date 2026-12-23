// node build/lean.mjs <declaration-data.json>: resolve every Mathlib name used in data/ and store it in data/lean.json
// Source: https://leanprover-community.github.io/mathlib4_docs/declarations/declaration-data.bmp (JSON despite its name)
import fs from 'node:fs'; import path from 'node:path'; import { load } from './data.mjs';
const root = path.resolve(import.meta.dirname, '..'), D = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).declarations;
const used = new Set(load(root).nodes.flatMap(n => n.lean)), out = {}, bad = [];
for (const l of [...used].sort()) D[l] ? out[l] = D[l].docLink.replace(/^\.\//, '').replace(/#.*/, '') : bad.push(l);
fs.writeFileSync(path.join(root, 'data/lean.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${Object.keys(out).length} declarations resolved` + (bad.length ? `; NOT FOUND: ${bad.join(', ')}` : ''));
