// Parse data/ into {clusters, nodes, edges} and validate it.
import fs from 'node:fs'; import path from 'node:path'; import katex from 'katex';
// Extra lines under an entry, or in data/links/*.txt after "@ id":
//   needs: ids that must be understood first   lean: Mathlib declarations   read: references, separated by ;
const EXTRA = /^(needs|lean|read):\s*(.*)$/;
const addExtra = (n, k, v) => { n[k] = [...(n[k] || []), ...(k === 'needs' ? v.split(/[\s,]+/) : v.split(k === 'read' ? /;\s+/ : /[\s,]+/)).map(s => s.trim()).filter(Boolean)]; };
export function load(root, leanNames) {
  const errors = [], clusters = [], nodes = [], byId = new Map();
  const dir = path.join(root, 'data/clusters');
  const checkTex = (s, where) => { for (const m of s.matchAll(/\$([^$]+)\$/g)) try { katex.renderToString(m[1], { throwOnError: true, strict: 'error' }); } catch (e) { errors.push(`${where}: ${e.message}`); }
    if ((s.match(/\$/g) || []).length % 2) errors.push(`${where}: unbalanced $`); };
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort()) {
    const [head, ...parts] = fs.readFileSync(path.join(dir, f), 'utf8').split(/^## /m);
    const [cid, cname, color] = head.trim().replace(/^# /, '').split('|').map(s => s.trim());
    const c = clusters.length; clusters.push({ id: cid, name: cname, color });
    for (const p of parts) {
      const [h, ...lines] = p.trim().split('\n');
      const [id, name, size, msc] = h.split('|').map(s => s.trim());
      const n = { id, name, size: +size, msc, c, near: [], pre: [], thm: [], text: '' };
      for (const l of lines) {
        const m = l.match(/^(near|pre|thm):\s*(.*)$/);
        if (!m) n.text += (n.text ? '\n' : '') + l;
        else n[m[1]] = m[1] === 'thm' ? m[2].split(/;\s+/).filter(Boolean) : m[2].split(/\s+/).filter(Boolean);
      }
      n.text = n.text.trim();
      if (byId.has(id)) errors.push(`duplicate id ${id}`);
      if (![1, 2, 3].includes(n.size)) errors.push(`${id}: bad size`);
      if (!n.text) errors.push(`${id}: no text`);
      checkTex(n.text, id); n.thm.forEach(t => checkTex(t, id + ' thm'));
      byId.set(id, n); nodes.push(n);
    }
  }
  // concepts: smaller entries that belong to a field. "Name | kind | extra links" + one line of text
  const KIND = { def: 1, thm: 2, conj: 3, algo: 4 }, cdir = path.join(root, 'data/concepts');
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’$\\]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  for (const f of fs.readdirSync(cdir).filter(f => f.endsWith('.md')).sort()) {
    let parent = null; const L = fs.readFileSync(path.join(cdir, f), 'utf8').split('\n');
    for (let i = 0; i < L.length; i++) {
      if (!L[i].trim()) continue;
      if (L[i].startsWith('## ')) { const id = L[i].slice(3).trim(); parent = byId.get(id); if (!parent) errors.push(`${f}:${i + 1}: unknown field "${id}"`); continue; }
      const h = L[i].split(' | '), text = (L[++i] || '').trim(), name = h[0].trim(), kind = KIND[(h[1] || '').replace('|', '').trim()], where = `${f}:${i}`;
      if (!kind || h.length < 2) { errors.push(`${where}: bad header "${L[i - 1].slice(0, 60)}"`); continue; }
      if (!text || !parent) { errors.push(`${where}: no text or no field`); continue; }
      const extra = []; while (EXTRA.test(L[i + 1] || '')) extra.push(L[++i].match(EXTRA));
      const id = slug(name); if (byId.has(id)) { errors.push(`${where}: duplicate id ${id} (also in ${byId.get(id).file || 'clusters'})`); continue; }
      checkTex(text, id); checkTex(name, id);
      const n = { id, name, size: 0, kind, parent: parent.id, msc: '', c: parent.c, near: [], ref: (h[2] || '').replace('|', '').split(/\s+/).filter(Boolean), pre: [], thm: [], text, file: f }; extra.forEach(m => addExtra(n, m[1], m[2])); byId.set(id, n); nodes.push(n);
    }
  }
  const ldir = path.join(root, 'data/links');
  if (fs.existsSync(ldir)) for (const f of fs.readdirSync(ldir).filter(f => f.endsWith('.txt')).sort()) {
    let n = null; fs.readFileSync(path.join(ldir, f), 'utf8').split('\n').forEach((l, i) => {
      if (!l.trim() || l.startsWith('#')) return; const m = l.match(EXTRA);
      if (l.startsWith('@ ')) { n = byId.get(l.slice(2).trim()); if (!n) errors.push(`${f}:${i + 1}: unknown entry "${l.slice(2).trim()}"`); }
      else if (m && n) addExtra(n, m[1], m[2]); else if (n) errors.push(`${f}:${i + 1}: cannot read "${l.slice(0, 50)}"`);
    });
  }
  const idx = new Map(nodes.map((n, i) => [n.id, i])), edges = new Map();
  const key = (a, b) => a < b ? a + ',' + b : b + ',' + a;
  for (const n of nodes) for (const k of ['near', 'pre']) for (const t of n[k]) {
    if (!idx.has(t)) { errors.push(`${n.id} ${k}: unknown "${t}"`); continue; }
    if (t === n.id) { errors.push(`${n.id}: self link`); continue; }
    const a = idx.get(n.id), b = idx.get(t), kk = key(a, b);
    if (k === 'near') edges.set(kk, { a: Math.min(a, b), b: Math.max(a, b), t: 'near', l: '' });
  }
  for (const n of nodes) for (const t of n.pre) if (idx.has(t)) { const a = idx.get(n.id), b = idx.get(t), kk = key(a, b); if (!edges.has(kk)) edges.set(kk, { a: Math.min(a, b), b: Math.max(a, b), t: 'pre', l: '' }); }
  const add = (a, b, t) => { const k = key(a, b); if (a !== b && !edges.has(k)) edges.set(k, { a: Math.min(a, b), b: Math.max(a, b), t, l: '' }); };
  for (const n of nodes) if (n.parent) add(idx.get(n.id), idx.get(n.parent), 'part');
  for (const n of nodes) for (const r of n.ref || []) idx.has(r) ? add(idx.get(n.id), idx.get(r), 'ref') : errors.push(`${n.file}: ${n.id} link: unknown "${r}"`);
  for (const n of nodes) { n.needs = [...new Set(n.needs || [])]; n.lean = [...new Set(n.lean || [])]; n.read ||= [];
    n.needs = n.needs.filter(r => { if (!idx.has(r)) errors.push(`${n.file || 'fields'}: ${n.id} needs: unknown "${r}"`); else if (r === n.id || r === n.parent) errors.push(`${n.file}: ${n.id} needs itself or its own field`); else return true; });
    if (n.parent) for (const r of n.needs) { const a = idx.get(n.id), b = idx.get(r), k = key(a, b), old = edges.get(k); if (!old || old.t === 'ref') edges.set(k, { a: Math.min(a, b), b: Math.max(a, b), t: 'need', l: '' }); }
    if (leanNames) for (const l of n.lean) if (!leanNames.has(l)) errors.push(`${n.file || 'fields'}: ${n.id} lean: no declaration "${l}"`);
    n.read.forEach(r => checkTex(r, n.id)); }
  // mentions: a multi-word entry name occurring in another entry's text becomes a link
  const names = nodes.filter(n => /[ –-]/.test(n.name) && !/[&$()]/.test(n.name) && n.name.length > 7).map(n => ({ i: idx.get(n.id), s: n.name.replace(/^The /, ''), }));
  const rx = names.map(o => { const w = /^[A-Z][a-z]+ (of|and|the)? ?[a-z]/.test(o.s) || /^[A-Z][a-z]+ [a-z]/.test(o.s) ? '[' + o.s[0] + o.s[0].toLowerCase() + ']' + esc(o.s.slice(1)) : esc(o.s); return { i: o.i, r: new RegExp('(?<![\\p{L}-])' + w + '(?:s|es)?(?![\\p{L}-])', 'u'), n: o.s.length, w: o.s.toLowerCase().match(/[\p{L}]+/u)?.[0] || '' }; }).sort((a, b) => b.n - a.n);
  const byWord = new Map(); rx.forEach((o, k) => { o.k = k; (byWord.get(o.w) || byWord.set(o.w, []).get(o.w)).push(o); });
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  // homonyms: "id" alone is matched only in texts of its own area, "id | id" are not linked to each other
  const own = new Set(), not = new Set(), lines = f => fs.readFileSync(path.join(root, 'data', f), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|').map(s => s.trim()));
  for (const l of lines('ambiguous.txt')) { const bad = l.find(x => !idx.has(x)); if (bad) errors.push(`ambiguous.txt: unknown "${bad}"`); else if (l.length > 1) not.add(idx.get(l[0]) + ',' + idx.get(l[1])).add(idx.get(l[1]) + ',' + idx.get(l[0])); else own.add(idx.get(l[0])); }
  nodes.forEach((n, i) => { n.m = []; const plain = n.text.replace(/\$[^$]*\$/g, m => ' '.repeat(m.length)); let left = plain;
    const cand = [...new Set(plain.toLowerCase().match(/[\p{L}]+/gu) || [])].flatMap(w => byWord.get(w) || []).sort((a, b) => a.k - b.k);
    for (const o of cand) { if (o.i === i || not.has(o.i + ',' + i) || (own.has(o.i) && nodes[o.i].c !== n.c)) continue; const m = left.match(o.r); if (m) { n.m.push([o.i, m[0]]); left = left.replace(m[0], ' '.repeat(m[0].length)); add(i, o.i, 'ref'); } } });
  const seen = new Set();
  for (const l of fs.readFileSync(path.join(root, 'data/bridges.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [x, y, label = ''] = l.split('|').map(s => s.trim());
    if (!idx.has(x) || !idx.has(y)) { errors.push(`bridge: unknown "${idx.has(x) ? y : x}"`); continue; }
    // an end may be an entry: the connection then lives there, and the fields inherit it (with "via")
    const ends = [x, y].map(id => byId.get(id)), via = ends.filter(n => n.parent).map(n => idx.get(n.id)), top = ends.map(n => idx.get(n.parent || n.id));
    if (via.length) { const p = idx.get(x), q = idx.get(y), o = edges.get(key(p, q)); if (o) o.l ||= label; else edges.set(key(p, q), { a: Math.min(p, q), b: Math.max(p, q), t: 'ref', l: label }); }
    const [a, b] = top, kk = key(a, b); if (a === b) continue;
    if (seen.has(kk)) errors.push(`bridge duplicate: ${x} | ${y}`); seen.add(kk);
    const old = edges.get(kk);
    if (old) { old.l = label; if (via.length) old.via = via; if (old.t === 'ref' || old.t === 'need') old.t = 'bridge'; } // already adjacent: keep it as a local link, just named
    else edges.set(kk, { a: Math.min(a, b), b: Math.max(a, b), t: 'bridge', l: label, ...(via.length && { via }) });
  }
  // a label that names an entry points to it, and the entry is tied to both fields
  for (const e of [...edges.values()]) if (e.l && !nodes[e.a].parent && !nodes[e.b].parent) {
    const found = [...new Set(e.l.toLowerCase().match(/[\p{L}]+/gu) || [])].flatMap(w => byWord.get(w) || []).sort((p, q) => p.k - q.k).filter(o => {
      const n = nodes[o.i]; if (!n.parent || !o.r.test(e.l) || not.has(o.i + ',' + e.a) || not.has(o.i + ',' + e.b)) return false; if ([nodes[e.a].id, nodes[e.b].id].includes(n.parent)) return true;
      // an entry of a third field counts only if the label, or a part of it, is exactly its name ("Riemann hypothesis for curves" is not the Riemann hypothesis)
      return e.l.replace(/\([^)]*\)/g, '').split(/[;:↔⇔⇒,]/).some(t => new RegExp('^(?:the )?' + o.r.source.replace(/^\(\?<![^)]*\)/, '').replace(/\(\?!\[[^\]]*\]\)$/, '') + '$', 'iu').test(t.trim()));
    });
    if (found.length) { const o = found[0]; e.via = [...new Set([...(e.via || []), o.i])]; for (const f of [e.a, e.b]) if (idx.get(nodes[o.i].parent) !== f) add(o.i, f, 'ref'); }
  }
  // theorems that join two entries; unlike bridges, their fields do not inherit them
  for (const [x, y, label] of lines('entry-links.txt')) {
    const bad = [x, y].find(id => !idx.has(id)); if (bad !== undefined || !label || x === y) { errors.push(`entry-links.txt: bad line "${x} | ${y} | ${label}"`); continue; }
    add(idx.get(x), idx.get(y), 'ref'); const e = edges.get(key(idx.get(x), idx.get(y))); e.l ||= label; if (e.t === 'ref' && !byId.get(x).parent && !byId.get(y).parent) e.t = 'bridge';
  }
  // prerequisites must be acyclic
  const st = new Map(); const visit = (id, trail) => { if (st.get(id) === 2) return; if (st.get(id) === 1) { errors.push('prerequisite cycle: ' + [...trail.slice(trail.indexOf(id)), id].join(' → ')); return; } st.set(id, 1); for (const p of byId.get(id).pre) if (byId.has(p)) visit(p, [...trail, id]); st.set(id, 2); };
  nodes.forEach(n => visit(n.id, []));
  const s2 = new Map(), walk = (n, trail) => { if (s2.get(n) === 2) return; if (s2.get(n) === 1) { errors.push(`${n.file}: needs cycle: ` + [...trail.slice(trail.indexOf(n)), n].map(x => x.id).join(' → ')); return; } s2.set(n, 1); for (const r of n.needs) walk(byId.get(r), [...trail, n]); s2.set(n, 2); };
  nodes.forEach(n => walk(n, []));
  // learning order inside a field: by the length of the longest chain of needs below an entry, so basics come first;
  // among equals definitions precede theorems, and file order decides the rest
  const dep = new Map(), depth = n => { if (dep.has(n)) return dep.get(n); dep.set(n, 0); const v = n.needs.length ? 1 + Math.max(...n.needs.map(r => byId.get(r) ? depth(byId.get(r)) : 0)) : 0; dep.set(n, v); return v; };
  // a theorem nothing else in the field builds on is a milestone, not a step: it moves back a little
  const inner = new Set(); nodes.forEach(n => n.needs.forEach(r => { if (byId.get(r)?.parent === n.parent) inner.add(r); }));
  for (const f of nodes) if (!f.parent) f.order = nodes.filter(n => n.parent === f.id).map((n, i) => [depth(n) + (n.kind > 1 && !inner.has(n.id) ? 1.5 : 0), n.kind === 1 ? 0 : n.kind === 3 ? 2 : 1, i, idx.get(n.id)]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(x => x[3]);
  return { clusters, nodes, edges: [...edges.values()], errors };
}
