// "Pick your roof size": one home that grows with the size picked for the plan prices. `state` 0 to 2; a gold line on the ground goes round what is there.
import { Group } from 'three';
import { clamp, near, orbit, outBack, smooth, world } from './kit';
import { beamLine, light } from './roof';
import { box, car, lampPost } from './flat';
import { plot, simple } from './houses';
import { V } from './careparts';
import { surfaceMaterial } from './kit';

const VIEW = [{ dist: 6.6, look: [-0.1, 0.42, 0.1] }, { dist: 7.9, look: [0.28, 0.42, 0.1] }, { dist: 9.2, look: [0.02, 0.5, 0.1] }].map((v) => ({ yaw: 0.34, pitch: 0.4, ...v }));
export default function carehome(kit, state) {
  const w = world({ fov: 25, sun: [-4, 5.4, 4.6], reach: 3.9, power: 3.2, small: kit.small, color: '#ffe0b6' }); w.scene.environmentIntensity = 0.72; const add = (...m) => w.scene.add(...m);
  const lot = plot(kit, 6.2, 3.5, { seed: 6, count: 11000, path: [-0.2, 0.2, 0.6, 1.72], green: [[-2.75, -1.1, 0.85, 0.4], [2.8, -1.15, 0.8, 0.38], [-1.05, 1.0, 0, 0.16], [0.6, 0.95, 0, 0.14], [-2.7, 0.9, 0, 0.18], [2.75, 1.0, 0, 0.17]] }); add(lot, box(1.24, 1.98, -0.03, 0.013, 0.5, 1.74, surfaceMaterial(kit, 'concrete', '#c9c1b3', { scale: 0.8 }))); const post = lampPost(0.7); post.position.set(0.42, 0, 1.45); add(post); const auto = car('#29507c'); auto.scale.setScalar(0.8); auto.position.set(1.62, 0.015, 1.12); add(auto);
  const o = { kinds: ['shingle'], colors: ['#6f665d', '#5f574f', '#80766b', '#675e55', '#776b5c'], wall: '#e4dac8' }; const core = simple(kit, { ...o, w: 1.9, d: 1.2, h: 0.66, seed: 3 }), wing = new Group(), up = new Group(); const a = simple(kit, { ...o, w: 1.15, d: 1.05, h: 0.56, seed: 8, doorC: '#efe9de', pitch: 0.46 }); a.position.set(1.44, 0, -0.02); wing.add(a); const b = simple(kit, { ...o, w: 1.2, d: 1.25, h: 0.6, stories: 2, seed: 12, pitch: 0.46 }); b.position.set(-1.46, 0, -0.06); up.add(b); add(core, wing, up);
  const lines = [[-1.12, 1.12, -0.86, 0.86], [-1.12, 2.24, -0.86, 0.86], [-2.28, 2.24, -0.94, 0.86]].map(([x0, x1, z0, z1]) => { const m = light('#ffc75c', 0); m.color.multiplyScalar(1.25); const g = new Group(); for (const [p, q] of [[V(x0, 0, z1), V(x1, 0, z1)], [V(x1, 0, z1), V(x1, 0, z0)], [V(x1, 0, z0), V(x0, 0, z0)], [V(x0, 0, z0), V(x0, 0, z1)]]) { const l = beamLine(p, q, m, 0.022); l.position.y = 0.05; g.add(l); } add(g); return { m, k: 0 }; });
  const cam = orbit(w.camera, { ...VIEW[state], sway: 0.24, drift: 0.09 }); let on = state; const K = [state > 0 ? 1 : 0, state > 1 ? 1 : 0]; let pop = 1;
  const show = (g, k) => { const e = k > 0.999 ? 1 : outBack(k); g.visible = k > 0.01; g.scale.set(1, Math.max(0.001, e), 1); };
  return { scene: w.scene, camera: w.camera, moving: true, set(s, instant) { if (s !== on) pop = 0; on = s; Object.assign(cam.to, VIEW[s]); if (instant) { Object.assign(cam.now, VIEW[s], { look: [...VIEW[s].look] }); K[0] = +(s > 0); K[1] = +(s > 1); pop = 1; } }, size(cw, ch) { cam.fit = clamp(1.75 / (cw / ch), 0.92, 1.5); },
    update(t, dt, p, still) { cam(t, dt, p, still); lot.userData.lawn.userData.wind.value = t; pop = still ? 1 : clamp(pop + dt * 0.8); [1, 2].forEach((n) => { const goal = +(on >= n); K[n - 1] = still ? goal : clamp(K[n - 1] + Math.sign(goal - K[n - 1]) * Math.min(Math.abs(goal - K[n - 1]), dt / 1.1)); }); show(wing, K[0]); show(up, K[1]); lines.forEach((l, i) => { l.k = still ? +(i === on) : near(l.k, +(i === on), dt, 5); l.m.opacity = l.k * (0.8 + 0.2 * Math.sin(t * 2.4)) * smooth(0, 0.4, pop); }); } };
}
