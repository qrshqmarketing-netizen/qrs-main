// Small homes for the Roof Replacement scenes, each standing at y = 0 with its front toward +z. About four metres to the unit. Gable roofs can be turned and
// scaled; the hip roof of `spanish({ hip: true })` can't (its tiles are cut by upright planes set where it is built).
import { CircleGeometry, Group, Mesh, Vector3 } from 'three';
import { BRASS, block, glow, grass, lamp, plain, prism, rect, surfaceMaterial } from './kit';
import { pitchedRoof, trees } from './roof';
import { box, bright, dome, drain, flatRoof, pane, tube } from './flat';

export const SLATE = ['#565d67', '#474d56', '#666d77', '#4f555f', '#5c5a59'];
const at = (o, x, y, z, turn = 0) => { o.position.set(x, y, z); o.rotation.y = turn; return o; };
export const stucco = (kit, c = '#e2d8c6') => surfaceMaterial(kit, 'stucco', c, { scale: 0.9, bump: 0.5 });
export const door = (c = '#6d2333', h = 0.46) => { const g = new Group(); g.add(block(0.25, h + 0.03, 0.02, plain('#efe9de', 0.7), 0, 0, 0), block(0.2, h, 0.026, plain(c, 0.4), 0, 0, 0.004), block(0.012, 0.06, 0.02, BRASS(), 0.07, h * 0.42, 0.016)); return g; };
// An arched, lit window or opening
export function arch(w, h, m = bright('#ffc987', 0.95), trim = plain('#8f7a63', 0.8)) { const g = new Group(); g.add(block(w + 0.05, h, 0.012, trim, 0, 0, 0), block(w, h, 0.016, m, 0, 0.0, 0.003)); for (const [r, q, z] of [[w / 2 + 0.025, trim, 0.006], [w / 2, m, 0.0115]]) { const c = new Mesh(new CircleGeometry(r, 30, 0, Math.PI), q); c.position.set(0, h - 0.002, z); g.add(c); } g.add(block(0.01, h + w / 2 - 0.01, 0.012, trim, 0, 0, 0.01), block(w, 0.01, 0.012, trim, 0, h * 0.62, 0.01)); return g; }
// The ground: a slab of earth with a lawn, a path and planting
export function plot(kit, w, d, { seed = 3, skip = () => false, path, green = [], count } = {}) {
  const g = new Group(); const s = new Mesh(prism(rect(-w / 2, -d / 2, w, d), { h: 0.16, bevel: 0.014, scale: 0.7, shade: 0.5 }), surfaceMaterial(kit, 'soil', '#4a3b2a', { scale: 0.7 })); s.position.y = -0.03; s.castShadow = s.receiveShadow = true; g.add(s);
  if (path) g.add(box(path[0], path[1], -0.03, 0.012, path[2], path[3], surfaceMaterial(kit, 'concrete', '#c2bbad', { scale: 0.8 })));
  const lawn = grass(kit, count ?? Math.round(w * d * 700), (r) => { const x = (r() - 0.5) * (w - 0.04), z = (r() - 0.5) * (d - 0.04); return skip(x, z) || (path && x > path[0] && x < path[1] && z > path[2]) ? null : [x, -0.034, z]; }, { tall: 0.045, tint: ['#5b6f3b', '#6c8146', '#4c5f30'], seed }); g.add(lawn); if (green.length) g.add(trees(kit, green, { density: 1200, leaf: 0.04 })); g.userData.lawn = lawn; return g;
}

/* A plain gabled home, any size */
export function simple(kit, { w = 1.7, d = 1.15, h = 0.62, pitch = 0.5, kinds = ['shingle'], colors, seed = 2, wall = '#ddd3c2', out = 0.14, stories = 1, expo = 0.085, wide = 0.15, doorC, lit = true } = {}) {
  const g = new Group(), st = stucco(kit, wall), H = h * stories; g.add(box(-w / 2, w / 2, 0, H + 0.01, -d / 2, d / 2, st)); if (stories > 1) g.add(box(-w / 2 - 0.012, w / 2 + 0.012, h - 0.015, h + 0.015, -d / 2 - 0.012, d / 2 + 0.012, plain('#efe9de', 0.7)));
  const tile = kinds.includes('tile'); const roof = pitchedRoof(kit, { x0: -w / 2 - out, x1: w / 2 + out, z0: -d / 2 - out, z1: d / 2 + out, y: H, pitch, gable: true, kinds, seed, cap: tile ? 0.05 : 0.045, ...(tile ? {} : { expo, wide, colors }), wall: { in: out, material: st } }); g.add(roof.group);
  for (let s = 0; s < stories; s += 1) { const y = s * h + h * 0.3; g.add(at(pane(w * 0.25, h * 0.42, { cols: 2, seed: seed + 3 + s, warm: lit ? 1.1 : 0.5 }), w * 0.28, y, d / 2 + 0.003)); if (s || w > 1.2) g.add(at(pane(w * 0.25, h * 0.42, { cols: 2, seed: seed + 6 + s, warm: lit ? 1.1 : 0.5 }), -w * 0.29, y, d / 2 + 0.003)); }
  g.add(at(door(doorC, Math.min(0.46, h * 0.72)), w > 1.2 ? 0 : -w * 0.2, 0, d / 2 + 0.006)); g.userData = { roof, H }; return g;
}

