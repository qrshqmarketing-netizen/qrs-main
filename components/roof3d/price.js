// "Six things move the number": two homes side by side, the left one costs less, the right one more. `state` is the row of the table: 0 size, 1 slope, 2 height,
// 3 material, 4 old layers, 5 the deck.
import { Group, Mesh, Vector3 } from 'three';
import { block, clamp, lamp, near, orbit, outBack, plain, prism, smooth, surfaceMaterial, world } from './kit';
import { GOLD, beamLine, floorShadow, light, shingles } from './roof';
import { blot } from './rooms';
import { SLATE, plot, simple } from './houses';

const GAP = 1.62; const STILL = { 5: 3.1 };
export default function price(kit, state) {
  const w = world({ fov: 22, sun: [-4, 6, 5], reach: 3.6, power: 3.1, small: kit.small, color: '#ffe3c2' }); w.scene.environmentIntensity = 0.66; const root = new Group(); w.scene.add(root); const V = (x, y, z) => new Vector3(x, y, z); const cam = orbit(w.camera, { yaw: 0.0, pitch: 0.3, dist: 9.6, look: [0, 0.56, 0], sway: 0.16, drift: 0.05 });
  const lawns = [-1, 1].map((s) => { const p = plot(kit, 2.9, 2.2, { seed: 4 + s, count: 4200, path: [-0.12, 0.12, 0.4, 1.1], green: [[s * -1.2, 0.8, 0, 0.13], [s * 1.25, -0.7, 0.5, 0.22]] }); p.position.x = s * GAP; root.add(p, floorShadow(3.4, 2.8, -0.17, 0.22)); root.children.at(-1).position.x = s * GAP; return p.userData.lawn; });
  const base = { w: 1.75, d: 1.05, h: 0.6, pitch: 0.46, colors: SLATE };
  // A home with its front slope opened down to the deck; userData.act plays on it
  const opened = (kind) => { const g = simple(kit, { ...base, seed: 7 }); const { roof } = g.userData; const s = roof.slopes[0].g; roof.skins.shingle[0].visible = false; const L = 2.03, R = (1.33 / 2) / Math.cos(0.46); const sheet = (p, a, b, c, d, h, y, m) => { const e = new Mesh(prism([[a, -c], [b, -c], [b, -d], [a, -d]], { h, bevel: 0.002, scale: 0.8, shade: 0.75, bottom: true, off: [a, c] }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; p.add(e); return e; };
    const ply = surfaceMaterial(kit, 'ply', '#c39a63', { scale: 0.6 }), fresh = surfaceMaterial(kit, 'ply', '#e2bd85', { scale: 0.6 }); const cuts = [[0, 0.72, 0, 0.36], [0.72, 1.44, 0, 0.36], [1.44, L, 0, 0.36], [0, 0.42, 0.36, R], [0.42, 1.12, 0.36, R], [1.12, 1.68, 0.36, R], [1.68, L, 0.36, R]];
    if (kind.startsWith('layers')) { const n = kind === 'layers1' ? 1 : 3; const pal = [['#6f675d', '#5d564e', '#7f766a'], ['#7d6a58', '#8b7763', '#6d5b4b'], SLATE]; const fs = Array.from({ length: n }, (_, i) => { const f = shingles(kit, [[0, 0], [L, 0], [L, R], [0, R]], { expo: 0.085, wide: 0.15, seed: 21 + i, colors: pal[n === 1 ? 2 : i] }); s.add(f); return f; }); g.userData.act = (c) => { const k = smooth(0.4, 1.6, c) * (1 - smooth(6.4, 7.2, c)); fs.forEach((f, i) => { f.position.y = 0.008 + i * 0.014 + k * (0.13 + i * 0.2); f.position.z = 0; }); }; } else {
      const soft = kind === 'deck1' ? [1, 4, 6] : []; const list = cuts.map(([a, b, c, d], i) => { const e = sheet(s, a + 0.004, b - 0.004, c + 0.004, d - 0.004, 0.02, 0.022, ply); if (!soft.includes(i)) return null; for (const [x, z, r] of [[0.4, 0.5, 0.13], [0.62, 0.4, 0.08], [0.3, 0.66, 0.07]]) { const m = new Mesh(blot(r, i + x * 9), plain('#33231a', 1)); m.rotation.x = -Math.PI / 2; m.position.set(a + (b - a) * x, 0.002, -(c + (d - c) * z)); e.add(m); } const f = sheet(s, a + 0.004, b - 0.004, c + 0.004, d - 0.004, 0.02, 0.024, fresh); return { e, f }; }).filter(Boolean); g.userData.act = (c) => list.forEach(({ e, f }, i) => { const o = smooth(2 + i * 0.7, 2.8 + i * 0.7, c) * (1 - smooth(7.6, 7.61, c)), k = clamp((c - 2.9 - i * 0.7) / 0.6); e.position.y = 0.022 + o * 0.7; e.scale.setScalar(1 - smooth(0.6, 1, o) || 0.001); e.visible = o < 0.99; f.visible = k > 0 && c < 7.6; f.position.y = 0.024 + (1 - outBack(k)) * 0.6; }); }
    return g; };
  const MAKE = [
    () => [simple(kit, { ...base, w: 1.25, d: 0.9, seed: 3 }), simple(kit, { ...base, w: 2.35, d: 1.45, seed: 4 })],
    () => [simple(kit, { ...base, pitch: 0.22, seed: 5 }), simple(kit, { ...base, pitch: 0.92, seed: 6 })],
    () => [simple(kit, { ...base, seed: 8 }), simple(kit, { ...base, stories: 2, seed: 9 })],
    () => [simple(kit, { ...base, seed: 10 }), simple(kit, { ...base, kinds: ['tile'], wall: '#efe6d6', seed: 11 })],
    () => [opened('layers1'), opened('layers3')],
    () => [opened('deck0'), opened('deck1')],
  ];
  /* A gold line that measures the row's difference */
  const gm = light(GOLD, 0), marks = MAKE.map(() => null); const measure = (row) => { const g = new Group(), arrow = (a, b) => { const d = V(0, 0, 0).copy(b).sub(a).normalize(), n = V(-d.y, d.x, 0).multiplyScalar(0.06); g.add(beamLine(a, b, gm, 0.014)); for (const q of [a, b]) g.add(beamLine(q.clone().sub(n), q.clone().add(n), gm, 0.014)); }; [-1, 1].forEach((s) => { const x = s * GAP; if (row === 0) { const h = s < 0 ? 0.765 : 1.315; arrow(V(x - h, 0.03, s < 0 ? 0.72 : 0.98), V(x + h, 0.03, s < 0 ? 0.72 : 0.98)); } if (row === 1) { const p = s < 0 ? 0.22 : 0.92, r = 0.665; const z = r + 0.04; g.add(beamLine(V(x + 1.04, 0.62, z), V(x + 1.04, 0.62 + r * Math.tan(p), 0), gm, 0.018), beamLine(V(x + 1.04, 0.62, z), V(x + 1.04, 0.62, 0), gm, 0.01), beamLine(V(x + 1.04, 0.62, 0), V(x + 1.04, 0.62 + r * Math.tan(p), 0), gm, 0.01)); } if (row === 2) arrow(V(x - s * 1.12, 0, 0.7), V(x - s * 1.12, s < 0 ? 0.6 : 1.2, 0.7)); }); root.add(g); return g; };
  const pairs = MAKE.map(() => null); const get = (i) => { if (!pairs[i]) { pairs[i] = MAKE[i](); pairs[i].forEach((h, n) => { h.position.x = (n ? 1 : -1) * GAP; root.add(h); }); marks[i] = measure(i); } return pairs[i]; };
  const spark = lamp(GAP, 1.6, 1.2, 0, 2.6, '#ffc065'); root.add(spark, block(0.012, 0.01, 1.8, light('#8fb0d3', 0.35), 0, -0.16, 0)); let on = state, clock = 9, last = -1, back = 0; get(on);
  return {
    scene: w.scene, camera: w.camera, moving: true, set(n, instant) { if (n !== on) { last = on; clock = 0; } on = n; get(on); if (instant) { clock = 9; last = -1; } back = 0; }, size(cw, ch) { cam.fit = clamp(1.9 / (cw / ch), 0.9, 1.5); },
    update(t, dt, p, still) { cam(t, dt, p, still); clock += dt; back += dt; lawns.forEach((l) => { l.userData.wind.value = t; }); pairs.forEach((q, i) => { if (!q) return; const inn = still ? +(i === on) : i === on ? outBack(clamp((clock - 0.28) / 0.6)) : i === last ? 1 - smooth(0, 0.3, clock) : 0; q.forEach((h, n) => { const k = i === on && !still ? outBack(clamp((clock - 0.28 - n * 0.14) / 0.6)) : inn; h.visible = k > 0.01; h.scale.setScalar(Math.max(0.01, k)); h.userData.act?.(still ? STILL[i] ?? 4 : back % 8); }); marks[i].visible = i === on; }); gm.opacity = still ? 1 : near(gm.opacity, clock > 0.9 ? 0.75 + 0.25 * Math.sin(t * 2.6) : 0, dt, 5); spark.intensity = still ? 0.5 : 0.5 * smooth(0.8, 1.6, clock); },
  };
}
