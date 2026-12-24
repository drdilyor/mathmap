import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import katex from 'katex';

THREE.ColorManagement.enabled = false; // shaders below write sRGB directly
const { clusters, nodes, edges } = DATA;
const $ = id => document.getElementById(id), N = nodes.length;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = s => s.split(/\$([^$]+)\$/).map((p, i) => i % 2 ? katex.renderToString(p, { throwOnError: false }) : esc(p)).join('');
const plain = s => s.replace(/\$([^$]+)\$/g, (_, t) => t.replace(/\\(mathbb|mathrm|mathcal|mathsf|mathfrak|overline|operatorname)\s*/g, '').replace(/[{}\\]/g, ''));
const col = clusters.map(c => new THREE.Color(c.color));
const byId = new Map(nodes.map((n, i) => [n.id, i]));
nodes.forEach((n, i) => { n.i = i; n.v = new THREE.Vector3(...n.p); n.adj = []; n.pre = n.pre.map(x => byId.get(x)); n.next = []; n.kind ||= 0; n.sub = []; n.used = []; n.needs = n.needs.map(x => byId.get(x)); n.r = [1.25, 2.1, 3, 4.3][n.size]; });
const KIND = [['Field', 'Fields'], ['Definition', 'Definitions'], ['Theorem', 'Theorems'], ['Open problem', 'Open problems'], ['Algorithm', 'Algorithms']];
nodes.forEach(n => { if (n.parent) { n.par = byId.get(n.parent); } else n.sub = n.order; });
nodes.forEach(n => n.needs.forEach(p => nodes[p].used.push(n.i)));
nodes.forEach(n => n.pre.forEach(p => nodes[p].next.push(n.i)));
edges.forEach((e, k) => { e.k = k; nodes[e.a].adj.push([e.b, e]); nodes[e.b].adj.push([e.a, e]); });
clusters.forEach((c, k) => { c.n = nodes.filter(n => n.c === k && !n.parent); c.v = c.n.reduce((s, n) => s.add(n.v), new THREE.Vector3()).divideScalar(c.n.length); c.rad = Math.sqrt(c.n.reduce((s, n) => s + n.v.distanceToSquared(c.v), 0) / c.n.length); });

// ---------- scene
const BG = 0x101216, cv = $('gl');
const gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setClearColor(BG);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 1, 5000);
const ctl = new OrbitControls(cam, cv); ctl.enableDamping = true; ctl.dampingFactor = .09; ctl.zoomToCursor = true; ctl.minDistance = 14; ctl.rotateSpeed = .6;
const R = Math.max(...nodes.map(n => n.v.length()));
ctl.maxDistance = R * 5;

const U = { uH: { value: 1 }, uFade: { value: 1 }, uRef: { value: R * 2 } };
const FN = nodes.filter(n => !n.parent), HIDE = new Set();
const attr = (f, s) => new THREE.BufferAttribute(new Float32Array(nodes.flatMap(f)), s);
const mk = (vs, fs, o) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, ...o });
// soft colour regions: the outermost zoom level
const fog = new THREE.BufferGeometry(); const fa = f => new THREE.BufferAttribute(new Float32Array(FN.flatMap(f)), 3); fog.setAttribute('position', fa(n => n.p)); fog.setAttribute('color', fa(n => col[n.c].toArray()));
const fogPts = new THREE.Points(fog, mk(`attribute vec3 color;varying vec3 c;uniform float uH;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(150.*uH/-p.z,900.);}`,
  `varying vec3 c;uniform float uFade;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=1.-d*d;gl_FragColor=vec4(c,a*a*.085*uFade);}`, { depthTest: false }));
// the haze is blurry, so it is drawn at a quarter of the resolution and shown as the background
const fogScene = new THREE.Scene(); fogScene.background = new THREE.Color(BG); fogScene.add(fogPts);
const fogRT = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, depthBuffer: false });
const back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: fogRT.texture } }, depthTest: false, depthWrite: false, vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: `varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}` }));
back.frustumCulled = false; back.renderOrder = -3; scene.add(back);
// nodes
const ng = new THREE.BufferGeometry(); ng.setAttribute('position', attr(n => n.p, 3)); ng.setAttribute('color', attr(n => col[n.c].toArray(), 3)); ng.setAttribute('rad', attr(n => [n.r], 1)); ng.setAttribute('kind', attr(n => [n.kind], 1));
const lit = new Float32Array(N).fill(1); ng.setAttribute('lit', new THREE.BufferAttribute(lit, 1));
const pts = new THREE.Points(ng, mk(`attribute vec3 color;attribute float rad,lit,kind;varying vec3 c;varying float l,z,k,o;uniform float uH,uRef;void main(){c=color;l=lit;k=kind;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;o=kind<.5||lit>1.?1.:1.-smoothstep(uRef*.34,uRef*.72,z);if(lit<=0.)o=0.;gl_Position=o<.02?vec4(9.,9.,9.,1.):projectionMatrix*p;if(lit<.5&&o>.02)gl_Position.z=gl_Position.w*.9999;gl_PointSize=max(2.*rad*uH/-p.z*(l>1.?1.3:1.)*(kind>1.5?1.25:1.),2.);}`,
  `varying vec3 c;varying float l,z,k,o;uniform float uRef;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q),s=1.;if(k>3.5){d=max(abs(q.x),abs(q.y))/.74;d*=d;}else if(k>2.5){if(d<.3&&d>.0)discard;}else if(k>1.5){d=abs(q.x)+abs(q.y);d*=d;s=q.y<0.?1.:.8;}if(d>1.)discard;float e=(1.-smoothstep(.8,1.,d))*o;if(k<1.5)s=.72+.28*dot(normalize(vec3(q.x,-q.y,sqrt(1.-d))),vec3(-.4,.6,.69));vec3 k=c*s;float far=smoothstep(uRef*.75,uRef*1.9,z)*.45;k=mix(k,vec3(.063,.07,.086),far);if(l>1.)k=mix(k,vec3(1.),.35);k=mix(vec3(.12,.13,.155),k,min(l,1.));gl_FragColor=vec4(k,e);}`, { depthWrite: true }));
