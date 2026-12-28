// What a storm does to a roof and what goes over it: a broken limb, a hole with its splinters, and a tarp that unrolls (Emergency Roof Repair page). The hole
// and the tarp lie on a slope (roof.js): x along the eave, -z up the roof, y off its surface.
import { BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, DoubleSide, Group, Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, TorusGeometry, Vector3 } from 'three';
import { BRASS, block, clamp, foliage, outBack, plain, seeded, surfaceMaterial } from './kit';
import { blot } from './rooms';

const V = (x, y, z) => new Vector3(x, y, z);

// A limb about `len` long, lying along x, its broken end pale at x = 0
export function limb(kit, len = 1.6, { seed = 4, r = 0.055, leaf = 0.04, density = 900 } = {}) {
  const g = new Group(), rnd = seeded(seed), bark = surfaceMaterial(kit, 'wood', '#4b3a2b', { scale: 1.6, vertex: false }), clumps = [];
  const stick = (a, b, r0, r1) => { const d = b.clone().sub(a), m = new Mesh(new CylinderGeometry(r1, r0, d.length(), 9), bark); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = m.receiveShadow = true; g.add(m); };
  const grow = (from, dir, l, rad, deep) => { let p = from.clone(); const n = deep ? 3 : 5; for (let i = 0; i < n; i += 1) { const q = p.clone().addScaledVector(dir, l / n); q.y += (rnd() - 0.45) * l * 0.07; q.z += (rnd() - 0.5) * l * 0.09; const a = rad * (1 - i / (n + 0.6)), b = rad * (1 - (i + 1) / (n + 0.6)); stick(p, q, a, b); if (deep < 2 && i > 0) for (const s of [-1, 1]) if (rnd() > 0.22) grow(q, V(0.75, 0.3 * rnd() + 0.05, s * (0.5 + rnd() * 0.5)).normalize(), l * (deep ? 0.4 : 0.34) * (1.1 - i / n / 2), b * 0.62, deep + 1); p = q; } if (deep) clumps.push({ x: p.x, y: p.y, z: p.z, r: 0.07 + rnd() * 0.055, flat: 0.75, color: ['#5e7040', '#4f633a', '#70804a'][Math.floor(rnd() * 3)] }); };
  grow(V(0, 0, 0), V(1, 0, 0), len, r, 0); g.add(foliage(clumps, { density: density * (kit.small ? 0.6 : 1), leaf, wide: 0.42, seed }));
  const pale = plain('#d8b384', 0.8); for (let i = 0; i < 7; i += 1) { const a = i * 0.9, k = r * 0.62; const s = new Mesh(new CylinderGeometry(0.001, r * 0.22, 0.09 + rnd() * 0.1, 5), pale); s.rotation.z = Math.PI / 2; s.position.set(-0.05, Math.cos(a) * k, Math.sin(a) * k); g.add(s); } const face = new Mesh(new CylinderGeometry(r, r, 0.006, 12), pale); face.rotation.z = Math.PI / 2; g.add(face);
  return g;
}

// Opens the shingles `f` round [u, v], shows the splintered deck and the dark attic under it. Returns { g, loose, show(k) }: k 1 open, 0 whole again
export function hole(kit, f, [u, v], r = 0.2, { seed = 3, y = 0.012 } = {}) {
  const rnd = seeded(seed), g = new Group(); g.position.set(u, y, -v); const near = f.items.map((i) => { const a = Math.atan2(-i.hz - v, i.hx - u); return [i, Math.hypot(i.hx - u, -i.hz - v) / (r * (1.12 + 0.2 * Math.sin(a * 3 + seed)))]; }); const gone = near.filter(([, d]) => d < 1).map(([i]) => i), loose = near.filter(([, d]) => d >= 1 && d < 1.45).map(([i]) => i);
  const flat = (r2, m, h, s = 0) => { const q = new Mesh(blot(r2, seed + s, 1.08, 0.94), m); q.rotation.x = -Math.PI / 2; q.position.y = h; q.receiveShadow = true; g.add(q); return q; }; flat(r * 1.36, surfaceMaterial(kit, 'felt', '#2b3036', { scale: 1, vertex: false }), -0.004); flat(r * 1.12, surfaceMaterial(kit, 'ply', '#b98f5a', { scale: 1, vertex: false }), -0.002, 1); flat(r * 0.82, plain('#080706', 1), 0, 2);
  const stud = surfaceMaterial(kit, 'wood', '#6d4d30', { scale: 1 }); for (const x of [-0.42, 0.32]) g.add(block(0.03, 0.004, r * 1.35, stud, x * r, 0.0005, 0));
  const pos = [], nor = []; for (let i = 0; i < 19; i += 1) { const a = (i / 19) * 6.283 + rnd() * 0.2, w = 0.1 + rnd() * 0.12, l = r * (0.14 + rnd() * 0.42), R = r * 0.94, lift = rnd() * 0.05; const P = (q, d, h) => [Math.cos(q) * d, h, Math.sin(q) * d]; pos.push(...P(a - w, R, 0.004), ...P(a + w, R, 0.004), ...P(a + (rnd() - 0.5) * 0.12, R - l, 0.004 + lift)); nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0); } const sg = new BufferGeometry(); sg.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); sg.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); const sp = new Mesh(sg, plain('#d3a868', 0.85, 0, { side: DoubleSide })); sp.castShadow = true; g.add(sp);
  let was = -1; const show = (k) => { if (k === was) return; was = k; g.visible = k > 0.02; gone.forEach((i) => { const q = clamp((k - i.k * 0.4) / 0.6); i.s = q > 0.98 ? 0.0001 : 1; i.y = i.hy + 0.25 * outBack(q) * (q < 0.98 ? 1 : 0); }); loose.forEach((i, n) => { i.rx = i.hrx - k * (0.12 + 0.2 * i.k); i.y = i.hy + k * (0.012 + 0.02 * i.k); i.rz = k * (n % 3 - 1) * 0.14; }); f.flush(); }; show(1);
  return { g, gone, loose, show };
}

