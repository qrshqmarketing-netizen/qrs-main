// What the Maintenance Plans scenes share: loose pieces that move by themselves (leaves, embers, granules), sheets of paper with drawn text, and a round stone base.
import { BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, SRGBColorSpace, SphereGeometry, Vector3 } from 'three';
import { plain, seeded } from './kit';

const LEAF = ['#8a5530', '#b5843f', '#6b452b', '#8a7a42', '#a8682f'];
const leafShape = () => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-0.034, 0, 0, 0, 0.007, -0.017, 0.038, 0, 0, -0.034, 0, 0, 0.038, 0, 0, 0, 0.007, 0.017]), 3)); g.computeVertexNormals(); return g; };
// `n` loose pieces. `run(fn)`: fn(i, k) gives [x, y, z, turn, size] for piece i (k: its own three random numbers), or null to hide it
export function flock(n, { kind = 'leaf', seed = 3, size = 1, color } = {}) {
  const r = seeded(seed), geo = kind === 'leaf' ? leafShape() : new SphereGeometry(kind === 'ember' ? 0.0075 : 0.0045, 7, 5); const mat = kind === 'ember' ? new MeshBasicMaterial({ color: new Color('#ff8a2a').multiplyScalar(3.4) }) : new MeshStandardMaterial({ roughness: 0.9, side: DoubleSide });
  const m = new InstancedMesh(geo, mat, n); m.castShadow = kind === 'leaf'; m.frustumCulled = false; const K = Array.from({ length: n }, () => [r(), r(), r()]); if (kind !== 'ember') K.forEach((_, i) => m.setColorAt(i, new Color(color ? color[i % color.length] : LEAF[i % 5])));
  const M = new Matrix4(), q = new Quaternion(), e = new Euler(), p = new Vector3(), s = new Vector3(); m.userData.run = (fn) => { for (let i = 0; i < n; i += 1) { const o = fn(i, K[i]); if (o) { p.set(o[0], o[1], o[2]); e.set(kind === 'leaf' ? K[i][0] * 0.6 + (o[5] ?? 0) : 0, o[3] ?? 0, kind === 'leaf' ? K[i][1] * 0.6 : 0); s.setScalar((o[4] ?? 1) * size); } else s.setScalar(0.0001); m.setMatrixAt(i, M.compose(p, q.setFromEuler(e), s)); } m.instanceMatrix.needsUpdate = true; }; return m;
}
export const V = (x, y, z) => new Vector3(x, y, z);
// A sheet of paper; `draw(g, w, h)` paints it at 1000 px wide
export function sheet(w, h, draw, { bg = '#fbf8f0', lit = false } = {}) {
  const c = document.createElement('canvas'); c.width = 1000; c.height = Math.round((1000 * h) / w); const g = c.getContext('2d'), t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const paint = (...a) => { g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); draw(g, c.width, c.height, ...a); t.needsUpdate = true; }; paint(1);
  const m = new Mesh(new PlaneGeometry(w, h), lit ? new MeshStandardMaterial({ map: t, roughness: 0.8, side: DoubleSide }) : new MeshBasicMaterial({ map: t, side: DoubleSide, toneMapped: false })); m.material.userData.own = true; m.userData.paint = paint; return m;
}
export const FONT = '"Helvetica Neue", Arial, sans-serif';
export function disc(r, h, m, y = 0, r2 = r) { const c = new Mesh(new CylinderGeometry(r2, r, h, 120), m); c.position.y = y - h / 2; c.castShadow = c.receiveShadow = true; return c; }
// Sealant laid round a pipe or along a line: a bead that grows; k 0 to 1
export function beads(points, r = 0.012, color = '#e9ecee') { const g = new Group(), m = plain(color, 0.35); const b = points.map((p) => { const s = new Mesh(new SphereGeometry(r, 12, 9), m); s.position.copy(p); s.castShadow = true; g.add(s); return s; }); g.userData.run = (k) => b.forEach((s, i) => { s.scale.setScalar(Math.max(0.0001, Math.min(1, k * b.length - i))); }); return g; }
