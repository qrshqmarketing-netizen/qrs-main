// Beside the introduction of the Tile Roofing page: a corner of a clay barrel roof whose tiles rise in a slow wave, so the layers that keep the water out show
// underneath (wood strips, underlayment, deck), then settle again. The right side is stepped back so every layer can be seen at rest.
import { Color, Group, Mesh, PointLight } from 'three';
import { block, clamp, glow, orbit, plain, prism, rect, smooth, surfaceMaterial, world } from './kit';
import { caps, floorShadow, light, slope, tiles, V } from './tileparts';
import { KIND, shades } from './tilekinds';

const P = 0.5, W = 2.75, R = 1.9, LOOP = 9;
export default function tilelift(kit) {
  const w = world({ fov: 25, sun: [-3.6, 5.2, 3.8], reach: 2.7, power: 3.5, small: kit.small, color: '#ffe0b8' }); w.scene.environmentIntensity = 0.66; const root = new Group(); w.scene.add(root); root.add(floorShadow(7, 6, -0.42, 0.42));
  const s = slope(-W / 2 - 0.08, 0, (R * Math.cos(P)) / 2, 0, P); root.add(s); const sheet = (x0, x1, h, y, m, sc = 0.8) => { const e = new Mesh(prism(rect(x0, -R, x1 - x0, R), { h, bevel: 0.004, scale: sc, shade: 0.75, bottom: true }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; s.add(e); return e; };
  const ply = surfaceMaterial(kit, 'ply', '#c79c62', { scale: 0.6 }), wood = surfaceMaterial(kit, 'wood', '#b98a55', { scale: 0.9, vertex: false }), felt = surfaceMaterial(kit, 'felt', '#3b6796', { scale: 0.8 });
  for (let i = 0; i < 6; i += 1) { const b = block(0.045, 0.13, R + 0.02, wood, 0.05 + i * ((W - 0.1) / 5), -0.17, -R / 2); s.add(b); } sheet(0, W, 0.034, 0, ply, 0.6); sheet(0, W - 0.26, 0.007, 0.008, felt); sheet(0, W - 0.24, 0.007, 0.016, felt).scale.z = 0.52;
  const k = KIND.barrel, S = 1.62, expo = k.expo * S, wide = k.wide * S; for (let v = 0; v * expo < R - 0.02; v += 1) s.add(block(W - 0.42, 0.018, 0.034, wood, (W - 0.42) / 2, 0.016, -v * expo - 0.11));
  const edge = plain('#c9a14a', 0.25, 0.95); s.add(block(W, 0.05, 0.012, edge, W / 2, -0.036, 0.012), block(W, 0.006, 0.09, edge, W / 2, 0.016, -0.035));
  const field = tiles(kit, [[0, 0], [W - 0.62, 0], [W - 0.62, R - 0.06], [0, R - 0.06]], { ...k, expo, wide, high: k.high * S, n: 14, colors: shades('#c26a43'), seed: 9, scale: 1.3 }); field.position.y = 0.034; s.add(field);
  const ridge = caps(kit, V(-W / 2 - 0.1, (R - 0.02) * Math.sin(P) + 0.05, (R * Math.cos(P)) / 2 - (R - 0.02) * Math.cos(P)), V(W / 2 - 0.68, (R - 0.02) * Math.sin(P) + 0.05, (R * Math.cos(P)) / 2 - (R - 0.02) * Math.cos(P)), 'tile', { r: 0.1, step: 0.24, colors: shades('#c26a43') }); root.add(ridge);
  const lampU = new PointLight('#ffb44a', 0, 1.7, 1.6); s.add(lampU); const halo = glow(1.5, 0, 0.12, 0, '#ffae42', 0); s.add(halo); const line = light('#ffcf7a', 0), bar = block(0.02, 0.006, R, line, 0, 0.02, -R / 2, { bevel: 0.001 }); bar.castShadow = false; s.add(bar);
  const warm = new Color('#ffb35c'), dyed = field.items.map((i) => i.now.clone()); const cam = orbit(w.camera, { yaw: 0.42, pitch: 0.42, dist: 7.9, look: [0.1, 0.16, 0.02], sway: 0.26, drift: 0.07 });
  return {
    scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.2 / (cw / ch), 0.95, 1.4); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); const c = still ? 3.9 : t % LOOP, at = -0.7 + (c / LOOP) * 1.35 * (W + 0.9), on = smooth(0.2, 1.2, c) * (1 - smooth(LOOP - 2.2, LOOP - 1.2, c)); // the crest runs across, leaning up the roof
      field.items.forEach((i, n) => { const d = i.hx + -i.hz * 0.35 - at, e = Math.exp(-(d * d) / 0.13), q = smooth(0.02, 0.9, e); i.y = i.hy + q * (0.4 + 0.08 * i.k); i.rx = i.hrx - q * 0.5; i.rz = q * (0.16 * Math.sin(d * 5) + (i.k - 0.5) * 0.14); i.now.copy(dyed[n]).lerp(warm, q * 0.12); field.dye(i); }); field.flush();
      const x = at - R * 0.17; lampU.position.set(x, 0.17, -R / 2); lampU.intensity = on * 1.7; halo.position.set(x, 0.1, -R / 2); halo.material.opacity = on * 0.3; bar.visible = x > 0.02 && x < W - 0.64; bar.position.x = x; line.opacity = on * 0.7; root.position.y = 0.03 * Math.sin(t * 0.7);
    },
  };
}
