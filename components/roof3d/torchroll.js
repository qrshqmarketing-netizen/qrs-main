// Beside the introduction of the Torch Down page: a piece of roof close up. A roll of white cap sheet comes across the base sheet while the torch softens its
// underside; behind it the overlap has melted into one surface. Every pose follows from the clock.
import { CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, SphereGeometry, TorusGeometry } from 'three';
import { block, clamp, orbit, plain, seeded, smooth, surfaceMaterial, world } from './kit';
import { floorShadow } from './roof';
import { box } from './flat';
import { V } from './flatparts';
import { melt, torch } from './torchparts';

const LOOP = 13, STILL = 5.4, X0 = -1.5, X1 = 1.5, R0 = 0.17;
export default function torchroll(kit) {
  const w = world({ fov: 25, sun: [-3.2, 4.8, 3.6], reach: 2.8, power: 2.6, small: kit.small, color: '#ffe2bc' }); w.scene.environmentIntensity = 0.56; const g = new Group(); w.scene.add(g); w.scene.add(floorShadow(7, 5, -0.36, 0.42)); const add = (...m) => g.add(...m);
  const wood = surfaceMaterial(kit, 'wood', '#b98a55', { scale: 0.9, vertex: false }), ply = surfaceMaterial(kit, 'ply', '#c79c62', { scale: 0.7 }), felt = surfaceMaterial(kit, 'felt', '#39434f', { scale: 0.8 }), white = surfaceMaterial(kit, 'sheet', '#e9edf0', { scale: 1.2 }), black = plain('#0e0d0d', 0.3);
  for (let i = 0; i < 6; i += 1) add(box(X0 + 0.04 + i * 0.572, X0 + 0.1 + i * 0.572, -0.3, -0.1, -0.86, 0.86, wood)); add(box(X0, X0 + 1.49, -0.1, -0.05, -0.86, 0.86, ply), box(X0 + 1.5, X1, -0.1, -0.05, -0.86, 0.86, ply, { off: [0.4, 0.2] })); add(box(X0 + 0.02, X1, -0.05, -0.034, -0.8, 0.8, felt)); /* the first sheet, laid; its front edge shows the black selvage */ add(box(X0 + 0.3, X1, -0.034, -0.008, -0.76, 0.02, black), box(X0 + 0.3, X1, -0.009, 0, -0.76, -0.06, white));
  const Z = 0.33, W = 0.76; /* the second sheet: grows along +x behind the roll */ const top = new Group(); top.position.set(X0 + 0.16, 0, Z); add(top); const L = X1 - X0 - 0.16; const under = block(L, 0.026, W, black, L / 2, -0.022, 0, { bevel: 0.002 }), face = block(L, 0.01, W, white, L / 2, 0.004, 0, { bevel: 0.002 }); top.add(under, face);
  const roll = new Group(); add(roll); const body = new Mesh(new CylinderGeometry(1, 1, W, 60).rotateX(Math.PI / 2), black), skin = new Mesh(new CylinderGeometry(1.012, 1.012, W * 0.995, 60, 1, true, 0, 6.283).rotateX(Math.PI / 2), surfaceMaterial(kit, 'sheet', '#dfe4e8', { scale: 1.2, vertex: false })); body.castShadow = true; roll.add(body, skin); const ends = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i += 1) { const t = new Mesh(new TorusGeometry(0.28 + i * 0.155, 0.018, 8, 60), plain(i % 2 ? '#c8ced3' : '#23262b', 0.7)); t.position.z = (s * W) / 2; roll.add(t); ends.push(t); }
  const hot = melt(W); add(hot); /* what oozes from the lap */ const r = seeded(5), N = 170, bead = new InstancedMesh(new SphereGeometry(0.013, 10, 8), new MeshStandardMaterial({ color: '#0b0a0a', roughness: 0.14 }), N), M = new Matrix4(), Q = new Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0), K = Array.from({ length: N }, () => [r(), r()]); bead.frustumCulled = false; bead.castShadow = true; add(bead);
  const lance = torch(0.92); add(lance); const smoke = []; const sm = new InstancedMesh(new SphereGeometry(0.05, 10, 8), new MeshStandardMaterial({ color: '#dfe6ee', transparent: true, opacity: 0.05, depthWrite: false }), 26); sm.frustumCulled = false; add(sm); void smoke;
  const cam = orbit(w.camera, { yaw: 0.52, pitch: 0.42, dist: 6.7, look: [0.06, 0.02, 0.06], sway: 0.24, drift: 0.08 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.25 / (cw / ch), 0.96, 1.42); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); const c = still ? STILL : t % LOOP, k = smooth(0.8, 9.6, c) * 0.55 + clamp((c - 0.8) / 8.8) * 0.45, back = smooth(LOOP - 1.0, LOOP - 0.1, c), kk = Math.max(0.04, k * (1 - back)), x = X0 + 0.16 + L * kk, rad = 0.055 + (R0 - 0.055) * Math.sqrt(1 - kk * 0.96); top.scale.x = kk; const run = c > 0.7 && c < 9.7 ? 1 : 0, end = smooth(9.5, 10.1, c), fire = run * smooth(0.6, 1.1, c);
      roll.visible = end < 0.98 || back > 0.3; roll.scale.set(rad * (1 - end * 0.9), rad * (1 - end * 0.9), 1); roll.position.set(x, rad * (1 - end * 0.9) - 0.006, Z); roll.rotation.z = -kk * 30; hot.position.set(x + 0.045, -0.024, Z); hot.rotation.y = Math.PI / 2; hot.userData.heat(fire * (2.6 + 0.6 * Math.sin(t * 13))); hot.visible = end < 0.9;
      lance.position.set(x + 0.5, 0.2, Z + 0.24 * Math.sin(c * 2.6)); lance.rotation.set(0, Math.PI / 2 + 0.0, 0); lance.rotation.order = 'YXZ'; lance.rotation.x = -0.42; lance.visible = c > 0.3 && c < 10.4; if (c > 9.7) lance.position.y += (c - 9.7) * 0.8; lance.userData.run(t, fire);
      K.forEach((q, i) => { const bx = X0 + 0.2 + (i / N) * (L - 0.06), a = clamp((x - bx - 0.1) * 7); S.set(2.6, 0.75, 0.6 + q[0] * 0.7).multiplyScalar(Math.max(0.0001, a * (0.55 + q[1] * 0.6))); bead.setMatrixAt(i, M.compose(P.set(bx, 0.002, Z - W / 2 - 0.004 - q[0] * 0.006), Q, S)); }); bead.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 26; i += 1) { const u = (i / 26 + t * 0.28) % 1; S.setScalar(fire ? 0.3 + u * 2.2 : 0.0001); sm.setMatrixAt(i, M.compose(P.set(x + 0.1 + Math.sin(i * 2.1 + t) * 0.07 * u, 0.05 + u * 0.6, Z + Math.sin(i * 1.7) * 0.3), Q, S)); } sm.instanceMatrix.needsUpdate = true;
    } };
}
