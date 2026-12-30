// "Clay or concrete? Check a broken edge.": one tile of each, broken in two; the halves drift apart so the inside shows. Clay is one color all the way through; concrete is
// gray cement with sand and small stones under a thin skin of color.
import { Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, IcosahedronGeometry, Quaternion } from 'three';
import { BRASS, block, clamp, glow, orbit, plain, prism, seeded, smooth, surfaceMaterial, world } from './kit';
import { floorShadow } from './roof';
import { V } from './tileparts';

const L = 1.56, D = 1.0, H = 0.2;
export default function tpedge(kit) {
  const w = world({ fov: 25, sun: [-3.0, 5.6, 4.4], reach: 2.9, power: 3.1, small: kit.small, color: '#ffe4c4' }); w.scene.environmentIntensity = 0.7; w.scene.add(floorShadow(8, 6, 0, 0.32)); const stone = surfaceMaterial(kit, 'stucco', '#1d3a5c', { scale: 0.9 }); const tilesAt = [-1.05, 1.05].map((x, n) => {
    const g = new Group(); g.position.x = x; w.scene.add(g); g.add(block(1.86, 0.12, 1.6, stone, 0, 0, 0, { bevel: 0.012 }), block(1.88, 0.012, 1.62, BRASS(), 0, 0.1, 0)); const r = seeded(4 + n * 5), edge = Array.from({ length: 13 }, (_, i) => [(r() - 0.5) * 0.17 + 0.1 * Math.sin(i * 0.8 + n), -D / 2 + (D * i) / 12]); const half = (s) => { const o = new Group(), e = edge, a = s < 0 ? [[-L / 2, D / 2], [-L / 2, -D / 2], ...e] : [[L / 2, -D / 2], [L / 2, D / 2], ...[...e].reverse()]; return { o, a }; };
    const body = n ? surfaceMaterial(kit, 'concrete', '#7d8083', { scale: 1.6, bump: 1.4 }) : surfaceMaterial(kit, 'clay', '#c1643c', { scale: 1.2 }), skin = n ? surfaceMaterial(kit, 'clay', '#b4593a', { scale: 1.2 }) : body; const put = (o, a, y, h, m, bevel = 0.004) => { const e = new Mesh(prism(a, { h, bevel, scale: m.userData.scale, bottom: true, shade: 0.8 }), m); e.position.y = y; e.castShadow = e.receiveShadow = true; o.add(e); };
    const halves = [-1, 1].map((s) => { const { o, a } = half(s); if (n) { put(o, a, H - 0.022, H - 0.022, body, 0.002); put(o, a, H, 0.022, skin, 0.004); } else put(o, a, H, H, body, 0.006); const lug = block(0.13, 0.05, D, n ? skin : body, s * (L / 2 - 0.07), H, 0, { bevel: 0.02 }); o.add(lug); g.add(o); return o; });
    if (n) { const peb = new InstancedMesh(new IcosahedronGeometry(0.017, 1), new MeshStandardMaterial({ roughness: 0.9 }), 130), M = new Matrix4(), Q = new Quaternion(); let j = 0; for (let i = 0; i < 65; i += 1) { const f = r() * 11.99, a = edge[Math.floor(f)], b = edge[Math.floor(f) + 1], m = f % 1; for (const s of [0]) { M.compose(V(a[0] + (b[0] - a[0]) * m, 0.02 + r() * (H - 0.06), a[1] + (b[1] - a[1]) * m), Q, V(1, 1, 1).multiplyScalar(0.4 + r() * 1.1)); peb.setMatrixAt(j, M); peb.setColorAt(j, plain(['#5f605e', '#d8d5cb', '#4c4d4c', '#b39d7c'][Math.floor(r() * 4)]).color); j += 1; } } peb.count = j; halves[0].add(peb); }
    const halo = glow(1.0, 0, 0.35, 0.1, n ? '#cfe0f2' : '#ff9a5a', 0); g.add(halo); return { g, halves, halo }; });
  const cam = orbit(w.camera, { yaw: -0.24, pitch: 0.52, dist: 6.5, look: [0, 0.3, 0.05], sway: 0.28, drift: 0.07 });
  return { scene: w.scene, camera: w.camera, moving: true, size(cw, ch) { cam.fit = clamp(1.5 / (cw / ch), 0.95, 1.4); },
    update(t, dt, p, still) { cam(t, dt, p, still); const c = still ? 4 : t % 9, k = smooth(0.7, 2.6, c) * (1 - smooth(7.4, 8.7, c)); tilesAt.forEach(({ halves, halo }) => { halves.forEach((h, i) => { const s = i ? 1 : -1; h.position.set(s * k * 0.17, 0.14 + 0.09 + k * 0.17 + 0.012 * Math.sin(t * 1.2 + i), 0); h.rotation.z = i ? k * -0.2 : k * 0.34; h.rotation.y = -s * k * 0.12; }); halo.material.opacity = k * 0.2; }); } };
}
