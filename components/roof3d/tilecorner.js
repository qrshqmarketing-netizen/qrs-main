// A corner of a clay tile roof for the Tile Roof Repair scenes: two slopes that meet in a valley, a chimney with its flashing, a vent pipe, underlayment and wood
// deck under the tiles. Places on the front slope are [u, v]: along the eave and up the roof. The roof must stay where it is built: its tiles are cut by upright planes.
import { BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Quaternion, SphereGeometry, TubeGeometry } from 'three';
import { block, clamp, plain, prism, seeded, smooth, surfaceMaterial } from './kit';
import { beamLine, caps, hipPlanes, slope, tiles } from './roof';
import { KIND, shades } from './tilekinds';
import { V, garden } from './tileparts';
import { arch, plot } from './houses';

export const CLAY_HEX = '#c26a43', P = 0.46, D = 1.62;
const X0 = 0.42, Z0 = 0.62, E = 0.62, XL = -1.85, C = Math.cos(P), T = Math.tan(P), R = D / C, L = X0 - XL;
export const SPOT = { paper: [1.72, 0.52], chimney: [1.18, 1.16], broken: [0.62, 0.42], pipe: [0.46, 1.12], deck: [2.22, 1.18] };
export const VALLEY = (k) => V(X0 + D * k, D * k * T, Z0 - D * k);
export const on = (u, v, y = 0) => V(XL + u, v * Math.sin(P) + y * C, Z0 - v * C + y * Math.sin(P)); // a place on the front slope, y above its deck

