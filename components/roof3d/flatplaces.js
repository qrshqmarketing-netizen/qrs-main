// "Where is your flat roof?": one property with every kind of low-slope roof the page names. `state` is { place, rain }: 0 the modern home, 1 the flat part of a
// Spanish home behind its walls, 2 the garage, 3 the patio cover, 4 the backyard ADU. The picked roof is outlined in gold; in the rain the water shows its way off.
import { Group, HemisphereLight } from 'three';
import { clamp, near, orbit, plain, surfaceMaterial, world } from './kit';
import { box, car, flatRoof, lampPost, pane, rollup, tube } from './flat';
import { arch, door, modern, plot, stucco } from './houses';
import { pitchedRoof, rain, trees } from './roof';
import { flow } from './system';
import { garden, palm } from './tileparts';
import { lay } from './tilekinds';
import { V, outline, ripples, scupper } from './flatparts';

const M = [0.05, -0.35], S = [-3.05, -0.2], G = [2.2, 0.2], A = [3.3, -1.62];
const VIEW = [{ yaw: 0.26, pitch: 0.52, dist: 6.6, look: [0.0, 0.6, -0.1] }, { yaw: 0.3, pitch: 0.56, dist: 6.0, look: [-3.0, 0.6, 0.1] }, { yaw: 0.46, pitch: 0.46, dist: 5.4, look: [2.2, 0.42, 0.45] }, { yaw: -0.34, pitch: 0.4, dist: 5.0, look: [-0.5, 0.5, 0.55] }, { yaw: 0.34, pitch: 0.5, dist: 5.4, look: [3.2, 0.42, -1.3] }];
export default function flatplaces(kit, state) {
  const w = world({ fov: 26, sun: [-4.6, 5.4, 4.6], reach: 5.0, power: 3.6, small: kit.small, color: '#ffe7c8' }); const root = new Group(); w.scene.add(root); const add = (...m) => root.add(...m); const sky = w.scene.children.find((o) => o instanceof HemisphereLight);
  const lot = plot(kit, 9.8, 5.6, { seed: 9, count: 15000, skip: (x, z) => (Math.abs(x - M[0]) < 1.25 && z > -1.12 && z < (x < 0.2 ? 1.1 : 0.36)) || (Math.abs(x - S[0]) < 0.94 && z > -0.94 && z < (x > S[0] - 0.08 ? 0.78 : 0.38)) || (Math.abs(x - G[0]) < 0.58 && z > -0.42) || (Math.abs(x - A[0]) < 0.68 && Math.abs(z - A[1]) < 0.52) }); add(lot); const pave = surfaceMaterial(kit, 'concrete', '#cfc8ba', { scale: 0.8 });
  add(box(G[0] - 0.55, G[0] + 0.55, -0.03, 0.012, 0.78, 2.8, pave), box(-4.9, 4.9, -0.03, 0.013, 2.3, 2.48, pave), box(M[0] - 1.3, M[0] + 0.2, -0.03, 0.012, 0.25, 1.12, pave), box(0.2, 0.52, -0.03, 0.011, 0.3, 2.32, pave), box(S[0] - 0.82, S[0] - 0.5, -0.03, 0.011, 0.38, 2.32, pave), box(2.98, 3.24, -0.03, 0.011, -1.2, 0.0, pave));
  /* the modern home and its patio cover */
  const home = modern(kit); home.position.set(M[0], 0, M[1]); add(home);
  /* the Spanish home: tile where you see it, flat where you don't */
  const sp = new Group(), st = stucco(kit, '#f0e8da'), clayM = plain('#b9623c', 0.8); sp.position.set(S[0], 0, S[1]); add(sp); sp.add(box(-0.95, 0.95, 0, 0.86, -0.75, 0.6, st), flatRoof(kit, { x0: -0.99, x1: 0.99, z0: -0.79, z1: 0.64, y: 0.86, wall: 0.21, strip: 0.34, st, cope: clayM, color: '#e2e5e6', seed: 6 }), box(-0.08, 0.86, 0, 0.44, 0.6, 1.0, st)); const porch = pitchedRoof(kit, { x0: -0.16, x1: 0.94, z0: 0.06, z1: 1.12, y: 0.44, pitch: 0.36, gable: true, kinds: [], wall: { in: 0.1, material: st } }); sp.add(porch.group); lay(kit, [porch], 'barrel', '#c26a43', { seed: 11 }); const put = (g, o, x, y, z, r = 0) => { o.position.set(x, y, z); o.rotation.y = r; g.add(o); return o; }; for (const x of [0.16, 0.62]) put(sp, arch(0.26, 0.2), x, 0.05, 1.004); put(sp, door('#4a2f1f', 0.46), -0.66, 0.02, 0.608); put(sp, arch(0.16, 0.24), -0.3, 0.22, 0.604); put(sp, scupper(0.885, { w: 0.14 }), -0.48, 0, 0.645); put(sp, scupper(0.885, { w: 0.14 }), 0.3, 0, 0.645);
  /* the garage */
  const ga = new Group(), gs = stucco(kit, '#dfe3e2'); ga.position.set(G[0], 0, G[1]); add(ga); ga.add(box(-0.55, 0.55, 0, 0.58, -0.58, 0.56, gs), flatRoof(kit, { x0: -0.6, x1: 0.6, z0: -0.62, z1: 0.62, y: 0.58, wall: 0.045, strip: 0.3, st: gs, cope: plain('#7f8993', 0.4, 0.7), color: '#e4e7e9', seed: 2, open: 'e' }), put(new Group(), rollup(0.82, 0.42), 0, 0.02, 0.564)); const gut = plain('#a9873f', 0.32, 0.9); ga.add(box(0.6, 0.66, 0.545, 0.6, -0.62, 0.62, gut), tube(0.018, 0.54, gut, 0.63, 0.01, 0.56)); const auto = car('#8b2f36'); auto.position.set(G[0] - 0.02, 0.012, 1.62); auto.scale.setScalar(1.15); add(auto);
  /* the ADU */
  const ad = new Group(), as = stucco(kit, '#f2eee6'), oak = surfaceMaterial(kit, 'wood', '#a8743f', { scale: 1.2 }); ad.position.set(A[0], 0, A[1]); add(ad); ad.add(box(-0.62, 0.62, 0, 0.62, -0.46, 0.44, as), flatRoof(kit, { x0: -0.67, x1: 0.67, z0: -0.51, z1: 0.52, y: 0.62, wall: 0.085, strip: 0.33, st: as, cope: plain('#3a4048', 0.4, 0.6), color: '#e8ebed', seed: 8 })); for (let i = 0; i < 6; i += 1) ad.add(box(-0.62 + i * 0.085, -0.542 + i * 0.085, 0, 0.6, 0.438, 0.452, oak)); put(ad, door('#2d4d63', 0.46), -0.32, 0.01, 0.456); put(ad, pane(0.5, 0.36, { cols: 3, seed: 12, warm: 1.15 }), 0.26, 0.14, 0.444); put(ad, scupper(0.644, { w: 0.13 }), 0.0, 0, 0.525);
  /* garden */
  const p1 = palm(2.0, { seed: 5, r: 0.7 }), p2 = palm(1.6, { seed: 8, r: 0.62, lean: -0.16 }); p1.position.set(-4.45, -0.03, -1.6); p2.position.set(1.65, -0.03, -2.1); const post = lampPost(0.8); post.position.set(-1.5, -0.02, 2.12); add(p1, p2, post, trees(kit, [[4.5, -2.35, 1.05, 0.42], [-1.75, -1.9, 1.0, 0.44]], { density: 2300, leaf: 0.053 }), garden(kit, { cypress: [[-1.86, -0.6, 1.05], [-1.86, -0.05, 0.9]], bush: [[1.5, 0.5, 0.17], [1.5, 1.05, 0.14], [3.05, 0.95, 0.17], [-4.35, 0.6, 0.2], [4.3, -0.7, 0.18]], bloom: [[S[0] + 0.96, 0.22, 0.85, 0.14], [S[0] + 1.0, 0.4, 0.8, 0.12], [S[0] + 0.99, 0.08, 0.86, 0.11, false]] }));
  /* gold outlines, and the way the water takes from each roof */
  const rims = [outline(M[0] - 1.25, M[0] + 0.6, M[1] - 0.8, M[1] + 0.67, 1.02), outline(S[0] - 1.0, S[0] + 1.0, S[1] - 0.8, S[1] + 0.65, 1.1), outline(G[0] - 0.61, G[0] + 0.62, G[1] - 0.63, G[1] + 0.63, 0.655), outline(M[0] - 1.24, M[0] + 0.02, M[1] + 0.63, M[1] + 1.37, 0.775), outline(A[0] - 0.68, A[0] + 0.68, A[1] - 0.52, A[1] + 0.53, 0.735)]; add(...rims);
  const near2 = (x, z, X, Z, y, ...end) => [V(x, y, z), V((x + X) / 2 + (z - Z) * 0.08, y, (z + Z) / 2), V(X, y, Z), ...end]; const grid = (x0, x1, z0, z1, n, m) => Array.from({ length: n * m }, (_, i) => [x0 + ((i % n) + 0.5) * ((x1 - x0) / n), z0 + (Math.floor(i / n) + 0.5) * ((z1 - z0) / m)]);
  const [mx, mz] = M, [sx, sz] = S, [gx, gz] = G, [ax, az] = A; const ways = [
    grid(mx - 1.1, mx + 0.45, mz - 0.65, mz + 0.55, 5, 3).map(([x, z]) => near2(x, z, mx - 0.05, mz + 0.38, 0.905, V(mx - 0.05, 0.72, mz + 0.38))),
    grid(sx - 0.85, sx + 0.85, sz - 0.65, sz + 0.4, 5, 3).map(([x, z]) => { const X = x < sx - 0.08 ? sx - 0.48 : sx + 0.3; return near2(x, z, X, sz + 0.52, 0.9, V(X, 0.89, sz + 0.69), V(X, 0.74, sz + 0.7)); }),
    grid(gx - 0.5, gx + 0.35, gz - 0.55, gz + 0.55, 3, 5).map(([x, z]) => [V(x, 0.62, z), V((x + gx + 0.55) / 2, 0.62, z), V(gx + 0.58, 0.615, z), V(gx + 0.64, 0.57, z), V(gx + 0.635, 0.56, gz + 0.5), V(gx + 0.63, 0.3, gz + 0.56)]),
    grid(mx - 1.18, mx - 0.04, mz + 0.68, mz + 1.0, 8, 1).map(([x]) => [V(x, 0.785, mz + 0.68), V(x, 0.785, mz + 1.0), V(x, 0.78, mz + 1.36), V(x, 0.62, mz + 1.41), V(x, 0.03, mz + 1.43)]),
    grid(ax - 0.55, ax + 0.55, az - 0.4, az + 0.3, 5, 3).map(([x, z]) => near2(x, z, ax, az + 0.42, 0.66, V(ax, 0.65, az + 0.57), V(ax, 0.5, az + 0.58))),
  ]; const runs = ways.map((p, i) => { const f = flow(kit.small ? 60 : 105, p, { r: 0.0115, len: 0.06, speed: 0.22, colors: ['#3f9be0', '#0f6fc2'], seed: 4 + i }); add(f); return f; });
  const wet = ripples(kit.small ? 60 : 110, [[mx - 1.15, mx + 0.5, mz - 0.7, mz + 0.55, 0.899], [sx - 0.88, sx + 0.88, sz - 0.68, sz + 0.52, 0.892], [gx - 0.52, gx + 0.55, gz - 0.55, gz + 0.55, 0.612], [mx - 1.18, mx - 0.05, mz + 0.68, mz + 1.32, 0.772], [ax - 0.58, ax + 0.58, az - 0.42, az + 0.42, 0.652]], { r: 0.05, color: '#6fb6ee' }); add(wet);
  const top = (x, z) => (Math.abs(x - mx) < 1.25 && z > mz - 0.8 && z < mz + 0.67 ? 0.9 : Math.abs(x - sx) < 1 && Math.abs(z - sz) < 0.7 ? 0.9 : Math.abs(x - gx) < 0.6 && Math.abs(z - gz) < 0.6 ? 0.6 : Math.abs(x - ax) < 0.67 && Math.abs(z - az) < 0.5 ? 0.64 : 0); const storm = rain(kit.small ? 1100 : 2100, [-4.9, 4.9], [-2.8, 2.8], 3.4, { len: 0.16, wind: 0.06, dry: top }); add(storm);
  let on = state.place, down = +state.rain, k = down; const lit = rims.map((_, i) => +(i === on)); const cam = orbit(w.camera, { ...VIEW[on], sway: 0.24, drift: 0.06 });
  return {
    scene: w.scene, camera: w.camera, moving: true, set(s, instant) { on = s.place; down = +s.rain; Object.assign(cam.to, VIEW[on]); if (instant) { Object.assign(cam.now, VIEW[on], { look: [...VIEW[on].look] }); k = down; } }, size(cw, ch) { cam.fit = clamp(1.75 / (cw / ch), 0.95, 1.45); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); lot.userData.lawn.userData.wind.value = t * (1 + k); k = still ? down : near(k, down, dt, 2.4); w.key.intensity = 3.6 - 1.9 * k; w.scene.environmentIntensity = 0.78 - 0.2 * k; sky.intensity = 0.5 + 0.2 * k; const c = still ? 3.2 : t;
      rims.forEach((r, i) => { lit[i] = still ? +(i === on) : near(lit[i], +(i === on), dt, 3.4); r.visible = lit[i] > 0.01; r.userData.m.opacity = lit[i] * (0.85 + 0.15 * Math.sin(t * 2.6)); }); runs.forEach((f, i) => f.userData.run(c, k * (i === on ? 1 : 0.0) * lit[i])); wet.userData.run(c, k); storm.userData.set(c, k);
    },
  };
}
