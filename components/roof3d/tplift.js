// "Is it the tile, or what's under it?": a room with its tile roof, cut open at the front. `state` is what the visitor sees: { see: 'fine' | 'few' | 'many', inside: 'dry' |
// 'leak' | 'back' }. The tiles take it on, a corner of them hangs in the air so the layer below shows, and the water runs under the tiles, through the ceiling and into a pail.
import { Color, DoubleSide, Group, Mesh } from 'three';
import { block, clamp, glow, near as ease, orbit, plain, prism, rect, smooth, surfaceMaterial, world } from './kit';
import { floorShadow, rain } from './roof';
import { ring } from './flat';
import { dropMesh, fall, nightWindow, pail, picture, roomKit, shadeLamp, sofa, stain, table } from './rooms';
import { shades } from './tilekinds';
import { sample } from './relayparts';
import { crack, stream } from './tilecorner';
import { V } from './tileparts';

const W = 2.9, R = 1.86, P = 0.44, C = Math.cos(P), Sn = Math.sin(P), F = (R * C) / 2, Y = 0.72, CEIL = 0.52;
const at = (u, v, y = 0) => V(-W / 2 + u, Y + v * Sn + y * C, F - v * C + y * Sn); const OPEN = (i) => i.hx / W > 0.68 - (-i.hz / R - 0.5) * 0.22 && -i.hz / R > 0.1 && -i.hz / R < 0.86;
export default function tplift(kit, state) {
  const w = world({ fov: 25, sun: [-3.6, 5.8, 4.4], reach: 2.9, power: 3.0, small: kit.small, color: '#ffe0ba' }); w.scene.environmentIntensity = 0.62; const add = (...m) => w.scene.add(...m), k = roomKit(kit);
  const roof = sample(kit, { w: W, r: R, pitch: P, k: 1.5, seed: 9 }); roof.position.y = Y; add(roof, floorShadow(7, 5, -0.66, 0.4)); const u = roof.userData; u.strips.position.y = 0;
  /* the room under it */
  const floor = -0.56, back = F - R * C; add(block(W, 0.08, R * C, k.oak, 0, floor - 0.08, 0), block(W, 0.04, R * C - 0.02, k.dark, 0, floor - 0.12, 0)); const wall = (geo, x, y, z, m) => { const e = new Mesh(geo, m); e.position.set(x, y, z); e.castShadow = e.receiveShadow = true; add(e); return e; };
  add(block(W, Y + R * Sn - floor - 0.15, 0.06, k.blue, 0, floor, back + 0.04), block(W - 0.06, 0.045, R * C - 0.06, k.cut, 0, CEIL, 0.02)); for (const s of [-1, 1]) { const g = prism([[0, 0], [R * C, 0], [R * C, Y - floor - 0.05 + R * Sn], [0, Y - floor - 0.05]], { h: 0.06, bevel: 0.004, scale: 0.6, bottom: true }); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 2); const m = k.warm.clone(); m.side = DoubleSide; const e = wall(g, s < 0 ? -W / 2 + 0.06 : W / 2, floor, F, m); e.name = 'side'; }
  const put = (o, x, z, y = floor, r = 0) => { o.position.set(x, y, z); o.rotation.y = r; add(o); return o; }; put(sofa(k), -0.62, -0.3); put(table(k), -0.55, 0.28); put(shadeLamp(0.11, 0.14, 0.56, 1.3), -1.24, -0.32); add(block(1.7, 0.012, 1.0, k.rug, -0.45, floor, 0.12)); put(nightWindow(0.4, 0.5, k.white), 0.98, back + 0.075, -0.14); put(picture(k, '#c9973f', 0.42, 0.28), -0.62, back + 0.08, 0.02); for (let i = 0; i < 6; i += 1) add(block(0.045, 0.1, 0.05, k.stud, -W / 2 + 0.25 + i * 0.48, CEIL + 0.045, F - 0.06));
  const bucket = put(pail(k, 0.13), 0.55, 0.5), spotC = stain(0.3, 2); spotC.rotation.x = Math.PI / 2; spotC.position.set(0.55, CEIL - 0.004, 0.46); add(spotC); const lip = stain(0.17, 5); lip.position.set(0.55, CEIL + 0.02, F - 0.004); lip.scale.y = 0.14; add(lip);
  const roomLight = glow(1.6, -1.2, 0.05, 0.1, '#ffb562', 0.2); add(roomLight);
  /* the tiles, sorted into what can be wrong with them */
  const items = u.field.items, base = items.map((i) => i.now.clone()), pale = new Color('#8f6f5c'), open = items.filter(OPEN), shut = items.filter((i) => !OPEN(i)); const to = (x, y, n) => [...shut].sort((a, b) => Math.hypot(a.hx - x, -a.hz - y) - Math.hypot(b.hx - x, -b.hz - y)).slice(0, n); const few = [...to(0.62, 0.95, 1), ...to(1.32, 0.46, 1)], slip = to(0.98, 0.7, 2), many = shut.filter((i) => i.k > 0.62); const cracks = [...new Set([...few, ...many.filter((i) => i.k < 0.9)])].slice(0, 34).map((i) => { const s = crack(1.12); s.position.set(i.hx, 0.03, i.hz); s.rotation.y = i.k * 6; u.s.add(s); return { s, i, few: few.includes(i) }; });
  const water = stream([at(2.26, 1.3, 0.05), at(2.22, 0.95, 0.03), at(2.12, 0.6, 0.03), at(2.0, 0.32, 0.03), at(2.0, 0.2, 0.0)], 18, { speed: 0.14, r: 0.016 }), dropsA = [0, 1, 2].map(() => dropMesh(0.014)), dropsB = [0, 1].map(() => dropMesh(0.016)); add(water, ...dropsA, ...dropsB); const halo = ring(0.34); halo.rotation.x = Math.PI / 2 + P; halo.position.copy(at(2.24, 1.08, 0.04)); add(halo); const wet = rain(kit.small ? 200 : 380, [-2.2, 2.2], [-1.0, 1.4], 3.3, { len: 0.12, wind: 0.08, dry: (x, z) => (Math.abs(x) < W / 2 && Math.abs(z) < F ? Y + (F - z) * Math.tan(P) + 0.08 : -0.6) }); add(wet);
  const VIEW = { yaw: 0.2, pitch: 0.27, dist: 7.5, look: [0.02, 0.5, 0] }; const cam = orbit(w.camera, { ...VIEW, sway: 0.26, drift: 0.06, low: 0.04 }); let now = state; const lvl = { few: 0, many: 0, wet: 0, bad: 0 }; const goal = () => ({ few: +(now.see !== 'fine'), many: +(now.see === 'many'), wet: +(now.inside !== 'dry'), bad: +(now.inside === 'back') }); Object.assign(lvl, goal()); let hung = 1;
  const papers = () => { u.old.run(lvl.bad > 0.5 || lvl.many > 0.5 ? 1 : 0); u.fresh.run(lvl.bad > 0.5 || lvl.many > 0.5 ? 0 : 1); };
  return { scene: w.scene, camera: w.camera, moving: true, set(s, instant) { if (!instant && (s.see !== now.see || s.inside !== now.inside)) hung = 0; now = s; if (instant) { Object.assign(lvl, goal()); hung = 1; } }, size(cw, ch) { cam.fit = clamp(1.32 / (cw / ch), 0.95, 1.35); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); const g = goal(); for (const n of Object.keys(lvl)) lvl[n] = still ? g[n] : ease(lvl[n], g[n], dt, 2.6); hung = still ? 1 : Math.min(1, hung + dt / 1.7); papers(); const h = 0.25 + 0.75 * smooth(0, 1, hung);
      items.forEach((i, n) => { i.y = i.hy; i.rx = i.hrx; i.rz = i.ry = 0; i.z = i.hz; i.now.copy(base[n]); i.s = 1; const m = i.k > 0.62 ? lvl.many : 0; if (m > 0.01 && !OPEN(i)) { i.rx = i.hrx + m * (i.k - 0.8) * 0.7; i.rz = m * (i.k - 0.8) * 1.6; i.z = i.hz + m * (i.k > 0.8 ? 0.07 : 0); i.y = i.hy + m * 0.012; if (i.k > 0.93) i.s = Math.max(0.0001, 1 - m); i.now.lerp(pale, m * 0.55); } u.field.dye(i); });
      slip.forEach((i, n) => { i.z += lvl.few * (0.1 + n * 0.03); i.ry = lvl.few * (n ? -0.12 : 0.2); }); few.forEach((i) => { i.rz = lvl.few * 0.12; });
      open.forEach((i) => { const e = h * (0.94 + 0.06 * i.k); i.y = i.hy + e * (0.42 + 0.05 * i.k) + 0.016 * Math.sin(t * 1.2 + i.hx * 4); i.z = i.hz - e * 0.12; i.rx = i.hrx - e * 0.1; }); u.field.flush();
      cracks.forEach(({ s, i, few: f }) => { const q = f ? lvl.few : lvl.many; s.visible = q > 0.4 && i.s > 0.5; s.position.set(i.x, i.y + 0.024, i.z); });
      water.userData.run(still ? 2 : t, lvl.wet); spotC.userData.set(lvl.wet); spotC.scale.setScalar(0.72 + 0.55 * lvl.bad); lip.userData.set(lvl.wet * (0.5 + 0.5 * lvl.bad)); lip.scale.x = 1 + lvl.bad; bucket.visible = lvl.wet > 0.3; const wat = lvl.wet > 0.5; const a = at(2.0, 0.2); dropsA.forEach((d, i) => { d.visible = wat; fall(d, 0.55 + 0.01 * i, a.y - 0.06, CEIL + 0.05, a.z + 0.02, (t * 0.7 + i / 3) % 1, 0.3); }); dropsB.forEach((d, i) => { d.visible = wat; fall(d, 0.55, CEIL - 0.01, floor + 0.13, 0.5, (t * (0.42 + 0.2 * lvl.bad) + i / 2) % 1, 0.45); });
      wet.userData.set(still ? 1.2 : t, 0.75); halo.userData.m.opacity = (0.7 + 0.3 * Math.sin(t * 2.6)) * (0.35 + 0.65 * lvl.wet); halo.scale.setScalar(1 + 0.04 * Math.sin(t * 2.6)); } };
}
