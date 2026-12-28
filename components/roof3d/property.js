// The community of the HOA & Multi-Family page, an architect's model of one property: four townhome buildings (A to D) round a ring road, a clubhouse with a
// clay tile roof and a pool, carports with a flat roof, parking and trees. community.js, collection.js and board.js each put it to work. About five metres to the unit.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, Group, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, Vector3 } from 'three';
import { BRASS, BRONZE, block, clamp, glow, grass, lamp, mix, plain, prism, rect, smooth, surfaceMaterial, windowPane } from './kit';
import { GOLD, beamLine, caps, light, pitchedRoof, shingles, trees } from './roof';
import { box, car, flatRoof, lampPost, tube } from './flat';
import { door, spanish, stucco } from './houses';

export const V = (x, y, z) => new Vector3(x, y, z);
export const FONT = '"Helvetica Neue", Arial, sans-serif', NAVY = '#0b2b4e';
export const paint = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
export const shown = (map, more = {}) => { const m = new MeshBasicMaterial({ map, side: DoubleSide, transparent: true, ...more }); m.userData.own = true; return m; };

/* Still objects of one material become one mesh, so a whole street is a few draws. Not for roof skins or anything that moves */
export function fuse(g) {
  g.updateMatrixWorld(true); const inv = new Matrix4().copy(g.matrixWorld).invert(), M = new Matrix4(), by = new Map(), keep = [];
  const key = (m) => (m.isMeshStandardMaterial && !m.map && !m.normalMap && !m.transparent ? [m.color.getHex(), m.roughness, m.metalness, m.emissive.getHex(), m.emissiveIntensity, m.side].join() : m.uuid);
  const walk = (o) => { if (o.isMesh && !o.isInstancedMesh && !o.items && !Array.isArray(o.material)) { const k = key(o.material); by.has(k) || by.set(k, []); by.get(k).push(o); } else if (o !== g && !o.isGroup) keep.push([o, M.multiplyMatrices(inv, o.matrixWorld).clone()]); [...o.children].forEach(walk); };
  walk(g); g.clear(); keep.forEach(([o, m]) => { o.clear(); m.decompose(o.position, o.quaternion, o.scale); g.add(o); });
  by.forEach((list) => {
    const parts = list.map((o) => { const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); q.applyMatrix4(M.multiplyMatrices(inv, o.matrixWorld)); return q; }), n = parts.reduce((s, q) => s + q.attributes.position.count, 0), out = new BufferGeometry();
    for (const [name, k] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = new Float32Array(n * k).fill(1); let i = 0; parts.forEach((q) => { const c = q.attributes.position.count * k; if (q.attributes[name]) a.set(q.attributes[name].array, i); i += c; }); out.setAttribute(name, new BufferAttribute(a, k)); }
    parts.forEach((q) => q.dispose()); const m = list[0].material, o = new Mesh(out, m); o.castShadow = !m.transparent && !m.isMeshBasicMaterial; o.receiveShadow = true; g.add(o);
  }); return g;
}

/* A second set of shingles for a roof, in its own colors */
export function coat(kit, roof, colors, seed, { expo, wide, cap }) {
  const c = Math.cos(roof.pitch), out = []; roof.slopes.forEach((s, n) => { const f = shingles(kit, s.o, { seed: seed + n, colors, expo, wide }); f.items.forEach((q) => { q.d = (q.v * c) / roof.r; }); s.g.add(f); out.push(f); });
  roof.lines.forEach(([A, B], n) => { const f = caps(kit, A.clone(), B.clone(), 'shingle', { r: cap * 0.92, step: cap * 2.3, colors, seed: seed + 20 + n, drop: Math.min(0.75, Math.tan(roof.pitch)) }); f.items.forEach((q) => { q.d = 1.02; }); roof.group.add(f); out.push(f); }); return out;
}

export const NEW = ['#56616f', '#465160', '#657182', '#4e5968', '#5a5f69'], WORN = ['#a39d92', '#8c877d', '#b5afa3', '#7d7a73', '#a8997f'], WALLS = ['#e6dccb', '#b9b7a4', '#d5c3a8'];
const H = 1.06, D = 0.98, W = 2.3, OUT = 0.13, P = 0.5, OPT = { expo: 0.076, wide: 0.14, cap: 0.042 };