scene.add(pts);
// links
const lineSet = (list, seg, alpha) => {
  const pos = [], c = [], ids = [], a = new THREE.Vector3();
  for (const e of list) {
    const A = nodes[e.a], B = nodes[e.b], ca = col[A.c], cb = col[B.c], L = A.v.distanceTo(B.v);
    const mid = A.v.clone().add(B.v).multiplyScalar(.5), out = mid.clone().normalize().multiplyScalar(seg > 1 ? L * .16 : 0), ctlp = mid.add(out);
    const at = t => a.copy(A.v).multiplyScalar((1 - t) ** 2).addScaledVector(ctlp, 2 * t * (1 - t)).addScaledVector(B.v, t * t).toArray();
    for (let s = 0; s < seg; s++) for (const t of [s / seg, (s + 1) / seg]) { pos.push(...at(t)); c.push(...ca.clone().lerp(cb, t).toArray()); ids.push(e.k); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const al = new Float32Array(ids.length).fill(1); g.setAttribute('al', new THREE.BufferAttribute(al, 1));
  const u = { uA: { value: alpha } };
  const m = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: `attribute vec3 color;attribute float al;varying vec3 c;varying float a;void main(){c=color;a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec3 c;varying float a;uniform float uA;void main(){float k=a>1.?a-1.:a*uA;if(k<.004)discard;gl_FragColor=vec4(a>1.?mix(c,vec3(1.),.25):c,k);}` }));
  m.renderOrder = -1; scene.add(m);
  return { m, u, set(f) { for (let i = 0; i < ids.length; i++) al[i] = f(edges[ids[i]]); g.attributes.al.needsUpdate = true; } };
};
const near = lineSet(edges.filter(e => e.t === 'near' || e.t === 'pre'), 1, .3), part = lineSet(edges.filter(e => e.t === 'part'), 1, .3), refs = lineSet(edges.filter(e => e.t === 'ref' || e.t === 'need'), 1, .3), bridges = lineSet(edges.filter(e => e.t === 'bridge'), 18, .16);

// ---------- state
let sel = -1, hov = -1, path = null, hovC = -1, selC = -1, showBridges = true, onlyLean = false, dirty = true, W = 0, H = 0, focus = null, dimC = -1;
function restyle() {
  const act = hov >= 0 && !path ? hov : sel;
  let on = null, eOn = null;
  if (path) { on = new Set(path.nodes); eOn = new Set(path.edges); }
  else if (act >= 0) { on = new Set([act, ...nodes[act].adj.map(x => x[0])]); eOn = new Set(nodes[act].adj.map(x => x[1])); }
  focus = on;
  const pc = on ? -1 : hovC >= 0 ? hovC : selC; dimC = pc; [...$('legend').children].forEach((b, k) => b.classList.toggle('on', k === pc));
  for (let i = 0; i < N; i++) lit[i] = on ? on.has(i) ? 2 : .16 : pc >= 0 ? nodes[i].c === pc ? 1 : .2 : 1;
  if (onlyLean && !on) for (let i = 0; i < N; i++) if (!nodes[i].lean.length) lit[i] = Math.min(lit[i], .14);
  for (let i = 0; i < N; i++) if (HIDE.has(nodes[i].kind) && lit[i] < 2) lit[i] = 0;
  ng.attributes.lit.needsUpdate = true;
  const f = e => eOn ? eOn.has(e) ? ((e.t === 'pre' || e.t === 'ref' || e.t === 'need') && !path ? 1.45 : 1.9) : .22 : pc >= 0 ? (nodes[e.a].c === pc || nodes[e.b].c === pc ? 1 : .08) : e.t === 'pre' ? 0 : 1;
  relayout = true; near.set(f); const dead = e => HIDE.has(nodes[e.a].kind) || HIDE.has(nodes[e.b].kind); part.set(e => dead(e) && !eOn?.has(e) ? 0 : f(e)); refs.set(e => eOn?.has(e) ? f(e) : 0); bridges.set(e => showBridges || eOn?.has(e) ? f(e) : 0); dirty = true;
}
// ---------- camera
let fly = null;
function flyTo(t, dist, dir) {
  const d = (dir || cam.position.clone().sub(ctl.target)).normalize();
  // the open panel covers the right edge: aim so the target sits in the free area
  const to = t.clone(), side = !$('panel').hidden && W > 760 ? 215 / H * 2 * Math.tan(cam.fov * Math.PI / 360) * dist : 0;
  // the path panel covers the left edge in the same way
  const px = !$('path').hidden && W > 760 ? -(W > 1100 ? 232 : 120) / H * 2 * Math.tan(cam.fov * Math.PI / 360) * dist : 0;
  if (px) to.add(new THREE.Vector3().crossVectors(cam.up, d).normalize().multiplyScalar(px));
  if (side) to.add(new THREE.Vector3().crossVectors(cam.up, d).normalize().multiplyScalar(side));
  if (!$('panel').hidden && W <= 760) to.addScaledVector(new THREE.Vector3().crossVectors(d, new THREE.Vector3().crossVectors(cam.up, d)).normalize(), -.2 * 2 * Math.tan(cam.fov * Math.PI / 360) * dist);
  fly = { t0: performance.now(), d: calm ? 1 : 900, a: ctl.target.clone(), b: to, pa: cam.position.clone(), pb: to.clone().addScaledVector(d, dist) }; dirty = true;
}
const fitDist = r => r / Math.sin(cam.fov * Math.PI / 360) / Math.min(1, cam.aspect);
const home = () => flyTo(new THREE.Vector3(), fitDist(R * .92), new THREE.Vector3(.25, .3, 1));
const goCluster = k => { selC = k; hovC = -1; if (sel >= 0) select(-1); restyle(); flyTo(clusters[k].v, fitDist(clusters[k].rad * 1.5), clusters[k].v.clone().normalize().add(new THREE.Vector3(0, .15, .5))); };
ctl.addEventListener('start', () => { fly = null; }); ctl.addEventListener('change', () => { camMoved = dirty = true; });

