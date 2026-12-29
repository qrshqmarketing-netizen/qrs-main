// "See a roof in a new color": a Craftsman home and its garage at the end of a quiet street. `state` is { hex, light }: a new color runs up the roof from the
// eaves, shingle by shingle; `light` ('morning', 'noon', 'evening') moves the sun, because a color never looks the same all day.
import { Color, Group, HemisphereLight, Mesh, SphereGeometry, Vector3 } from 'three';
import { block, clamp, glow, lamp, near, orbit, plain, seeded, smooth, surfaceMaterial, world } from './kit';
import { trees } from './roof';
import { box, bright, car, lampPost, pane } from './flat';
import { craftsman, plot, simple } from './houses';

// Five shades round one color: the light and dark granules that give an architectural shingle its shadow lines
export function tones(hex) {
  const c = new Color(hex), hsl = {}; c.getHSL(hsl);
  if (hsl.s < 0.085) { hsl.h = 0.6; hsl.s = 0.11; } // true grays and black: a touch of blue, or the sun makes them brown
  hsl.s *= 0.62; // the warm light puts the rest back
  return [[0, 0], [-0.075, 0.01], [0.06, -0.01], [-0.035, 0.015], [0.02, -0.015]].map(([l, s]) => `#${new Color().setHSL((hsl.h + (hsl.h < 0.2 && hsl.s > 0.12 ? 0.018 : 0) + 1) % 1, clamp(hsl.s + s), clamp(hsl.l + l * (0.45 + hsl.l), 0.03, 0.93)).getHexString()}`);
}
const SUN = {
  morning: { at: [-5.4, 3.0, 3.6], c: '#ffd2a0', p: 3.1, env: 0.62, sky: 0.42, skyC: '#b7cdf0', lit: 0.35, orb: 0.5 },
  noon: { at: [-2.2, 7.0, 4.2], c: '#fffaf2', p: 3.9, env: 0.86, sky: 0.7, skyC: '#c9dcf5', lit: 0, orb: 0 },
  evening: { at: [5.2, 1.9, 3.7], c: '#ff9a4e', p: 2.7, env: 0.36, sky: 0.26, skyC: '#6f86c4', lit: 1, orb: 1 },
};
export default function studio(kit, state) {
  const w = world({ fov: 25, sun: SUN[state.light].at, reach: 4.2, small: kit.small }); const root = new Group(); w.scene.add(root); const add = (...m) => root.add(...m);
  const sky = w.scene.children.find((o) => o instanceof HemisphereLight);
  const green = [[-2.55, -1.1, 1.0, 0.5], [-2.7, 0.5, 0.7, 0.36], [0.95, -1.75, 1.15, 0.52], [3.3, -1.5, 0.95, 0.46], [-1.5, 1.05, 0, 0.17], [-1.72, 0.86, 0, 0.14], [0.36, 0.92, 0, 0.13], [0.62, 0.95, 0, 0.17], [0.9, 0.9, 0, 0.13], [1.14, 0.86, 0, 0.11], [3.2, 0.5, 0, 0.17]];
  const lot = plot(kit, 7.2, 4.6, { path: [-0.58, -0.22, 1.36, 2.3], seed: 6, count: 17000, skip: (x, z) => (Math.abs(x) < 1.2 && z > -0.8 && z < 0.66) || (x > 1.64 && x < 2.96 && z > -1.14) }); add(lot, trees(kit, green, { density: 3000, leaf: 0.046 }));
  add(box(1.68, 2.92, -0.03, 0.01, 0.08, 2.3, surfaceMaterial(kit, 'concrete', '#bdb6a8', { scale: 0.7 })), box(-3.6, 3.6, -0.03, 0.014, 1.86, 2.02, surfaceMaterial(kit, 'concrete', '#c8c1b3', { scale: 0.8 })));
  const home = craftsman(kit, { colors: tones(state.hex) }); add(home);
  const garage = simple(kit, { w: 1.24, d: 1.2, h: 0.64, pitch: 0.5, out: 0.13, wall: '#93a194', colors: tones(state.hex), seed: 12, lit: false }); garage.rotation.y = Math.PI; garage.position.set(2.3, 0, -0.5); add(garage);
  { const d = new Group(), trim = plain('#efe8d9', 0.7), door = plain('#e9e1cf', 0.6); d.add(block(0.98, 0.5, 0.02, trim, 0, 0, 0)); for (let y = 0; y < 4; y += 1) for (let x = 0; x < 4; x += 1) d.add(block(0.205, 0.096, 0.016, y === 3 ? bright('#ffcf95', 0.6) : door, -0.333 + x * 0.222, 0.018 + y * 0.115, 0.012)); d.position.set(2.3, 0, 0.11); add(d); }
  const auto = car('#33465c'); auto.position.set(2.3, 0.012, 1.02); auto.scale.setScalar(1.12); auto.rotation.y = Math.PI / 2; add(auto);
  const post = lampPost(0.92); post.position.set(-1.5, -0.02, 1.72); add(post); const window2 = pane(0.34, 0.26, { cols: 2, seed: 15, warm: 1 }); window2.position.set(-1.163, 0.26, -0.1); window2.rotation.y = -Math.PI / 2; add(window2);
  const warm = [lamp(0.68, 0.3, 1.0, 0, 1.6), lamp(-0.4, 0.5, 1.25, 0, 1.8), lamp(-1.5, 0.86, 1.72, 0, 1.9)]; add(...warm);
  const orb = glow(7, 0, 0, 0, '#ff9f55', 0); add(orb); const ball = new Mesh(new SphereGeometry(0.2, 24, 16), bright('#ffd9a0', 1)); ball.visible = false; add(ball);
  // Every shingle knows how far up its roof it lies; the color climbs from the eaves
  const fields = [...home.userData.roofs, garage.userData.roof].flatMap((r) => r.skins.shingle); const items = fields.flatMap((f) => f.items.map((i) => ({ i, f }))); const r = seeded(9); items.forEach((q) => { q.n = Math.floor(r() * 5); q.from = new Color(); q.to = new Color(); q.i.now.copy(q.to.set(tones(state.hex)[q.n])); });
  let T = 99, hex = state.hex, light = state.light; const s = { ...SUN[light], at: new Vector3(...SUN[light].at), c: new Color(SUN[light].c), skyC: new Color(SUN[light].skyC) }; const aim = new Vector3(), col = new Color();
  const cam = orbit(w.camera, { yaw: 0.3, pitch: 0.27, dist: 9.7, look: [0.5, 0.62, 0.25], sway: 0.34, drift: 0.07 });
  const paint = () => { items.forEach(({ i, f, from, to }) => { const k = clamp((T - (i.d ?? 0) * 1.05 - i.k * 0.14) / 0.5); i.now.copy(from).lerp(to, smooth(0.35, 0.65, k)); f.dye(i); const up = Math.sin(k * Math.PI); i.y = i.hy + up * 0.11; i.rx = i.hrx + up * 0.55; }); fields.forEach((f) => f.flush()); };
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(n, instant) { light = n.light; if (n.hex !== hex) { hex = n.hex; const t = tones(hex); items.forEach((q) => { q.from.copy(q.i.now); q.to.set(t[q.n]); }); T = 0; } if (instant) { T = 99; paint(); } },
    size(cw, ch) { cam.fit = clamp(1.9 / (cw / ch), 0.92, 1.75); cam.to.look[0] = cam.now.look[0] = cw / ch < 1.3 ? 0.1 : 0.42; },
    update(t, dt, p, still) {
      cam(t, dt, p, still); lot.userData.lawn.userData.wind.value = t;
      if (T < 3) { T = still ? 99 : T + dt; paint(); }
      const to = SUN[light], k = still ? 1 : 1 - Math.exp(-dt * 2.2); s.at.lerp(aim.set(...to.at), k); s.c.lerp(col.set(to.c), k); s.skyC.lerp(col.set(to.skyC), k); for (const n of ['p', 'env', 'sky', 'lit', 'orb']) s[n] += (to[n] - s[n]) * k;
      w.key.position.copy(s.at); w.key.color.copy(s.c); w.key.intensity = s.p; w.scene.environmentIntensity = s.env; sky.intensity = s.sky; sky.color.copy(s.skyC);
      warm.forEach((l, i) => { l.intensity = s.lit * [0.9, 0.9, 1.1][i]; }); orb.material.opacity = 0.3 * s.orb; orb.position.set(near(0, 1, 1, 9) * (light === 'morning' ? -3.6 : 3.8), 1.5, -3.4);
    },
  };
}