/* Three homes under one roof. Its front looks to +z; `at(along, up)` is a point on the front slope, in the building's own space */
export function townhomes(kit, wins, { colors = NEW, seed = 2, fresh = false, flip = 0 } = {}) {
  const g = new Group(), s = new Group(), white = plain('#f2ece0', 0.7), dark = plain('#2c333b', 0.5, 0.3), sheet = plain('#dfe3e4', 0.5, 0.2), u = W / 3; g.add(s); const doors = ['#7a2f2a', '#27506f', '#5d6b45'];
  const win = (w, h, x, y, z, turn = 0, n = 0) => { const q = new Group(), p = new Mesh(new PlaneGeometry(w, h), wins[n % wins.length]); p.position.set(0, h / 2, 0.004); q.add(p); for (const k of [-0.5, 0, 0.5]) q.add(block(0.014, h + 0.02, 0.018, white, k * w, -0.01, 0.008)); for (const k of [0, 0.5, 1]) q.add(block(w + 0.02, 0.013, 0.018, white, 0, h * k - 0.007, 0.009)); q.add(block(w + 0.07, 0.022, 0.04, white, 0, -0.032, 0.014)); q.position.set(x, y, z); q.rotation.y = turn; s.add(q); };
  for (let i = 0; i < 3; i += 1) {
    const x = (i - 1) * u, mid = i === 1, z = D / 2 + (mid ? 0.1 : 0); s.add(box(x - u / 2, x + u / 2, 0, H, -D / 2, z, stucco(kit, WALLS[(i + flip) % 3]))); if (mid) for (let n = 0; n < 9; n += 1) s.add(box(x - u / 2 - 0.004, x + u / 2 + 0.004, 0.56 + n * 0.055, 0.606 + n * 0.055, z - 0.02, z + 0.008, plain('#8d9a94', 0.75), { bevel: 0.004 }));
    s.add(box(x - u / 2 - 0.006, x + u / 2 + 0.006, 0.515, 0.55, z - 0.03, z + 0.016, white), box(x - u / 2 - 0.004, x + u / 2 + 0.004, 0, 0.07, z - 0.03, z + 0.01, plain('#8b8376', 0.9)));
    const dx = x - 0.19, d = door(doors[(i + flip) % 3], 0.39); d.position.set(dx, 0.04, z + 0.008); s.add(d, box(dx - 0.17, dx + 0.17, -0.02, 0.035, z, z + 0.2, surfaceMaterial(kit, 'concrete', '#c2bbad', { scale: 0.8 }))); const c = block(0.36, 0.016, 0.19, dark, 0, 0, 0); c.position.set(dx, 0.5, z + 0.095); c.rotation.x = 0.2; s.add(c, block(0.03, 0.05, 0.03, plain('#ffe0a6', 0.3, 0, { emissive: '#ffc36b', emissiveIntensity: 2.4 }), dx + 0.16, 0.33, z + 0.02));
    win(0.27, 0.25, x + 0.17, 0.17, z + 0.01, 0, i + flip); win(0.2, 0.26, x - 0.19, 0.64, z + 0.014, 0, i + 2 + flip); win(0.2, 0.26, x + 0.17, 0.64, z + 0.014, 0, i + 1 + flip);
  }
  for (const e of [-1, 1]) { for (const z of [-0.22, 0.2]) { win(0.2, 0.26, e * (W / 2 + 0.004), 0.62, z, (e * Math.PI) / 2, z > 0 ? 1 : 3); win(0.2, 0.24, e * (W / 2 + 0.004), 0.16, z, (e * Math.PI) / 2, z > 0 ? 2 : 0); } s.add(block(0.012, 0.16, 0.14, dark, e * (W / 2 + 0.004), 1.16, 0)); }
  /* gutters and downspouts */
  const gz = D / 2 + OUT + 0.018, gy = H - 0.026; for (const [a, b] of [[-W / 2 - OUT, -u / 2 - 0.09], [u / 2 + 0.09, W / 2 + OUT]]) s.add(box(a, b, gy - 0.02, gy + 0.024, gz - 0.02, gz + 0.022, sheet)); for (const e of [-1, 1]) { const x = e * (W / 2 - 0.02); s.add(beamLine(V(x, gy - 0.01, gz), V(x, gy - 0.12, D / 2 + 0.02), sheet, 0.028), beamLine(V(x, gy - 0.11, D / 2 + 0.02), V(x, 0.05, D / 2 + 0.02), sheet, 0.028), beamLine(V(x, 0.05, D / 2 + 0.02), V(x, 0.02, D / 2 + 0.11), sheet, 0.028)); }
  const o = { gable: true, y: H, pitch: P, colors, ...OPT, wall: { in: OUT, material: stucco(kit, '#ece4d6') } }, main = pitchedRoof(kit, { x0: -W / 2 - OUT, x1: W / 2 + OUT, z0: -D / 2 - OUT, z1: D / 2 + OUT, seed, ...o }), porch = pitchedRoof(kit, { x0: -u / 2 - 0.09, x1: u / 2 + 0.09, z0: 0, z1: D / 2 + 0.24, seed: seed + 6, ...o, wall: { in: 0.1, material: plain('#8d9a94', 0.75) } }), roofs = [main, porch]; g.add(main.group, porch.group);
  /* vents on the back and front slope */
  for (const x of [-0.85, 0.86]) { const v = tube(0.026, 0.12, plain('#59626b', 0.5, 0.5), x, H + 0.44 * Math.sin(P) - 0.02, D / 2 + OUT - 0.44 * Math.cos(P)); s.add(v); }
  fuse(s); g.userData = { roofs, skins: roofs.flatMap((r) => r.skins.shingle), front: main.skins.shingle[0], fresh: fresh ? roofs.flatMap((r, i) => coat(kit, r, NEW, seed + 40 + i * 9, OPT)) : null, slope: main.slopes[0].g, at: (x, v) => V(x, H + v * Math.sin(P), D / 2 + OUT - v * Math.cos(P)), top: H + (D / 2 + OUT) * Math.tan(P), gy, gz, W, D, H, RUN: (D / 2 + OUT) / Math.cos(P) }; return g;
}

