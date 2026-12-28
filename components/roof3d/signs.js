// "Four places to look before you call": a home cut open on a rainy evening, one leak running through it. Missing shingles on the slope, granules at the
// downspout, the stain on the ceiling, the wet rafter in the attic: the view goes to each. `state` is 0 street, 1 downspout, 2 ceiling, 3 attic.
import { BoxGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, AdditiveBlending, Quaternion, Shape, ShapeGeometry, SphereGeometry, TorusGeometry, Vector2, Vector3 } from 'three';
import { BRASS, BRONZE, block, clamp, glow, grass, lamp, near, orbit, plain, prism, rect, seeded, surfaceMaterial, world } from './kit';
import { GOLD, beamLine, caps, light, rain, shingles, slope, trees } from './roof';

export default function signs(kit, state) {
  const w = world({ fov: 28, sun: [-4.2, 5.4, 5.2], reach: 3.6, power: 1.9, sky: 0.42, small: kit.small, color: '#ffd9b0' }); w.scene.environmentIntensity = 0.42;
  const VIEW = [{ yaw: 0.9, pitch: 0.36, dist: 7.2, look: [0.72, 1.2, 0] }, { yaw: -0.5, pitch: 0.17, dist: 4.4, look: [-1.62, 0.5, 0.75] }, { yaw: 0.12, pitch: -0.13, dist: 4.5, look: [0.96, 0.82, 0.1] }, { yaw: -0.14, pitch: 0.13, dist: 4.5, look: [0.75, 1.62, 0.1] }];
  const cam = orbit(w.camera, { ...VIEW[state], sway: 0.1, drift: 0.035, low: -0.2 }); const root = new Group(); w.scene.add(root); const V = (x, y, z) => new Vector3(x, y, z); const rnd = seeded(7);
  const add = (...m) => root.add(...m); const wall = (x0, x1, y0, y1, z0, z1, m, o) => add(block(x1 - x0, y1 - y0, z1 - z0, m, (x0 + x1) / 2, y0, (z0 + z1) / 2, o));
  const Zf = 0.9, Zb = -1.34, HW = 1.75, EX = 1.99, YE = 1.13, TH = 0.58, tan = Math.tan(TH), cos = Math.cos(TH), sin = Math.sin(TH), RUN = EX / cos, L = Zf - Zb + 0.1;

  /* Ground, slab, garden */
  const soil = surfaceMaterial(kit, 'soil', '#4a3a2a', { scale: 0.7 }), pale = surfaceMaterial(kit, 'concrete', '#a8a399', { scale: 0.6 });
  const s0 = new Mesh(prism(rect(-3.5, -2.1, 7, 3.02), { h: 0.34, bevel: 0.01, scale: 0.7, shade: 0.55 }), soil); s0.position.y = -0.03; s0.receiveShadow = true; add(s0); wall(-HW - 0.06, HW + 0.06, -0.14, 0, Zb, Zf + 0.005, pale);
  const lawn = grass(kit, 15000, (r) => { const x = (r() - 0.5) * 6.96, z = -2.08 + r() * 2.96; return Math.abs(x) < HW + 0.09 && z > Zb - 0.05 ? null : x < -1.8 && x > -2.5 && z > 0.42 && z < 0.9 ? null : [x, -0.035, z]; }, { tall: 0.05, tint: ['#4d6136', '#5d7340', '#3e5129'], seed: 3 }); add(lawn);
  add(trees(kit, [[-3.05, -1.2, 1.0, 0.46], [3.05, -1.5, 1.25, 0.52], [2.35, 0.45, 0, 0.17], [2.7, 0.2, 0, 0.21], [-2.8, 0.1, 0, 0.2], [2.25, -0.4, 0, 0.18], [-2.35, -0.5, 0, 0.16]], { density: 1300, leaf: 0.045 }));

  // The far end of the attic
  const end = new Mesh(new ShapeGeometry(new Shape([new Vector2(-HW, 1.2), new Vector2(HW, 1.2), new Vector2(HW, YE + (EX - HW) * tan), new Vector2(0, YE + EX * tan - 0.02), new Vector2(-HW, YE + (EX - HW) * tan)])), surfaceMaterial(kit, 'wood', '#6d4d30', { vertex: false, side: DoubleSide })); end.position.z = Zb + 0.04; end.receiveShadow = true; add(end);

  /* Rooms */
  const plaster = surfaceMaterial(kit, 'stucco', '#8fa0ab', { scale: 0.5, bump: 0.25 }), warm = surfaceMaterial(kit, 'stucco', '#d6c8b2', { scale: 0.5, bump: 0.25 }), cut = surfaceMaterial(kit, 'stucco', '#efe9de', { scale: 1, bump: 0.2 }), oak = surfaceMaterial(kit, 'wood', '#9a6b42', { scale: 0.6 }), stud = surfaceMaterial(kit, 'wood', '#c08f58', { scale: 0.9 }), dark = BRONZE(), brass = BRASS();
  wall(-HW, 0.1, 0, 1.2, Zb, Zb + 0.09, plaster); wall(0.1, HW, 0, 1.2, Zb, Zb + 0.09, warm); wall(-HW, -HW + 0.1, 0, 1.24, Zb, Zf, cut); wall(HW - 0.1, HW, 0, 1.24, Zb, Zf, cut); wall(0.06, 0.14, 0, 1.2, Zb, Zf, cut);
  for (let i = 0; i < 9; i += 1) wall(-HW + 0.1, HW - 0.1, 0, 0.014, Zb + 0.09 + i * 0.24, Zb + 0.09 + (i + 1) * 0.24 - 0.003, oak, { off: [i * 0.31, i * 0.27] });
  wall(-HW, HW, 1.2, 1.235, Zb, Zf, cut); for (let i = 0; i < 5; i += 1) { const z = Zf - 0.03 - i * 0.52; wall(-HW, HW, 1.235, 1.33, z - 0.035, z, stud, { off: [i * 0.2, i * 0.37] }); }
  const batt = surfaceMaterial(kit, 'stucco', '#d9b98c', { scale: 1.6, bump: 3 }); for (let i = 0; i < 4; i += 1) for (let k = 0; k < 4; k += 1) { const z = Zf - 0.1 - i * 0.52, x = -HW + 0.06 + k * 0.865; wall(x, x + 0.85, 1.235, 1.31, z - 0.4, z, batt, { bevel: 0.03, off: [k * 0.3, i * 0.4] }); }
  // Living room: sofa, rug, lamp, a picture, the window
  const cloth = surfaceMaterial(kit, 'stucco', '#40566c', { scale: 2, bump: 1.4 }), linen = surfaceMaterial(kit, 'stucco', '#e6ddcd', { scale: 2, bump: 1.2 }); const at = (x, y, z, ...m) => { const g = new Group(); g.add(...m); g.position.set(x, y, z); add(g); return g; };
  at(-0.92, 0.014, -0.72, block(1.05, 0.14, 0.44, cloth, 0, 0.05, 0, { bevel: 0.03 }), block(1.05, 0.34, 0.12, cloth, 0, 0.1, -0.19, { bevel: 0.03 }), block(0.12, 0.25, 0.46, cloth, -0.52, 0.05, 0, { bevel: 0.03 }), block(0.12, 0.25, 0.46, cloth, 0.52, 0.05, 0, { bevel: 0.03 }), block(0.24, 0.2, 0.08, linen, -0.32, 0.19, -0.08, { bevel: 0.03 }), block(0.2, 0.17, 0.08, plain('#c9973f', 0.9), 0.32, 0.19, -0.08, { bevel: 0.03 }));
  wall(-1.5, -0.32, 0.014, 0.024, -0.46, 0.5, surfaceMaterial(kit, 'felt', '#b9ab95', { scale: 1.4 })); at(-0.92, 0.02, 0.05, block(0.5, 0.025, 0.3, oak, 0, 0.17, 0), block(0.03, 0.17, 0.26, dark, -0.2, 0, 0), block(0.03, 0.17, 0.26, dark, 0.2, 0, 0));
  const shade = (x, y, z, r, h) => { const m = new MeshStandardMaterial({ color: '#f4e2c2', emissive: '#ffb765', emissiveIntensity: 1.1, side: DoubleSide, roughness: 0.9 }); const c = new Mesh(new CylinderGeometry(r * 0.7, r, h, 24, 1, true), m); c.position.set(x, y, z); return c; };
  const pole = new Mesh(new CylinderGeometry(0.009, 0.009, 0.78, 10), brass); pole.position.set(-0.12, 0.4, -0.82); add(pole, shade(-0.12, 0.84, -0.82, 0.12, 0.15), lamp(-0.16, 0.82, -0.6, 1.5, 2.6), glow(0.9, -0.12, 0.84, -0.7, '#ffb562', 0.32));
  const night = new MeshStandardMaterial({ color: '#1c3350', emissive: '#35577d', emissiveIntensity: 0.55, roughness: 0.15 }); const win = (x, y, ww, h) => { const p = new Mesh(new BoxGeometry(ww, h, 0.01), night); p.position.set(x, y + h / 2, Zb + 0.1); add(p); for (const q of [-ww / 2, 0, ww / 2]) add(block(0.02, h, 0.03, cut, x + q, y, Zb + 0.105)); for (const q of [0, h]) add(block(ww + 0.05, 0.022, 0.035, cut, x, y + q - 0.01, Zb + 0.107)); };
  win(-1.28, 0.5, 0.42, 0.46); win(1.32, 0.5, 0.42, 0.46); add(block(0.34, 0.24, 0.016, brass, -0.62, 0.62, Zb + 0.1), block(0.31, 0.21, 0.018, plain('#274a6d', 0.8), -0.62, 0.635, Zb + 0.1));
  // Bedroom: the bed, a lamp, and a bucket under the drip
  at(0.58, 0.014, -0.62, block(0.66, 0.1, 1.0, oak, 0, 0, 0), block(0.63, 0.13, 0.96, linen, 0, 0.09, 0, { bevel: 0.035 }), block(0.65, 0.05, 0.6, cloth, 0, 0.19, 0.2, { bevel: 0.022 }), block(0.7, 0.44, 0.05, oak, 0, 0, -0.5), block(0.26, 0.08, 0.16, linen, -0.15, 0.21, -0.36, { bevel: 0.03 }), block(0.26, 0.08, 0.16, linen, 0.16, 0.21, -0.36, { bevel: 0.03 }));
  add(block(0.24, 0.26, 0.24, oak, 1.08, 0.014, -1.02), shade(1.08, 0.42, -1.02, 0.08, 0.1), lamp(1.08, 0.5, -0.8, 1.1, 2.2), glow(0.6, 1.08, 0.42, -0.95, '#ffb562', 0.35)); const DX = 1.18, DZ = 0.42;
  const pail = new Mesh(new CylinderGeometry(0.105, 0.078, 0.19, 30, 1, true), plain('#9fb0bf', 0.3, 0.8, { side: DoubleSide })); pail.position.set(DX, 0.11, DZ); pail.castShadow = true; const pool = new Mesh(new CircleGeometry(0.094, 30), new MeshStandardMaterial({ color: '#6fa3c8', roughness: 0.05, metalness: 0.3 })); pool.rotation.x = -Math.PI / 2; pool.position.set(DX, 0.13, DZ); add(pail, pool);

  /* The roof: rafters, deck and shingles on both slopes; the cut shows its thickness */
  const felt = surfaceMaterial(kit, 'felt', '#33383f', { scale: 0.8 }), ply = surfaceMaterial(kit, 'ply', '#b98f5a', { scale: 0.6 }); const sheet = (g, a, b, c, d, h, y, m) => { const e = new Mesh(prism([[a, -c], [b, -c], [b, -d], [a, -d]], { h, bevel: 0.002, scale: m.userData.scale ?? 1, shade: 0.85, bottom: true, off: [a, c] }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; g.add(e); };
  const right = slope(EX, YE, Zf, Math.PI / 2, TH), left = slope(-EX, YE, Zb - 0.1, -Math.PI / 2, TH); add(right, left); const fields = [];
  for (const [g, seed] of [[right, 3], [left, 8]]) {
    for (let i = 0; i < 5; i += 1) { const u = g === right ? 0.005 + i * 0.52 : L - 0.045 - i * 0.52; sheet(g, u, u + 0.04, 0.08, RUN - 0.02, 0.12, -0.032, stud); }
    sheet(g, 0, L, 0, RUN, 0.028, 0, ply); sheet(g, 0, L, 0, RUN, 0.006, 0.008, felt);
    const f = shingles(kit, [[0, 0], [L, 0], [L, RUN], [0, RUN]], { expo: 0.1, wide: 0.17, thick: 0.012, scale: 0.95, seed, colors: ['#5a616b', '#4a5059', '#6a727d', '#535963', '#615d5b'] }); f.position.y = 0.01; g.add(f); fields.push(f);
  }
  add(caps(kit, V(0, YE + EX * tan + 0.02, Zb - 0.08), V(0, YE + EX * tan + 0.02, Zf), 'shingle', { r: 0.095, step: 0.16, drop: 0.62, colors: ['#5a616b', '#4a5059', '#6a727d'] }));
  for (let i = 0; i < 4; i += 1) { const z = Zf - 0.025 - i * 0.52; for (const [a, b, c, d] of [[0, 1.33, 0, YE + EX * tan - 0.16], [0, 1.34, 0.62, YE + (EX - 0.62) * tan - 0.13], [0, 1.34, -0.62, YE + (EX - 0.62) * tan - 0.13]]) { const e = beamLine(V(a, b, z), V(c, d, z), stud, 0.045); e.material = plain('#b58450', 0.8); e.castShadow = true; add(e); } }
  // Missing and slipped shingles on the right slope, over the leak
  const HV = 1.22, HU = 0.46; const near3 = [...fields[0].items].sort((a, b) => Math.hypot(a.hx - HU, -a.hz - HV) - Math.hypot(b.hx - HU, -b.hz - HV)); near3.slice(0, 5).forEach((i) => { i.s = 0.0001; }); near3.slice(5, 9).forEach((i, n) => { i.y = i.hy + 0.022; i.rx = i.hrx - 0.12; i.rz = (n - 1.5) * 0.16; i.z = i.hz + 0.07 + n * 0.02; }); fields[0].flush();
  sheet(right, HU - 0.12, HU + 0.13, HV - 0.09, HV + 0.1, 0.004, 0.0165, surfaceMaterial(kit, 'ply', '#d9b27c', { scale: 0.9 })); sheet(right, HU - 0.07, HU + 0.05, HV - 0.05, HV + 0.04, 0.002, 0.018, plain('#20140c', 1));
  const hole = V(EX - HV * cos, YE + HV * sin, Zf - HU);

  /* Gutters; the left one empties by its downspout, carrying granules */
  const metal = plain('#c9d2da', 0.35, 0.6); for (const s of [-1, 1]) { const g = new Mesh(new CylinderGeometry(0.06, 0.06, L, 20, 1, true, -Math.PI / 2, Math.PI), metal); metal.side = DoubleSide; g.rotation.set(Math.PI / 2, 0, 0); g.position.set(s * (EX + 0.045), YE + 0.012, (Zf + Zb - 0.1) / 2); g.rotation.z = 0; g.castShadow = true; add(g); }
  const SX = -HW - 0.075, SZ = 0.68; const pipe = (a, b) => { const e = beamLine(a, b, metal, 0.062); e.castShadow = true; add(e); }; pipe(V(-EX - 0.04, YE - 0.03, SZ), V(-EX - 0.04, YE - 0.1, SZ)); pipe(V(-EX - 0.04, YE - 0.09, SZ), V(SX, YE - 0.24, SZ)); pipe(V(SX, YE - 0.22, SZ), V(SX, 0.14, SZ)); pipe(V(SX, 0.15, SZ), V(SX - 0.16, 0.075, SZ)); for (const y of [0.32, 0.72]) add(block(0.085, 0.022, 0.085, metal, SX, y, SZ));
  const splash = block(0.5, 0.045, 0.3, pale, SX - 0.36, -0.03, SZ); add(splash); const N = 420, grit = new InstancedMesh(new BoxGeometry(0.012, 0.01, 0.012), plain('#fff', 0.85), N); grit.castShadow = grit.receiveShadow = true; grit.frustumCulled = false; const gs = Array.from({ length: N }, (_, i) => { const a = rnd() * 6.28, r = rnd() ** 0.7; return { x: SX - 0.36 + Math.cos(a) * r * 0.27, z: SZ + Math.sin(a) * r * 0.15, y: 0.02 + (1 - r) * 0.045 * rnd(), k: rnd(), c: ['#3f454d', '#6a717b', '#8d8781', '#2e3238'][i % 4] }; }); gs.forEach((g, i) => grit.setColorAt(i, new Color(g.c))); add(grit);
  const stream = new Mesh(new CylinderGeometry(0.02, 0.035, 0.12, 12, 1, true), new MeshStandardMaterial({ color: '#8fbfe0', transparent: true, opacity: 0.5, roughness: 0.05 })); stream.position.set(SX - 0.2, 0.045, SZ); stream.rotation.z = -1.0; add(stream);

  /* The leak: light through the hole, water along the rafter, the stain, the drip */
  const water = light('#1f86ff', 0.95), WX = DX + 0.02; const wy = (x) => YE + (EX - x) * tan - 0.125; const zw = Zf + 0.018; const trail = [V(hole.x, wy(hole.x) + 0.06, zw), V((hole.x * 0.6 + WX * 0.4), wy(hole.x * 0.6 + WX * 0.4) - 0.01, zw), V(WX, wy(WX) - 0.02, zw), V(WX, 1.34, zw), V(WX, 1.2, zw)]; const wet = new Group(); trail.slice(1).forEach((p, i) => { wet.add(beamLine(trail[i], p, water, 0.021)); }); add(wet);
  const shaft = new Mesh(new ConeGeometry(0.2, 0.42, 32, 1, true), new MeshBasicMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.16, side: DoubleSide, depthWrite: false, blending: AdditiveBlending })); shaft.position.set(hole.x - 0.05, hole.y - 0.24, hole.z); shaft.rotation.z = -0.2; add(shaft, lamp(hole.x - 0.15, hole.y - 0.26, hole.z, 0.7, 1.2, '#cfe4ff')); const damp = new Mesh(new CircleGeometry(0.2, 30), plain('#5b4527', 1)); damp.rotation.x = -Math.PI / 2; damp.scale.set(1.2, 0.8, 1); damp.position.set(WX, 1.318, Zf - 0.28); add(damp);
  const stain = new Group(); [[0.27, '#c9ab7c', 0.5], [0.2, '#a97f4b', 0.55], [0.15, '#d2b88d', 0.6], [0.08, '#8a6234', 0.6]].forEach(([r, c, o], n) => { const g = new CircleGeometry(r, 48); const p = g.attributes.position; for (let i = 1; i < p.count; i += 1) { const a = Math.atan2(p.getY(i), p.getX(i)); const k = 1 + 0.14 * Math.sin(a * 3 + n) + 0.08 * Math.sin(a * 7 + n * 2); p.setXY(i, p.getX(i) * k * 1.2, p.getY(i) * k); } const m = new Mesh(g, new MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -n - 1 })); m.rotation.x = Math.PI / 2; m.position.y = 1.198 - n * 0.0012; m.renderOrder = n; stain.add(m); }); stain.position.set(DX, 0, DZ); add(stain, lamp(DX, 0.75, DZ + 0.2, 0.5, 1.1, '#ffe2b8'));
  const drops = [0, 0.5].map((o) => { const d = new Mesh(new SphereGeometry(0.014, 12, 10), new MeshStandardMaterial({ color: '#a9d6f5', roughness: 0.02, metalness: 0.2, emissive: '#3c87c0', emissiveIntensity: 0.5 })); d.userData.o = o; add(d); return d; });

  /* Gold rings that say where to look */
  const spots = [V(hole.x + 0.055, hole.y + 0.085, hole.z), V(SX - 0.36, 0.06, SZ), V(DX, 1.185, DZ), V((hole.x + WX) / 2, wy((hole.x + WX) / 2), Zf + 0.05)]; const rings = spots.map((p, i) => { const m = light(GOLD, 0); const r = new Mesh(new TorusGeometry([0.3, 0.36, 0.36, 0.27][i], 0.009, 10, 64), m); r.position.copy(p); if (i === 0) { r.rotation.order = 'YXZ'; r.rotation.set(TH - Math.PI / 2, Math.PI / 2, 0); } else if (i < 3) r.rotation.x = Math.PI / 2; add(r); return { r, m, k: 0 }; });
  const wetWeather = rain(kit.small ? 700 : 1300, [-3.5, 3.5], [-2.1, 0.92], 3.6, { len: 0.16, wind: 0.07, dry: (x, z) => (Math.abs(x + 0.1) < EX + 0.12 && z > Zb - 0.1 ? YE + (EX - Math.min(EX, Math.abs(x + 0.1))) * tan : 0) }); add(wetWeather);

  let on = state; const M = new Matrix4(), Q = new Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0), v = V(0, 0, 0);
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(s, instant) { on = s; const to = VIEW[s]; Object.assign(cam.to, to, { look: [...to.look] }); if (instant) Object.assign(cam.now, to, { look: [...to.look] }); },
    size(cw, ch) { cam.fit = clamp(1.3 / (cw / ch), 1, 1.5); },
    pins(cw, ch, el) { el.querySelectorAll('[data-pin]').forEach((b, i) => { v.copy(spots[i]).project(w.camera); b.style.translate = `calc(${clamp(v.x * 0.5 + 0.5, 0.05, 0.95) * el.clientWidth}px - 50%) calc(${clamp(-v.y * 0.5 + 0.5, 0.07, 0.93) * el.clientHeight}px - 50%)`; }); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); lawn.userData.wind.value = t * 1.6; wetWeather.userData.set(still ? 3 : t, 1);
      rings.forEach((q, i) => { q.k = still ? +(i === on) : near(q.k, i === on ? 1 : 0, dt, 3); q.m.opacity = q.k; q.m.color.set(GOLD).multiplyScalar(1.4); q.r.visible = q.k > 0.01; q.r.scale.setScalar(1 + 0.05 * Math.sin(t * 2.6) + (1 - q.k) * 0.5); });
      water.opacity = 0.55 + 0.35 * Math.sin(t * 5); shaft.material.opacity = 0.14 + 0.04 * Math.sin(t * 1.3);
      drops.forEach((d) => { const c = ((still ? 0.33 : t * 0.62) + d.userData.o) % 1; const hang = 0.45; const f = Math.max(0, (c - hang) / (1 - hang)); d.position.set(DX, c < hang ? 1.19 - c * 0.02 : 1.18 - f * f * 1.05, DZ); d.scale.set(1, c < hang ? 0.5 + c * 1.6 : 1.35, 1); d.visible = d.position.y > 0.13; }); pool.scale.setScalar(1 + 0.02 * Math.sin(t * 9));
      gs.forEach((g, i) => { const moving = i < 70; if (moving) { const c = (g.k + t * 0.5) % 1; P.set(SX - 0.17 - c * (0.12 + g.k * 0.3), Math.max(g.y, 0.08 - c * 0.2), SZ + (g.z - SZ) * c); } else P.set(g.x, g.y, g.z); grit.setMatrixAt(i, M.compose(P, Q, S)); }); grit.instanceMatrix.needsUpdate = true;
    },
  };
}
