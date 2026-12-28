// "Shingle, tile and flat roofs wear out differently": a piece of each roof, cut back so every layer shows. The three act out the picked line of the
// table together. `state` is { kind: 'shingle' | 'tile' | 'flat', row }: 0 the layers lift apart, 1 the part that wears first lights up, 2 a repair, 3
// the bigger job. Every pose follows from the clock alone, so a still picture is just one moment of it (STILL).
import { BoxGeometry, CircleGeometry, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, TorusGeometry, Vector3 } from 'three';
import { clamp, glow, lamp, near, orbit, outBack, plain, prism, seeded, smooth, surfaceMaterial, world } from './kit';
import { GOLD, Skin, beamLine, floorShadow, light, shingles, slope, tiles } from './roof';

const LOOP = [8, 7, 7.5, 9]; const STILL = [3, 3, 5.2, 5.1];
const U = 2.1, R = 1.62; // along the eave, up the slope

export default function samples(kit, state) {
  const { kind } = state; const flat = kind === 'flat'; let row = state.row;
  const w = world({ fov: 25, sun: [-3.6, 5.2, 3.6], reach: 2.3, power: 3, map: 1024, small: kit.small }); w.scene.environmentIntensity = 0.7;
  const cam = orbit(w.camera, { yaw: flat ? -0.62 : -0.5, pitch: flat ? 0.6 : 0.42, dist: flat ? 6.6 : 6.9, look: [0.05, flat ? 0.3 : kind === 'tile' ? 0.56 : 0.46, 0], sway: 0.2, drift: 0.07 });
  const root = new Group(); w.scene.add(root); root.add(floorShadow(7, 7, -0.24, 0.3)); const V = (x, y, z) => new Vector3(x, y, z);
  const pitch = flat ? 0.035 : 0.44; const s = slope(-U / 2, flat ? 0.12 : 0, (R * Math.cos(pitch)) / 2, 0, pitch); root.add(s);
  const layers = []; const layer = (gap) => { const g = new Group(); g.userData.gap = gap; s.add(g); layers.push(g); return g; };
  const sheet = (o, h, m, y, opt = {}) => { const e = new Mesh(prism(o.map(([u, v]) => [u, -v]), { h, bevel: 0.003, scale: m.userData.scale ?? 1, shade: 0.7, bottom: true, ...opt }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; return e; };
  const steel = plain('#aeb8c2', 0.32, 0.85), key = light(GOLD, 0), ringM = light(GOLD, 0); const wood = surfaceMaterial(kit, 'wood', '#b98a55', { scale: 0.7 }), ply = surfaceMaterial(kit, 'ply', '#c39a63', { scale: 0.55 });

  /* The frame and the deck */
  const frame = layer(-0.12); for (const u of [0.08, 0.72, 1.36, 2.02]) frame.add(sheet([[u - 0.035, 0.02], [u + 0.035, 0.02], [u + 0.035, R - 0.02], [u - 0.035, R - 0.02]], 0.17, wood, -0.026, { off: [u, u * 1.7] }));
  if (!flat) frame.add(sheet([[0, -0.015], [U, -0.015], [U, 0.02], [0, 0.02]], 0.19, wood, -0.02));
  const deck = layer(0); for (const [a, b] of [[0, 0.8], [0.806, R]]) deck.add(sheet([[0, a], [U, a], [U, b], [0, b]], 0.026, ply, 0, { off: [a, a * 2] }));

  /* The underlayment, with a roll that lays it again */
  const cutU = flat ? [0.3, 0.3] : [0.26, 0.5]; const feltO = [[0, 0], [U - cutU[0], 0], [U - cutU[0], R], [cutU[1] - cutU[0], R]];
  const felt = layer(flat ? 0.14 : 0.17); const feltM = surfaceMaterial(kit, 'felt', flat ? '#2c3036' : kind === 'tile' ? '#6b2f2a' : '#565f6b', { scale: 0.8, bump: 1.2 }); const skinF = sheet(feltO, 0.012, feltM, 0.013); skinF.position.x = cutU[0]; felt.add(skinF);
  const rolled = new Mesh(new CylinderGeometry(0.06, 0.06, R, 28), feltM.clone()); rolled.material.vertexColors = false; rolled.rotation.x = Math.PI / 2; rolled.position.set(cutU[0], 0.07, -R / 2); rolled.castShadow = true; rolled.visible = false; felt.add(rolled);
  const drip = layer(flat ? 0.14 : 0.1); if (!flat) drip.add(sheet([[0, -0.03], [U, -0.03], [U, 0.09], [0, 0.09]], 0.006, steel, 0.006), sheet([[0, -0.035], [U, -0.035], [U, -0.028], [0, -0.028]], 0.075, steel, 0.006));

  /* What the weather sees */
  const top = layer(flat ? 0.36 : kind === 'tile' ? 0.44 : 0.36); let field = null; let skin = null; const flying = []; let spots = []; let puddle; const strips = [];
  const fieldO = [[0.5, 0], [U, 0], [U, R], [0.94, R]];
  if (kind === 'shingle') field = shingles(kit, fieldO, { expo: 0.135, wide: 0.24, thick: 0.017, scale: 0.75, seed: 4, over: 0.035, colors: ['#545a63', '#444951', '#646b75', '#4d525b', '#5c5a58'] });
  if (kind === 'tile') {
    field = tiles(kit, [[0.5, 0], [U, 0], [U, R], [0.5, R]], { expo: 0.262, wide: 0.225, high: 0.07, seed: 3, scale: 0.8, n: 26 }); const bat = layer(0.27); for (let v = 0.2; v < R; v += 0.262) bat.add(sheet([[0.42, v], [U, v], [U, v + 0.045], [0.42, v + 0.045]], 0.03, wood, 0.045, { off: [v, v] })); bat.add(sheet([[0.5, 0], [U, 0], [U, 0.03], [0.5, 0.03]], 0.05, wood, 0.06));
  }
  if (field) {
    field.position.y = kind === 'tile' ? 0.045 : 0.014; top.add(field); field.items.forEach((i) => { i.d = i.v / R + (i.u ?? 0) * 0.06; }); skin = new Skin([field], { lift: 0.75, span: 1.15, dur: 0.6, spin: 0.7 });
    const at = kind === 'tile' ? [1.29, 0.62] : [1.36, 0.66]; const by = [...field.items].sort((a, b) => Math.hypot(a.hx - at[0], -a.hz - at[1]) - Math.hypot(b.hx - at[0], -b.hz - at[1])); spots = by.slice(0, kind === 'tile' ? 1 : 3);
  } else {
    // Four strips of cap sheet, each lapped over the last; the base of the wall behind, flashed
    const m = surfaceMaterial(kit, 'sheet', '#dfe3e6', { scale: 0.7, bump: 0.9, side: 2 }); const n = 4, x0 = 0.56, sw = (U - x0) / n; const bare = m.clone(); bare.vertexColors = false; const roll = new Mesh(new CylinderGeometry(0.075, 0.075, sw + 0.05, 30), bare);
    for (let i = 0; i < n; i += 1) { const e = sheet([[0, 0], [sw + 0.05, 0], [sw + 0.05, R - 0.04], [0, R - 0.04]], 0.014, m, 0.03 + (i % 2) * 0.009, { off: [i * 0.31, i * 0.2] }); e.position.x = x0 + sw * i; const q = roll.clone(); q.rotation.z = Math.PI / 2; q.position.set(x0 + sw * (i + 0.5) + 0.02, 0.09, 0); q.castShadow = true; q.visible = false; top.add(e, q); strips.push({ e, q, x: x0 + sw * i }); }
    const wall = layer(0); const st = surfaceMaterial(kit, 'stucco', '#d7cfbf', { scale: 0.6 }); wall.add(sheet([[0, R], [U, R], [U, R + 0.2], [0, R + 0.2]], 0.66, st, 0.5), sheet([[-0.03, R - 0.04], [U + 0.03, R - 0.04], [U + 0.03, R + 0.24], [-0.03, R + 0.24]], 0.03, steel, 0.53));
    const up = layer(0.2); const f = new Mesh(new BoxGeometry(U - 0.56, 0.24, 0.012), bare); f.position.set(0.56 + (U - 0.56) / 2, 0.15, -R + 0.008); f.castShadow = true; const bar = new Mesh(new BoxGeometry(U - 0.56, 0.026, 0.014), steel); bar.position.set(f.position.x, 0.262, -R + 0.016); up.add(f, bar);
    // The drain and its strainer
    const dr = new Group(); dr.add(new Mesh(new CylinderGeometry(0.105, 0.105, 0.012, 32), steel)); for (let i = 0; i < 10; i += 1) { const a = (i / 10) * 6.283; const b = beamLine(V(Math.cos(a) * 0.08, 0.005, Math.sin(a) * 0.08), V(Math.cos(a) * 0.03, 0.075, Math.sin(a) * 0.03), steel, 0.009); b.castShadow = true; dr.add(b); } const cap = new Mesh(new CylinderGeometry(0.034, 0.034, 0.01, 20), steel); cap.position.y = 0.078; dr.add(cap); dr.position.set(1.72, 0.045, -0.34); top.add(dr);
    puddle = new Mesh(new CircleGeometry(0.34, 48), new MeshStandardMaterial({ color: '#4d7fa6', roughness: 0.03, metalness: 0.35, transparent: true, opacity: 0.72 })); const pp = puddle.geometry.attributes.position; for (let i = 1; i < pp.count; i += 1) { const a = Math.atan2(pp.getY(i), pp.getX(i)), k = 1 + 0.16 * Math.sin(a * 3 + 0.6) + 0.08 * Math.sin(a * 5); pp.setXY(i, pp.getX(i) * k * 1.25, pp.getY(i) * k * 0.8); } puddle.rotation.x = -Math.PI / 2; puddle.position.set(1.12, 0.044, -0.62); top.add(puddle);
    const patchM = surfaceMaterial(kit, 'sheet', '#f1f3f4', { scale: 0.9 }); const patch = sheet([[0, 0], [0.34, 0], [0.34, 0.44], [0, 0.44]], 0.012, patchM, 0); const gash = new Mesh(new BoxGeometry(0.03, 0.004, 0.36), plain('#15181c', 0.9)); gash.position.set(x0 + sw * 2, 0.043, -0.86); patch.position.set(x0 + sw * 2 - 0.17, 0.05, -0.64); top.add(gash, patch); flying.push(patch, gash);
  }

  /* The gold: on the part that wears first, and round a repair */
  const keyG = new Group(); const line = (a, b, t = 0.016) => { const e = beamLine(a, b, key, t); keyG.add(e); return e; };
  if (kind === 'shingle') { for (let r = 1; r < 10; r += 2) { const v = r * 0.135; line(V(0.5 + (v / R) * 0.44 + 0.03, 0.05, -v + 0.004), V(U, 0.05, -v + 0.004), 0.011); } top.add(keyG); }
  if (kind === 'tile') { for (const [a, b] of [[[0.27, 0], [U, 0]], [[U, 0], [U, R]], [[U, R], [0.5, R]], [[0.5, R], [0.27, 0]]]) line(V(a[0], 0.022, -a[1]), V(b[0], 0.022, -b[1])); const crack = [[1.02, 0.36], [1.12, 0.52], [1.08, 0.66], [1.24, 0.82], [1.21, 0.98], [1.34, 1.14]]; crack.slice(1).forEach((p, i) => line(V(crack[i][0], 0.018, -crack[i][1]), V(p[0], 0.018, -p[1]), 0.012)); felt.add(keyG); }
  if (flat) { for (let i = 1; i < 4; i += 1) line(V(strips[i].x, 0.046, 0), V(strips[i].x, 0.046, -R + 0.03), 0.013); line(V(0.56, 0.05, -R + 0.03), V(U, 0.05, -R + 0.03), 0.02); line(V(0.56, 0.262, -R + 0.03), V(U, 0.262, -R + 0.03), 0.012); top.add(keyG); }
  const c = flat ? V(strips[2].x, 0.08, -0.86) : V(spots[0].hx, kind === 'tile' ? 0.19 : 0.1, spots[0].hz); const ring = new Mesh(new TorusGeometry(flat ? 0.34 : 0.27, 0.0085, 10, 64), ringM); ring.rotation.x = Math.PI / 2; ring.position.copy(c); top.add(ring); const halo = glow(1.1, c.x, c.y + 0.05, c.z, '#ffb84a', 0); top.add(halo); const spark = lamp(c.x, 0.5, c.z, 0, 1.6, '#ffc065'); top.add(spark); const wash = lamp(1.2, 0.7, -0.7, 0, 2.6, '#ffbf62'); s.add(wash);
  // Loose granules running down to the eave
  const rnd = seeded(5), grains = kind === 'shingle' ? new InstancedMesh(new BoxGeometry(0.011, 0.011, 0.011), plain('#c9c3b6', 0.8), 90) : null; const gd = Array.from({ length: 90 }, () => [0.75 + rnd() * 1.3, rnd() * R, rnd(), rnd()]); if (grains) { grains.frustumCulled = false; grains.castShadow = true; top.add(grains); }
  const M = new Matrix4(); const bad = new Color('#2b2320'), fresh = new Color(kind === 'tile' ? '#cf7d50' : '#7b8390');

  let clock = 0, open = 0, warm = 0; const gaps = { v: 0 };
  const hold = (x, a, b, e = 0.7) => smooth(a, a + e, x) * (1 - smooth(b, b + e, x)); // up at a, down again at b
  function pose(c, t, dt, still) {
    const go = (to, k = 3.2) => (still ? to : near(open, to, dt, k));
    open = go(row === 0 ? hold(c, 0.2, 5.8, 1.1) : 0); warm = still ? +(row === 1) : near(warm, row === 1 ? 1 : 0, dt, 3);
    const raise = row === 1 && kind === 'tile' ? hold(c, 0.3, 5.4, 0.9) : 0; gaps.v = still ? raise : near(gaps.v, raise, dt, 4);
    for (const l of layers) l.position.y = l.userData.gap * open; if (kind === 'tile') top.position.y += gaps.v * 0.62;
    key.opacity = warm; key.color.set(GOLD).multiplyScalar(1.3 + 0.35 * Math.sin(t * 2.6)); keyG.visible = warm > 0.01; feltM.emissive.set('#c98a22'); feltM.emissiveIntensity = kind === 'tile' ? warm * 0.12 : 0; wash.intensity = warm * 0.9;
    const mend = row === 2 ? c : 0; const lit = row === 2 ? hold(c, 0.2, 6.3, 0.5) : 0; ringM.opacity = lit; ring.visible = lit > 0.01; ring.scale.setScalar(1 + 0.05 * Math.sin(t * 3)); ringM.color.set(mend < 3 ? '#e2583e' : GOLD).multiplyScalar(1.5); halo.material.opacity = lit * (mend < 3 ? 0.12 : 0.42 * hold(c, 3, 5.4, 0.4)); spark.intensity = lit * (mend < 3 ? 0.3 : 0.9);
    if (field) {
      if (row === 3) { const off = c < 2.9; skin.on = !off; skin.pose(off ? c - 0.35 : c - 4.35); } else { skin.on = true; skin.pose(99); }
      if (row === 1 && kind === 'shingle') for (const i of field.items) { const g = Math.max(0, Math.sin(t * 2.1 - i.hx * 1.7 + i.hz * 1.1)) ** 5; i.rx = i.hrx - g * 0.16 * (0.4 + i.k) * warm; i.y = i.hy + g * 0.014 * warm; }
      spots.forEach((i, n) => {
        if (row !== 2) { if (i.worn) { i.worn = false; field.tint(i, i.base); } return; }
        const out = smooth(1.5 + n * 0.12, 2.5 + n * 0.12, mend), back = clamp((mend - 2.9 - n * 0.16) / 0.7); i.worn = true;
        if (back > 0) { const e = 1 - outBack(back); i.y = i.hy + e * 0.6; i.rx = i.hrx + e * 0.5; i.rz = 0; i.s = smooth(0, 0.3, back); i.now.copy(i.base).lerp(fresh, 0.5 * (1 - smooth(5, 7, mend))); field.dye(i); } else { i.y = i.hy + 0.02 + out * 0.6; i.rx = i.hrx - 0.05 + out * 0.6; i.rz = (n - 1) * 0.06 + 0.05 + out * 0.5; i.s = 1 - smooth(0.75, 1, out); i.now.copy(i.base).lerp(bad, 0.78); field.dye(i); }
      });
      field.flush();
    }
    // The underlayment is taken up and rolled out new
    const lay = row === 3 ? (c < 2.9 ? 1 - smooth(1.9, 2.7, c) : smooth(3, 4.4, c)) : 1; skinF.scale.x = Math.max(0.0001, lay); skinF.visible = lay > 0.002; rolled.visible = row === 3 && c > 3 && c < 4.5; rolled.position.x = cutU[0] + (U - cutU[0]) * lay; rolled.rotation.y = -lay * 26; rolled.scale.set(1.25 - lay * 0.75, 1, 1.25 - lay * 0.75);
    if (flat) {
      strips.forEach(({ e, q }, i) => { let k = 1; if (row === 3) { const a = c - 0.3 - i * 0.16, b = c - 4.3 - i * 0.5; k = c < 2.9 ? 1 - smooth(0, 1.2, a) : smooth(0, 1.4, b); q.visible = k > 0.004 && k < 0.996; q.position.z = -R + 0.04 + (R - 0.04) * k; q.rotation.x = k * 16; q.scale.set(1.2 - k * 0.7, 1, 1.2 - k * 0.7); } else q.visible = false; e.scale.z = Math.max(0.0001, k); e.position.z = -(R - 0.04) * (1 - k); e.visible = k > 0.003; });
      const wet = row === 1 ? hold(c, 0.4, 5.6, 1.6) : 0; puddle.scale.setScalar(Math.max(0.001, wet) * (1 + 0.012 * Math.sin(t * 2))); puddle.visible = wet > 0.01;
      const [patch, gash] = flying; const k = row === 2 ? clamp((c - 2.6) / 0.8) : 0; const e = 1 - outBack(k); patch.visible = row === 2 && k > 0 && c < 7; patch.position.y = 0.05 + e * 0.6; patch.rotation.x = e * 0.4; gash.visible = row === 2 && c < 3.2;
    }
    if (grains) { grains.visible = warm > 0.05; if (grains.visible) gd.forEach(([u, v0, a, b], i) => { const q = (a + t * (0.16 + b * 0.12)) % 1; const v = v0 * (1 - q * 1.15); const drop = v < -0.03 ? (-0.03 - v) * 5 : 0; M.makeScale(warm, warm, warm).setPosition(u, 0.055 - drop, -v); grains.setMatrixAt(i, M); }); grains.instanceMatrix.needsUpdate = true; }
  }
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(q, instant) { if (q.row === row && !instant) return; row = q.row; clock = 0; if (instant) { open = 0; warm = 0; } },
    size(cw, ch) { cam.fit = clamp(1.05 / (cw / ch), 1, 1.6); },
    update(t, dt, p, still) { cam(t, dt, p, still); clock += dt; pose(still ? STILL[row] : clock % LOOP[row], t, dt, still); },
  };
}
export { LOOP };