// ---------- labels
// Which labels to show is decided a few times per second; in between only their positions change.
// Every label is rasterised once and then drawn as an image: measuring and stroking text per frame is what costs time.
const lc = $('labels'), cx = lc.getContext('2d'), F = '"IBM Plex Sans Condensed",sans-serif', DPR = () => Math.min(devicePixelRatio, 2);
const scr = nodes.map(() => ({ x: 0, y: 0, z: -1, r: 0, v: 0 })), PV = new THREE.Matrix4();
const proj = (v, o) => { const e = PV.elements, w = e[3] * v.x + e[7] * v.y + e[11] * v.z + e[15]; o.z = w; o.x = ((e[0] * v.x + e[4] * v.y + e[8] * v.z + e[12]) / w + 1) * W / 2; o.y = (1 - (e[1] * v.x + e[5] * v.y + e[9] * v.z + e[13]) / w) * H / 2; return o; };
const order = nodes.map(n => n.i).sort((a, b) => nodes[b].size - nodes[a].size || nodes[b].adj.length - nodes[a].adj.length);
const widths = new Map(), sprites = new Map(), mx = document.createElement('canvas').getContext('2d');
const width = (t, px, wt) => { const k = wt + t; let w = widths.get(k); if (w === undefined) { mx.font = `${wt} 100px ${F}`; widths.set(k, w = mx.measureText(t).width / 100); } return w * px; };
function sprite(t, px, wt, col, lw) {
  const d = DPR(), k = `${px}|${wt}|${col}|${d}|${t}`; let q = sprites.get(k); if (q) { sprites.delete(k); sprites.set(k, q); return q; }
  const w = Math.ceil(width(t, px, wt) + lw * 2 + 2), h = Math.ceil(px * 1.5 + lw), c = document.createElement('canvas'); c.width = w * d; c.height = h * d; const g = c.getContext('2d');
  g.scale(d, d); g.font = `${wt} ${px}px ${F}`; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = '#101216'; g.strokeText(t, lw + 1, h / 2); g.fillStyle = col; g.fillText(t, lw + 1, h / 2);
  q = { c, w, h, pad: lw + 1 }; sprites.set(k, q); if (sprites.size > 1200) sprites.delete(sprites.keys().next().value); return q;
}
let live = new Map(), lastLayout = 0, stale = true;
const grid = new Map(), CELL = 64;
const free = (x, y, w, h) => {
  const x0 = Math.floor(x / CELL), x1 = Math.floor((x + w) / CELL), y0 = Math.floor(y / CELL), y1 = Math.floor((y + h) / CELL);
  for (let a = x0; a <= x1; a++) for (let b = y0; b <= y1; b++) for (const o of grid.get(a * 4096 + b) || []) if (x < o[0] + o[2] && x + w > o[0] && y < o[1] + o[3] && y + h > o[1]) return false;
  const box = [x, y, w, h]; for (let a = x0; a <= x1; a++) for (let b = y0; b <= y1; b++) { const k = a * 4096 + b, l = grid.get(k); l ? l.push(box) : grid.set(k, [box]); } return true;
};
function layoutLabels() {
  const k = H / 2 / Math.tan(cam.fov * Math.PI / 360), next = new Map(), ref = U.uRef.value; grid.clear();
  for (let i = 0; i < N; i++) { const n = nodes[i], s = proj(n.v, scr[i]); s.r = Math.max(n.r * k / s.z, 1.5); s.v = !n.kind || lit[i] > 1 ? 1 : lit[i] <= 0 ? 0 : 1 - Math.min(1, Math.max(0, (s.z / ref - .34) / .38)); }
  const put = (key, o) => { const old = live.get(key); o.a = old ? old.a : 0; next.set(key, o); };
  const camD = cam.position.length(), out = Math.min(1, Math.max(0, (camD - R * 1.25) / (R * .5))), tmp = {};
  clusters.forEach(c => { c.scr = null; });
  if (!focus && out >= .05 && selC < 0) clusters.map((c, i) => ({ c, i, ...proj(c.v, tmp) })).filter(o => o.z > 10).sort((a, b) => a.z - b.z).forEach(o => {
    const px = Math.round(Math.max(15, Math.min(25, 26 * R * 2.2 / o.z))), w = width(o.c.name, px, 600);
    for (const dy of [0, 26, -26, 50, -50]) if (free(o.x - w / 2 - 5, o.y + dy - px * .6, w + 10, px * 1.2)) { put('c' + o.i, { v: o.c.v, t: o.c.name, px, wt: 600, col: '#fff', lw: 5, w, dy, mid: true, ta: out * (dimC >= 0 && dimC !== o.i ? .25 : 1), cl: o.c }); break; }
  });
  const first = focus ? [...new Set([...(path ? path.nodes : [hov >= 0 ? hov : sel]), ...order.filter(i => focus.has(i))])] : order;
  let left = 130;
  for (const i of first) {
    const n = nodes[i], s = scr[i]; if (s.z < 5 || s.x < -50 || s.x > W + 20 || s.y < -10 || s.y > H + 10 || s.v < .3 || (onlyLean && !focus && !n.lean.length)) continue;
    // labels already shown leave a little later than they came, so they do not flicker
    const need = [5.2, 4.8, 4.2, 3.6][n.size] - (live.has(i) ? .5 : 0); let a = focus ? 1 : Math.min(1, (s.r - need) / 1.2);
    if (dimC >= 0 && n.c !== dimC) a = 0; if (!focus && n.c !== dimC) a *= 1 - out; if (!focus && n.c === dimC && !n.kind && s.r > 2) a = 1;
    if (a < .3) continue;
    const big = path ? path.nodes.includes(i) : i === hov || i === sel, px = Math.round(big ? 17 : n.kind ? Math.max(12, Math.min(15, 10 + s.r * .4)) : Math.max(12.5, Math.min(17, 11 + s.r * .45))), wt = n.size === 3 || big ? 600 : 400;
    const t = n.lab ??= plain(n.name), w = width(t, px, wt); if (!free(s.x + s.r + 3, s.y - px * .65, w + 6, px * 1.3) && !big) continue;
    put(i, { v: n.v, rad: n.r * k, t, px, wt, col: big ? '#fff' : n.kind ? '#bfc3c9' : '#dcdad3', lw: 3.5, w, dy: 0, ta: a }); if (!--left) break;
  }
  for (const [key, o] of live) if (!next.has(key) && o.a > .05) { o.ta = 0; next.set(key, o); }
  live = next;
}
function drawLabels(moving, now) {
  PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  if (!moving || relayout || now - lastLayout > 90) { layoutLabels(); lastLayout = now; stale = relayout = false; } else stale = true;
  const d = DPR(), o = {}; let fading = false; cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, W, H);
  for (const [key, l] of live) {
    const da = l.ta - l.a; l.a = calm || Math.abs(da) < .04 ? l.ta : l.a + da * .28; if (l.a !== l.ta) fading = true; if (l.a <= .02) { if (!l.ta) live.delete(key); continue; }
    proj(l.v, o); if (o.z < 5) continue; const q = sprite(l.t, l.px, l.wt, l.col, l.lw);
    let x = (l.mid ? o.x - l.w / 2 : o.x + Math.max(l.rad / o.z, 1.5) + 5) - q.pad, y = o.y + l.dy - q.h / 2; if (l.cl) l.cl.scr = l.ta ? [x + q.pad, y, l.w, q.h] : null;
    if (!moving) { x = Math.round(x * d) / d; y = Math.round(y * d) / d; } cx.globalAlpha = l.a; cx.drawImage(q.c, x, y, q.w, q.h);
  }
  cx.globalAlpha = 1; return fading;
}
let relayout = true;
function resize() { W = innerWidth; H = innerHeight; gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); const d = Math.min(devicePixelRatio, 2); lc.width = W * d; lc.height = H * d; fogRT.setSize(Math.ceil(W * d / 4), Math.ceil(H * d / 4)); relayout = true; U.uH.value = H * d / 2 / Math.tan(cam.fov * Math.PI / 360); dirty = true; }
addEventListener('resize', resize);
let fading = false, camMoved = false;
function frame(t) {
  requestAnimationFrame(frame);
  if (fly) { const u = Math.min(1, (t - fly.t0) / fly.d), e = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; ctl.target.lerpVectors(fly.a, fly.b, Math.max(0, e)); cam.position.lerpVectors(fly.pa, fly.pb, Math.max(0, e)); if (u >= 1) fly = null; camMoved = dirty = true; }
  ctl.update(); if (!dirty && !stale && !fading) return; const moving = camMoved; camMoved = false;
  if (dirty) {
    const z = cam.position.length(); cam.updateMatrixWorld(); U.uFade.value = (focus || selC >= 0 ? .35 : 1) * Math.min(1, Math.max(.12, (z - R * .5) / (R * 1.1)));
    near.u.uA.value = .16 + .2 * Math.min(1, R / z); part.u.uA.value = .4 * Math.max(0, Math.min(1, 1.5 - z / R));
    const h = U.uH.value; U.uH.value = h * fogRT.height / cv.height; gl.setRenderTarget(fogRT); gl.render(fogScene, cam); gl.setRenderTarget(null); U.uH.value = h; gl.render(scene, cam);
  }
  dirty = false; fading = drawLabels(moving, t);
}
// ---------- pointer
function pick(x, y) { let b = -1, s = 1e9; for (let i = 0; i < N; i++) { const p = scr[i]; if (!p || p.z < 5 || p.v < .3 || (focus && path && !focus.has(i)) || (selC >= 0 && nodes[i].c !== selC)) continue; const d = Math.hypot(p.x - x, p.y - y); if (d < Math.max(p.r, 5) + 5 && d + p.z * .01 < s) { s = d + p.z * .01; b = i; } } return b; }
const pickC = (x, y) => clusters.findIndex(c => c.scr && x > c.scr[0] && x < c.scr[0] + c.scr[2] && y > c.scr[1] && y < c.scr[1] + c.scr[3]);
let down = null;
cv.addEventListener('pointermove', e => { if (e.buttons) return; const h = pick(e.clientX, e.clientY), c = h < 0 && !focus ? pickC(e.clientX, e.clientY) : -1; if (h !== hov) setHov(h); if (c !== hovC) { hovC = c; restyle(); } cv.classList.toggle('hit', h >= 0 || c >= 0); });
cv.addEventListener('pointerleave', () => setHov(-1));
cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
cv.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const h = pick(e.clientX, e.clientY), c = pickC(e.clientX, e.clientY); if (h >= 0) select(h); else if (c >= 0) goCluster(c); else if (sel >= 0) select(-1); else if (selC >= 0) { selC = -1; restyle(); } });
function setHov(i) { if (hov === i) return; hov = i; restyle(); }

