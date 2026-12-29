// Beside the introduction of the Tile Lift & Relay page: "Keep your tile. Replace the layer underneath." The tiles rise and wait in their pattern, the worn
// underlayment rolls away, new underlayment rolls out over the deck, and the same tiles come down again.
import { PointLight } from 'three';
import { clamp, glow, orbit, smooth, world } from './kit';
import { floorShadow } from './roof';
import { sample } from './relayparts';

const LOOP = 13;
export default function relayswap(kit) {
  const w = world({ fov: 25, sun: [-3.4, 5.4, 4.0], reach: 2.8, power: 3.4, small: kit.small, color: '#ffe2bc' }); w.scene.environmentIntensity = 0.68; w.scene.add(floorShadow(7, 6, -0.62, 0.4));
  const g = sample(kit, { w: 2.5, r: 1.8, k: 1.6, seed: 9 }); w.scene.add(g); const u = g.userData; const lampG = new PointLight('#ffc46a', 0, 2.6, 1.4); u.s.add(lampG); const halo = glow(1.6, 0, 0.1, 0, '#ffb54a', 0); u.s.add(halo); const cam = orbit(w.camera, { yaw: 0.36, pitch: 0.36, dist: 8.7, look: [0, 0.4, 0], sway: 0.26, drift: 0.07 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.2 / (cw / ch), 0.95, 1.4); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); const c = still ? 6.0 : t % LOOP; u.lift(smooth(0.9, 3.2, c) * (1 - smooth(8.2, 10.6, c)), 0.86, t); u.old.run(1 - smooth(3.2, 5.0, c)); const k = smooth(5.0, 7.0, c); u.fresh.run(k); if (c > LOOP - 0.5) { u.old.run(0); u.fresh.run(1); } if (c < 0.9) { u.old.run(1); u.fresh.run(0); }
      u.strips.visible = c < 3.0 || c > 7.0; u.strips.position.y = c > 7 && c < 8 ? 0.3 * (1 - smooth(7.0, 7.7, c)) : 0; const on = smooth(4.8, 5.4, c) * (1 - smooth(7.2, 8.4, c)); lampG.position.set(k * u.w, 0.34, -u.r / 2); lampG.intensity = on * 2.2; halo.position.copy(lampG.position); halo.material.opacity = on * 0.34; g.position.y = 0.03 * Math.sin(t * 0.7) - 0.16;
    } };
}
