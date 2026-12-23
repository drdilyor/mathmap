// Deterministic 3D force layout. "near" links set the geography; bridges exert no force.
export function layout(d) {
  // 1. fields alone decide the geography; 2. concepts settle around their field
  const F = d.nodes.filter(n => !n.parent).length, S = 1.6;
  const base = layoutFields({ clusters: d.clusters, nodes: d.nodes.slice(0, F), edges: d.edges.filter(e => e.a < F && e.b < F && e.t !== 'ref' && e.t !== 'need') });
  const P = base.P.map(p => p.map(v => v * S)), idx = new Map(d.nodes.map((n, i) => [n.id, i]));
  const C = d.nodes.slice(F).map((n, k) => { const kids = k * 2.399963, y = 1 - 2 * ((k * .618034) % 1), r = Math.sqrt(1 - y * y), par = idx.get(n.parent); return { i: F + k, par, dir: [Math.cos(kids) * r, y, Math.sin(kids) * r], refs: [] }; });
  C.forEach(c => { P[c.i] = P[c.par].map((v, q) => v + c.dir[q] * 13); });
  d.edges.forEach(e => { if (e.t === 'ref' || e.t === 'need') { if (e.a >= F) C[e.a - F].refs.push(e.b); if (e.b >= F) C[e.b - F].refs.push(e.a); } });
  for (let it = 0; it < 220; it++) {
    const al = 1 - it / 220, G = new Map(), cell = 14, k3 = p => p.map(v => Math.floor(v / cell)); P.forEach((p, i) => { const k = k3(p).join(); (G.get(k) || G.set(k, []).get(k)).push(i); });
    const mv = C.map(c => {
      const p = P[c.i], f = [0, 0, 0], pr = P[c.par], r = Math.hypot(p[0] - pr[0], p[1] - pr[1], p[2] - pr[2]) || 1;
      const rest = 9 + d.nodes[c.par].size * 1.5; for (let q = 0; q < 3; q++) f[q] += (pr[q] - p[q]) / r * (r - rest) * .22;
      for (const o of c.refs) { const t = P[o], R = Math.hypot(t[0] - p[0], t[1] - p[1], t[2] - p[2]) || 1; for (let q = 0; q < 3; q++) f[q] += (t[q] - p[q]) / R * Math.min(1.1, R * .02) / Math.sqrt(c.refs.length); }
      const [x, y, z] = k3(p); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let g = -1; g < 2; g++) for (const o of G.get([x + a, y + b, z + g].join()) || []) if (o !== c.i) { const t = P[o], u = [0, 1, 2].map(q => p[q] - t[q]), R = Math.hypot(...u) || .01, m = o < F ? 9 + d.nodes[o].size * 1.2 : 9.5; if (R < m) for (let q = 0; q < 3; q++) f[q] += u[q] / R * (m - R) * .3; }
      return f.map(v => Math.max(-4, Math.min(4, v)) * (.35 + .65 * al));
    });
    C.forEach((c, k) => { P[c.i] = P[c.i].map((v, q) => v + mv[k][q]); });
  }
  return { ...base, P: P.map(p => p.map(v => +v.toFixed(1))) };
}
function layoutFields({ clusters, nodes, edges }) {
  const N = nodes.length, K = clusters.length;
  const deg = new Array(N).fill(0); const L = edges.filter(e => e.t !== 'bridge');
  L.forEach(e => { deg[e.a]++; deg[e.b]++; });
  const run = seed => {
    let s = seed * 7919 + 1; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 - .5; };
    const cen = clusters.map(() => [rnd() * 300, rnd() * 300, rnd() * 300]);
    const P = nodes.map(n => cen[n.c].map(v => v + rnd() * 60)), V = nodes.map(() => [0, 0, 0]);
    const T = 900;
    for (let it = 0; it < T; it++) {
      const al = Math.pow(1 - it / T, 1.3) * .9 + .01;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], dz = P[j][2] - P[i][2], d2 = dx * dx + dy * dy + dz * dz + 1;
        const min = 13 + 3 * (nodes[i].size + nodes[j].size);
        let f = (nodes[i].c === nodes[j].c ? 190 : 330) / d2 / Math.sqrt(d2) * 1.6;
        if (d2 < min * min) f += .12 * (min / Math.sqrt(d2) - 1);
        f *= al; V[i][0] -= dx * f; V[i][1] -= dy * f; V[i][2] -= dz * f; V[j][0] += dx * f; V[j][1] += dy * f; V[j][2] += dz * f;
      }
      for (const e of L) {
        const a = P[e.a], b = P[e.b], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], r = Math.hypot(...d) || 1;
        const k = (e.t === 'near' ? .30 : .05) / Math.sqrt(Math.min(deg[e.a], deg[e.b])), f = k * (r - 26) / r * al, w = deg[e.a] / (deg[e.a] + deg[e.b]);
        for (let q = 0; q < 3; q++) { V[e.a][q] += d[q] * f * (1 - w) * 2; V[e.b][q] -= d[q] * f * w * 2; }
      }
      const c = clusters.map(() => [0, 0, 0, 0]);
      nodes.forEach((n, i) => { for (let q = 0; q < 3; q++) c[n.c][q] += P[i][q]; c[n.c][3]++; });
      // areas push each other apart as whole bodies, so that colours stay legible
      const rad = clusters.map(() => 0); nodes.forEach((n, i) => { for (let q = 0; q < 3; q++) rad[n.c] += (P[i][q] - c[n.c][q] / c[n.c][3]) ** 2; });
      const push = clusters.map(() => [0, 0, 0]);
      for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const d = [0, 1, 2].map(q => c[b][q] / c[b][3] - c[a][q] / c[a][3]), r = Math.hypot(...d) || 1, want = 1.12 * (Math.sqrt(rad[a] / c[a][3]) + Math.sqrt(rad[b] / c[b][3])); if (r < want) for (let q = 0; q < 3; q++) { const f = d[q] / r * (want - r) * .09 * al; push[a][q] -= f; push[b][q] += f; } }
      nodes.forEach((n, i) => { for (let q = 0; q < 3; q++) V[i][q] += push[n.c][q]; });
      nodes.forEach((n, i) => { for (let q = 0; q < 3; q++) { V[i][q] += (c[n.c][q] / c[n.c][3] - P[i][q]) * .12 * al - P[i][q] * .003 * al; V[i][q] *= .62; P[i][q] += Math.max(-8, Math.min(8, V[i][q])); } });
    }
    const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    let all = 0, c = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { all += D(P[i], P[j]); c++; } all /= c;
    const mean = t => { const E = edges.filter(e => e.t === t); return E.reduce((s, e) => s + D(P[e.a], P[e.b]), 0) / E.length / all; };
    // share of nodes whose 5 nearest points are mostly in the same cluster
    let pure = 0; for (let i = 0; i < N; i++) { const o = P.map((p, j) => [D(P[i], p), j]).sort((x, y) => x[0] - y[0]).slice(1, 6); pure += o.filter(x => nodes[x[1]].c === nodes[i].c).length / 5; }
    return { P, near: mean('near'), bridge: mean('bridge'), pure: pure / N, seed };
  };
  const runs = [1, 2, 3, 4, 5, 6].map(run).sort((a, b) => (a.near - .3 * a.pure) - (b.near - .3 * b.pure));
  const { P } = runs[0], m = [0, 1, 2].map(q => P.reduce((s, p) => s + p[q], 0) / N);
  return { ...runs[0], P: P.map(p => p.map((v, q) => +(v - m[q]).toFixed(1))) };
}