/* Craftsman: lap siding, a deep porch on tapered posts, shingles */
export function craftsman(kit, { colors = SLATE, seed = 5 } = {}) {
  const g = new Group(), sage = plain('#7f8f80', 0.75), trim = plain('#efe8d9', 0.7), brick = surfaceMaterial(kit, 'brick', '#8a5442', { scale: 1.6 }), wood = surfaceMaterial(kit, 'wood', '#7a5638', { scale: 1.4 }); g.add(box(-1.15, 1.15, 0, 0.72, -0.7, 0.6, sage)); for (let i = 0; i < 12; i += 1) g.add(box(-1.162, 1.162, i * 0.06 + 0.004, i * 0.06 + 0.052, -0.712, 0.612, sage, { bevel: 0.004 })); for (const x of [-1.15, 1.15]) g.add(box(x - 0.03, x + 0.03, 0, 0.72, 0.575, 0.625, trim));
  const st = plain('#8b9a8b', 0.8), o = { gable: true, pitch: 0.5, y: 0.7, colors, expo: 0.082, wide: 0.145, cap: 0.045 }; const main = pitchedRoof(kit, { x0: -1.34, x1: 1.34, z0: -0.9, z1: 0.8, seed, ...o, wall: { in: 0.17, material: st } }), porch = pitchedRoof(kit, { x0: -1.02, x1: 0.2, z0: 0.12, z1: 1.36, seed: seed + 6, ...o, wall: { in: 0.1, material: st } }); g.add(main.group, porch.group);
  g.add(box(-0.98, 0.16, -0.01, 0.07, 0.6, 1.3, surfaceMaterial(kit, 'concrete', '#b9b2a4', { scale: 0.9 })), box(-0.62, -0.2, -0.02, 0.035, 1.28, 1.42, surfaceMaterial(kit, 'concrete', '#b9b2a4', { scale: 0.9 })), box(-0.98, 0.16, 0.6, 0.7, 1.14, 1.26, trim)); for (const x of [-0.86, 0.04]) g.add(block(0.18, 0.28, 0.18, brick, x, 0.07, 1.2), block(0.2, 0.025, 0.2, trim, x, 0.35, 1.2), tube(0.062, 0.24, trim, x, 0.365, 1.2, 0.046, 4)); for (let i = 0; i < 12; i += 1) for (const z of [0.79]) g.add(box(-1.26 + i * 0.228, -1.235 + i * 0.228, 0.655, 0.69, z - 0.12, z, wood));
  g.add(at(pane(0.44, 0.32, { cols: 3, seed: 4, warm: 1.15, frame: trim }), 0.68, 0.22, 0.617), at(pane(0.3, 0.3, { cols: 2, seed: 6, warm: 1.15, frame: trim }), -0.76, 0.24, 0.617), at(door('#7a2f2a', 0.48), -0.36, 0.07, 0.617), at(pane(0.2, 0.12, { cols: 3, seed: 8, warm: 0.9, frame: trim }), -0.41, 0.82, 1.262), block(0.24, 0.62, 0.2, brick, 0.86, 0.9, -0.25), block(0.29, 0.03, 0.25, plain('#c9c0b0', 0.8), 0.86, 1.52, -0.25), lamp(-0.4, 0.52, 1.0, 0.6, 1.2), glow(0.4, -0.12, 0.52, 0.66, '#ffb562', 0.45));
  g.userData = { roofs: [main, porch] }; return g;
}