// ---------- detail panel
const chip = i => `<button data-n="${i}" style="--c:${clusters[nodes[i].c].color}"><i class="dot k${nodes[i].kind}"></i>${esc(nodes[i].name)}</button>`;
// link the first occurrence of each mentioned entry, outside formulas
const linked = n => { let s = n.text; const L = []; for (const [j, w] of n.m) { const parts = s.split(/(\$[^$]+\$)/); for (let q = 0; q < parts.length; q += 2) { const at = parts[q].indexOf(w); if (at >= 0) { parts[q] = parts[q].slice(0, at) + `\u0001${L.length}\u0002` + parts[q].slice(at + w.length); L.push([j, w]); break; } } s = parts.join(''); } return tex(s).replace(/\u0001(\d+)\u0002/g, (_, q) => `<a data-n="${L[q][0]}" href="#${nodes[L[q][0]].id}">${esc(L[q][1])}</a>`); };
function select(i, keep) {
  if (path && i >= 0 && !path.nodes.includes(i)) openPath(false);
  sel = i; hov = -1; document.body.classList.toggle('sel', i >= 0); $('panel').hidden = i < 0; $('local').hidden = i < 0;
  history.replaceState(null, '', i < 0 ? location.pathname + location.search : '#' + nodes[i].id);
  if (i >= 0) {
    selC = -1; const n = nodes[i], c = clusters[n.c], br = n.adj.filter(([, e]) => e.t === 'bridge' || e.l), loc = n.adj.filter(([j, e]) => e.t === 'near' && !e.l && !n.pre.includes(j) && !n.next.includes(j)), see = n.adj.filter(([j, e]) => (e.t === 'ref' || (e.t === 'need' && !n.needs.includes(j) && !n.used.includes(j))) && !e.l).map(x => x[0]);
    const bySize = l => [...l].sort((a, b) => nodes[b].size - nodes[a].size);
    const sec = (t, l) => l.length ? `<h2>${t}</h2><div class="links">${l.map(chip).join('')}</div>` : '';
    $('panel').innerHTML = `<button class="x" data-close aria-label="Close">×</button><div class="area" style="--c:${c.color}"><i class="dot"></i>${esc(c.name)}</div><h1>${tex(n.name)}</h1><div class="msc">${n.parent ? `${KIND[n.kind][0]} in <a data-n="${n.par}" href="#${n.parent}">${esc(nodes[n.par].name)}</a>` : 'MSC ' + esc(n.msc)}</div>
<p class="text">${linked(n)}</p><div class="acts"><button data-path="a">Path from here</button><button data-path="b">Path to here</button></div>
${n.thm.length ? `<h2>Key results</h2><ul class="thm">${n.thm.map(t => `<li>${tex(t)}</li>`).join('')}</ul>` : ''}${n.lean.length ? `<h2>In Mathlib</h2><ul class="lean">${n.lean.map(([l, u]) => `<li><a target="_blank" rel="noopener" href="https://leanprover-community.github.io/mathlib4_docs/${esc(u)}#${encodeURIComponent(l)}">${esc(l)}</a></li>`).join('')}</ul>` : ''}${sec('Needs', n.needs)}${n.sub.length ? `<h2>Definitions and milestones, in learning order</h2><ol class="steps">${n.sub.map(j => `<li><button data-n="${j}" style="--c:${c.color}"><i class="dot k${nodes[j].kind}"></i><span>${esc(plain(nodes[j].name))}</span>${nodes[j].lean.length ? '<small>Mathlib</small>' : ''}</button></li>`).join('')}</ol>` : ''}${sec('Used for', n.used)}${sec('Builds on', n.pre)}${sec('Leads to', bySize(n.next))}
${br.length ? `<h2>Connections</h2><ul class="br">${br.map(([j, e]) => `<li><button data-n="${j}" style="--c:${clusters[nodes[j].c].color}"><i class="dot"></i><b>${esc(nodes[j].name)}</b></button>${e.l ? `<small>${conn(e)}</small>` : ''}</li>`).join('')}</ul>` : ''}${sec('Nearby', bySize(loc.map(x => x[0])))}${sec('See also', bySize(see))}${n.read.length ? `<h2>Standard references</h2><ul class="thm">${n.read.map(r => `<li>${tex(r)}</li>`).join('')}</ul>` : ''}${n.parent ? sec('In the same field', nodes[n.par].sub.filter(j => j !== i && !see.includes(j) && !n.needs.includes(j) && !n.used.includes(j))) : ''}`;
    $('panel').scrollTop = 0;
    if (!keep) flyTo(n.v, n.parent ? 95 : 150);
    local.build(i);
  }
  restyle();
}
$('panel').addEventListener('click', e => { const b = e.target.closest('button,a'); if (!b) return; if (b.tagName === 'A') e.preventDefault(); if (b.dataset.n) select(+b.dataset.n); else if ('close' in b.dataset) select(-1); else if (b.dataset.path) { openPath(true); $(b.dataset.path === 'a' ? 'pA' : 'pB').value = nodes[sel].name; runPath(); $(b.dataset.path === 'a' ? 'pB' : 'pA').focus(); } });
$('panel').addEventListener('pointerover', e => { const b = e.target.closest('[data-n]'); setHov(b ? +b.dataset.n : -1); }); $('panel').addEventListener('pointerleave', () => setHov(-1));

