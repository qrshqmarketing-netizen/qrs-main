// What the Flat Roofing scenes share: water (a pond, ripples, streams that fall), a scupper with its downspout, sheets that unroll, a gold outline.
import { AdditiveBlending, CircleGeometry, Color, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Quaternion, RingGeometry, Vector3 } from 'three';
import { block, clamp, plain, seeded, surfaceMaterial } from './kit';
import { box, tube } from './flat';
import { GOLD, beamLine, light } from './roof';

export const V = (x, y, z) => new Vector3(x, y, z);
// A pond with an uneven shore
export function pond(r, seed = 1, sx = 1.25, sz = 0.9) {
  const g = new CircleGeometry(r, 64).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 1; i < p.count; i += 1) { const a = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + 0.13 * Math.sin(a * 3 + seed) + 0.07 * Math.sin(a * 5 + seed * 2.3); p.setX(i, p.getX(i) * f * sx); p.setZ(i, p.getZ(i) * f * sz); }
  return new Mesh(g, new MeshStandardMaterial({ color: '#2f6f9b', roughness: 0.03, metalness: 0.35, transparent: true, opacity: 0.82, depthWrite: false }));
}
// Rings that open where drops land, inside the areas [x0, x1, z0, z1, y]
export function ripples(n, areas, { r = 0.055, color = '#9fd0f5', seed = 5 } = {}) {
  const q = seeded(seed), m = new InstancedMesh(new RingGeometry(0.82, 1, 26).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false }), n); m.frustumCulled = false;
  const at = Array.from({ length: n }, (_, i) => { const a = areas[i % areas.length]; return { x: a[0] + q() * (a[1] - a[0]), z: a[2] + q() * (a[3] - a[2]), y: a[4], o: q(), v: 0.8 + q() * 0.5, r: r * (0.6 + q() * 0.8) }; }); const M = new Matrix4(), Q = new Quaternion(), S = V(1, 1, 1), P = V(0, 0, 0), C = new Color(), base = new Color(color);
  m.userData.run = (t, k) => { m.visible = k > 0.01; if (!m.visible) return; at.forEach((d, i) => { const u = (d.o + t * d.v) % 1; S.setScalar(0.001 + d.r * Math.sqrt(u)); m.setMatrixAt(i, M.compose(P.set(d.x, d.y, d.z), Q, S)); m.setColorAt(i, C.copy(base).multiplyScalar((1 - u) ** 1.6 * k * 0.75)); }); m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; };
  return m;
}
// An opening through a wall facing +z, its metal collar, the box that catches the water and the pipe down to `foot`
export function scupper(h, { metal = plain('#a9873f', 0.32, 0.9), foot = 0.02, w = 0.15, t = 0.07 } = {}) {
  const g = new Group(), dark = plain('#0c1218', 0.9); g.add(box(-w / 2 - 0.014, w / 2 + 0.014, h - 0.012, h + 0.075, -0.004, 0.012, metal), box(-w / 2, w / 2, h, h + 0.062, -t, 0.0135, dark), box(-w / 2, w / 2, h - 0.006, h + 0.003, -t - 0.02, 0.045, metal));
  g.add(block(w * 1.05, 0.1, 0.075, metal, 0, h - 0.16, 0.055), block(w * 1.2, 0.014, 0.09, metal, 0, h - 0.066, 0.055), tube(0.02, h - 0.16 - foot, metal, 0, foot, 0.05)); g.userData.metal = metal; return g;
}
export function outline(x0, x1, z0, z1, y, t = 0.022) { const m = light(GOLD, 0), g = new Group(), c = [V(x0, y, z0), V(x1, y, z0), V(x1, y, z1), V(x0, y, z1)]; c.forEach((a, i) => { const b = beamLine(a, c[(i + 1) % 4], m, t); b.castShadow = false; g.add(b); }); g.userData.m = m; return g; }
// Sheets side by side over [x0, x1], each running from z1 (front) to z0. `run(i, k)` unrolls one, its roll riding the end
export function sheets(kit, { x0, x1, z0, z1, y, n, color, h = 0.012, lap = 0.02, seed = 0, surface = 'sheet', scale = 1.5 }) {
  const g = new Group(), m = surfaceMaterial(kit, surface, color, { scale }), back = surfaceMaterial(kit, 'felt', '#20262c', { scale: 1, vertex: false }), w = (x1 - x0) / n, D = z1 - z0; const list = [];
  for (let i = 0; i < n; i += 1) {
    const s = new Group(), a = block(w + (i ? lap : 0), h, D, m, 0, 0, -D / 2, { bevel: 0.003, off: [i * 0.37 + seed, i * 0.21] }); s.add(a); s.position.set(x0 + w * (i + 0.5) - (i ? lap / 2 : 0), y + (i % 2) * h * 0.4, z1); g.add(s);
    const roll = new Mesh(new CylinderGeometry(1, 1, w * 0.98, 26).rotateZ(Math.PI / 2), back); roll.castShadow = true; roll.visible = false; g.add(roll); list.push({ s, roll });
  }
  const run = (i, k) => { const { s, roll } = list[i]; k = clamp(k); s.visible = k > 0.004; s.scale.z = Math.max(0.001, k); const r = 0.03 + 0.055 * Math.sqrt(1 - k); roll.visible = k > 0.004 && k < 0.985; roll.scale.set(1, r, r); roll.position.set(s.position.x, y + r + h, z1 - D * k); roll.rotation.x = k * 22; return roll.position; };
  g.userData = { m, list, run, n, all: (k) => list.forEach((_, i) => run(i, k)) }; return g;
}
// A small flame that licks at the roll
export function flame() { const g = new Group(); for (const [r, h, c, o] of [[0.04, 0.17, '#ff7a1e', 0.55], [0.026, 0.13, '#ffc04d', 0.75], [0.013, 0.09, '#8fd0ff', 0.9]]) { const m = new Mesh(new CylinderGeometry(0.003, r, h, 14, 1, true).translate(0, h / 2, 0), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(1.6), transparent: true, opacity: o, blending: AdditiveBlending, depthWrite: false })); g.add(m); } g.userData.lick = (t) => g.children.forEach((m, i) => { m.scale.set(1 + 0.2 * Math.sin(t * 23 + i), 0.85 + 0.25 * Math.sin(t * 31 + i * 2), 1); m.rotation.z = 0.1 * Math.sin(t * 17 + i); }); return g; }