/* Worn shingles: some lift, some are gone. Set once */
export function weather(b, { lift = 0.12, gone = 0.04, seed = 0.3 } = {}) { for (const f of b.userData.skins) { if (f.items[0]?.cap) continue; f.items.forEach((i) => { const k = (i.k * 7.13 + seed) % 1; if (k < gone) { i.s = 0.0001; i.lost = true; } else if (k < gone + lift) { i.rx = i.hrx - 0.12 - i.k * 0.16; i.y = i.hy + 0.012; } }); f.flush(); } }
// The old shingles come off (`off` 0-1), the new ones go on (`on` 0-1). A pose is worked out only when it changed
export function reroof(b, off, on) {
  const u = b.userData, k = `${off.toFixed(3)} ${on.toFixed(3)}`; if (u.pose === k || !u.fresh) return; u.pose = k;
  u.skins.forEach((f) => { f.visible = off < 1; if (!f.visible) return; f.items.forEach((i) => { const e = clamp((off * 1.7 - (1 - Math.min(1, i.d ?? 0)) * 0.6 - i.k * 0.1) / 0.45); i.off ??= [i.y, i.rx, i.s]; i.y = i.off[0] + 0.34 * e * e; i.rx = i.off[1] + 1.2 * e * (i.k - 0.3); i.rz = e * (i.k - 0.5) * 1.4; i.s = e >= 1 ? 0.0001 : i.off[2] * (1 - smooth(0.55, 1, e)); }); f.flush(); });
  u.fresh.forEach((f) => { f.visible = on > 0; if (!f.visible) return; f.items.forEach((i) => { const e = clamp((on * 1.75 - Math.min(1.02, i.d ?? 0) * 0.62 - i.k * 0.08) / 0.32); i.y = i.hy + 0.26 * (1 - e) * (1 - e); i.rx = i.hrx - 0.5 * (1 - e); i.s = e <= 0 ? 0.0001 : smooth(0, 0.35, e); }); f.flush(); });
}

export const SPOT = { A: [-1.45, -2.0, 0], B: [1.45, -2.0, 0], C: [-2.95, 0.3, Math.PI / 2], D: [2.95, 0.3, -Math.PI / 2] };
export const CARPORT = { x0: -2.24, x1: 0.44, z0: 1.92, z1: 2.8, y: 0.52 }, CLUB = { x: -0.45, z: 0.2, s: 0.8 };
const RING = { x: 2.15, z0: -1.15, z1: 1.75, w: 0.42 };