// a connection with the entry it goes through: linked inside the label if it is named there, otherwise added
const conn = e => { let h = esc(e.l); const rest = []; for (const v of e.via || []) { const nm = plain(nodes[v].name), at = e.l.toLowerCase().indexOf(nm.toLowerCase()), a = t => `<a data-n="${v}" href="#${nodes[v].id}">${esc(t)}</a>`; if (at >= 0 && !h.includes('<a')) h = esc(e.l.slice(0, at)) + a(e.l.slice(at, at + nm.length)) + esc(e.l.slice(at + nm.length)); else rest.push(a(nm)); } return h + (rest.length ? ` (via ${rest.join(', ')})` : ''); };
// ---------- local graph
const local = (() => {
  const c = $('lg'), g = c.getContext('2d'); let P = [], E = [], root = -1, depth = 1, heat = 0, h = -1, w = 0, ht = 0, tf = { s: 1, x: 0, y: 0 };
  function build(i) {
    root = i; const d = new Map([[i, 0]]); let fr = [i];
    for (let q = 1; q <= depth; q++) { const nx = []; for (const a of fr) for (const [b] of nodes[a].adj) if (!d.has(b)) { d.set(b, q); nx.push(b); } fr = nx; }
    P = [...d].map(([n, q], k) => ({ n, q, x: q * 60 * Math.cos(k * 2.4), y: q * 60 * Math.sin(k * 2.4), vx: 0, vy: 0 })); const ix = new Map(P.map((p, k) => [p.n, k]));
    E = edges.filter(e => ix.has(e.a) && ix.has(e.b) && (depth === 1 || d.get(e.a) < 2 || d.get(e.b) < 2)).map(e => [ix.get(e.a), ix.get(e.b), e]); heat = 1; for (let k = 0; k < 120; k++) step(); draw();
  }
  function step() {
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d = dx * dx + dy * dy + 9, f = 420 / d / Math.sqrt(d) * 2 * heat; a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f; }
    for (const [i, j] of E) { const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, r = Math.hypot(dx, dy) || 1, f = .05 * (r - 48) / r * heat; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f; }
    for (const p of P) { if (p.q === 0) { p.x = p.y = p.vx = p.vy = 0; continue; } p.vx -= p.x * .006 * heat; p.vy -= p.y * .006 * heat; p.vx *= .6; p.vy *= .6; p.x += p.vx; p.y += p.vy; } heat *= .985;
  }
  function draw() {
    const dpr = Math.min(devicePixelRatio, 2); w = c.clientWidth; ht = c.clientHeight; if (!w) return; if (c.width !== w * dpr || c.height !== ht * dpr) { c.width = w * dpr; c.height = ht * dpr; }
    const xs = P.map(p => p.x), ys = P.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    tf.s = Math.min(1.6, (w - 60) / (x1 - x0 + 1), (ht - 40) / (y1 - y0 + 1)); tf.x = w / 2 - tf.s * (x0 + x1) / 2; tf.y = ht / 2 - tf.s * (y0 + y1) / 2;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, ht); const X = p => p.x * tf.s + tf.x, Y = p => p.y * tf.s + tf.y;
    for (const [i, j, e] of E) { const on = h >= 0 ? P[i].n === h || P[j].n === h : P[i].q === 0 || P[j].q === 0; g.globalAlpha = on ? .8 : .22; g.strokeStyle = '#8b92a0'; g.setLineDash(e.t === 'bridge' ? [3, 3] : []); g.beginPath(); g.moveTo(X(P[i]), Y(P[i])); g.lineTo(X(P[j]), Y(P[j])); g.stroke(); }
    g.setLineDash([]); g.globalAlpha = 1; for (const p of P) { g.fillStyle = clusters[nodes[p.n].c].color; g.beginPath(); { const r = p.q === 0 ? 7 : p.q === 1 ? 4.5 : 3, k = nodes[p.n].kind, x = X(p), y = Y(p); if (k === 2) { g.moveTo(x, y - r * 1.3); g.lineTo(x + r * 1.3, y); g.lineTo(x, y + r * 1.3); g.lineTo(x - r * 1.3, y); g.closePath(); } else if (k === 4) g.rect(x - r, y - r, 2 * r, 2 * r); else { g.arc(x, y, r, 0, 7); if (k === 3) g.arc(x, y, r * .5, 0, 7, true); } } g.fill(); if (p.n === h || p.q === 0) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.lineWidth = 1; } }
    g.font = `13px ${F}`; g.textAlign = 'center'; const bx = []; g.strokeStyle = '#181b21';
    for (const p of [...P].sort((a, b) => (b.n === h) - (a.n === h) || a.q - b.q || nodes[b.n].size - nodes[a.n].size)) { if (p.q > 1 && p.n !== h) break; const s = plain(nodes[p.n].name), tw = g.measureText(s).width, x = Math.max(tw / 2 + 3, Math.min(w - tw / 2 - 3, X(p))), y = Y(p) + 16; if (bx.some(b => Math.abs(b[0] - x) < (b[2] + tw) / 2 + 3 && Math.abs(b[1] - y) < 13)) continue; bx.push([x, y, tw]); g.lineWidth = 3; g.strokeText(s, x, y); g.fillStyle = p.n === h || p.q === 0 ? '#fff' : '#b9bcc4'; g.fillText(s, x, y); g.lineWidth = 1; }
  }
  const at = e => { const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let b = -1, s = 14; for (const p of P) { const d = Math.hypot(p.x * tf.s + tf.x - x, p.y * tf.s + tf.y - y); if (d < s) { s = d; b = p.n; } } return b; };
  c.addEventListener('pointermove', e => { const n = at(e); if (n !== h) { h = n; draw(); setHov(n === root ? -1 : n); } }); c.addEventListener('pointerleave', () => { h = -1; draw(); setHov(-1); }); c.addEventListener('click', e => { const n = at(e); if (n >= 0 && n !== root) { h = -1; select(n); } });
  $('local').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { depth = +b.dataset.d; $('local').querySelectorAll('[data-d]').forEach(o => o.setAttribute('aria-pressed', o === b)); build(root); });
  const ro = new ResizeObserver(() => { if (root >= 0) draw(); }); ro.observe(c);
  return { build };
})();

