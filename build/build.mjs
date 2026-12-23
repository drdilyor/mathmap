import fs from 'node:fs'; import path from 'node:path'; import * as esbuild from 'esbuild';
import { load } from './data.mjs'; import { layout } from './layout.mjs';
const root = path.resolve(import.meta.dirname, '..');
const lean = JSON.parse(fs.readFileSync(path.join(root, 'data/lean.json'), 'utf8'));
const d = load(root, new Map(Object.entries(lean)));
if (d.errors.length) { console.error(d.errors.join('\n')); console.error(`\n${d.errors.length} data error(s)`); process.exit(1); }
const fields = d.nodes.filter(n => !n.parent), con = d.nodes.filter(n => n.parent);
const count = t => d.edges.filter(e => e.t === t).length;
const words = d.nodes.map(n => n.text.split(/\s+/).length);
console.log(`${d.nodes.length} entries: ${fields.length} fields + ${con.length} concepts (${['', 'definitions', 'theorems', 'open problems', 'algorithms'].map((k, i) => i ? con.filter(n => n.kind === i).length + ' ' + k : '').filter(Boolean).join(', ')}), ${d.nodes.filter(n => n.lean.length).length} with Mathlib links, ${d.clusters.length} clusters; ${count('need')} dependencies, ${count('ref')} cross-references, ${count('near')} near, ${count('pre')} prerequisite-only, ${count('bridge')} bridges; mean ${Math.round(words.reduce((a, b) => a + b) / words.length)} words`);
const linked = new Set(d.edges.flatMap(e => [e.a, e.b])); d.nodes.forEach((n, i) => linked.has(i) || console.warn('isolated:', n.id));
const L = layout(d); console.log(`layout seed ${L.seed}: near links ${L.near.toFixed(2)}×, bridges ${L.bridge.toFixed(2)}× the mean distance; neighbour purity ${L.pure.toFixed(2)}`);
d.nodes.forEach((n, i) => { n.p = L.P[i]; delete n.near; delete n.ref; delete n.file; n.lean = n.lean.map(l => [l, lean[l]]); }); delete d.errors;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/data.json'), JSON.stringify(d));
if (!fs.existsSync(path.join(root, 'src/main.js'))) process.exit();
const out = await esbuild.build({ entryPoints: [path.join(root, 'src/main.js')], bundle: true, minify: true, write: false, outdir: 'x', format: 'iife', target: 'es2020', define: { DATA: 'window.__MAP__' },
  loader: { '.woff2': 'dataurl', '.woff': 'empty', '.ttf': 'empty' }, logLevel: 'warning' });
const js = out.outputFiles.find(f => f.path.endsWith('.js')).text, css = out.outputFiles.find(f => f.path.endsWith('.css')).text;
const esc = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8')
  .replace('/*CSS*/', () => css).replace('/*DATA*/', () => 'window.__MAP__=' + JSON.stringify(d).replace(/</g, '\\u003c')).replace('/*JS*/', () => esc(js));
fs.writeFileSync(path.join(root, 'dist/mathmap.html'), html);
console.log(`dist/mathmap.html ${(html.length / 1e6).toFixed(2)} MB`);
