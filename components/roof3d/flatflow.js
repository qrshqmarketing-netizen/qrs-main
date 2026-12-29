// Beside the introduction of the Flat Roofing page: a piece of a white flat roof in the rain, cut back at one side so its layers show. Drops land in rings, run
// to the drain and to the scupper, and leave through the wall: "Give rainwater a way off your roof."
import { Group, Mesh, MeshStandardMaterial, PlaneGeometry } from 'three';
import { block, clamp, glow, orbit, plain, surfaceMaterial, world } from './kit';
import { box, dome, drain, pipe } from './flat';
import { floorShadow, rain } from './roof';
import { flow } from './system';
import { V, ripples, scupper, sheets } from './flatparts';

export default function flatflow(kit) {
  const w = world({ fov: 25, sun: [-3.4, 5.0, 4.2], reach: 2.7, power: 2.7, small: kit.small, color: '#ffe6c6' }); w.scene.environmentIntensity = 0.7; const root = new Group(); w.scene.add(root); const add = (...m) => root.add(...m); root.add(floorShadow(7, 6, -0.62, 0.4));
  const X0 = -1.45, X1 = 1.35, Z0 = -1.0, Z1 = 1.0, wood = surfaceMaterial(kit, 'wood', '#b98a55', { scale: 0.9, vertex: false }), ply = surfaceMaterial(kit, 'ply', '#c79c62', { scale: 0.6 }), st = surfaceMaterial(kit, 'stucco', '#efe7d9', { scale: 0.9, bump: 0.6 }), cope = plain('#c9a14a', 0.28, 0.95);
  for (let i = 0; i < 8; i += 1) add(box(X0 + 0.02 + i * 0.385, X0 + 0.07 + i * 0.385, -0.24, -0.04, Z0, Z1, wood)); add(box(X0, X1, -0.24, -0.04, Z1 - 0.045, Z1, wood), box(X0, X1, -0.04, 0, Z0, Z1, ply));
  const base = sheets(kit, { x0: X0 + 0.3, x1: X1, z0: Z0, z1: Z1 - 0.002, y: 0, n: 5, color: '#3b434d', seed: 3 }); const cap = sheets(kit, { x0: X0 + 0.62, x1: X1, z0: Z0, z1: Z1 - 0.004, y: 0.018, n: 5, color: '#e6eaed', seed: 1 }); base.userData.all(1); cap.userData.all(1); add(base, cap);
  /* walls on two sides, the sheet turned up them, metal on top */
  add(box(X0 + 0.62, X1 + 0.1, -0.24, 0.3, Z0 - 0.1, Z0, st), box(X1, X1 + 0.1, -0.24, 0.3, Z0, Z1, st), box(X0 + 0.6, X1 + 0.13, 0.3, 0.325, Z0 - 0.13, Z0 + 0.03, cope), box(X1 - 0.03, X1 + 0.13, 0.3, 0.325, Z0, Z1 + 0.01, cope)); const up = surfaceMaterial(kit, 'sheet', '#dde2e6', { scale: 1.5 }); add(box(X0 + 0.62, X1, 0.02, 0.2, Z0, Z0 + 0.014, up), box(X1 - 0.014, X1, 0.02, 0.2, Z0, Z1, up));
  const S = scupper(0.045, { foot: -0.62, w: 0.24, t: 0.12 }); S.rotation.y = Math.PI / 2; S.position.set(X1 + 0.1, 0, 0.42); add(S); add(box(X1 - 0.02, X1 - 0.008, 0.044, 0.11, 0.3, 0.54, plain('#0c1218', 0.9)));
  const D = V(-0.12, 0.034, 0.3), dr = drain(0.075); dr.position.copy(D); add(dr); const sky = dome(0.62, 0.46); sky.scale.y = 1.5; sky.position.set(0.5, 0.034, -0.45); add(block(0.7, 0.03, 0.54, up, 0.5, 0.03, -0.45), sky, glow(1.2, 0.5, 0.25, -0.45, '#ffcf8a', 0.22)); const pp = pipe(0.26, 0.032); pp.position.set(-0.42, 0.034, -0.55); add(pp);
  /* water */
  const film = new Mesh(new PlaneGeometry(X1 - X0 - 0.62, Z1 - Z0).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: '#4d9bd0', roughness: 0.04, metalness: 0.2, transparent: true, opacity: 0.17, depthWrite: false })); film.position.set((X0 + 0.62 + X1) / 2, 0.041, 0); add(film);
  const y = 0.05, to = (x, z, cx, cz) => [V(x, y, z), V((x * 2 + cx) / 3, y, (z * 2 + cz) / 3), V(D.x + (cx - D.x) * 0.4, y, D.z + (cz - D.z) * 0.4), V(D.x, y, D.z), V(D.x, -0.1, D.z)]; const drainers = [[-0.75, -0.85, -0.6, 0.1], [-0.76, -0.3, -0.5, 0.05], [-0.76, 0.35, -0.5, 0.36], [-0.7, 0.9, -0.4, 0.7], [-0.1, 0.94, -0.12, 0.7], [0.1, -0.9, 0.0, -0.2], [-0.15, -0.8, -0.14, -0.2], [0.35, 0.92, 0.14, 0.55]].map((a) => to(...a));
  const out = (x, z) => [V(x, y, z), V(x + (1.2 - x) * 0.5, y, z + (0.42 - z) * 0.55), V(1.22, y, 0.42), V(1.5, 0.05, 0.42), V(1.52, -0.08, 0.42)]; const outs = [[0.95, -0.85], [1.05, -0.4], [0.5, 0.1], [0.55, 0.5], [0.75, 0.9], [1.15, 0.92]].map((a) => out(...a));
  const run = flow(kit.small ? 120 : 230, [...drainers, ...outs], { r: 0.013, len: 0.075, speed: 0.2, colors: ['#4aa3e6', '#0f6fc2'], seed: 7 }); add(run); const rings = ripples(kit.small ? 40 : 80, [[X0 + 0.7, 0.15, Z0 + 0.08, Z1 - 0.06, 0.046], [0.9, X1 - 0.08, Z0 + 0.08, Z1 - 0.06, 0.046], [0.15, 0.9, -0.1, Z1 - 0.06, 0.046]], { r: 0.075 }); add(rings);
  const storm = rain(kit.small ? 500 : 950, [-1.9, 1.8], [-1.4, 1.4], 2.6, { len: 0.15, wind: 0.05, dry: (x, z) => (x > X0 && x < X1 && Math.abs(z) < 1 ? 0.04 : -0.6) }); add(storm);
  const cam = orbit(w.camera, { yaw: 0.4, pitch: 0.5, dist: 7.6, look: [0.02, 0.0, 0.02], sway: 0.26, drift: 0.07 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.2 / (cw / ch), 0.95, 1.4); }, update(t, dt, p, still) { cam(t, dt, p, still); const c = still ? 3.4 : t; run.userData.run(c, 1); rings.userData.run(c, 1); storm.userData.set(c, 1); root.position.y = 0.05 + 0.03 * Math.sin(t * 0.7); } };
}
