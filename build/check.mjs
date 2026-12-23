// node build/check.mjs <names.txt> [text]: list data errors, optionally only those containing the text (e.g. a file name)
import fs from 'node:fs'; import path from 'node:path'; import { load } from './data.mjs';
const [names, only = ''] = process.argv.slice(2), d = load(path.resolve(import.meta.dirname, '..'), new Set(fs.readFileSync(names, 'utf8').split('\n').map(l => l.split('\t')[0])));
const e = d.errors.filter(x => x.includes(only)); console.log(e.join('\n') || 'no errors');
const per = {}; d.nodes.forEach(n => { if (n.parent) per[n.parent] = (per[n.parent] || 0) + 1; }); if (process.argv[4]) console.log(d.nodes.filter(n => !n.parent && d.clusters[n.c].id === process.argv[4]).map(n => n.id + ':' + (per[n.id] || 0)).join(' '));
