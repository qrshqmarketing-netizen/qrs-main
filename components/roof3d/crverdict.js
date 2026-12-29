// "Now, next year, or can it wait?": the same building, surveyed three times. A gold line crosses the roof and colors it by condition: blue is sound, amber is worn, red has
// failed. `state` 0 can wait, 1 next year's budget, 2 due now. In the order of `verdict.items` in data/pages/commercialReplacement.js. An idea, not a measurement.
import { Color } from 'three';
import { block, clamp, glow, orbit, outBack, plain, smooth, world } from './kit';
import { beamLine, drone, floorShadow, light } from './roof';
import { ring } from './flat';
import { V, pond } from './flatparts';
import { C, store } from './crparts';

const { x0, x1, z0, z1, H } = C, STILL = 6.2; const SOUND = ['#4f8fc4', '#5d9ccf', '#4482b8'], WORN = ['#e3a53a', '#d9952c', '#eeb652'], FAIL = ['#c8432a', '#d65432', '#b5371f'];
// where it is bad, for each verdict: [x, z, reach, how bad (1 worn, 2 failed)]
const BAD = [[[-0.62, -0.1, 0.36, 2]], [[1.0, 0.2, 1.15, 1], [1.9, -0.5, 0.9, 1], [0.35, 0.55, 0.3, 2], [-1.6, 0.6, 0.35, 1]], [[-1.7, 0.1, 0.8, 2], [-0.5, 0.5, 0.75, 2], [0.7, -0.4, 0.8, 2], [1.85, 0.35, 0.75, 2], [0, 0, 1.9, 1], [-1.4, -0.7, 0.9, 1], [1.6, -0.7, 0.9, 1]]]; const PINS = [[[-0.62, -0.1]], [[0.35, 0.55], [1.0, 0.2], [1.9, -0.5]], [[-1.7, 0.1], [-0.5, 0.5], [0.7, -0.4], [1.85, 0.35], [-1.4, -0.7]]];
export default function crverdict(kit, state) {
  const w = world({ fov: 26, sun: [-3.6, 6.4, 4.2], reach: 4, power: 3.2, small: kit.small, color: '#fff0dc' }); w.scene.environmentIntensity = 0.7; const add = (...m) => w.scene.add(...m); add(floorShadow(12, 9, 0, 0.34)); const s = store(kit, { seed: 9 }), u = s.userData; add(s); const items = u.sec.flatMap((q) => q.old.items.map((i) => ({ i, f: q.old, own: i.now.clone(), to: new Color() }))); const grey = new Color();
  const plan = (n) => items.forEach((q) => { let b = 0; BAD[n].forEach(([x, z, r, k]) => { if (Math.hypot(q.i.hx - x, (q.i.hz - z) * 1.1) < r * (0.86 + q.i.k * 0.24)) b = Math.max(b, k); }); q.to.set([SOUND, WORN, FAIL][b][Math.floor(q.i.k * 2.99)]); });
  const seams = [-1.95, -1.1, -0.25, 0.5, 1.25, 2.1].map((x, i) => { const g = block(0.02, 0.006, 0.9, plain('#15181c', 0.9), x, H + 0.034, -0.2 + (i % 2) * 0.35); g.rotation.y = (i % 2 ? 1 : -1) * 0.05; add(g); return g; }), ponds = [[-1.75, 0.35, 0.27], [0.75, -0.15, 0.32]].map(([x, z, r], i) => { const p = pond(r, i + 2); p.position.set(x, H + 0.04, z); add(p); return p; }), patches = [[-1.15, -0.75], [-0.3, 0.72], [0.35, -0.75], [1.35, 0.6], [2.1, -0.1]].map(([x, z], i) => { const p = block(0.3, 0.012, 0.24, plain(['#23282e', '#3d434a', '#2b3036'][i % 3], 0.95), x, H + 0.03, z); p.rotation.y = i * 0.5; add(p); return p; });
  const fly = drone({ s: 1.25 }), lm = light('#ffd27a', 0), bar = block(0.022, 0.01, z1 - z0, lm, 0, H + 0.05, (z0 + z1) / 2); bar.castShadow = false; add(fly, bar); const pins = Array.from({ length: 5 }, () => { const r = ring(0.2); add(r); const m = light('#ffc75c', 0), b = beamLine(V(0, 0, 0), V(0, 0.62, 0), m, 0.012), g = glow(0.5, 0, 0, 0, '#ffb24a', 0); b.castShadow = false; add(b, g); return { r, b, m, g }; });
  const cam = orbit(w.camera, { yaw: 0.26, pitch: 0.78, dist: 9.7, look: [0, 0.78, 0.02], sway: 0.18, drift: 0.05 }); let on = state, clock = 0, last = -99; const rest = () => { plan(on); last = -99; seams.forEach((q, i) => { q.visible = on === 2 || (on === 1 && i > 3); }); ponds.forEach((q, i) => { q.visible = on === 2; }); patches.forEach((q, i) => { q.visible = on === 2 || (on === 1 && i === 3); }); }; rest();
  return { scene: w.scene, camera: w.camera, moving: true, set(n, instant) { if (n !== on || instant) { on = n; clock = 0; rest(); } }, size(cw, ch) { cam.fit = clamp(1.5 / (cw / ch), 0.95, 1.55); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); clock += dt; u.spin(t); const c = still ? STILL : Math.min(clock, 7.5); const f = smooth(0.4, 4.4, c), x = x0 - 0.3 + f * (x1 - x0 + 0.6); fly.position.set(x, H + 0.95 + smooth(4.4, 5.6, c) * 0.9, Math.sin(c * 1.6) * 0.2); fly.visible = c < 5.7; fly.userData.fly(t, dt); fly.userData.aim(0.9, 0.42, c < 4.5 ? 1 : 0); bar.position.x = x; lm.opacity = c < 4.5 ? 0.95 : 0; bar.visible = c < 4.5;
      if (Math.abs(x - last) > 0.004) { last = x; items.forEach((q) => { const k = smooth(-0.08, 0.1, x - q.i.hx); q.i.now.copy(grey.copy(q.own)).lerp(q.to, k * 0.88); q.f.dye(q.i); }); }
      pins.forEach((q, i) => { const a = PINS[on][i], k = a ? clamp((c - 4.5 - i * 0.22) / 0.45) : 0; q.r.visible = q.b.visible = k > 0.01; q.g.material.opacity = k * 0.35; q.m.opacity = 0.9 * k; q.r.userData.m.opacity = k; if (a) { q.r.position.set(a[0], H + 0.06, a[1]); q.r.scale.setScalar(Math.max(0.01, outBack(k)) * (1 + 0.06 * Math.sin(t * 3 + i))); q.b.position.set(a[0], H + 0.37, a[1]); q.g.position.set(a[0], H + 0.72, a[1]); } });
    } };
}
