// "Four tiles, four looks": a Spanish home in its garden whose roof is laid in the picked tile, and that tile larger than life on a pedestal in front.
// `state` is { kind: 'barrel' | 's' | 'flat' | 'slate', hex }: a new kind comes on in a wave after the old one has left; a new color climbs from the eaves.
import { Color, Group, Mesh } from 'three';
import { BRASS, block, clamp, orbit, outBack, prism, rect, smooth, surfaceMaterial, world } from './kit';
import { box, lampPost, tube } from './flat';
import { plot, spanish } from './houses';
import { Skin, fountain, garden, palm } from './tileparts';
import { SHAPE, clay, lay, shades } from './tilekinds';

export default function villa(kit, state) {
  const w = world({ fov: 25, sun: [-4.6, 4.6, 4.4], reach: 4.1, power: 3.7, small: kit.small, color: '#ffe3bd' }); w.scene.environmentIntensity = 0.74; const root = new Group(); w.scene.add(root); const add = (...m) => root.add(...m);
  const lot = plot(kit, 7.0, 4.7, { seed: 7, count: 13000, skip: (x, z) => (x > -1.25 && x < 1.25 && z > -0.8 && z < 1.05) || (x > -1.55 && x < 2.75 && z > 0.9 && z < 2.06) }); add(lot);
  const pave = surfaceMaterial(kit, 'concrete', '#d2b894', { scale: 0.8 }); for (let i = 0; i < 11; i += 1) for (let j = 0; j < 3; j += 1) add(box(-1.5 + i * 0.38, -1.5 + i * 0.38 + 0.366, -0.03, 0.012, 0.92 + j * 0.375, 0.92 + j * 0.375 + 0.361, pave, { off: [i * 0.37, j * 0.61] })); add(box(-0.9, -0.48, -0.03, 0.01, 2.04, 2.35, pave));
  const home = spanish(kit, { kinds: [] }); add(home); root.updateMatrixWorld(true); const roofs = home.userData.roofs;
  const water = fountain(kit); water.position.set(0.36, 0.01, 1.52); add(water); for (const [x, z, h, s] of [[-2.55, -0.85, 1.95, 3], [-3.0, 0.2, 1.4, 8], [2.55, -1.3, 2.15, 5]]) { const p = palm(h, { seed: s, lean: x > 0 ? 0.14 : -0.16, r: 0.72 }); p.position.set(x, -0.03, z); add(p); }
  add(garden(kit, { cypress: [[-1.62, -0.5, 1.15], [-1.62, 0.1, 0.95], [1.58, -0.55, 1.25], [1.62, 0.05, 1.0]], bush: [[-1.9, 1.3, 0.17], [-2.4, 0.9, 0.2], [3.0, 0.4, 0.2], [2.4, 0.3, 0.17], [-1.9, 1.95, 0.13]], bloom: [[1.2, 0.2, 1.08, 0.15], [1.26, 0.38, 1.06, 0.15], [1.2, 0.5, 1.06, 0.12], [1.25, 0.08, 1.06, 0.13, false], [-1.03, 0.3, 0.92, 0.12], [-1.05, 0.52, 0.9, 0.11], [-1.04, 0.12, 0.92, 0.11, false]] })); const post = lampPost(0.8); post.position.set(-1.68, -0.02, 2.1); add(post);
  /* the tile on its pedestal */
  const stand = new Group(); stand.position.set(2.05, 0.012, 1.5); add(stand); const stone = surfaceMaterial(kit, 'stucco', '#efe6d6', { scale: 1 }); stand.add(block(0.5, 0.05, 0.5, stone, 0, 0, 0), block(0.38, 0.32, 0.38, stone, 0, 0.05, 0), block(0.45, 0.035, 0.45, stone, 0, 0.37, 0), block(0.46, 0.01, 0.46, BRASS(), 0, 0.405, 0), tube(0.012, 0.16, BRASS(), 0, 0.41, 0)); const turn = new Group(); turn.position.y = 0.8; stand.add(turn);
  const big = {}; for (const k of ['barrel', 's', 'flat', 'slate']) { const g = new Group(), stoneM = k === 'slate' ? surfaceMaterial(kit, 'rock', '#fff', { scale: 1.2, bump: 1.4 }) : clay(kit); const geo = k === 'slate' ? prism(rect(-0.2, -0.33, 0.4, 0.66), { h: 0.032, bevel: 0.007, scale: 1.4, bottom: true, shade: 0.7 }) : SHAPE[k](k === 'flat' ? 0.5 : 0.56, 0.68, { barrel: 0.17, s: 0.13, flat: 0.05 }[k], 1.4, 26); const m = new Mesh(geo, stoneM); m.castShadow = m.receiveShadow = true; g.add(m); g.rotation.x = 0.92; g.visible = false; turn.add(g); big[k] = { g, m: stoneM, k: 0 }; }
  /* its roof */
  const made = {}; const get = (kind, hex) => { if (!made[kind]) { const fields = lay(kit, roofs, kind, hex, { hip: true }); fields.forEach((f) => { f.items.forEach((i) => { i.from = i.now.clone(); i.to = i.now.clone(); }); }); made[kind] = { fields, hex, skin: new Skin(fields, { lift: 0.5, span: 1.5, dur: 0.55, spin: 1.0 }), T: 99 }; } return made[kind]; };
  let now = get(state.kind, state.hex), kind = state.kind; now.skin.jump(true); big[kind].k = 1; const col = new Color(); const tint = (k, hex) => big[k].m.color.copy(col.set(hex)).multiplyScalar(2); tint(kind, state.hex);
  const recolor = (m, hex) => { if (m.hex === hex) return; m.hex = hex; const s = shades(hex, kind === 'slate' ? 0.6 : 1); m.fields.forEach((f) => f.items.forEach((i) => { i.from.copy(i.now); i.to.set(s[Math.floor(i.k * 5.99)]); })); m.T = 0; };
  const paint = (m) => m.fields.forEach((f) => { f.items.forEach((i) => { const k = clamp((m.T - (i.d ?? 0) * 0.9 - i.k * 0.16) / 0.5); i.now.copy(i.from).lerp(i.to, smooth(0.3, 0.7, k)); f.dye(i); if (!m.skin.busy) { const up = Math.sin(k * Math.PI); i.y = i.hy + up * 0.07; i.rx = i.hrx + up * 0.35; } }); if (!m.skin.busy) f.flush(); });
  const cam = orbit(w.camera, { yaw: 0.3, pitch: 0.36, dist: 8.9, look: [0.28, 0.7, 0.3], sway: 0.34, drift: 0.07 });
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(n, instant) {
      if (n.kind !== kind) { Object.values(made).forEach((m) => { if (m !== made[n.kind]) m.skin.set(false); }); kind = n.kind; now = get(kind, n.hex); now.skin.jump(false); now.skin.set(true, instant ? -99 : 0.75); } recolor(now, n.hex); tint(kind, n.hex);
      if (instant) { Object.values(made).forEach((m) => { m.skin.jump(m === now); m.T = 99; paint(m); }); for (const k in big) big[k].k = +(k === kind); }
    },
    size(cw, ch) { cam.fit = clamp(1.9 / (cw / ch), 0.92, 1.7); cam.to.look[0] = cam.now.look[0] = cw / ch < 1.3 ? 0.36 : 0.28; },
    update(t, dt, p, still) {
      cam(t, dt, p, still); lot.userData.lawn.userData.wind.value = t; for (const m of Object.values(made)) { m.skin.update(dt); if (m.T < 3) { m.T = still ? 99 : m.T + dt; paint(m); } }
      for (const k in big) { const b = big[k]; b.k = still ? +(k === kind) : clamp(b.k + (k === kind ? dt * 1.4 : -dt * 3)); b.g.visible = b.k > 0.01; b.g.scale.setScalar(Math.max(0.001, k === kind ? outBack(clamp(b.k * 1.4 - 0.4)) : b.k)); } turn.rotation.y = still ? -0.35 : -0.35 + Math.sin(t * 0.45) * 0.9; turn.position.y = 0.8 + 0.02 * Math.sin(t * 1.1);
    },
  };
}
