// "It ends with one of four answers": our drone over one roof, and what each answer means on it. `state` is 0 repair (the chimney flashing and the
// shingles round it), 1 monitor (a photo of a worn spot, kept beside the last one), 2 maintain (leaves cleared from the valley), 3 replace (off to the
// wood deck and back on). Every pose follows from the clock, so a still picture is one moment of it (STILL).
import { CanvasTexture, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, PointLight, Quaternion, Euler, SRGBColorSpace, DoubleSide, MeshStandardMaterial, TorusGeometry, Vector3, BufferGeometry, BufferAttribute } from 'three';
import { BRONZE, block, clamp, glow, grass, near, orbit, outBack, plain, prism, rect, seeded, smooth, surfaceMaterial, windowPane, world } from './kit';
import { GOLD, Skin, beamLine, chimney, drone, light, pitchedRoof, trees } from './roof';

const LOOP = [8.5, 8.5, 8, 10]; const STILL = [5.6, 5, 2.2, 5.6];

// What the drone's camera saw: the roof from above with the spot marked
function photo(seed, worn) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 240; const g = c.getContext('2d'); const r = seeded(seed); g.fillStyle = '#3f454d'; g.fillRect(0, 0, 320, 240);
  for (let y = 0; y < 13; y += 1) for (let x = -r() * 40; x < 320; ) { const w = 24 + r() * 34, k = 66 + r() * 34; const d = Math.hypot(x + w / 2 - 165, y * 20 - 118) < worn ? 46 : 0; g.fillStyle = `rgb(${k + d},${k + 5 + d * 0.94},${k + 13 + d * 0.8})`; g.fillRect(x, y * 20, w - 1.5, 18); x += w; }
  g.strokeStyle = '#ffc65a'; g.lineWidth = 6; g.beginPath(); g.arc(165, 118, 62, 0, 7); g.stroke(); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

