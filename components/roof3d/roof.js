// Roofing parts for the 3D scenes: slopes, shingle courses, clay tiles, hip and ridge caps, hip and gable roofs, the drone, trees, rain.
// A slope is a group whose x runs along the eave and whose -z runs up the roof, so everything on it is laid flat: outlines are [along, up] pairs.
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, LineSegments, Matrix4, Mesh, MeshBasicMaterial,
  Plane, PlaneGeometry, ShaderMaterial, ShadowMaterial, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { BRASS, BRONZE, Surface, block, bulb, clamp, cut, foliage, glow, outBack, plain, prism, rect, seeded, smooth, surfaceMaterial } from './kit';

export const SHINGLE = ['#4b5058', '#3d4249', '#5b616a', '#464a52', '#55524f'];
export const CLAY = ['#b9623c', '#a4532f', '#cb7b50', '#93472a', '#c06c46', '#d08f66'];
export const GOLD = '#e8b84f';

export function slope(x, y, z, turn, pitch) {
  const g = new Group(); g.rotation.order = 'YXZ'; g.position.set(x, y, z); g.rotation.set(pitch, turn, 0); return g;
}
const flip = (o) => o.map(([u, v]) => [u, -v]);
const tidy = (o) => o.filter((p, i) => { const q = o[(i + 1) % o.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.002; });
const turnOf = (p) => Math.sign(p.reduce((s, [x, z], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * z; }, 0));
// Keeps the part of a piece inside a convex outline
export function trim(poly, out) {
  const s = turnOf(out); let p = poly;
  for (let i = 0; i < out.length && p.length > 2; i += 1) { const a = out[i], b = out[(i + 1) % out.length]; p = cut(p, a, [(b[1] - a[1]) * s, -(b[0] - a[0]) * s]); }
  return p;
}
const spread = (o) => [Math.min(...o.map((p) => p[0])), Math.max(...o.map((p) => p[0])), Math.max(...o.map((p) => p[1]))];
const settle = (f) => { for (const i of f.items) { i.hy = i.lift0 ?? 0; i.y = i.hy; i.hrx = i.tip ?? 0; i.rx = i.hrx; i.base = i.now.clone(); } f.flush(); return f; };

/* Laminated asphalt shingles: courses of uneven tabs, each lying over the one below */
export function shingles(kit, outline, { expo = 0.062, wide = 0.1, thick = 0.007, colors = SHINGLE, seed = 3, scale = 1.6, over = 0.02, material } = {}) {
  const r = seeded(seed), out = flip(tidy(outline)), [u0, u1, v1] = spread(outline); const list = []; const depth = expo * 1.8;
  for (let row = 0; row * expo < v1; row += 1) {
    const v = row * expo - (row ? 0 : over);
    for (let u = u0 - r() * wide; u < u1; ) {
      const w = wide * (0.55 + r() * 0.95); let p = rect(u, -(v + depth), w, depth);
      p = row ? trim(p, out) : trim(p, [...out.slice(0)].map(([a, b]) => [a, b === 0 ? over : b]));
      if (p.length > 2) list.push({ poly: p, color: colors[Math.floor(r() * colors.length)], lift0: thick * 1.5 + (r() > 0.55 ? thick * 0.7 : 0), tip: -thick / depth, row, u: u + w / 2, v, min: 0.00002 });
      u += w;
    }
  }
  return settle(new Surface(list, material ?? surfaceMaterial(kit, 'shingle', '#fff', { scale, bump: 1.1 }), { h: thick, bevel: thick * 0.22, gap: 0.0012, seed, shade: 0.55 }));
}

/* An S-shaped clay tile: the barrel and the pan beside it in one piece */
function sTile(w, l, h, scale, n = 14) {
  const pos = [], nor = [], uv = [], col = []; const th = Math.min(0.014, h * 0.28);
  const at = (t) => { const x = (t - 0.5) * w; return t < 0.62 ? [x, h * Math.sin(Math.PI * (t / 0.62)) ** 0.82] : [x, -h * 0.16 * Math.sin(Math.PI * ((t - 0.62) / 0.38))]; };
  const put = (p, m, k, u, v) => { pos.push(...p); nor.push(...m); col.push(k, k, k); uv.push(u * scale, v * scale); };
  for (let i = 0; i < n; i += 1) {
    const a = at(i / n), b = at((i + 1) / n); const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); const m = [-dy / L, dx / L, 0];
    const ma = i && Math.abs(i / n - 0.62) > 0.05 ? m : m; const ka = 0.62 + 0.42 * clamp(a[1] / h), kb = 0.62 + 0.42 * clamp(b[1] / h);
    for (const [q, z, k] of [[a, -l / 2, ka * 0.7], [a, l / 2, ka], [b, l / 2, kb], [a, -l / 2, ka * 0.7], [b, l / 2, kb], [b, -l / 2, kb * 0.7]]) put([q[0], q[1], z], ma, k, q[0] + q[1], z);
    for (const [q, d, k] of [[a, 0, 0.95], [a, th, 0.5], [b, th, 0.5], [a, 0, 0.95], [b, th, 0.5], [b, 0, 0.95]]) put([q[0], q[1] - d, l / 2], [0, 0, 1], k, q[0], q[1]);
  }
  const g = new BufferGeometry();
  for (const [name, a, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(name, new BufferAttribute(new Float32Array(a), k));
  return g;
}
export function tiles(kit, outline, { expo = 0.1, wide = 0.085, high = 0.024, colors = CLAY, seed = 5, scale = 1.4, planes, material, lap = 1.25, n, make = sTile, stagger = 0 } = {}) {
  const r = seeded(seed), out = flip(tidy(outline)), [u0, u1, v1] = spread(outline); const list = []; const len = expo * lap; const g = make(wide * 1.03, len, high, scale, n);
  const cols = Math.ceil((u1 - u0) / wide);
  for (let row = 0; row * expo < v1; row += 1) for (let c = 0; c < cols + (stagger ? 1 : 0); c += 1) {
    const u = u0 + (c + 0.5 - (row % 2) * stagger) * wide, v = row * expo - expo * 0.12; const p = rect(u - wide / 2, -(v + expo), wide, expo * 0.98);
    if (trim(p, out).length < 3) continue;
    list.push({ poly: rect(u - wide / 2, -(v + len), wide, len), geometry: g, color: colors[Math.floor(r() * r() * colors.length * 1.4) % colors.length], lift0: high * 0.22, tip: -(high * 0.3) / len, row, u, v });
  }
  const m = material ?? surfaceMaterial(kit, 'clay', '#fff', { scale: 1, bump: 1, side: DoubleSide }); if (planes?.length) m.clippingPlanes = planes;
  return settle(new Surface(list, m, { h: high, seed }));
}
// Upright planes along the sloping edges of an outline, so tiles end on the hip
export function hipPlanes(group, outline) {
  group.updateMatrixWorld(true); const o = tidy(outline); const c = new Vector3(o.reduce((s, p) => s + p[0], 0) / o.length, 0, -o.reduce((s, p) => s + p[1], 0) / o.length).applyMatrix4(group.matrixWorld);
  return o.map((a, i) => [a, o[(i + 1) % o.length]]).filter(([a, b]) => Math.abs(a[1] - b[1]) > 0.01).map(([a, b]) => {
    const A = new Vector3(a[0], 0, -a[1]).applyMatrix4(group.matrixWorld), B = new Vector3(b[0], 0, -b[1]).applyMatrix4(group.matrixWorld);
    const m = new Vector3(B.z - A.z, 0, A.x - B.x).normalize(); if (m.dot(c.clone().sub(A)) < 0) m.negate();
    return new Plane().setFromNormalAndCoplanarPoint(m, A);
  });
}

/* Caps along a hip or ridge, laid from its low end */
function capGeometry(kind, len, r, drop) {
  const pos = [], nor = [], uv = [], col = []; const put = (p, m, k) => { pos.push(...p); nor.push(...m); col.push(k, k, k); uv.push(p[0] * 2.2, (p[1] + p[2]) * 2.2); };
  const arc = kind === 'tile' ? Array.from({ length: 11 }, (_, i) => { const a = (Math.PI * i) / 10; return [Math.cos(a), Math.sin(a) * 0.9]; }) : [[1, -drop], [0.06, 0.02], [-0.06, 0.02], [-1, -drop]];
  for (let i = 0; i < arc.length - 1; i += 1) {
    const [a, b] = [arc[i], arc[i + 1]]; const dz = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dz, dy); const m = [0, -dz / L, dy / L]; const lo = 1, hi = kind === 'tile' ? 0.84 : 1; const h = r * (kind === 'tile' ? 0.24 : 0.12);
    const P = (q, end) => [end ? len / 2 : -len / 2, q[1] * r * (end ? hi : lo) + (end ? 0 : h), q[0] * r * (end ? hi : lo)];
    for (const [q, e] of [[a, 0], [a, 1], [b, 1], [a, 0], [b, 1], [b, 0]]) put(P(q, e), m, e ? 0.75 : 1); // facing out, or the light comes from below
    const t = r * 0.16; const A = P(a, 0), B = P(b, 0); for (const p of [A, [A[0], A[1] - t, A[2]], [B[0], B[1] - t, B[2]], A, [B[0], B[1] - t, B[2]], B]) put(p, [-1, 0, 0], 0.55);
  }
  const g = new BufferGeometry(); for (const [name, a, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(name, new BufferAttribute(new Float32Array(a), k)); return g;
}
export function caps(kit, A, B, kind, { step = 0.08, r = 0.034, drop = 0.6, colors, seed = 7 } = {}) {
  if (A.y > B.y + 1e-4) [A, B] = [B, A];
  const dir = B.clone().sub(A), L = dir.length(); dir.normalize(); const side = new Vector3().crossVectors(dir, new Vector3(0, 1, 0)).normalize(), up = new Vector3().crossVectors(side, dir);
  const n = Math.max(1, Math.round(L / step)), s = L / n, len = s * 1.28, rnd = seeded(seed), pal = colors ?? (kind === 'tile' ? CLAY : SHINGLE); const g = capGeometry(kind, len, r, drop);
  const list = Array.from({ length: n }, (_, i) => ({ poly: rect(i * s - len * 0.1, -r, len, r * 2), geometry: g, color: pal[Math.floor(rnd() * pal.length)], lift0: r * 0.12, row: i, cap: true }));
  const f = new Surface(list, surfaceMaterial(kit, kind === 'tile' ? 'clay' : 'shingle', '#fff', { scale: 1, side: DoubleSide }), { h: r, seed }); settle(f);
  f.applyMatrix4(new Matrix4().makeBasis(dir, up, side).setPosition(A)); return f;
}

/* A strip of light between two points */
export function beamLine(A, B, material, t = 0.012) {
  const m = new Mesh(new BoxGeometry(1, t, t), material); const d = B.clone().sub(A); m.scale.x = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), d.normalize()); return m;
}
export const light = (color = GOLD, opacity = 1) => new MeshBasicMaterial({ color: new Color(color), transparent: true, opacity });

/* A hip or gable roof over a rectangle; y is the eave. Layers: the wood deck, then one skin of shingles or tiles (or both, to change between) */
export function pitchedRoof(kit, { x0, x1, z0, z1, y, pitch = 0.42, gable = false, kinds = ['shingle'], colors, seed = 1, expo, wide, trimmed = true, cap = 0.034, fascia = '#23272d', wall }) {
  const W = x1 - x0, D = z1 - z0, long = W >= D, r = Math.min(W, D) / 2, t = Math.tan(pitch), c = Math.cos(pitch), H = y + r * t; const group = new Group();
  const i = gable ? 0 : r; const sides = [];
  const add = (x, z, turn, L, inset) => sides.push({ g: slope(x, y, z, turn, pitch), o: tidy([[0, 0], [L, 0], [L - inset, r / c], [inset, r / c]]) });
  if (long || !gable) { add(x0, z1, 0, W, long ? i : r); add(x1, z0, Math.PI, W, long ? i : r); }
  if (!long || !gable) { add(x1, z1, Math.PI / 2, D, long ? r : i); add(x0, z0, -Math.PI / 2, D, long ? r : i); }
  const V = (a, b, d) => new Vector3(a, b, d); const [cx, cz] = [(x0 + x1) / 2, (z0 + z1) / 2];
  const [R0, R1] = long ? [V(x0 + i, H, cz), V(x1 - i, H, cz)] : [V(cx, H, z0 + i), V(cx, H, z1 - i)];
  const lines = [[R0, R1]]; if (!gable) lines.push([V(x0, y, z1), long ? R0 : R1], [V(x0, y, z0), R0], [V(x1, y, z1), R1], [V(x1, y, z0), long ? R1 : R0]);
  const eave = [[V(x0, y, z1), V(x1, y, z1)], [V(x1, y, z1), V(x1, y, z0)], [V(x1, y, z0), V(x0, y, z0)], [V(x0, y, z0), V(x0, y, z1)]];
  const deckM = surfaceMaterial(kit, 'ply', '#a87c4a', { scale: 0.9 }); const skins = {}; const slopes = [];
  sides.forEach((s, n) => {
    const d = new Mesh(prism(flip(s.o), { h: 0.02, bevel: 0.001, scale: 0.9, shade: 0.8 }), deckM); d.position.y = 0.001; d.castShadow = d.receiveShadow = true; s.g.add(d); s.deck = d; group.add(s.g); slopes.push(s);
    for (const k of kinds) { const f = k === 'tile' ? tiles(kit, s.o, { seed: seed + n, planes: gable ? null : hipPlanes(s.g, s.o), colors, ...(expo && { expo }), ...(wide && { wide }) }) : shingles(kit, s.o, { seed: seed + n, colors, ...(expo && { expo }), ...(wide && { wide }) }); f.items.forEach((q) => { q.d = (q.v * c) / r; }); s.g.add(f); (skins[k] ??= []).push(f); }
  });
  for (const k of kinds) lines.forEach(([A, B], n) => { const f = caps(kit, A.clone(), B.clone(), k, { r: k === 'tile' ? cap : cap * 0.92, step: cap * 2.3, colors, seed: seed + 20 + n, drop: Math.min(0.75, t) }); f.items.forEach((q) => { q.d = n ? 0.15 + (0.85 * q.row) / f.items.length : 1.02; }); group.add(f); skins[k].push(f); });
  if (trimmed) {
    const m = plain(fascia, 0.5, 0.35); const e = 0.028; for (const [A, B] of gable ? (long ? [eave[0], eave[2]] : [eave[1], eave[3]]) : eave) { const g = beamLine(A.clone().setY(y - 0.016), B.clone().setY(y - 0.016), m, e); g.castShadow = true; group.add(g); }
    if (gable) for (const end of long ? [x0, x1] : [z0, z1]) for (const s of [-1, 1]) { const p = (q, h) => (long ? V(end, h, cz + s * q) : V(cx + s * q, h, end)); const g = beamLine(p(r, y - 0.012), p(0, H - 0.012), m, e); g.castShadow = true; group.add(g); }
  }
  if (gable && wall) for (const [end, s] of long ? [[x0 + wall.in, -1], [x1 - wall.in, 1]] : [[z0 + wall.in, -1], [z1 - wall.in, 1]]) {
    const w = r - wall.in, h = w * t; const g = new BufferGeometry(); const P = long ? [[end, y, cz - w], [end, y, cz + w], [end, y + h, cz]] : [[cx - w, y, end], [cx + w, y, end], [cx, y + h, end]]; const n = long ? [s, 0, 0] : [0, 0, s];
    g.setAttribute('position', new BufferAttribute(new Float32Array(P.flat()), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array([...n, ...n, ...n]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 0.5, 0.5]), 2)); g.setAttribute('color', new BufferAttribute(new Float32Array(9).fill(1), 3));
    const m = wall.material.clone(); m.side = DoubleSide; const tri = new Mesh(g, m); tri.receiveShadow = tri.castShadow = true; group.add(tri);
  }
  return { group, slopes, skins, lines, eave, H, r, pitch, centre: V(cx, H, cz) };
}