export function property(kit, { fresh = [], worn = ['C'], tired = ['B'], more = [], still = 1 } = {}) {
  const g = new Group(), s = new Group(); g.add(s); const wins = [1, 2, 3, 5].map((n) => windowPane(0.25, 0.25, { seed: n, warm: [1.1, 0.75, 1.2, 0.45][n % 4] }).material); const asphalt = plain('#41474e', 0.92), kerb = plain('#bdb7aa', 0.85), stripe = plain('#e8e4da', 0.8), walk = surfaceMaterial(kit, 'concrete', '#c6bfb1', { scale: 0.7 });
  const slab = new Mesh(prism(rect(-3.9, -3, 7.8, 6), { h: 0.2, bevel: 0.016, scale: 0.7, shade: 0.5 }), surfaceMaterial(kit, 'soil', '#4a3b2a', { scale: 0.7 })); slab.position.y = -0.03; slab.receiveShadow = slab.castShadow = true; g.add(slab);
  /* the ring road, the way in, the walks */
  const { x, z0, z1, w } = RING; s.add(box(-x, x, -0.04, -0.018, z0, z0 + w, asphalt), box(-x, x, -0.04, -0.018, z1 - w, z1, asphalt), box(-x, -x + w, -0.04, -0.018, z0 + w, z1 - w, asphalt), box(x - w, x, -0.04, -0.018, z0 + w, z1 - w, asphalt), box(1.3, 1.82, -0.04, -0.018, z1, 3.0, asphalt), box(CARPORT.x0 - 0.05, CARPORT.x1 + 0.05, -0.04, -0.018, z1, CARPORT.z1, asphalt));
  for (const [a, b, c, d] of [[-x + w, x - w, z0 + w, z0 + w + 0.05], [-x + w, x - w, z1 - w - 0.05, z1 - w], [-x + w, -x + w + 0.05, z0 + w, z1 - w], [x - w - 0.05, x - w, z0 + w, z1 - w], [-x, x, z0 - 0.05, z0], [-x - 0.05, -x, z0 - 0.05, z1], [x, x + 0.05, z0 - 0.05, z1]]) s.add(box(a, b, -0.04, -0.002, c, d, kerb));
  s.add(box(-2.65, 2.65, -0.04, -0.006, z0 - 0.17, z0 - 0.05, walk), box(-x - 0.17, -x - 0.05, -0.04, -0.006, -0.9, 1.5, walk), box(x + 0.05, x + 0.17, -0.04, -0.006, -0.9, 1.5, walk)); for (let i = 0; i < 6; i += 1) { const q = CARPORT.x0 + 0.06 + i * 0.512; s.add(box(q - 0.007, q + 0.007, -0.02, -0.015, CARPORT.z0 - 0.02, CARPORT.z1 - 0.04, stripe)); } for (let i = 0; i < 5; i += 1) s.add(box(-0.2 + i * 0.09, -0.15 + i * 0.09, -0.02, -0.014, z1 - w + 0.03, z1 - 0.03, stripe));
  /* the clubhouse, its terrace and pool */
  s.add(box(-1.6, 1.66, -0.04, -0.004, -0.62, 1.24, surfaceMaterial(kit, 'concrete', '#d2c7b3', { scale: 0.6 }))); const club = spanish(kit, { hip: false }); club.scale.setScalar(CLUB.s); club.position.set(CLUB.x, 0, CLUB.z); g.add(club); const stone = plain('#ece3d2', 0.7); s.add(box(0.84, 1.56, -0.02, 0.018, -0.42, 0.9, stone)); const water = plain('#2f9fc4', 0.05, 0.1, { emissive: '#1b86ae', emissiveIntensity: 0.42 }); const pool = box(0.92, 1.48, -0.01, 0.024, -0.34, 0.82, water); g.add(pool, glow(1.1, 1.2, 0.12, 0.25, '#58d0f0', 0.2)); for (const z of [1.0, 1.12]) s.add(block(0.09, 0.05, 0.24, plain('#d8a24a', 0.8), z === 1 ? 0.98 : 1.32, 0, 1.06));
  for (const [px, pz] of [[1.62, -0.52], [0.72, 1.18]]) { s.add(tube(0.009, 0.42, BRASS(), px - 0.1, 0, pz)); const u = tube(0.2, 0.08, plain('#efe6d4', 0.8, 0, { side: DoubleSide }), px - 0.1, 0.4, pz, 0.008, 8); s.add(u); }
  /* the carports */
  const cp = new Group(), post = BRONZE(), st = plain('#d9d2c4', 0.7), cz = (CARPORT.z0 + CARPORT.z1) / 2; for (const px of [CARPORT.x0 + 0.05, (CARPORT.x0 + CARPORT.x1) / 2, CARPORT.x1 - 0.05]) for (const pz of [CARPORT.z0 + 0.16, CARPORT.z1 - 0.12]) s.add(box(px - 0.022, px + 0.022, 0, CARPORT.y - 0.02, pz - 0.022, pz + 0.022, post)); s.add(box(CARPORT.x0, CARPORT.x1, CARPORT.y - 0.05, CARPORT.y, CARPORT.z0, CARPORT.z1, st)); const flat = flatRoof(kit, { ...CARPORT, y: CARPORT.y, wall: 0.045, t: 0.035, strip: 0.3, st, color: '#dfe3e5' }); cp.add(flat); g.add(cp);
  const cars = ['#8d2f2a', '#dfe3e6', '#2c4a6b', '#6f7a83'].map((c, i) => { const m = fuse(car(c)); m.scale.setScalar(1.12); m.position.set(CARPORT.x0 + 0.316 + [0, 1, 3, 4][i] * 0.512, -0.018, cz + 0.03); m.rotation.y = Math.PI; g.add(m); return m; });
  /* a low wall at the way in, lamps, greenery */
  s.add(box(2.2, 3.3, -0.04, 0.2, 2.42, 2.5, surfaceMaterial(kit, 'brick', '#8a5f4c', { scale: 1.6 })), box(2.17, 3.33, 0.2, 0.225, 2.39, 2.53, stone), box(2.45, 3.05, 0.09, 0.105, 2.5, 2.51, BRASS())); for (const [lx, lz] of [[-2.25, 1.62], [2.28, 1.62], [0, -1.27], [0.72, 1.56]]) { const l = lampPost(0.62); l.position.set(lx, -0.02, lz); s.add(l); } fuse(s);
  const green = [[0, -2.3, 0.75, 0.32], [-3.45, -1.9, 0.8, 0.34], [3.5, -1.95, 0.85, 0.36], [-3.4, 2.35, 0.7, 0.33], [3.55, 1.95, 0.75, 0.3], [2.15, 2.3, 0.6, 0.24], [0.9, 2.4, 0.55, 0.24], [-1.45, -0.55, 0, 0.13], [-1.5, 1.2, 0, 0.12], [0.5, -0.56, 0, 0.13], [2.6, 2.62, 0, 0.13], [2.95, 2.62, 0, 0.12], [3.22, 2.62, 0, 0.11], ...[-2.3, -1.05, -0.45, 0.4, 1.05, 2.45].map((q) => [q, -1.36, 0, 0.07]), ...more]; g.add(trees(kit, green, { density: 1100, leaf: 0.036, seed: 9 }));
  const off = (px, pz) => (Math.abs(px) < 2.66 && pz < -1.4 && pz > -2.5 && Math.abs(px) > 0.29) || (Math.abs(px) > 2.32 && Math.abs(px) < 3.46 && Math.abs(pz - 0.3) < 1.17) || (Math.abs(px) < 2.33 && pz > -1.33 && pz < 1.76) || (Math.abs(px) < 2.66 && pz > -1.34 && pz < -1.1) || (px > 1.28 && px < 1.84 && pz > 1.7) || (px > CARPORT.x0 - 0.06 && px < CARPORT.x1 + 0.06 && pz > 1.7 && pz < 2.82);
  const lawn = grass(kit, 9500, (r) => { const px = (r() - 0.5) * 7.76, pz = (r() - 0.5) * 5.96; return off(px, pz) ? null : [px, -0.034, pz]; }, { tall: 0.042, tint: ['#5b6f3b', '#6c8146', '#4c5f30'], seed: 5 }); g.add(lawn);
  /* the four buildings */
  const homes = {}; Object.entries(SPOT).forEach(([id, [px, pz, turn]], i) => { const b = townhomes(kit, wins, { seed: 3 + i * 11, flip: i, colors: worn.includes(id) ? WORN : tired.includes(id) ? [...NEW, '#7d7a75'] : NEW, fresh: fresh.includes(id) }); b.position.set(px, -0.02, pz); b.rotation.y = turn; if (worn.includes(id)) weather(b, { gone: 0.075, lift: 0.18 }); else if (tired.includes(id)) weather(b, { gone: 0.014, lift: 0.05 }); g.add(b); homes[id] = b; }); g.add(lamp(-0.3, 0.6, 1.2, 0.8, 2)); g.updateMatrixWorld(true);
  const on = (id, a, v) => homes[id].localToWorld(homes[id].userData.at(a, v)); const tops = { A: on('A', 0.55, 0.5), B: on('B', 0.5, 0.5), C: on('C', 0.3, 0.5), D: on('D', -0.3, 0.5), club: V(-0.35, 1.1, 0.12), car: V(-0.9, 0.6, 2.36) };
  g.userData = { homes, club, pool, cars, lawn, flat, on, tops, tick: (t) => { lawn.userData.wind.value = t * 1.2 * still; pool.material.emissiveIntensity = 0.42 + 0.06 * Math.sin(t * 1.6); } }; return g;
}

