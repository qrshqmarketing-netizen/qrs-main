// The four tiles of the Tile Roofing page (clay barrel, S tile, flat, slate): their shapes, how a roof is laid in one of them, and one tile larger than life.
import { BufferAttribute, BufferGeometry, Color, DoubleSide } from 'three';
import { clamp, surfaceMaterial } from './kit';
import { caps, hipPlanes, shingles, tiles } from './roof';

// A tile bent from an outline seen at its lower end: smooth over its curves, sharp at its corners, with a thick front edge
function bent(points, l, th, scale) {
  const pos = [], nor = [], uv = [], col = [], n = points.length - 1; const top = Math.max(...points.map((p) => p[1])), low = Math.min(...points.map((p) => p[1]));
  const face = Array.from({ length: n }, (_, i) => { const [a, b] = [points[i], points[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L, L]; });
  const at = (i, side) => { const f = face[i], g = face[i + side]; if (!g || f[0] * g[0] + f[1] * g[1] < 0.6) return f; const x = f[0] + g[0], y = f[1] + g[1], L = Math.hypot(x, y); return [x / L, y / L]; };
  const put = (x, y, z, m, k, u, v) => { pos.push(x, y, z); nor.push(...m); col.push(k, k, k); uv.push(u * scale, v * scale); }; let run = 0;
  for (let i = 0; i < n; i += 1) {
    const [a, b] = [points[i], points[i + 1]], ma = at(i, -1), mb = at(i, 1), shade = (p) => 0.6 + 0.42 * clamp((p[1] - low) / (top - low || 1)), ka = shade(a), kb = shade(b), r2 = run + face[i][2];
    for (const [p, z, m, k, u] of [[a, -l / 2, ma, ka * 0.72, run], [a, l / 2, ma, ka, run], [b, l / 2, mb, kb, r2], [a, -l / 2, ma, ka * 0.72, run], [b, l / 2, mb, kb, r2], [b, -l / 2, mb, kb * 0.72, r2]]) put(p[0], p[1], z, [m[0], m[1], 0], k, u, z);
    const f = face[i], q = (p) => [p[0] - f[0] * th, p[1] - f[1] * th], [c, d] = [q(a), q(b)]; for (const [p, k] of [[a, 1], [c, 0.55], [d, 0.55], [a, 1], [d, 0.55], [b, 1]]) put(p[0], p[1], l / 2, [0, 0, 1], k, p[0], p[1]);
    run = r2;
  }
  const g = new BufferGeometry(); for (const [name, a, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['color', col, 3]]) g.setAttribute(name, new BufferAttribute(new Float32Array(a), k)); return g;
}
const curve = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
export const SHAPE = {
  // a half-round cover beside the trough it drains into
  barrel: (w, l, h, scale, n = 9) => bent([...curve(n, (t) => { const a = Math.PI * (1 - t); return [w * (-0.2 + 0.3 * Math.cos(a)), h * Math.sin(a)]; }), ...curve(5, (t) => { const a = Math.PI * t; return [w * (0.3 - 0.2 * Math.cos(a)), -h * 0.22 * Math.sin(a)]; }).slice(1)], l, Math.min(0.012, h * 0.2) * Math.max(1, w * 4), scale),
  s: (w, l, h, scale, n = 14) => bent(curve(n, (t) => [w * (t - 0.5), t < 0.6 ? h * Math.sin(Math.PI * (t / 0.6)) ** 1.25 : -h * 0.2 * Math.sin(Math.PI * ((t - 0.6) / 0.4))]), l, Math.min(0.012, h * 0.3) * Math.max(1, w * 4), scale),
  flat: (w, l, h, scale) => bent([[-0.49 * w, 0], [-0.485 * w, h], [-0.4 * w, h], [-0.385 * w, h * 0.72], [0.47 * w, h * 0.72], [0.485 * w, 0]], l, h * 0.7, scale),
};
export const KIND = {
  barrel: { expo: 0.112, wide: 0.1, high: 0.034, cap: 0.05, make: SHAPE.barrel },
  s: { expo: 0.112, wide: 0.112, high: 0.024, cap: 0.045, make: SHAPE.s },
  flat: { expo: 0.108, wide: 0.104, high: 0.013, cap: 0.034, make: SHAPE.flat, stagger: 0.5, lap: 1.2 },
};
// Shades round one color, wider for fired clay than for stone
export function shades(hex, wide = 1) {
  const c = new Color(hex), hsl = {}; c.getHSL(hsl);
  return [[0, 0], [-0.05, 0.02], [0.05, -0.02], [-0.085, 0.03], [0.025, 0], [0.095, -0.06]].map(([l, s], i) => `#${new Color().setHSL((hsl.h + (i % 3 - 1) * 0.008 * wide + 1) % 1, clamp(hsl.s + s * wide), clamp(hsl.l + l * wide, 0.04, 0.9)).getHexString()}`);
}
// Lays one tile over every slope, hip and ridge of the given roofs (made by pitchedRoof). Every piece knows how far up its roof it lies (`d`).
export function lay(kit, roofs, kind, hex, { hip = false, seed = 4 } = {}) {
  const k = KIND[kind], colors = shades(hex, kind === 'slate' ? 0.6 : 1), out = [];
  roofs.forEach((r, q) => {
    r.slopes.forEach((s, n) => {
      const o = { seed: seed + q * 5 + n, colors }; const planes = hip ? hipPlanes(s.g, s.o) : null;
      const f = k ? tiles(kit, s.o, { ...o, ...k, planes, scale: 1.3 }) : shingles(kit, s.o, { ...o, expo: 0.07, wide: 0.078, thick: 0.011, material: surfaceMaterial(kit, 'rock', '#fff', { scale: 1.5, bump: 1.4, roughness: 0.8 }) });
      f.items.forEach((i) => { i.d = (i.v * Math.cos(r.pitch)) / r.r; }); f.position.y = k ? k.high * 0.34 + 0.006 : 0.006; s.g.add(f); out.push(f);
    });
    r.lines.forEach(([A, B], n) => { const c = k?.cap ?? 0.034; const f = caps(kit, A.clone(), B.clone(), kind === 'barrel' || kind === 's' ? 'tile' : 'shingle', { r: c, step: c * 2.3, colors, seed: seed + 30 + q * 5 + n, drop: Math.min(0.75, Math.tan(r.pitch)) }); f.items.forEach((i) => { i.d = n ? 0.15 + (0.85 * i.row) / f.items.length : 1.02; }); r.group.add(f); out.push(f); });
  });
  return out;
}
export const clay = (kit, o = {}) => surfaceMaterial(kit, 'clay', '#fff', { scale: 1, side: DoubleSide, ...o });