export function corner(kit) {
  const g = new Group(), q = seeded(8); const A = slope(XL, 0, Z0, 0, P), B = slope(X0, 0, Z0 - D, -Math.PI / 2, P); g.add(A, B); g.updateMatrixWorld(true);
  const oA = [[0, 0], [L, 0], [L + D, R], [0, R]], oB = [[D, 0], [D + E, 0], [D + E, R], [0, R]]; const flip = (o) => o.map(([u, v]) => [u, -v]);
  const wood = surfaceMaterial(kit, 'wood', '#b98a55', { scale: 0.9, vertex: false }), ply = surfaceMaterial(kit, 'ply', '#c79c62', { scale: 0.7 }), felt = surfaceMaterial(kit, 'felt', '#40698f', { scale: 0.8 }), st = surfaceMaterial(kit, 'stucco', '#efe6d6', { scale: 0.8 }), metal = plain('#b9c3cc', 0.3, 0.85), gilt = plain('#c9a14a', 0.28, 0.95);
  const sheet = (s, o, y, h, m, opt) => { const e = new Mesh(prism(flip(o), { h, bevel: 0.002, scale: m.userData.scale ?? 1, bottom: true, shade: 0.75, ...opt }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; s.add(e); return e; };
  for (const [s, o] of [[A, oA], [B, oB]]) { sheet(s, o, 0, 0.034, ply); sheet(s, o, 0.008, 0.007, felt); }
  for (let u = 0.03; u < L + 0.02; u += 0.37) A.add(block(0.05, 0.12, 0.3, wood, u, -0.155, -0.15)); B.add(block(0.045, 0.15, R, wood, D + E - 0.02, -0.15, -R / 2), block(0.05, 0.12, 0.3, wood, D + 0.3, -0.155, -0.15));
  // walls under the eaves, and the two ends you can see
  g.add(block(L + D - 0.32, 0.86, D - 0.3, st, (XL + X0 + D) / 2 + 0.06, -0.94, Z0 - D / 2 - 0.12, { bevel: 0.01 }), block(D - 0.3, 0.86, 1.0, st, X0 + D / 2 + 0.12, -0.94, Z0 + E - 0.64, { bevel: 0.01 })); const wall = st.clone(); wall.side = DoubleSide;
  const tri = (pts, n) => { const b = new BufferGeometry(); b.setAttribute('position', new BufferAttribute(new Float32Array(pts.flat()), 3)); b.setAttribute('normal', new BufferAttribute(new Float32Array([...n, ...n, ...n]), 3)); b.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1.2, 0, 1.2, 0.6]), 2)); b.setAttribute('color', new BufferAttribute(new Float32Array(9).fill(1), 3)); const m = new Mesh(b, wall); m.receiveShadow = true; g.add(m); };
  const zE = Z0 + E - 0.14, xE = XL + 0.17; tri([[xE, -0.09, Z0 - 0.1], [xE, -0.09, Z0 - D], [xE, D * T - 0.1, Z0 - D]], [-1, 0, 0]); tri([[X0 + 0.1, -0.09, zE], [X0 + D, -0.09, zE], [X0 + D, D * T - 0.1, zE]], [0, 0, 1]);
  const ground = plot(kit, 6.4, 4.4, { seed: 9, count: 9000, skip: (x, z) => x > XL + 0.1 && z < Z0 + E - 0.1 && (x > X0 + 0.1 || z < Z0 - 0.1) }); ground.position.y = -0.92; g.add(ground);
  const win = (x, z, h = 0.34) => { const a = arch(0.28, h); a.position.set(x, -0.66, z); g.add(a); }; win(-1.3, Z0 - 0.118); win(-0.72, Z0 - 0.118); win(-0.14, Z0 - 0.118); win(1.06, Z0 + E - 0.128); win(1.62, Z0 + E - 0.128);
  const plants = garden(kit, { cypress: [[-1.98, 0.66, 0.9]], bush: [[-1.02, 0.78, 0.15], [-0.42, 0.8, 0.14], [0.7, 1.4, 0.15], [2.3, 1.36, 0.17]], bloom: [[0.3, 0.12, 0.66, 0.12], [0.33, 0.3, 0.64, 0.11]] }); plants.position.y = -0.94; g.add(plants);
  A.add(block(L, 0.05, 0.012, gilt, L / 2, -0.036, 0.012)); B.add(block(E, 0.05, 0.012, gilt, D + E / 2, -0.036, 0.012));
  // valley metal, a band on each slope
  sheet(A, [[L - 0.13, 0], [L, 0], [L + D, R], [L + D - 0.13, R]], 0.016, 0.006, metal); sheet(B, [[D, 0], [D + 0.13, 0], [0.13, R], [0, R]], 0.016, 0.006, metal);
  /* tiles */
  const k = KIND.barrel, S = 1.36, expo = k.expo * S, wide = k.wide * S, oak = wood, colors = shades(CLAY_HEX); const cutA = [[0, 0], [L - 0.085, 0], [L + D - 0.085, R - 0.03], [0, R - 0.03]], cutB = [[D + 0.085, 0], [D + E, 0], [D + E, R - 0.03], [0.085, R - 0.03]]; const strips = [];
  for (let v = 0.1; v < R - 0.05; v += expo) { const w = L - 0.12 + v * C; const b = block(w, 0.015, 0.028, oak, w / 2, 0.012, -v); A.add(b); strips.push(b); }
  const lay = (s, o, seed) => { const f = tiles(kit, o, { ...k, expo, wide, high: k.high * S, n: 13, colors, seed, scale: 1.3, planes: hipPlanes(s, o) }); f.position.y = 0.032; s.add(f); f.items.forEach((i) => { i.n = Math.floor(i.k * 5.99); }); return f; }; const field = lay(A, cutA, 5), side = lay(B, cutB, 8);
  const y1 = D * T + 0.05; g.add(caps(kit, V(XL - 0.02, y1, Z0 - D + 0.02), V(X0 + D, y1, Z0 - D + 0.02), 'tile', { r: 0.085, step: 0.2, colors, seed: 3 }), caps(kit, V(X0 + D - 0.02, y1 + 0.004, Z0 + E), V(X0 + D - 0.02, y1 + 0.004, Z0 - D + 0.1), 'tile', { r: 0.085, step: 0.2, colors, seed: 6 }));
  /* the chimney: its flashing can be the old rusted one or a new one */
  const [cu, cv] = SPOT.chimney, W = 0.44, H = 0.4; const ch = new Group(); ch.position.copy(on(cu, cv)); const brick = surfaceMaterial(kit, 'brick', '#8a5240', { scale: 1.5 }); ch.add(block(W, 1.06, H, brick, 0, -0.3, 0, { bevel: 0.005 }), block(W + 0.08, 0.05, H + 0.08, surfaceMaterial(kit, 'concrete', '#c4bcae', { scale: 1.4 }), 0, 0.76, 0, { bevel: 0.01 }), block(0.17, 0.12, 0.17, plain('#a4573a', 0.8), 0, 0.81, 0, { bevel: 0.02 })); g.add(ch);
  const flash = (m, out) => { const f = new Group(), b = (sx, sy, sz, x, y, z, rx = 0) => { const e = new Mesh(new BoxGeometry(sx, sy, sz), m); e.position.set(x, y, z); e.rotation.x = rx; e.castShadow = true; f.add(e); }; const y = (z) => -z * T + 0.05; b(W + 0.03, 0.13, 0.01, 0, y(H / 2) + 0.04, H / 2 + out); b(W + 0.14, 0.01, 0.17, 0, y(H / 2 + 0.08) + 0.012, H / 2 + 0.09, P); b(W + 0.03, 0.13, 0.01, 0, y(-H / 2) + 0.05, -H / 2 - out); for (const s of [-1, 1]) for (let i = 0; i < 4; i += 1) { const z = H / 2 - 0.05 - i * 0.1; b(0.01, 0.15, 0.115, s * (W / 2 + out), y(z) + 0.05, z); b(0.09, 0.008, 0.12, s * (W / 2 + 0.045), y(z) + 0.006, z, P); } ch.add(f); return f; }; const rust = flash(plain('#8f5a3b', 0.75, 0.35), 0.008), bright = flash(plain('#cfd8df', 0.22, 0.9), 0.012); bright.visible = false;
  /* the vent pipe */
  const [pu, pv] = SPOT.pipe, pipe = new Group(); pipe.position.copy(on(pu, pv, 0.05)); const tube = (r, h, m, y, r2 = r) => { const c = new Mesh(new CylinderGeometry(r2, r, h, 26), m); c.position.y = y; c.castShadow = true; pipe.add(c); return c; }; tube(0.05, 0.5, plain('#dfe4e8', 0.4), 0.2); tube(0.12, 0.1, metal, 0.07, 0.056); const collar = tube(0.06, 0.03, plain('#2b2f34', 0.8), 0.125); const skirt = block(0.32, 0.01, 0.34, metal, 0, -0.012, 0); skirt.rotation.x = P; pipe.add(skirt); g.add(pipe);
  for (const i of field.items) { const du = i.hx - cu, dv = -i.hz - cv; if ((Math.abs(du) < W / 2 + 0.01 && Math.abs(dv) < H / 2 / C + 0.02) || Math.hypot(i.hx - pu, -i.hz - pv) < 0.09) { i.gone = true; i.s = 0.0001; } } field.flush();
  const near = (u, v, r) => field.items.filter((i) => !i.gone && Math.hypot(i.hx - u, -i.hz - v) < r).sort((a, b) => a.hz - b.hz || a.hx - b.hx);
  const moved = new Set(); const calm = () => { moved.forEach((i) => { i.x = i.hx; i.y = i.hy; i.z = i.hz; i.rx = i.hrx; i.ry = i.rz = 0; i.s = 1; }); moved.clear(); };
  // Tiles rise off the roof in a small wave and hang there
  const raise = (list, e, t, h = 0.42) => list.forEach((i, n) => { moved.add(i); const w = smooth(0, 1, clamp(e * 1.5 - (n / list.length) * 0.5)); i.y = i.hy + w * (h + 0.05 * i.k + 0.012 * Math.sin(t * 1.4 + i.k * 9)); i.z = i.hz - w * 0.24; i.rx = i.hrx - w * 0.2; i.rz = w * (i.k - 0.5) * 0.3; });
  g.userData = { A, B, field, side, strips, near, raise, calm, moved, rust, bright, ground, metal, collar, ch, pipe, felt, ply, wood, q, flush: () => field.flush() }; return g;
}
// Splits in the underlayment round [u, v], with the bare edge showing
export function torn(kit, [u, v], r = 0.2, seed = 3) { const g = new Group(), q = seeded(seed), dark = plain('#120d0a', 0.95), pale = plain('#b99767', 0.95); for (let n = 0; n < 5; n += 1) { let a = V(u + (q() - 0.5) * r * 1.6, 0.017, -v + (q() - 0.5) * r * 1.6), h = q() * 6.28; for (let j = 0; j < 4; j += 1) { h += (q() - 0.5) * 1.5; const b = V(a.x + Math.cos(h) * r * 0.32, 0.017, a.z + Math.sin(h) * r * 0.32); const w = beamLine(a, b, dark, 0.012 - j * 0.002), e = beamLine(a.clone().setY(0.013), b.clone().setY(0.013), pale, 0.021 - j * 0.003); w.castShadow = e.castShadow = false; g.add(e, w); a = b; } } return g; }
// A crack across one tile, drawn over its curve
export function crack(s = 1) { const m = plain('#150a06', 1), g = new Group(), p = [[-0.075, 0.03, 0.09], [-0.03, 0.05, 0.05], [-0.045, 0.047, 0.0], [0.0, 0.05, -0.04], [-0.015, 0.05, -0.085]], q = [[-0.03, 0.05, 0.05], [0.015, 0.042, 0.075]]; for (const l of [p, q]) l.slice(1).forEach((b, i) => { const c = beamLine(V(...l[i]), V(...b), m, 0.0085); c.castShadow = false; g.add(c); }); g.scale.setScalar(s); return g; }
// Water as bright drops along a line; run(t, k)
export function stream(points, n = 16, { r = 0.013, speed = 0.16, color = '#3f9fe8' } = {}) {
  const c = new CatmullRomCurve3(points), m = new InstancedMesh(new SphereGeometry(r, 10, 8), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(1.5), transparent: true, depthWrite: false }), n); m.frustumCulled = false; const M = new Matrix4(), Q = new Quaternion(), S = V(1, 1, 1), X = V(0, 0, 1);
  m.userData.run = (t, k) => { m.visible = k > 0.01; if (!m.visible) return; m.material.opacity = k; for (let i = 0; i < n; i += 1) { const u = (i / n + t * speed) % 1, e = Math.min(1, u * 9, (1 - u) * 9); Q.setFromUnitVectors(X, c.getTangentAt(u)); S.set(e, e, e * 2.6); m.setMatrixAt(i, M.compose(c.getPointAt(u), Q, S)); } m.instanceMatrix.needsUpdate = true; }; return m;
}
// A gold line that draws itself along the points; run(k)
export function trace(points, r = 0.011, color = '#ffc552') { const n = 90, g = new TubeGeometry(new CatmullRomCurve3(points), n, r, 8), m = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(1.5), transparent: true, depthWrite: false }), l = new Mesh(g, m); l.renderOrder = 4; l.userData.run = (k, o = 1) => { l.visible = k > 0.005 && o > 0.01; m.opacity = o; g.setDrawRange(0, Math.floor(clamp(k) * n) * 48); }; return l; }
