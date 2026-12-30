// Tile Roof Repair, "a leak can start in either layer": the six places water gets past a tile roof, on one roof corner in the rain. `state` is the place, in the order of
// TILE_LEAKS (data/roofDiagrams.js): underlayment, flashing, broken tiles, valley, vent pipe, deck.
import { block, clamp, glow, lamp, orbit, plain, smooth, world, surfaceMaterial } from './kit';
import { rain } from './roof';
import { ring } from './flat';
import { flock } from './careparts';
import { D, P, SPOT, VALLEY, corner, crack, on, stream, torn } from './tilecorner';
import { V } from './tileparts';

const at = (p, yaw, pitch, dist, look) => ({ yaw, pitch, dist, look: look ?? [p.x, p.y + 0.02, p.z] });
const VIEW = [at(on(...SPOT.paper), 0.1, 0.62, 5.0), at(on(...SPOT.chimney), -0.5, 0.42, 5.0), at(on(...SPOT.broken), -0.2, 0.62, 4.6), at(VALLEY(0.42), -0.36, 0.66, 4.8), at(on(...SPOT.pipe), -0.42, 0.44, 4.8), at(on(...SPOT.deck), 0.0, 0.7, 4.8)];
export default function tpleaks(kit, state) {
  const w = world({ fov: 25, sun: [-3.8, 5.6, 4.2], reach: 3.0, power: 3.0, small: kit.small, color: '#ffe0ba' }); w.scene.environmentIntensity = 0.66; const g = corner(kit), c = g.userData; w.scene.add(g);
  const patch = c.near(...SPOT.paper, 0.3), deckT = c.near(...SPOT.deck, 0.32), bad = c.near(...SPOT.broken, 0.2).slice(0, 3), flashT = c.near(SPOT.chimney[0] + 0.3, SPOT.chimney[1], 0.18);
  const rip = torn(kit, SPOT.paper, 0.24, 4); c.A.add(rip); const [du, dv] = SPOT.deck; const rot = block(0.44, 0.006, 0.36, surfaceMaterial(kit, 'ply', '#5b3d24', { scale: 0.9 }), du, 0.011, -dv), damp = block(0.26, 0.004, 0.2, plain('#20140c', 0.7), du - 0.03, 0.0175, -dv + 0.02); c.A.add(rot, damp); const edge = plain('#2a4a6b', 0.8); for (const s of [-1, 1]) c.A.add(block(0.02, 0.012, 0.38, edge, du + s * 0.23, 0.012, -dv));
  const splits = bad.map((i, n) => { const s = crack(0.95); s.position.set(i.hx, 0.03, i.hz); s.rotation.y = n * 0.9; c.A.add(s); return s; });
  const leaves = flock(34, { seed: 5, size: 1.25 }); w.scene.add(leaves); const gapV = VALLEY(0.42);
  const spots = [on(...SPOT.paper, 0.05), on(SPOT.chimney[0], SPOT.chimney[1] - 0.28, 0.1), on(...SPOT.broken, 0.1), gapV.clone().add(V(0, 0.09, 0)), on(...SPOT.pipe, 0.12), on(...SPOT.deck, 0.05)], halo = ring(0.3); halo.rotation.x = Math.PI / 2 + P; w.scene.add(halo); const warm = glow(1.5, 0, 0, 0, '#ffb54a', 0), spot = lamp(0, 0, 0, 0, 1.8, '#ffc46a'); w.scene.add(warm, spot);
  const [cu, cv] = SPOT.chimney; const ways = [
    stream([on(1.76, 1.3, 0.09), on(1.7, 0.9, 0.07), on(1.74, 0.62, 0.03), on(1.7, 0.5, 0.015)], 13), stream([on(cu + 0.3, 1.66, 0.12), on(cu + 0.29, 1.35, 0.1), on(cu + 0.26, 1.0, 0.08), on(cu + 0.1, 0.9, 0.07), on(cu + 0.02, 0.88, 0.02)], 16),
    stream([on(0.64, 1.0, 0.13), on(0.6, 0.7, 0.12), on(0.62, 0.45, 0.09), on(0.63, 0.4, 0.02)], 12), stream([0.95, 0.75, 0.55, 0.44].map((k) => VALLEY(k).add(V(0, 0.045, 0))).concat([VALLEY(0.42).add(V(-0.12, 0.05, 0.02)), VALLEY(0.4).add(V(-0.3, 0.02, 0.0))]), 20),
    stream([on(0.44, 1.7, 0.12), on(0.45, 1.36, 0.1), on(0.49, 1.2, 0.08), on(0.47, 1.14, 0.02)], 12), stream([on(2.3, 1.62, 0.09), on(2.24, 1.36, 0.05), on(2.22, 1.2, 0.02), on(2.18, 1.1, 0.01)], 11)]; w.scene.add(...ways);
  const wet = rain(kit.small ? 220 : 420, [-2.6, 2.5], [-1.4, 1.7], 3.4, { len: 0.12, speed: 4.4, wind: 0.08, dry: () => -0.9 }); w.scene.add(wet);
  const cam = orbit(w.camera, { ...VIEW[state], sway: 0.24, drift: 0.07 }); let now = state, k = VIEW.map((_, i) => +(i === state)), clock = 0;
  return { scene: w.scene, camera: w.camera, moving: true, set(s, instant) { if (s !== now || instant) clock = 0; now = s; Object.assign(cam.to, VIEW[s]); if (instant) Object.assign(cam.now, VIEW[s], { look: [...VIEW[s].look] }); }, size(cw, ch) { cam.fit = clamp(1.3 / (cw / ch), 0.92, 1.35); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); c.ground.userData.lawn.userData.wind.value = t; clock += dt; k = k.map((x, i) => (still ? +(i === now) : x + (+(i === now) - x) * (1 - Math.exp(-dt * 2.4)))); wet.userData.set(still ? 1.3 : t, 0.85); c.calm();
      if (k[0] > 0.01) c.raise(patch, k[0], t, 0.46); if (k[5] > 0.01) c.raise(deckT, k[5], t, 0.46); if (k[1] > 0.01) c.raise(flashT, k[1], t, 0.24);
      bad.forEach((i, n) => { c.moved.add(i); i.ry = n === 1 ? 0.2 : 0; i.z = i.hz + (n === 1 ? 0.09 : 0); i.rz = n === 2 ? 0.16 : 0; splits[n].position.z = i.z; splits[n].rotation.y = n * 0.9 + i.ry; }); c.flush(); ways.forEach((s, i) => s.userData.run(still ? 2.2 : t, k[i]));
      leaves.userData.run((i, K) => { const pt = VALLEY(0.4 + K[0] * 0.13 + (i % 5) * 0.012); return [pt.x + (K[1] - 0.5) * 0.15, pt.y + 0.045 + K[2] * 0.05, pt.z + (K[2] - 0.5) * 0.13, K[1] * 6, 0.9 + K[0] * 0.5, (K[1] - 0.5) * 1.2]; });
      const s = spots[now]; if (still) halo.position.copy(s); else halo.position.lerp(s, 1 - Math.exp(-dt * 3)); halo.userData.m.opacity = 0.75 + 0.25 * Math.sin(t * 3); halo.scale.setScalar((now === 1 ? 1.05 : 0.92) + 0.04 * Math.sin(t * 3)); warm.position.copy(halo.position); warm.material.opacity = 0.2 + 0.05 * Math.sin(t * 2); spot.position.copy(halo.position).add(V(0, 0.3, 0.16)); spot.intensity = 0.7; } };
}
