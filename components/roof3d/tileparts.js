// What the Tile Roofing scenes share: a palm, planting in bloom, a small fountain.
import { BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, Mesh, MeshStandardMaterial, DoubleSide, TubeGeometry, Vector3, CylinderGeometry } from 'three';
import { foliage, plain, seeded, surfaceMaterial } from './kit';
import { tube } from './flat';

export { beamLine, caps, chimney, drone, floorShadow, light, rain, slope, tiles, trees, pitchedRoof, Skin, GOLD } from './roof';
export const V = (x, y, z) => new Vector3(x, y, z);
export function palm(h = 1.8, { seed = 3, r = 0.62, lean = 0.12 } = {}) {
  const g = new Group(), q = seeded(seed); const path = new CatmullRomCurve3([V(0, 0, 0), V(lean * 0.25, h * 0.4, 0), V(lean * 0.6, h * 0.75, 0.01), V(lean, h, 0.02)]); const bark = plain('#6d5740', 0.95); const trunk = new Mesh(new TubeGeometry(path, 18, 0.032, 9), bark); trunk.castShadow = true; g.add(trunk);
  for (let i = 0; i < 12; i += 1) { const p = path.getPoint(0.06 + i * 0.078); const c = new Mesh(new CylinderGeometry(0.039, 0.033, 0.02, 10), bark); c.position.copy(p); g.add(c); }
  const pos = [], col = []; const top = path.getPoint(1); const N = 17;
  for (let f = 0; f < N; f += 1) {
    const a = f * 2.4 + q() * 0.3, up = 0.95 - (f / N) * 1.35, L = r * (0.85 + q() * 0.3); const at = (t) => V(top.x + Math.cos(a) * L * t * Math.cos(up * (1 - t * 0.5)), top.y + L * (Math.sin(up) * t - 0.62 * t * t), top.z + Math.sin(a) * L * t * Math.cos(up * (1 - t * 0.5)));
    for (let k = 1; k < 26; k += 1) { const t = k / 26, p = at(t), n = at(Math.min(1, t + 0.045)), d = n.clone().sub(p), side = V(-Math.sin(a), 0, Math.cos(a)), l = 0.17 * Math.sin(Math.PI * (0.12 + t * 0.84)) * r * 1.6; for (const s of [-1, 1]) { const tip = p.clone().addScaledVector(side, s * l).addScaledVector(d, 1.9); tip.y -= l * 0.42; pos.push(p.x, p.y, p.z, n.x, n.y, n.z, tip.x, tip.y, tip.z); const c = 0.7 + q() * 0.4; for (const m of [0.75, 0.85, 1.15]) col.push(0.13 * c * m, 0.21 * c * m, 0.06 * c * m); } }
  }
  const b = new BufferGeometry(); b.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); b.setAttribute('color', new BufferAttribute(new Float32Array(col), 3)); b.computeVertexNormals(); const leaves = new Mesh(b, new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.55 })); leaves.castShadow = true; g.add(leaves); return g;
}
// Cypress columns, olive bushes and bougainvillea; the lists are [x, z, ...]
export function garden(kit, { cypress = [], bloom = [], bush = [] }) {
  const c = []; for (const [x, z, h = 1] of cypress) for (let i = 0; i < 9; i += 1) c.push({ x, z, y: 0.08 + (i / 8) * h * 0.92, r: 0.15 * Math.sin(Math.PI * (0.24 + (i / 8) * 0.72)) + 0.02, color: ['#3f5633', '#4a633a', '#374c2d'][i % 3], n: 1.5 });
  for (const [x, z, r] of bush) c.push({ x, z, y: r * 0.7, r, color: '#75845c' }, { x: x + r * 0.7, z: z + 0.03, y: r * 0.5, r: r * 0.7, color: '#667650' });
  for (const [x, y, z, r, pink = true] of bloom) c.push({ x, y, z, r, color: pink ? '#c23a78' : '#55713d', n: 1.25 });
  return foliage(c, { density: kit.small ? 1300 : 2300, leaf: 0.045, wide: 0.42, seed: 8 });
}
export function fountain(kit) {
  const g = new Group(), stone = surfaceMaterial(kit, 'concrete', '#d3c7b0', { scale: 1, vertex: false }), water = plain('#5fa9cf', 0.05, 0.1); g.add(tube(0.33, 0.1, stone, 0, 0, 0, 0.33, 40), tube(0.35, 0.02, stone, 0, 0.1, 0, 0.35, 40), tube(0.285, 0.006, water, 0, 0.12, 0, 0.285, 40), tube(0.05, 0.24, stone, 0, 0.1, 0, 0.035), tube(0.05, 0.05, stone, 0, 0.31, 0, 0.15, 30), tube(0.13, 0.005, water, 0, 0.36, 0, 0.13, 30), tube(0.02, 0.09, stone, 0, 0.35, 0, 0.014)); return g;
}
