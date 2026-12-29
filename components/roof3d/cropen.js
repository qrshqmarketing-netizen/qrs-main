// Beside the introduction of the Commercial Roof Replacement page: a store cut open from the front. Downstairs people shop; upstairs the roof is replaced over their heads,
// one section after another. Every pose follows from the clock.
import { Group } from 'three';
import { BRASS, block, clamp, lamp, orbit, plain, smooth, surfaceMaterial, world } from './kit';
import { floorShadow } from './roof';
import { box, person } from './flat';
import { pendant } from './rooms';
import { C, at, crew, mid, store } from './crparts';

const EACH = 4.2, LOOP = 21, STILL = 6.6;
export default function cropen(kit) {
  const w = world({ fov: 25, sun: [-3.6, 6.4, 5.4], reach: 4, power: 3.1, small: kit.small, color: '#ffe6c6' }); w.scene.environmentIntensity = 0.62; const add = (...m) => w.scene.add(...m); add(floorShadow(12, 9, -0.12, 0.34)); const { H } = C; const s = store(kit, { cut: true }), u = s.userData; add(s);
  add(block(5.3, 0.1, 2.5, plain('#14263a', 0.5, 0.2), 0, -0.12, -0.05), block(5.33, 0.014, 2.53, BRASS(), 0, -0.06, -0.05), box(C.x0, C.x1, -0.02, 0.012, C.z0, C.z1, surfaceMaterial(kit, 'wood', '#b98a5a', { scale: 0.8, vertex: false })));
  /* the store */ const oak = surfaceMaterial(kit, 'wood', '#8a6238', { scale: 0.9, vertex: false }), goods = ['#c65a3a', '#e2b552', '#3f7d5a', '#2f6fa8', '#e8e0cf', '#8a4b7a'].map((c) => plain(c, 0.7)); let q = 7; const r = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }; const shelf = (x, z, len, turn = 0) => { const g = new Group(); g.add(block(len, 0.5, 0.03, oak, 0, 0, 0)); for (let l = 0; l < 3; l += 1) { g.add(block(len, 0.016, 0.22, oak, 0, 0.05 + l * 0.16, 0.02)); for (let i = 0; i < len / 0.075 - 1; i += 1) g.add(block(0.05, 0.06 + r() * 0.05, 0.07, goods[Math.floor(r() * 6)], -len / 2 + 0.06 + i * 0.075, 0.066 + l * 0.16, 0.075)); } add(at(g, x, 0.012, z, turn)); };
  shelf(-1.62, -0.92, 1.2); shelf(-0.2, -0.92, 1.3); shelf(1.35, -0.92, 1.4); shelf(-1.0, -0.12, 0.95); shelf(0.42, -0.12, 0.95); const till = new Group(); till.add(block(0.8, 0.26, 0.28, plain('#0f3f70', 0.6), 0, 0, 0), block(0.86, 0.024, 0.34, plain('#e9e2d2', 0.4), 0, 0.26, 0), block(0.14, 0.12, 0.02, plain('#1b2027', 0.3, 0.4), 0.15, 0.285, 0)); add(at(till, 1.72, 0.012, 0.2)); for (const x of [-1.6, -0.2, 1.2]) { const p = pendant(); p.position.set(x, H - 0.17, 0.35); add(p, lamp(x, 0.62, 0.45, 0.5, 1.7, '#ffcf98')); }
  const folk = [['#8a4b3a', -1.9, 0.5, 0.9, 0], ['#3d5a78', -0.2, 0.62, -0.7, 2], ['#5d6b4b', 0.8, 0.46, 0.6, 4.4], ['#b08a4a', -1.2, 0.3, -0.5, 1.1]].map(([coat, x, z, v, o]) => { const p = person({ coat, s: 1.35 }); add(p); return { p, x, z, v, o }; }); const clerk = person({ coat: '#0f3f70', s: 1.35 }); add(at(clerk, 1.72, 0.012, 0.0));
  const men = crew(3); add(...men); const cam = orbit(w.camera, { yaw: 0.24, pitch: 0.36, dist: 11, look: [0, 0.6, 0], sway: 0.2, drift: 0.07 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.25 / (cw / ch), 0.92, 1.5); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); u.spin(t); const c = still ? STILL : t % LOOP, back = smooth(18.8, 20.4, c); u.sec.forEach((q2, i) => { const a = 0.4 + i * EACH; q2.set(Math.min(1 - back, clamp((c - a) / 1.4)), Math.min(1 - back, clamp((c - a - 1.3) / 0.5)), Math.min(1 - back, clamp((c - a - 1.8) / 2.2))); }); const k = clamp((c - 0.4) / EACH, 0, 3.4), x = mid(Math.floor(k)) + 0.3 * smooth(0.85, 1, k % 1);
      men.forEach((m, i) => { const o = i * 2.1; m.visible = c < 18.6; m.position.set(clamp(x + [-0.5, 0.42, -0.1][i] + Math.sin(t * 0.5 + o) * 0.08, -2.2, 2.2), H + 0.03, [0.55, 0.2, -0.75][i]); m.rotation.y = [1.2, -1.4, 0.4][i] + Math.sin(t * 0.4 + o) * 0.3; m.userData.walk(t + o, 0.35); });
      folk.forEach((f) => { const a = t * 0.28 * Math.sign(f.v) + f.o; f.p.position.set(f.x + Math.sin(a) * Math.abs(f.v) * 0.55, 0.012, f.z); const v = Math.cos(a) * Math.sign(f.v); f.p.rotation.y = Math.abs(v) < 0.25 ? Math.PI : v > 0 ? Math.PI / 2 : -Math.PI / 2; f.p.userData.walk(t + f.o, Math.min(1, Math.abs(v) * 1.6)); });
    } };
}