let weave;
const weaveMap = () => { if (weave) return weave; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 16; i += 1) for (let j = 0; j < 16; j += 1) { g.fillStyle = (i + j) % 2 ? 'rgba(0,10,40,.2)' : 'rgba(255,255,255,.2)'; g.fillRect(i * 8, j * 8, 7, 7); } weave = new CanvasTexture(c); weave.colorSpace = SRGBColorSpace; weave.wrapS = weave.wrapT = RepeatWrapping; weave.anisotropy = 8; return weave; };
// A blue tarp `w` wide that hangs over the ridge at (x, z = -top) and unrolls `len` down the slope; wood battens and screws hold it. set(laid, held, t, wind)
export function tarp(kit, { x, top, len, w = 1, pitch = 0.5, over = 0.14, color = '#2a6fc4' }) {
  const g = new Group(), NX = 30, NY = 64, all = over + len; const map = weaveMap().clone(); map.needsUpdate = true; map.repeat.set(w * 7, all * 7); const geo = new PlaneGeometry(w, all, NX, NY), p = geo.attributes.position; const m = new Mesh(geo, new MeshStandardMaterial({ color, map, roughness: 0.42, metalness: 0.05, side: DoubleSide })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m);
  const lift = 0.05, wood = surfaceMaterial(kit, 'wood', '#c79a63', { scale: 1.2 }), steel = plain('#e6ebef', 0.25, 0.9); const bars = []; const bar = (a, b, l, along) => { const q = new Group(); q.add(along ? block(l, 0.016, 0.034, wood, 0, 0, 0, { off: [a, b] }) : block(0.034, 0.016, l, wood, 0, 0, 0, { off: [b, a] })); const n = Math.max(2, Math.round(l / 0.2)); for (let i = 0; i < n; i += 1) { const s = new Mesh(new CylinderGeometry(0.008, 0.008, 0.008, 10), steel); const o = (i / (n - 1) - 0.5) * (l - 0.07); s.position.set(along ? o : 0, 0.019, along ? 0 : o); q.add(s); } q.position.set(a, 0, -b); q.userData.home = [a, b]; g.add(q); bars.push(q); };
  const e = w / 2 - 0.035; bar(x, top - 0.07, w - 0.02, true); bar(x - e, top - len / 2 - 0.02, len - 0.2, false); bar(x + e, top - len / 2 - 0.02, len - 0.2, false); bar(x, top - len + 0.045, w - 0.02, true);
  const eyes = []; for (let i = 0; i < 6; i += 1) { const r = new Mesh(new TorusGeometry(0.011, 0.004, 6, 16), BRASS()); r.rotation.x = Math.PI / 2; r.position.set(x - w / 2 + 0.03 + (i / 5) * (w - 0.06), 0, -(top - len + 0.012)); g.add(r); eyes.push(r); }
  const set = (laid, held, t, wind = 0.3) => {
    const L = clamp(laid) * all, rest = all - L, R = 0.016 + 0.045 * Math.sqrt(rest / all); g.visible = laid > 0.01;
    for (let j = 0; j <= NY; j += 1) { const s = (j / NY) * all; for (let i = 0; i <= NX; i += 1) { const q = i / NX, o = j * (NX + 1) + i, X = x + (q - 0.5) * w; const edge = Math.min(q, 1 - q, clamp((s - over) / len) || 0, 1 - s / all) * 6, belly = clamp(edge); const rip = (0.009 + wind * 0.02 * (1 - held * 0.6)) * belly * (Math.sin(X * 11 + s * 5 - t * 6.2) * 0.6 + Math.sin(s * 17 - t * 8.1 + X * 4) * 0.4) + 0.006 * Math.sin(X * 27 + s * 3) * belly;
      const lay = (d) => { const c = d - over; if (c >= 0) return [lift - 0.036 * clamp(c / 0.16) + 0.004, -(top - c)]; const k = -c; return [lift - Math.sin(pitch * 2) * k, -(top + Math.cos(pitch * 2) * k)]; };
      if (s <= L) { const [y, z] = lay(s); p.setXYZ(o, X, y + Math.max(-0.004, rip) + 0.006, z); } else { const a = (s - L) / R, rr = R * (1 - 0.012 * a), [y, z] = lay(L); p.setXYZ(o, X, y + 0.006 + R - Math.cos(a) * rr, z + Math.sin(a) * rr); } } }
    p.needsUpdate = true; geo.computeVertexNormals(); bars.forEach((b, n) => { const k = clamp(held * 1.6 - n * 0.2); b.visible = k > 0.01; b.position.y = 0.022 + (n ? 0 : 0.026) + 0.34 * (1 - outBack(k)); }); eyes.forEach((q) => { q.visible = laid > 0.99; q.position.y = 0.03; });
  };
  set(0, 0, 0); g.userData = { set, mesh: m, edge: { x0: x - w / 2, x1: x + w / 2, v: top - len } }; return g;
}
