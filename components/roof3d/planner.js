// "Which roofs does your home have?": the property as an architect's model at dusk, a drone above it. A picked roof lights up along its edges and the
// drone goes to it and scans it; the main roof changes between shingles and clay tiles piece by piece. `state` is { on: ids, material, last }.
import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, Vector3 } from 'three';
import { BRASS, BRONZE, block, clamp, glow, grass, lamp, near, orbit, plain, prism, rect, surfaceMaterial, windowPane, world } from './kit';
import { GOLD, Skin, beamLine, drone, light, pitchedRoof, trees } from './roof';

export default function planner(kit, state) {
  const w = world({ fov: 27, sun: [-4.4, 4.6, 3.4], reach: 4.6, power: 2.7, small: kit.small }); w.scene.environmentIntensity = 0.62;
  const HOME = { yaw: 0.14, pitch: 0.88, dist: 12.6, look: [0, 0.1, 0.36] };
  const cam = orbit(w.camera, { ...HOME, sway: 0.13, drift: 0.045 }); const root = new Group(); w.scene.add(root); const V = (x, y, z) => new Vector3(x, y, z);
  const solid = (poly, h, y, m, o = {}) => { const e = new Mesh(prism(poly, { h, bevel: 0.01, scale: m.userData.scale ?? 1, shade: 0.5, ...o }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; root.add(e); return e; };

  /* The lot on its base */
  const X = 3.2, Z0 = -2.05, Z1 = 1.86; const base = surfaceMaterial(kit, 'wood', '#3a2a1e', { scale: 0.55 });
  solid(rect(-X - 0.12, Z0 - 0.12, X * 2 + 0.24, Z1 - Z0 + 0.86), 0.18, -0.12, base, { bevel: 0.02, shade: 0.8 });
  const rim = BRASS(); for (const [a, b] of [[V(-X - 0.13, -0.17, Z1 + 0.75), V(X + 0.13, -0.17, Z1 + 0.75)], [V(-X - 0.13, -0.17, Z0 - 0.13), V(-X - 0.13, -0.17, Z1 + 0.75)], [V(X + 0.13, -0.17, Z0 - 0.13), V(X + 0.13, -0.17, Z1 + 0.75)]]) root.add(beamLine(a, b, rim, 0.02));
  solid(rect(-X, Z0, X * 2, Z1 - Z0), 0.1, -0.02, surfaceMaterial(kit, 'soil', '#2b3119', { scale: 0.9 }));
  solid(rect(-X, Z1 + 0.07, X * 2, 0.54), 0.08, -0.035, surfaceMaterial(kit, 'rock', '#33373d', { scale: 1.4, bump: 0.8 })); const pale = surfaceMaterial(kit, 'concrete', '#b6b0a4', { scale: 0.8 }); solid(rect(-X, Z1, X * 2, 0.07), 0.1, 0, pale);
  const dash = plain('#d8d2c2', 0.8); for (let x = -3; x < 3.1; x += 0.46) root.add(block(0.24, 0.004, 0.022, dash, x, -0.036, Z1 + 0.34));
  const drive = [-2.86, 0.98, 1.02, Z1 - 0.98], walk = [0.1, 1.3, 0.32, Z1 - 1.3]; for (const [x, z, a, b] of [drive, walk]) solid(rect(x, z, a, b), 0.06, 0.002, pale);
  const pool = [-2.94, -1.78, 1.24, 0.86]; solid(rect(pool[0] - 0.1, pool[1] - 0.1, pool[2] + 0.2, pool[3] + 0.2), 0.06, 0.004, surfaceMaterial(kit, 'concrete', '#cbbfa9', { scale: 1 }));
  const water = new Mesh(new PlaneGeometry(pool[2], pool[3], 40, 28).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: '#1b8f9c', emissive: '#127f90', emissiveIntensity: 0.75, roughness: 0.08, metalness: 0.1 })); water.position.set(pool[0] + pool[2] / 2, 0.012, pool[1] + pool[3] / 2); root.add(water, lamp(water.position.x, 0.3, water.position.z, 0.7, 1.8, '#5fd8e6'));

  /* The buildings */
  const st = surfaceMaterial(kit, 'stucco', '#d9d1c2', { scale: 1.3, bump: 0.4 }); const dark = BRONZE(); const wood = surfaceMaterial(kit, 'wood', '#7a5638', { scale: 1.6 });
  const box = (x0, x1, z0, z1, h, m = st) => root.add(block(x1 - x0, h, z1 - z0, m, (x0 + x1) / 2, 0, (z0 + z1) / 2));
  box(-1.5, 1.02, -0.58, 0.88, 0.56); box(-0.18, 0.7, 0.8, 1.44, 0.56); box(1.02, 2.62, -0.44, 0.94, 0.72); box(-2.84, -1.84, -0.12, 0.96, 0.5); box(1.5, 2.76, -1.7, -0.9, 0.46);
  const main = pitchedRoof(kit, { x0: -1.6, x1: 1.12, z0: -0.68, z1: 0.98, y: 0.56, pitch: 0.46, kinds: ['shingle', 'tile'], seed: 2 });
  const porch = pitchedRoof(kit, { x0: -0.28, x1: 0.8, z0: 0.18, z1: 1.52, y: 0.56, pitch: 0.46, gable: true, kinds: ['shingle', 'tile'], seed: 9, wall: { in: 0.09, material: st } });
  const garage = pitchedRoof(kit, { x0: -2.94, x1: -1.74, z0: -0.22, z1: 1.06, y: 0.5, pitch: 0.4, gable: true, seed: 14, colors: ['#6b6259', '#5b534c', '#7a7067', '#625a50'], wall: { in: 0.09, material: st } });
  const adu = pitchedRoof(kit, { x0: 1.4, x1: 2.86, z0: -1.8, z1: -0.8, y: 0.46, pitch: 0.4, seed: 18, colors: ['#646b73', '#565d65', '#737a82', '#5f656c'] });
  root.add(main.group, porch.group, garage.group, adu.group);
  // The flat section: a white cap sheet in strips inside coped parapet walls, an air conditioner on its curb, a skylight, the drain
  const F = { x0: 1.06, x1: 2.66, z0: -0.48, z1: 0.98, y: 0.72 }; const sheet = surfaceMaterial(kit, 'sheet', '#d8dcdf', { scale: 1.6 }); const flat = new Group(); const strips = 5, sw = (F.x1 - F.x0 - 0.12) / strips;
  for (let i = 0; i < strips; i += 1) flat.add(block(sw + 0.012, 0.014, F.z1 - F.z0 - 0.1, sheet, F.x0 + 0.06 + sw * (i + 0.5), F.y + (i % 2) * 0.004, (F.z0 + F.z1) / 2, { off: [i * 0.3, i * 0.2], bevel: 0.003 }));
  const cope = plain('#8f979f', 0.4, 0.7); for (const [a, b, c, d] of [[F.x0, F.z0, F.x1, F.z0], [F.x0, F.z1, F.x1, F.z1], [F.x0, F.z0, F.x0, F.z1], [F.x1, F.z0, F.x1, F.z1]]) { const lx = Math.abs(c - a), lz = Math.abs(d - b); flat.add(block(lx + 0.07, 0.13, lz + 0.07, st, (a + c) / 2, F.y, (b + d) / 2), block(lx + 0.1, 0.018, lz + 0.1, cope, (a + c) / 2, F.y + 0.13, (b + d) / 2)); }
  const unit = block(0.34, 0.2, 0.28, plain('#aab2ba', 0.5, 0.5), 2.24, F.y + 0.05, -0.1); const fan = new Mesh(new CylinderGeometry(0.1, 0.1, 0.012, 28), dark); fan.position.set(2.24, F.y + 0.256, -0.1); const blades = new Group(); for (let i = 0; i < 4; i += 1) { const q = block(0.17, 0.004, 0.02, cope, 0, 0, 0); q.rotation.y = (i * Math.PI) / 4; blades.add(q); } blades.position.set(2.24, F.y + 0.264, -0.1);
  flat.add(block(0.4, 0.05, 0.34, dark, 2.24, F.y, -0.1), unit, fan, blades, block(0.3, 0.05, 0.22, cope, 1.5, F.y, 0.52), block(0.25, 0.012, 0.17, plain('#8fb6d6', 0.06, 0.2, { emissive: '#ffcf8a', emissiveIntensity: 0.35 }), 1.5, F.y + 0.05, 0.52)); const drain = new Mesh(new CylinderGeometry(0.035, 0.035, 0.03, 16), dark); drain.position.set(2.3, F.y + 0.02, 0.6); flat.add(drain); root.add(flat);
  // The patio cover: a low roof on posts, its beams showing
  const patio = new Group(); const P = { x0: -1.3, x1: 0.68, z0: -1.62, z1: -0.66 }; const lidM = surfaceMaterial(kit, 'sheet', '#a9b0b7', { scale: 1.4 }); for (let i = 0; i < 5; i += 1) { const n = (P.x1 - P.x0) / 5; const lid = block(n + 0.006, 0.02, P.z1 - P.z0, lidM, 0, 0, 0, { off: [i * 0.3, i * 0.17] }); lid.position.set(P.x0 + n * (i + 0.5), 0.5 + (i % 2) * 0.005, (P.z0 + P.z1) / 2); lid.rotation.x = 0.075; patio.add(lid); }
  for (let x = P.x0 + 0.08; x < P.x1; x += 0.2) { const q = block(0.03, 0.05, P.z1 - P.z0 + 0.08, wood, 0, 0, 0); q.position.set(x, 0.448, (P.z0 + P.z1) / 2 - 0.02); q.rotation.x = 0.075; patio.add(q); } patio.add(block(P.x1 - P.x0, 0.06, 0.05, wood, (P.x0 + P.x1) / 2, 0.36, P.z0 + 0.06)); for (const x of [P.x0 + 0.05, -0.31, P.x1 - 0.05]) patio.add(block(0.05, 0.37, 0.05, wood, x, 0, P.z0 + 0.06)); root.add(patio, lamp(-0.3, 0.32, -1.2, 0.9, 1.7), glow(0.7, -0.3, 0.3, -1.45, '#ffb05a', 0.3));
  // Doors, windows and their light
  const pane = (x, y, z, pw, ph, turn, cols, seed) => { const g = new Group(); const p = windowPane(pw, ph, { seed, warm: 1.1 }); p.position.set(0, ph / 2, 0.006); g.add(p); for (let i = 0; i <= cols; i += 1) g.add(block(0.014, ph, 0.02, dark, -pw / 2 + (pw * i) / cols, 0, 0.01)); for (const q of [0, ph]) g.add(block(pw + 0.014, 0.014, 0.02, dark, 0, q - 0.007, 0.01)); g.position.set(x, y, z); g.rotation.y = turn; root.add(g); };
  pane(-0.92, 0.16, 0.881, 0.5, 0.26, 0, 3, 3); pane(1.58, 0.16, 0.945, 0.5, 0.34, 0, 2, 5); pane(2.3, 0.16, 0.945, 0.3, 0.34, 0, 1, 7); pane(0.52, 0.2, 1.442, 0.2, 0.24, 0, 1, 8); pane(2.1, 0.14, -0.899, 0.6, 0.22, 0, 3, 9); pane(2.622, 0.16, 0.2, 0.6, 0.3, Math.PI / 2, 3, 11);
  for (let i = 0; i < 4; i += 1) root.add(block(0.78, 0.088, 0.02, plain('#b9b2a6', 0.7), -2.34, 0.01 + i * 0.092, 0.962)); root.add(block(0.18, 0.4, 0.02, plain('#4f1f28', 0.4), 0.22, 0.01, 1.445), block(0.006, 0.12, 0.012, BRASS(), 0.28, 0.14, 1.462));
  for (const [x, z] of [[0.38, 1.47], [-2.8, 0.99], [-1.88, 0.99]]) root.add(glow(0.36, x, 0.34, z, '#ffb05a', 0.5)); root.add(lamp(0.24, 0.4, 1.72, 0.55, 1.3), lamp(-2.34, 0.42, 1.3, 0.55, 1.5));
  // Vents and a chimney on the main roof
  const pipe = plain('#8f979f', 0.45, 0.6); for (const [x, z, y] of [[0.72, 0.02, 0.9], [-0.95, 0.42, 0.83]]) { const c = new Mesh(new CylinderGeometry(0.016, 0.016, 0.14, 12), pipe); c.position.set(x, y, z); c.castShadow = true; root.add(c); }
  root.add(block(0.2, 0.42, 0.16, surfaceMaterial(kit, 'brick', '#9a5a48', { scale: 2 }), -1.0, 0.72, -0.18), block(0.25, 0.03, 0.21, pale, -1.0, 1.14, -0.18));

  /* Garden */
  const walls = [[-1.62, 1.14, -0.7, 1.0], [-0.3, 0.82, 0.9, 1.54], [1.02, 2.7, -0.52, 1.02], [-2.96, -1.72, -0.24, 1.08], [1.38, 2.88, -1.82, -0.78], [drive[0], drive[0] + drive[2], 0.9, Z1], [walk[0], walk[0] + walk[2], 1.2, Z1], [pool[0] - 0.12, pool[0] + pool[2] + 0.12, pool[1] - 0.12, pool[1] + pool[3] + 0.12], [P.x0, P.x1, P.z0, P.z1]];
  const lawn = grass(kit, 17000, (r) => { const x = (r() - 0.5) * 2 * (X - 0.03), z = Z0 + 0.03 + r() * (Z1 - Z0 - 0.05); return walls.some(([a, b, c, d]) => x > a && x < b && z > c && z < d) ? null : [x, -0.025, z]; }, { tall: 0.032, tint: ['#5b6d3a', '#6d7f43', '#4a5c2e', '#7b8a4a'], seed: 4 }); lawn.geometry.scale(0.62, 1, 0.62); root.add(lawn);
  const green = [[2.98, 1.52, 0.62, 0.3], [-1.24, 1.5, 0.5, 0.24], [1.08, -1.6, 0.62, 0.3], [-3.02, -0.5, 0.5, 0.26], [1.5, 1.52, 0.36, 0.17]]; for (let x = -1.4; x < -0.36; x += 0.17) green.push([x, 1.06, 0, 0.085]); for (let x = 1.12; x < 2.66; x += 0.18) green.push([x, 1.12, 0, 0.08]); for (let z = -1.9; z < 1.8; z += 0.2) green.push([3.1, z, 0, 0.11]); for (let x = -2.9; x < 1; x += 0.2) green.push([x, -1.96, 0, 0.1]);
  root.add(trees(kit, green, { density: 1500, leaf: 0.034 }));

  /* What lights up: the edges of each roof */
  const parts = {}; const edge = (id, lines, at, look, r = 0.5) => { const m = light(GOLD, 0); const g = new Group(); lines.forEach(([a, b]) => g.add(beamLine(a.clone().setY(a.y + 0.03), b.clone().setY(b.y + 0.03), m, 0.017))); root.add(g); const l = lamp(at.x, at.y + 0.5, at.z, 0, 2.1, '#ffc065'); root.add(l); parts[id] = { m, l, at, look, r, k: 0, g }; };
  const box4 = (x0, x1, z0, z1, y0, y1 = y0) => { const c = [V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z0), V(x0, y1, z0)]; return c.map((p, i) => [p, c[(i + 1) % 4]]); };
  edge('main', [...main.eave.slice(1), [V(-1.6, 0.56, 0.98), V(-0.28, 0.56, 0.98)], [V(0.8, 0.56, 0.98), V(1.12, 0.56, 0.98)], ...main.lines, [porch.lines[0][0].clone().setZ(0.62), porch.lines[0][1]], porch.eave[1], porch.eave[3]], V(-0.45, 0.94, 0.4), [-0.12, 0.2, 0.42], 0.95);
  edge('flat', box4(F.x0 - 0.04, F.x1 + 0.04, F.z0 - 0.04, F.z1 + 0.04, F.y + 0.13), V(1.86, 0.88, 0.25), [0.4, 0.2, 0.38], 0.7);
  edge('patio', box4(P.x0, P.x1, P.z0, P.z1, 0.555, 0.485).map(([a, b]) => [a, b]), V(-0.31, 0.56, -1.2), [-0.06, 0.2, 0.05], 0.7);
  edge('garage', [garage.eave[1], garage.eave[3], ...garage.lines, ...[-0.22, 1.06].flatMap((z) => [-1, 1].map((s) => [V(-2.34 + s * 0.6, 0.5, z), V(-2.34, garage.H, z)]))], V(-2.34, 0.76, 0.42), [-0.45, 0.2, 0.4], 0.6);
  edge('adu', [...adu.eave, ...adu.lines], V(2.13, 0.68, -1.3), [0.42, 0.2, 0.06], 0.6);

  const fly = drone({ s: 1.5 }); root.add(fly); const spot = lamp(0, 1, 0, 1.4, 1.8, '#ffd08a'); root.add(spot);
  const skin = { shingle: new Skin([...main.skins.shingle, ...porch.skins.shingle], { lift: 0.55 }), tile: new Skin([...main.skins.tile, ...porch.skins.tile], { on: false, lift: 0.55 }) };
  const pos = V(0.4, 2.3, 0.4), goal = pos.clone(); let on = [], last = '', unsure = false, clock = 0; const q = new Vector3();
  const api = {
    scene: w.scene, camera: w.camera, moving: true,
    set(s, instant) {
      on = s.on; last = s.last; unsure = s.material === 'Not sure'; const tile = s.material === 'Tile'; clock = 0;
      if (instant) { skin.tile.jump(tile); skin.shingle.jump(!tile); } else { skin.tile.set(tile, tile ? 0.55 : 0); skin.shingle.set(!tile, tile ? 0 : 0.55); }
      const p = parts[last]; const to = p ? { ...HOME, dist: 12.9, look: p.look.map((v, i) => HOME.look[i] + (v - HOME.look[i]) * 0.35) } : HOME; Object.assign(cam.to, to, { look: [...to.look] }); if (instant) Object.assign(cam.now, to, { look: [...to.look] });
      goal.copy(p ? p.at : V(0.45, 0.9, 0.35)); if (instant) pos.copy(goal);
    },
    size(cw, ch) { cam.fit = clamp(1.3 / (cw / ch), 0.92, 1.6); },
    // The labels stay over their roofs
    pins(cw, ch, el) { el.querySelectorAll('[data-part]').forEach((b) => { const p = parts[b.dataset.part]; q.copy(p.at).project(w.camera); b.style.left = `${(q.x * 0.5 + 0.5) * 100}%`; b.style.top = `${(-q.y * 0.5 + 0.5) * 100}%`; }); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); clock += dt; lawn.userData.wind.value = t; blades.rotation.y = t * 5;
      skin.shingle.update(dt); skin.tile.update(dt);
      for (const id in parts) { const e = parts[id]; e.k = still ? +on.includes(id) : near(e.k, on.includes(id) ? 1 : 0, dt, 3.4); e.g.visible = e.k > 0.01; e.m.opacity = e.k; e.m.color.set(GOLD).multiplyScalar(1.25 + 0.3 * Math.sin(t * 2.2)); e.l.intensity = e.k * 0.7; }
      const g = parts.main.k * 0.5 + (unsure ? 0.25 + 0.25 * Math.sin(clock * 3) : 0); skin.shingle.warm(g); skin.tile.warm(g * 0.7);
      // The drone drifts over the last roof picked, sweeping its light along it
      const e = parts[last]; const r = e ? e.r : 1.7; const a = t * (e ? 0.75 : 0.32); q.set(goal.x + Math.sin(a) * r * 0.62, goal.y, goal.z + Math.sin(a * 2) * r * (e ? 0.2 : 0.3));
      if (still) pos.copy(q); else { pos.x = near(pos.x, q.x, dt, 1.6); pos.y = near(pos.y, q.y, dt, 1.6); pos.z = near(pos.z, q.z, dt, 1.6); }
      fly.position.set(pos.x, pos.y + 1.05, pos.z); fly.rotation.set(clamp((q.z - pos.z) * 0.3, -0.25, 0.25), 0.35, clamp((pos.x - q.x) * 0.3, -0.25, 0.25)); fly.userData.fly(t, dt); fly.userData.aim(1.02, 0.3, e ? 1 : 0.6); spot.position.set(pos.x, pos.y + 0.3, pos.z); spot.intensity = e ? 1.1 : 0.55;
      const wp = water.geometry.attributes.position; for (let i = 0; i < wp.count; i += 1) wp.setY(i, 0.0016 * Math.sin(wp.getX(i) * 14 + t * 1.6) + 0.0016 * Math.sin(wp.getZ(i) * 17 - t * 1.3)); wp.needsUpdate = true; water.geometry.computeVertexNormals();
    },
  };
  return api;
}