/* A skin comes on or off in a wave: every piece rises, turns a little and settles */
export class Skin {
  constructor(fields, { on = true, lift = 0.4, span = 1.1, dur = 0.55, spin = 0.9 } = {}) {
    Object.assign(this, { fields, on, lift, span, dur, spin, T: 99, busy: false }); if (!on) this.jump(false);
  }

  jump(on) { this.on = on; this.T = 99; this.pose(99); }

  set(on, wait = 0) { if (on === this.on) return; this.on = on; this.T = -wait; this.busy = true; }

  pose(T) {
    let left = false;
    for (const f of this.fields) {
      for (const i of f.items) {
        const k = clamp((T - (i.d ?? 0) * this.span - i.k * 0.12) / this.dur); if (k < 1) left = true;
        const e = this.on ? 1 - outBack(k) : k * k; const gone = this.on ? k <= 0 : k >= 1;
        i.y = i.hy + this.lift * e; i.rx = i.hrx + this.spin * e * (i.k - 0.35); i.rz = this.spin * e * (i.k - 0.5); i.s = gone ? 0.0001 : this.on ? smooth(0, 0.3, k) : 1 - smooth(0.55, 1, k);
      }
      f.visible = this.on || left; f.flush();
    }
    this.busy = left;
  }

  update(dt) { if (!this.busy) return false; this.T += dt; this.pose(this.T); return true; }