// ---------- path finder: fewest steps, preferring named links on ties
const names = new Map(nodes.map(n => [n.name.toLowerCase(), n.i]));
$('fields').innerHTML = nodes.map(n => `<option value="${esc(n.name)}">`).join('');
// Between two fields: named links are cheap, and a stop costs extra if the fields on its two sides have little in common.
// `used` makes links of earlier answers expensive, which gives "another path".
const isF = nodes.map(n => !n.parent), fadj = nodes.map((n, i) => isF[i] ? n.adj.filter(([j, e]) => isF[j] && e.t !== 'ref') : []), fnb = fadj.map(l => new Set(l.map(x => x[0])));
const turn = (a, x, b) => { if (fnb[a].has(b)) return 0; let s = 0; for (const v of fnb[a]) if (v !== x && fnb[b].has(v)) s++; return (nodes[a].c === nodes[b].c ? .25 : .7) / (1 + s); };
function heap() { const h = []; return { get size() { return h.length; }, push(x) { let i = h.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (h[p][0] <= x[0]) break; h[i] = h[p]; i = p; } h[i] = x; }, pop() { const r = h[0], x = h.pop(); if (h.length) { let i = 0; while (true) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++; if (h[c][0] >= x[0]) break; h[i] = h[c]; i = c; } h[i] = x; } return r; } }; }
function shortest(a, b, used) {
  const both = isF[a] && isF[b], cost = e => (both ? e.l ? 1 : e.t === 'near' ? 1.45 : 1.7 : e.t === 'pre' ? 1.15 : e.t === 'ref' || e.t === 'part' || e.t === 'need' ? 1.1 : e.l ? 1 : 1.05) + (used.get(e.k) || 0);
  // a state is a link walked in one direction, so that the price of a turn can depend on where one came from
  const D = new Map(), from = new Map(), Q = heap(), key = (u, v) => u * 8192 + v, push = (c, u, v, e, p) => { const k = both ? key(u, v) : v; if (c < (D.get(k) ?? 1e9) - 1e-9) { D.set(k, c); from.set(k, [p, e, u, v]); Q.push([c, u, v]); } };
  const out = v => both ? fadj[v] : nodes[v].adj; for (const [v, e] of out(a)) push(cost(e), a, v, e, null);
  while (Q.size) {
    const [c, u, v] = Q.pop(), k = both ? key(u, v) : v; if (c > D.get(k) + 1e-9) continue;
    if (v === b) { const P = [], E = []; let q = k; while (q !== null) { const [p, e, , w] = from.get(q); P.unshift(w); E.unshift(e); q = p; } return { nodes: [a, ...P], edges: E }; }
    for (const [z, e] of out(v)) if (z !== u && z !== a) push(c + cost(e) + (both ? turn(u, v, z) : 0), v, z, e, k);
  }
  return null;
}
let pathUsed = new Map(), pathKey = '';
function openPath(v) { $('path').hidden = !v; $('bPath').setAttribute('aria-expanded', v); document.body.classList.toggle('path', v); if (!v) { path = null; restyle(); } }
function runPath() {
  const A = names.get($('pA').value.trim().toLowerCase()), B = names.get($('pB').value.trim().toLowerCase()); path = null; const o = $('pOut'); o.innerHTML = ''; $('pMore').hidden = true;
  if (A !== undefined && B !== undefined && A !== B) {
    if (pathKey !== A + ',' + B) { pathKey = A + ',' + B; pathUsed = new Map(); }
    path = shortest(A, B, pathUsed); $('pMore').hidden = !path;
    if (!path) o.textContent = 'No chain of links joins these two fields.';
    else {
      const rel = (e, a, b) => (e.l ? conn(e) : '') || esc( (e.t === 'part' ? (nodes[a].par === b ? 'belongs to' : 'contains') : e.t === 'need' ? (nodes[b].needs.includes(a) ? 'is needed for' : 'needs') : e.t === 'ref' ? 'related' : '') || (nodes[b].pre.includes(a) ? 'is a prerequisite for' : nodes[a].pre.includes(b) ? 'builds on' : 'closely related'));
      o.innerHTML = path.nodes.map((n, k) => `<li><button class="f" data-n="${n}" style="--c:${clusters[nodes[n].c].color}"><i class="dot"></i>${esc(nodes[n].name)}</button>${path.edges[k] ? `<span class="e">${rel(path.edges[k], n, path.nodes[k + 1])}</span>` : ''}</li>`).join('');
      if (sel >= 0) select(-1);
      const c = path.nodes.reduce((s, n) => s.add(nodes[n].v), new THREE.Vector3()).divideScalar(path.nodes.length), r = Math.max(45, ...path.nodes.map(n => nodes[n].v.distanceTo(c)));
      // look at the path broadside, so its steps are spread out on screen
      const ab = nodes[B].v.clone().sub(nodes[A].v).normalize(), d = cam.position.clone().sub(ctl.target).normalize(); d.addScaledVector(ab, -d.dot(ab)); if (d.lengthSq() < .05) d.set(0, 0, 1);
      flyTo(c, fitDist(r * (W > 1100 ? 1.2 : 1.08)), d);
    }
  }
  restyle();
}
$('bPath').onclick = () => { const v = $('path').hidden; openPath(v); if (v) { if (sel >= 0) $('pA').value = nodes[sel].name; runPath(); $(sel >= 0 ? 'pB' : 'pA').focus(); } };
$('pMore').onclick = () => { if (!path) return; path.edges.forEach(e => pathUsed.set(e.k, (pathUsed.get(e.k) || 0) + 1)); runPath(); };
$('pX').onclick = () => openPath(false); $('pSwap').onclick = () => { [$('pA').value, $('pB').value] = [$('pB').value, $('pA').value]; runPath(); };
for (const id of ['pA', 'pB']) { $(id).addEventListener('input', runPath); $(id).addEventListener('focus', e => e.target.select()); }
$('pOut').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { e.preventDefault(); select(+b.dataset.n); } });

