// Parse data/ into {clusters, nodes, edges} and validate it.
import fs from 'node:fs'; import path from 'node:path'; import katex from 'katex';
export function load(root) {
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
      const id = slug(name); if (byId.has(id)) { errors.push(`${where}: duplicate id ${id}`); continue; }
      checkTex(text, id); checkTex(name, id);
      const n = { id, name, size: 0, kind, parent: parent.id, msc: '', c: parent.c, near: [], ref: (h[2] || '').replace('|', '').split(/\s+/).filter(Boolean), pre: [], thm: [], text }; byId.set(id, n); nodes.push(n);
    }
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
  for (const n of nodes) for (const r of n.ref || []) idx.has(r) ? add(idx.get(n.id), idx.get(r), 'ref') : errors.push(`${n.id} link: unknown "${r}"`);
  // mentions: a multi-word entry name occurring in another entry's text becomes a link
  const names = nodes.filter(n => /[ –-]/.test(n.name) && !/[&$()]/.test(n.name) && n.name.length > 7).map(n => ({ i: idx.get(n.id), s: n.name.replace(/^The /, ''), }));
  const rx = names.map(o => { const w = /^[A-Z][a-z]+ (of|and|the)? ?[a-z]/.test(o.s) || /^[A-Z][a-z]+ [a-z]/.test(o.s) ? '[' + o.s[0] + o.s[0].toLowerCase() + ']' + esc(o.s.slice(1)) : esc(o.s); return { i: o.i, r: new RegExp('(?<![\\p{L}-])' + w + '(?:s|es)?(?![\\p{L}-])', 'u'), n: o.s.length }; }).sort((a, b) => b.n - a.n);
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  nodes.forEach((n, i) => { n.m = []; const plain = n.text.replace(/\$[^$]*\$/g, m => ' '.repeat(m.length)); let left = plain;
    for (const o of rx) { if (o.i === i) continue; const m = left.match(o.r); if (m) { n.m.push([o.i, m[0]]); left = left.replace(m[0], ' '.repeat(m[0].length)); add(i, o.i, 'ref'); } } });
  const seen = new Set();
  for (const l of fs.readFileSync(path.join(root, 'data/bridges.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [x, y, label = ''] = l.split('|').map(s => s.trim());
    if (!idx.has(x) || !idx.has(y)) { errors.push(`bridge: unknown "${idx.has(x) ? y : x}"`); continue; }
    const a = idx.get(x), b = idx.get(y), kk = key(a, b);
    if (seen.has(kk)) errors.push(`bridge duplicate: ${x} | ${y}`); seen.add(kk);
    const old = edges.get(kk);
    if (old) { old.l = label; if (old.t === 'ref') old.t = 'bridge'; } // already adjacent: keep it as a local link, just named
    else edges.set(kk, { a: Math.min(a, b), b: Math.max(a, b), t: 'bridge', l: label });
  }
  // prerequisites must be acyclic
  const st = new Map(); const visit = (id, trail) => { if (st.get(id) === 2) return; if (st.get(id) === 1) { errors.push('prerequisite cycle: ' + [...trail.slice(trail.indexOf(id)), id].join(' → ')); return; } st.set(id, 1); for (const p of byId.get(id).pre) if (byId.has(p)) visit(p, [...trail, id]); st.set(id, 2); };
  nodes.forEach(n => visit(n.id, []));
  return { clusters, nodes, edges: [...edges.values()], errors };
}