/* Spanish: white stucco, arches, a tower, clay tile */
export function spanish(kit, { seed = 3, hip = true, tower = true, kinds = ['tile'] } = {}) {
  const g = new Group(), st = stucco(kit, '#f0e8da'); g.add(box(-1.15, 1.15, 0, 0.8, -0.68, 0.58, st)); const o = { kinds, pitch: 0.4, expo: 0.105, wide: 0.088, cap: 0.045 }; const main = pitchedRoof(kit, { x0: -1.3, x1: 1.3, z0: -0.83, z1: 0.73, y: 0.8, gable: !hip, seed, ...o, wall: { in: 0.15, material: st } }); const roofs = [main]; g.add(main.group);
  g.add(box(-0.1, 1.12, 0, 0.5, 0.58, 1.02, st)); const porch = pitchedRoof(kit, { x0: -0.18, x1: 1.2, z0: 0.02, z1: 1.14, y: 0.5, gable: true, seed: seed + 5, ...o, pitch: 0.36, wall: { in: 0.1, material: st } }); g.add(porch.group); roofs.push(porch); for (const x of [0.14, 0.51, 0.88]) g.add(at(arch(0.24, 0.24), x, 0.04, 1.024)); 
  if (tower) { g.add(box(-0.98, -0.4, 0, 1.24, 0.3, 0.88, st)); const t = pitchedRoof(kit, { x0: -1.07, x1: -0.31, z0: 0.21, z1: 0.97, y: 1.24, gable: !hip, seed: seed + 9, ...o, pitch: 0.48, wall: { in: 0.09, material: st } }); g.add(t.group); roofs.push(t); g.add(at(arch(0.15, 0.2), -0.69, 0.86, 0.883), at(door('#4a2f1f', 0.44), -0.69, 0.02, 0.888)); for (const z of [0.45, 0.72]) g.add(at(arch(0.12, 0.18), -0.983, 0.86, z, -Math.PI / 2)); }
  g.add(at(arch(0.18, 0.22), 0.86, 0.5, 0.584), glow(0.4, -0.44, 0.46, 0.94, '#ffb562', 0.5), lamp(-0.6, 0.5, 1.2, 0.6, 1.2)); g.userData = { roofs }; return g;
}

/* Modern: white boxes, glass, a flat roof behind its parapet, a patio cover */
export function modern(kit, { seed = 1 } = {}) {
  const g = new Group(), st = stucco(kit, '#eee9df'), dark = stucco(kit, '#5d6672'), wood = surfaceMaterial(kit, 'wood', '#9a6b42', { scale: 1.2 }), cope = plain('#7f8993', 0.4, 0.7); g.add(box(-1.2, 0.55, 0, 0.86, -0.75, 0.62, st), box(0.55, 1.25, 0, 0.62, -0.6, 0.72, dark)); const hi = flatRoof(kit, { x0: -1.24, x1: 0.59, z0: -0.79, z1: 0.66, y: 0.86, wall: 0.13, strip: 0.3, st, cope, color: '#e4e7e9', seed }), lo = flatRoof(kit, { x0: 0.53, x1: 1.29, z0: -0.64, z1: 0.76, y: 0.62, wall: 0.1, strip: 0.26, st: dark, cope, color: '#dfe3e6', seed: seed + 3 }); g.add(hi, lo);
  g.add(at(pane(0.92, 0.6, { cols: 4, seed: 6, warm: 1.2 }), -0.6, 0.06, 0.624), at(pane(0.4, 0.3, { cols: 2, seed: 9, warm: 1.1 }), 0.92, 0.16, 0.724), at(door('#c8922e', 0.52), 0.24, 0.02, 0.626), box(0.02, 0.5, 0.62, 0.65, 0.6, 0.92, wood), at(dome(0.3, 0.22), -0.75, 0.88, -0.25), at(drain(0.045), -0.05, 0.884, 0.38));
  const P = [-1.2, -0.02, 0.66, 1.3]; for (let i = 0; i < 9; i += 1) g.add(box(P[0] + 0.02 + i * 0.142, P[0] + 0.05 + i * 0.142, 0.7, 0.74, P[2] - 0.02, P[3] + 0.04, wood)); g.add(box(P[0], P[1], 0.66, 0.7, P[3] - 0.06, P[3], wood), box(P[0] - 0.03, P[1] + 0.03, 0.74, 0.76, P[2] - 0.02, P[3] + 0.06, surfaceMaterial(kit, 'sheet', '#d9dee2', { scale: 1.4 }))); for (const x of [P[0] + 0.03, P[1] - 0.03]) g.add(box(x - 0.025, x + 0.025, 0, 0.67, P[3] - 0.055, P[3] - 0.005, wood)); g.add(lamp(-0.6, 0.5, 1.0, 0.7, 1.4));
  g.userData = { hi, lo, top: 0.884 }; return g;
}
export const V3 = (x, y, z) => new Vector3(x, y, z);