// ---------- search
const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[–—-]/g, ' ');
const idx = nodes.map(n => ({ n: fold(n.name), t: n.thm.map(t => [fold(plain(t)), t]), x: fold(plain(n.text)) }));
let hits = [], cur = 0;
function search() {
  const q = fold($('q').value.trim()); hits = []; cur = 0;
  if (q) { idx.forEach((d, i) => { let s = 0, why = ''; const p = d.n.indexOf(q); if (p === 0) s = 100; else if (p > 0) s = d.n[p - 1] === ' ' ? 80 : 40; else { const t = d.t.find(t => t[0].includes(q)); if (t) { s = 60; why = t[1]; } else if (d.x.includes(q)) { s = 10; why = 'mentioned in the text'; } } if (s) hits.push([s + nodes[i].size * 2 + (d.n === q ? 30 : 0), i, why || (nodes[i].kind ? KIND[nodes[i].kind][0] + ' in ' + nodes[nodes[i].par].name : '')]); }); hits.sort((a, b) => b[0] - a[0]); hits = hits.slice(0, 12); }
  $('hits').hidden = !q; $('hits').innerHTML = hits.map(([, i, w], k) => `<li data-n="${i}" class="${k === cur ? 'on' : ''}" style="--c:${clusters[nodes[i].c].color}"><i class="dot"></i><span>${esc(nodes[i].name)}${w ? `<small>${tex(w)}</small>` : ''}</span></li>`).join('') || '<li>Nothing found</li>';
}
$('q').addEventListener('input', search); const closeQ = () => { $('hits').hidden = true; $('q').value = ''; $('q').blur(); };
$('q').addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!hits.length) return; cur = (cur + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; [...$('hits').children].forEach((l, k) => { l.classList.toggle('on', k === cur); if (k === cur) l.scrollIntoView({ block: 'nearest' }); }); } else if (e.key === 'Enter' && hits[cur]) { openPath(false); select(hits[cur][1]); closeQ(); } });
$('hits').addEventListener('pointerdown', e => { const l = e.target.closest('[data-n]'); if (l) { e.preventDefault(); openPath(false); select(+l.dataset.n); closeQ(); } });
$('q').addEventListener('blur', () => { $('hits').hidden = true; });
addEventListener('keydown', e => { const typing = e.target.matches('input'); if (e.key === '/' && !typing) { e.preventDefault(); $('q').focus(); $('q').select(); } if (e.key === 'Escape') { if (typing) { closeQ(); e.target.blur(); } else if (path || !$('path').hidden) openPath(false); else if (sel >= 0) select(-1); else { selC = -1; restyle(); home(); } } });