export default function answers(kit, state) {
  const w = world({ fov: 27, sun: [-4.6, 5.0, 3.8], reach: 3.7, power: 2.9, small: kit.small }); w.scene.environmentIntensity = 0.6;
  const VIEW = [{ yaw: -0.36, pitch: 0.52, dist: 6.9, look: [-0.5, 1.22, 0.3] }, { yaw: -0.12, pitch: 0.6, dist: 7.5, look: [-0.35, 1.5, 0.25] }, { yaw: -0.3, pitch: 0.62, dist: 6.6, look: [0.45, 1.12, 0.6] }, { yaw: -0.3, pitch: 0.55, dist: 8.2, look: [0.02, 1.02, 0.25] }];
  const cam = orbit(w.camera, { ...VIEW[state], sway: 0.13, drift: 0.05 }); const root = new Group(); w.scene.add(root); const V = (x, y, z) => new Vector3(x, y, z); const add = (...m) => root.add(...m); const rnd = seeded(11);
  const Y = 0.92, PITCH = 0.52, tan = Math.tan(PITCH), cos = Math.cos(PITCH), sin = Math.sin(PITCH); const M = { x0: -2.15, x1: 2.15, z0: -1.4, z1: 1.4 };
  const roofY = (z) => Y + (M.z1 - z) * tan; // the front slope over z

  /* The home below */
  const st = surfaceMaterial(kit, 'stucco', '#d8cfbf', { scale: 0.7, bump: 0.5 }), dark = BRONZE(); add(block(4.0, Y + 0.02, 2.5, st, 0, 0, 0), block(1.24, Y + 0.02, 1.2, st, 1.05, 0, 1.28));
  const ground = new Mesh(prism(rect(-4.2, -2.6, 8.4, 6), { h: 0.1, bevel: 0.01, scale: 0.6 }), surfaceMaterial(kit, 'soil', '#2a321c', { scale: 0.6 })); ground.position.y = -0.02; ground.receiveShadow = true; add(ground);
  const lawn = grass(kit, 9000, (r) => { const x = (r() - 0.5) * 8.3, z = 1.25 + r() * 2.1; return Math.abs(x - 1.05) < 0.68 && z < 1.95 ? null : [x, -0.02, z]; }, { tall: 0.06, tint: ['#4f6338', '#627845', '#42552d'], seed: 3 }); add(lawn);
  const green = [[-3.2, 0.3, 1.1, 0.55], [3.1, 0.2, 1.0, 0.5]]; for (let x = -1.9; x < 0.3; x += 0.24) green.push([x, 1.5, 0, 0.13]); add(trees(kit, green, { density: 1300, leaf: 0.05 }));
  const pane = (x, y, z, pw, ph, cols, seed) => { const g = new Group(); const p = windowPane(pw, ph, { seed, warm: 1.1 }); p.position.set(0, ph / 2, 0.006); g.add(p); for (let i = 0; i <= cols; i += 1) g.add(block(0.022, ph, 0.03, dark, -pw / 2 + (pw * i) / cols, 0, 0.012)); for (const q of [0, ph]) g.add(block(pw + 0.02, 0.022, 0.03, dark, 0, q - 0.01, 0.012)); g.position.set(x, y, z); add(g); }; pane(-1.2, 0.26, 1.252, 0.9, 0.42, 3, 3); pane(-0.1, 0.26, 1.252, 0.5, 0.42, 2, 5); pane(1.05, 0.26, 1.882, 0.7, 0.42, 2, 8);

  /* The roof */
  const old = ['#666a70', '#575b62', '#74787e', '#5f6268', '#6b645d'], now = ['#4a5563', '#3c4654', '#5a6676', '#445060', '#525a66']; const opt = { y: Y, pitch: PITCH, gable: true, expo: 0.108, wide: 0.185, cap: 0.06, wall: { in: 0.13, material: st } };
  const main = pitchedRoof(kit, { ...M, ...opt, seed: 4, colors: old }), cross = pitchedRoof(kit, { x0: 0.3, x1: 1.8, z0: 0.5, z1: 2.02, ...opt, seed: 9, colors: old }); add(main.group, cross.group);
  const skin = new Skin([...main.skins.shingle, ...cross.skins.shingle], { lift: 0.8, span: 1.5, dur: 0.6, spin: 0.8 }); const front = main.skins.shingle[0]; const r2 = seeded(31); skin.fields.forEach((f) => f.items.forEach((i) => { i.old = i.base.clone(); i.neu = new Color(now[Math.floor(r2() * 5)]); }));
  const CX = -0.95, CZ = 0.62; const stack = chimney(kit, CX, roofY(CZ), CZ, { w: 0.42, d: 0.34, h: 0.86, pitch: PITCH }); add(stack); const { flash, metal } = stack.userData;
  const steel = plain('#9aa3ac', 0.4, 0.7); for (const [x, z] of [[-1.75, 0.2], [0.05, 0.1], [1.62, 0.15]]) { const p = new Mesh(new CylinderGeometry(0.03, 0.03, 0.26, 18), steel); p.position.set(x, roofY(z) + 0.1, z); p.castShadow = true; const boot = new Mesh(new CylinderGeometry(0.036, 0.085, 0.06, 20), dark); boot.position.set(x, roofY(z) + 0.03, z); boot.rotation.x = PITCH; add(p, boot); }
  const glass = new Group(); const sky = plain('#1f4666', 0.12, 0.1, { emissive: '#ffb866', emissiveIntensity: 0.22 }); glass.add(block(0.42, 0.06, 0.5, dark, 0, 0, 0), block(0.36, 0.012, 0.44, sky, 0, 0.06, 0)); glass.rotation.x = PITCH; glass.position.set(-1.62, roofY(0.86) + 0.005, 0.86); add(glass);
  // The wood deck has gone dark and soft in two places; sound wood replaces it
  const soft = [[-0.35, 0.55, 0.62, 0.5], [1.15, 0.98, 0.5, 0.42]].map(([u, v, a, b]) => { const g = main.slopes[0].g; const o = [[u - a / 2 + 2.15, -v - b / 2], [u + a / 2 + 2.15, -v - b / 2], [u + a / 2 + 2.15, -v + b / 2], [u - a / 2 + 2.15, -v + b / 2]]; const m = new Mesh(prism(o, { h: 0.004, bevel: 0.001, scale: 0.9 }), surfaceMaterial(kit, 'ply', '#3d2b1d', { scale: 0.9 })); m.position.y = 0.004; m.receiveShadow = true; g.add(m); return m; });

  /* Repair: the pieces round the chimney */
  const cu = CX + 2.15, cv = (M.z1 - CZ) / cos; const by = [...front.items].sort((a, b) => Math.hypot((a.hx - cu) * 0.9, -a.hz - cv) - Math.hypot((b.hx - cu) * 0.9, -b.hz - cv)).filter((i) => Math.abs(i.hx - cu) > 0.2 || -i.hz < cv - 0.19); const hurt = by.slice(0, 11), bad = new Color('#3a2c24');
  const mark = (r) => { const m = light(GOLD, 0); const t = new Mesh(new TorusGeometry(r, 0.013, 10, 72), m); t.rotation.x = PITCH - Math.PI / 2; add(t); return { t, m }; }; const ring = mark(0.56), spot = V(CX, roofY(CZ - 0.02) + 0.05, CZ); const sparkle = glow(1.7, 0, 0, 0, '#ffb84a', 0); add(sparkle);

  /* Monitor: a worn patch, the photo of it and the one kept from last time */
  const PX = -0.28, PZ = 0.62; const wear = front.items.filter((i) => Math.hypot(i.hx - PX - 2.15, -i.hz - (M.z1 - PZ) / cos) < 0.32), pale = new Color('#a39f98');
  const card = (tex) => { const g = new Group(); const p = new Mesh(new PlaneGeometry(0.6, 0.45), new MeshBasicMaterial({ map: tex, side: DoubleSide })); p.material.userData.own = true; p.position.z = 0.012; g.add(new Mesh(new PlaneGeometry(0.67, 0.52), new MeshBasicMaterial({ color: '#f7f4ec', side: DoubleSide })), p); const e = beamLine(V(-0.335, -0.275, 0), V(0.335, -0.275, 0), light(GOLD), 0.014); g.add(e); add(g); return g; }; const cards = [card(photo(3, 48)), card(photo(3, 60))]; const flashL = new PointLight('#ffffff', 0, 4, 2); add(flashL); const thread = light(GOLD, 0); const string = beamLine(V(0, 0, 0), V(1, 0, 0), thread, 0.008); add(string);

  /* Maintain: leaves in the valley and along the eave, blown clear */
  const NL = kit.small ? 170 : 260; const lg = new BufferGeometry(); lg.setAttribute('position', new BufferAttribute(new Float32Array([-0.05, 0, 0, 0, 0.008, -0.024, 0.055, 0, 0, -0.05, 0, 0, 0.055, 0, 0, 0, 0.008, 0.024]), 3)); lg.computeVertexNormals(); const leaves = new InstancedMesh(lg, new MeshStandardMaterial({ color: '#fff', side: DoubleSide, roughness: 0.8 }), NL); leaves.castShadow = true; leaves.frustumCulled = false;
  const ls = Array.from({ length: NL }, (_, i) => { const k = rnd(), eave = i % 4 === 0; const x0 = eave ? -2 + rnd() * 2.2 : 0.3 + k * 0.75 + (rnd() - 0.62) * 0.2, z0 = eave ? 1.34 - rnd() * 0.1 : 1.4 - k * 0.75 + (rnd() - 0.6) * 0.16; const y = Math.max(roofY(z0), x0 > 0.3 && z0 > 0.5 ? Y + (0.75 - Math.abs(x0 - 1.05)) * tan : 0) + 0.035 + rnd() * 0.03; return { x: x0, y, z: z0, r: [rnd() * 0.6 + (eave ? PITCH : 0.3), rnd() * 6.28, rnd() * 0.6], v: [0.9 + rnd() * 1.4, 0.5 + rnd() * 0.9, 0.7 + rnd() * 1.1], d: k * 0.7 + rnd() * 0.25, s: 0.8 + rnd() * 0.8 }; }); const LC = ['#8a5530', '#a87a3c', '#6b452b', '#76693c'].map((c) => new Color(c)); ls.forEach((_, i) => leaves.setColorAt(i, LC[i % 4])); add(leaves);
  const valley = light(GOLD, 0); add(beamLine(V(0.3, Y + 0.05, 1.4), V(1.05, Y + 0.75 * tan + 0.05, 0.65), valley, 0.016)); const vent = mark(0.17); vent.t.position.set(0.05, roofY(0.1) + 0.08, 0.1);

  const fly = drone({ s: 2.0 }); add(fly); const beam = new PointLight('#ffd08a', 1.2, 2.6, 2); add(beam); const pos = V(0, 2.8, 0.6), goal = V(0, 0, 0);
  let on = state, clock = 0; const X = new Matrix4(), Q = new Quaternion(), E = new Euler(), P = V(0, 0, 0), S = V(1, 1, 1), a = V(0, 0, 0), b = V(0, 0, 0); const hold = (x, p, q, e = 0.6) => smooth(p, p + e, x) * (1 - smooth(q, q + e, x)); let drawn = -1, cleared = true;

  function pose(c, t) {
    /* the skin: whole, or coming off and going on */
    if (on === 3) { const off = c < 4.0; skin.on = !off; skin.pose(off ? c - 0.7 : c - 5.0); if (drawn !== +off) { drawn = +off; skin.fields.forEach((f) => f.items.forEach((i) => f.tint(i, off ? i.old : i.neu))); } cleared = false; } else if (!cleared || drawn !== -1) { cleared = true; drawn = -1; skin.on = true; skin.pose(99); skin.fields.forEach((f) => f.items.forEach((i) => f.tint(i, i.old))); }
    soft.forEach((m, i) => { const k = on === 3 ? smooth(3.1 + i * 0.35, 3.7 + i * 0.35, c) : 0; m.material.color.set('#3d2b1d').lerp(P0, k).multiplyScalar(2); m.position.y = 0.004 + Math.sin(k * Math.PI) * 0.3; });
    /* repair */
    const R = on === 0; const mended = R ? smooth(3.0, 3.6, c) : 1; metal.color.set('#7a4a30').lerp(P1, mended); metal.metalness = 0.2 + 0.65 * mended; flash.position.y = R ? hold(c, 1.9, 2.9, 0.6) * 0.5 : 0; flash.rotation.z = R && c < 2.4 ? 0.05 : 0;
    if (on !== 3) { hurt.forEach((i, n) => { const o = R ? smooth(1.2 + n * 0.05, 2.0 + n * 0.05, c) : 0, k = R ? clamp((c - 3.5 - n * 0.11) / 0.6) : 1; if (k > 0) { const e = 1 - outBack(k); i.y = i.hy + e * 0.7; i.rx = i.hrx + e * 0.6; i.rz = e * (i.k - 0.5); i.s = smooth(0, 0.3, k); i.now.copy(i.old).lerp(i.neu, R ? 0.75 * (1 - smooth(7, 8.3, c)) : 0); } else { i.y = i.hy + 0.02 + o * 0.7; i.rx = i.hrx - 0.05 + o * 0.7; i.rz = (i.k - 0.5) * (0.24 + o); i.s = 1 - smooth(0.7, 1, o); i.now.copy(i.old).lerp(bad, 0.75); } front.dye(i); });
      wear.forEach((i) => { if (hurt.includes(i)) return; i.now.copy(i.old).lerp(pale, on === 1 ? 0.35 + i.k * 0.35 : 0); front.dye(i); }); front.flush(); }
    const lit = R ? hold(c, 0.3, 7.6, 0.5) : on === 1 ? hold(c, 0.3, 7.6, 0.5) : 0; ring.m.opacity = lit; ring.t.visible = lit > 0.01; ring.t.position.copy(R ? spot : V1); ring.t.scale.setScalar((R ? 1 : 0.72) + 0.035 * Math.sin(t * 3)); ring.m.color.set(R && c < 4.7 ? '#e2583e' : GOLD).multiplyScalar(1.5); sparkle.position.copy(spot); sparkle.material.opacity = R ? 0.4 * hold(c, 4.6, 6.6, 0.4) : 0;
    /* monitor */
    const T = on === 1; flashL.position.set(pos.x, pos.y + 0.7, pos.z + 0.2); flashL.intensity = T ? 26 * Math.exp(-(((c - 1.7) / 0.09) ** 2)) : 0;
    const up = T ? smooth(1.9, 3.1, c) * (1 - smooth(7.7, 8.3, c)) : 0, prev = T ? smooth(0.5, 1.4, c) * (1 - smooth(7.7, 8.3, c)) : 0; const L = [[-1.62, 2.44, 0.55], [-0.84, 2.46, 0.6]];
    cards.forEach((g, i) => { const k = i ? up : prev; g.visible = k > 0.01; const to = L[i]; g.position.set(i ? PX + (to[0] - PX) * k : to[0], i ? roofY(PZ) + (to[1] - roofY(PZ)) * k + Math.sin(k * Math.PI) * 0.12 : to[1] + (1 - k) * 0.25, i ? PZ + (to[2] - PZ) * k : to[2]); g.scale.setScalar(Math.max(0.001, k) * (i ? 1.12 : 0.95)); g.quaternion.copy(w.camera.quaternion); g.position.y += 0.012 * Math.sin(t * 1.4 + i); });
    a.copy(V1); b.copy(cards[1].position).y -= 0.3; const d = P.copy(b).sub(a); string.scale.x = Math.max(0.001, d.length()); string.position.copy(a).addScaledVector(d, 0.5); string.quaternion.setFromUnitVectors(S.set(1, 0, 0), d.normalize()); thread.opacity = up * 0.8; string.visible = up > 0.05; S.set(1, 1, 1);
    /* maintain */
    const N = on === 2; leaves.visible = N; if (N) { ls.forEach((l, i) => { const g = Math.max(0, c - 2.5 - l.d * 1.5), gone = Math.max(0, 1 - g / 1.7) * smooth(0, 0.5, c); const f = c > 7.3 ? 0 : gone; P.set(l.x + l.v[0] * g * g * 0.9 + g * 0.3, l.y + l.v[1] * g * 0.9 + (g ? 0 : 0.004 * Math.sin(t * 3 + i)), l.z + l.v[2] * g * 0.75); S.setScalar(Math.max(0.0001, l.s * f)); leaves.setMatrixAt(i, X.compose(P, Q.setFromEuler(E.set(l.r[0] + g * 6 * l.v[1], l.r[1] + g * 3, l.r[2] + g * 5)), S)); }); leaves.instanceMatrix.needsUpdate = true; S.set(1, 1, 1); } valley.opacity = N ? hold(c, 4.6, 7.2, 0.5) : 0; vent.m.opacity = N ? hold(c, 5.2, 7.2, 0.4) : 0; vent.t.visible = vent.m.opacity > 0.01; vent.m.color.set(GOLD).multiplyScalar(1.4); valley.color.set(GOLD).multiplyScalar(1.4);
  }
  const P0 = new Color('#c79a63'), P1 = new Color('#c3ccd5'), V1 = V(PX, roofY(PZ) + 0.05, PZ);
  const WHERE = [[CX + 0.25, 1.0], [PX + 0.2, 0.75], [0.75, 0.95], [0, 0.5]];
  return {
    scene: w.scene, camera: w.camera, moving: true,
    set(s, instant) { if (s === on && !instant) return; on = s; clock = 0; const to = VIEW[s]; Object.assign(cam.to, to, { look: [...to.look] }); if (instant) { Object.assign(cam.now, to, { look: [...to.look] }); pos.set(WHERE[s][0], roofY(WHERE[s][1]), WHERE[s][1]); } },
    size(cw, ch) { cam.fit = clamp(1.42 / (cw / ch), 1, 1.5); },
    update(t, dt, p, still) {
      cam(t, dt, p, still); clock += dt; lawn.userData.wind.value = t; const c = still ? STILL[on] : clock % LOOP[on];
      const [gx, gz] = WHERE[on]; const sweep = on === 3 ? 1.5 : on === 2 ? 0.4 : 0.14; goal.set(gx + Math.sin(t * 0.8) * sweep, roofY(clamp(gz, 0, 1.2)), gz + Math.cos(t * 0.6) * 0.1); if (still) pos.copy(goal); else { pos.x = near(pos.x, goal.x, dt, 1.7); pos.y = near(pos.y, goal.y, dt, 1.7); pos.z = near(pos.z, goal.z, dt, 1.7); }
      const H = 1.28; fly.position.set(pos.x, pos.y + H, pos.z); fly.rotation.set(0, -0.4, clamp((pos.x - goal.x) * 0.4, -0.3, 0.3)); fly.userData.fly(t, dt); fly.userData.aim(H, 0.42, 0.8); beam.position.set(pos.x, pos.y + 0.45, pos.z); pose(c, t);
    },
  };
}