  // One warm tint for the whole skin, without touching each piece
  warm(k) { for (const f of this.fields) { f.material.emissive.set('#c98a22'); f.material.emissiveIntensity = k * 0.22; } }
}

/* ---------- The drone ---------- */
export function drone({ s = 1, beam = true } = {}) {
  const g = new Group(), body = new Group(); const shell = plain('#e9edf2', 0.32, 0.15), dark = plain('#1b2027', 0.45, 0.4); g.add(body);
  const hull = new Mesh(new SphereGeometry(0.075, 28, 18), shell); hull.scale.set(0.82, 0.46, 1.25); hull.castShadow = true; const belly = new Mesh(new SphereGeometry(0.066, 24, 14), dark); belly.scale.set(0.8, 0.42, 1.2); belly.position.y = -0.012;
  const band = new Mesh(new TorusGeometry(0.056, 0.0035, 8, 36), BRASS()); band.rotation.x = Math.PI / 2; band.scale.set(1, 1.5, 1); body.add(hull, belly, band);
  const cam = new Group(); const ball = new Mesh(new SphereGeometry(0.023, 18, 12), dark); const lens = new Mesh(new CylinderGeometry(0.012, 0.014, 0.012, 18), plain('#0a1420', 0.08, 0.9)); lens.position.y = -0.022; cam.add(ball, lens); cam.position.set(0, -0.045, 0.03); body.add(cam);
  const rotors = []; const blur = new MeshBasicMaterial({ color: '#dbe6f2', transparent: true, opacity: 0.13, side: DoubleSide, depthWrite: false });
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = a * 0.125, z = b * 0.115; const arm = beamLine(new Vector3(a * 0.03, 0.004, b * 0.045), new Vector3(x, 0.012, z), shell, 0.015); arm.castShadow = true; const pod = new Mesh(new CylinderGeometry(0.013, 0.016, 0.034, 16), dark); pod.position.set(x, 0.018, z);
    const spin = new Group(); for (const q of [0, Math.PI]) { const bl = new Mesh(new BoxGeometry(0.078, 0.0016, 0.009), dark); bl.position.x = 0.039; const h = new Group(); h.rotation.y = q; bl.rotation.x = 0.2; h.add(bl); spin.add(h); } const disc = new Mesh(new CylinderGeometry(0.08, 0.08, 0.001, 32), blur); spin.add(disc); spin.position.set(x, 0.038, z); rotors.push(spin); body.add(arm, pod, spin);
    const led = new Mesh(new SphereGeometry(0.005, 8, 6), bulb(b > 0 ? '#ff4d3d' : '#7dffb0', 3)); led.position.set(x, 0.002, z); body.add(led, glow(0.07, x, 0, z, b > 0 ? '#ff4d3d' : '#7dffb0', 0.55));
  }
  const cone = new Mesh(new ConeGeometry(1, 1, 48, 1, true), new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 1 } },
    vertexShader: 'varying float h;varying float a;void main(){h=position.y+.5;a=atan(position.x,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying float h;uniform float t;uniform float k;void main(){float r=.5+.5*sin(h*46.-t*5.);float a=(.1+.3*pow(h,2.)+.05*r*r)*k*smoothstep(0.,.12,h);gl_FragColor=vec4(1.,.78,.36,a);}' }));
  cone.visible = beam; g.add(cone); g.scale.setScalar(s);
  g.userData = { body, cone, cam, rotors, fly(t, dt) { rotors.forEach((q, i) => { q.rotation.y += dt * (i % 3 ? 38 : -38); }); body.position.y = Math.sin(t * 1.7) * 0.012; body.rotation.z = Math.sin(t * 1.1) * 0.035; body.rotation.x = Math.sin(t * 0.8) * 0.03; cone.material.uniforms.t.value = t; }, aim(h, r, k = 1) { const y = h / s; cone.scale.set(r / s, y, r / s); cone.position.y = -y / 2 - 0.06; cone.material.uniforms.k.value = k; } };
  return g;
}