$('legend').innerHTML = clusters.map((c, k) => `<button data-c="${k}" style="--c:${c.color}"><i class="dot"></i>${esc(c.name)}</button>`).join('');
$('legend').addEventListener('pointerover', e => { const b = e.target.closest('[data-c]'); if (b) { hovC = +b.dataset.c; restyle(); } }); $('legend').addEventListener('pointerleave', () => { hovC = -1; restyle(); }); $('legend').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) goCluster(+b.dataset.c); });
$('key').innerHTML = [1, 2, 4, 3].map(k => `<button data-k="${k}" aria-pressed="true"><i class="dot k${k}"></i>${KIND[k][1]}</button>`).join('') + '<button data-lean aria-pressed="false">Only in Mathlib</button>';
$('key').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('lean' in b.dataset) { onlyLean = !onlyLean; b.setAttribute('aria-pressed', onlyLean); restyle(); return; } const k = +b.dataset.k, off = !HIDE.has(k); off ? HIDE.add(k) : HIDE.delete(k); b.setAttribute('aria-pressed', !off); restyle(); });
$('bHome').onclick = () => { openPath(false); selC = -1; select(-1); home(); };
$('bBridges').onclick = () => { showBridges = !showBridges; $('bBridges').setAttribute('aria-pressed', showBridges); restyle(); };
const fromHash = () => { const i = byId.get(decodeURIComponent(location.hash.slice(1))); if (i !== undefined && i !== sel) select(i); }; addEventListener('hashchange', fromHash);

resize(); { const d = fitDist(R * .92); cam.position.copy(new THREE.Vector3(.25, .3, 1).normalize().multiplyScalar(d)); }
restyle(); fromHash(); document.fonts.ready.then(() => { widths.clear(); sprites.clear(); dirty = relayout = true; }); document.fonts.load(`600 16px ${F}`).then(() => { widths.clear(); sprites.clear(); dirty = relayout = true; }); requestAnimationFrame(frame);
window.mathmap = { select: id => select(byId.get(id)), path: (a, b) => { openPath(true); $('pA').value = nodes[byId.get(a)].name; $('pB').value = nodes[byId.get(b)].name; runPath(); return path && path.nodes.map(n => nodes[n].id); }, home, cluster: goCluster };