/* ---------- What floats over the model; each turns to the camera ---------- */
export const TONE = { Maintain: '#dfe9f2', Repair: GOLD, Replace: '#f0825a', Complete: '#8fd6ae', '': '#dfe9f2' };
// A sign on a thin line: the building's letter or name, and what its roof needs
export function flag(name, word, w = 0.86) {
  const short = name.length < 2, map = paint(560, 150, (c) => { c.fillStyle = 'rgba(6,28,54,.96)'; c.fillRect(0, 0, 560, 150); c.fillStyle = TONE[word]; c.fillRect(0, 0, short ? 150 : 14, 150); c.textBaseline = 'middle'; if (short) { c.fillStyle = NAVY; c.font = `600 104px ${FONT}`; c.textAlign = 'center'; c.fillText(name, 75, 82); c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = `500 74px ${FONT}`; c.fillText(word, 184, 80); } else { c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = `500 56px ${FONT}`; c.fillText(name, 46, 46); c.fillStyle = TONE[word]; c.font = `500 50px ${FONT}`; c.fillText(word, 46, 108); } });
  const g = new Group(), p = new Mesh(new PlaneGeometry(w, w * 0.268), shown(map)); p.renderOrder = 8; g.add(p); return g;
}
export function sheet(cw, ch, W0, H0, draw) {
  const m = shown(paint(cw, ch, (g) => { g.fillStyle = '#fdfcf8'; g.fillRect(0, 0, cw, ch); g.fillStyle = NAVY; g.textBaseline = 'middle'; draw(g); }), { color: '#f4f1ea', transparent: false }); const geo = new PlaneGeometry(W0, H0, 20, 20), p = geo.attributes.position; for (let i = 0; i < p.count; i += 1) { const q = clamp(p.getX(i) / W0 - p.getY(i) / H0 - 0.5); p.setZ(i, q * q * 0.5 * W0); } geo.computeVertexNormals(); const g = new Group(), o = new Mesh(geo, m); o.castShadow = true; g.add(o); return g;
}
const ROWS = [['A', 'Maintain'], ['B', 'Repair'], ['C', 'Replace'], ['D', 'Maintain'], ['Carports', 'Repair'], ['Clubhouse', 'Maintain']];
export const FINDINGS = ROWS;
export const REPORT = (g) => {
  g.font = `600 58px ${FONT}`; g.fillText('Board report', 64, 88); g.fillRect(64, 140, 652, 6); ROWS.forEach(([n, word], i) => { const y = 206 + i * 88; g.fillStyle = NAVY; g.font = `500 40px ${FONT}`; g.fillText(n.length < 2 ? `Building ${n}` : n, 64, y); g.fillStyle = { Maintain: '#c9d8e6', Repair: '#efc25e', Replace: '#f0936f' }[word]; g.fillRect(468, y - 30, 248, 60); g.fillStyle = NAVY; g.font = `500 36px ${FONT}`; g.textAlign = 'center'; g.fillText(word, 592, y + 2); g.textAlign = 'left'; g.globalAlpha = 0.16; g.fillRect(64, y + 42, 652, 3); g.globalAlpha = 1; });
  g.font = `600 36px ${FONT}`; ['Phase 1', 'Phase 2', 'Phase 3'].forEach((t, i) => { g.fillStyle = NAVY; g.fillText(t, 64, 776 + i * 66); g.globalAlpha = 0.14; g.fillRect(236, 762 + i * 66, 480, 24); g.globalAlpha = 1; g.fillStyle = ['#f0936f', '#efc25e', '#9db9d2'][i]; g.fillRect(236 + i * 150, 762 + i * 66, 180, 24); });
};
// A line of light from a to b, set every frame
export const string = (t = 0.007) => { const m = light(GOLD, 0), q = beamLine(V(0, 0, 0), V(1, 0, 0), m, t), d = V(0, 0, 0), X = V(1, 0, 0); q.userData.set = (a, b, k) => { q.visible = k > 0.01; if (!q.visible) return; m.opacity = k; d.copy(b).sub(a); q.scale.x = Math.max(0.001, d.length()); q.position.copy(a).addScaledVector(d, 0.5); q.quaternion.setFromUnitVectors(X, d.normalize()); }; return q; };
export const tone = (c) => new Color(c); export { mix };