/* Soft contact shadow on whatever color the page has */
export function floorShadow(w, d, y = 0, opacity = 0.34) { const m = new Mesh(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity })); m.position.y = y; m.receiveShadow = true; return m; }

export function trees(kit, list, { leaf = 0.04, density = 1500, seed = 6 } = {}) {
  const g = new Group(), clumps = [], bark = plain('#4b3a2b', 0.95), r = seeded(seed);
  for (const [x, z, h, s, y = 0] of list) {
    if (h) { const t = new Mesh(new CylinderGeometry(s * 0.05, s * 0.1, h, 8), bark); t.position.set(x, y + h / 2, z); t.castShadow = true; g.add(t); }
    for (let i = 0; i < (h ? 6 : 1); i += 1) { const a = i * 1.05 + x, d = i ? s * 0.55 : 0; clumps.push({ x: x + Math.cos(a) * d, y: y + h + (i % 3) * s * 0.32 + (h ? 0 : s * 0.7), z: z + Math.sin(a) * d, r: s * (h ? 0.62 + r() * 0.22 : 1), color: ['#5e7040', '#4f633a', '#70804a'][i % 3] }); }
  }
  g.add(foliage(clumps, { density: density * (kit.small ? 0.55 : 1), leaf, wide: 0.42, seed })); return g;
}

/* Rain as short streaks; `k` fades it. `dry(x, z)` gives the height under which no drop falls */
export function rain(count, [x0, x1], [z0, z1], top, { len = 0.13, speed = 4.2, wind = 0.1, dry } = {}) {
  const r = seeded(12), pos = [], seed = [], end = [];
  for (let i = 0; i < count; i += 1) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), s = r(), low = dry?.(x, z) ?? 0; for (const e of [0, 1]) { pos.push(x, low, z); seed.push(s); end.push(e); } }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('seed', new BufferAttribute(new Float32Array(seed), 1)); g.setAttribute('end', new BufferAttribute(new Float32Array(end), 1));
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 1 } },
    vertexShader: `attribute float seed;attribute float end;uniform float t;varying float a;void main(){vec3 p=position;float low=p.y;float h=${top.toFixed(2)}-mod(seed*37.+t*${speed.toFixed(2)}*(.85+.3*fract(seed*7.)),${top.toFixed(2)});p.y=h+end*${len.toFixed(3)};p.x+=(h+end*${len.toFixed(3)})*${wind.toFixed(3)};a=step(low,h)*(end*.8+.1);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: 'varying float a;uniform float k;void main(){gl_FragColor=vec4(.65,.8,1.,a*k*.46);}' });
  const l = new LineSegments(g, m); l.frustumCulled = false; l.userData.set = (t, k) => { m.uniforms.t.value = t; m.uniforms.k.value = k; l.visible = k > 0.01; }; return l;
}

/* A chimney with its metal flashing; returns the parts so a scene can light the flashing */
export function chimney(kit, x, y, z, { w = 0.24, d = 0.2, h = 0.5, pitch = 0 } = {}) {
  const g = new Group(); const brick = surfaceMaterial(kit, 'brick', '#84503f', { scale: 2.1 }); const metal = plain('#aeb8c2', 0.34, 0.85);
  const b = block(w, h, d, brick, 0, -0.16, 0, { bevel: 0.004 }); const top = block(w + 0.05, 0.035, d + 0.05, surfaceMaterial(kit, 'concrete', '#b7b2a8', { scale: 2 }), 0, h - 0.16, 0); const pot = new Mesh(new CylinderGeometry(w * 0.17, w * 0.2, 0.08, 18), plain('#8d4a34', 0.8)); pot.position.y = h - 0.085; pot.castShadow = true;
  const flash = new Group(); const m = 0.022; for (const [a, c, sx, sz] of [[0, d / 2 + 0.006, w + 0.03, 0.008], [0, -d / 2 - 0.006, w + 0.03, 0.008], [w / 2 + 0.006, 0, 0.008, d + 0.02], [-w / 2 - 0.006, 0, 0.008, d + 0.02]]) { const s = new Mesh(new BoxGeometry(sx, 0.07, sz), metal); s.position.set(a, -c * Math.tan(pitch) + m, c); if (sx < 0.02) s.rotation.x = pitch; s.castShadow = true; flash.add(s); }
  g.add(b, top, pot, flash); g.position.set(x, y, z); g.userData = { flash, metal }; return g;
}
export { BRONZE, block, surfaceMaterial };
