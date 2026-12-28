// The parts the 3D roof scenes are built from: many small pieces drawn at once (Surface), solids with soft edges, grass, planting, light, the camera.
// Units are about four metres in the property model and one metre in the samples; y is up. First made for the GCR pavers page; roofing parts: roof.js.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, DirectionalLight, DoubleSide, Euler, FloatType, Group, HemisphereLight,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshStandardMaterial, PerspectiveCamera,
  PlaneGeometry, PointLight, Quaternion, RGBAFormat, SRGBColorSpace, Scene, Sprite, SpriteMaterial, Vector2, Vector3,
} from 'three';

export const seeded = (seed) => { let s = seed * 48271 % 2147483647 || 1; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
export const near = (a, b, dt, k = 4) => a + (b - a) * (1 - Math.exp(-dt * k)); // eases a toward b whatever the frame rate
export const outBack = (t) => { const c = 1.25; const x = clamp(t) - 1; return 1 + (c + 1) * x * x * x + c * x * x; };

/* ---------- Materials ---------- */
export function surfaceMaterial(kit, name, color = '#fff', { scale = 1, bump = 1, side, vertex = true, ...rest } = {}) {
  const t = kit.tex(name);
  const m = new MeshStandardMaterial({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, normalScale: new Vector2(bump, bump), roughness: 1, metalness: 0, vertexColors: vertex, color: new Color(color).multiplyScalar(2), ...rest });
  if (side) m.side = side;
  m.userData.scale = scale;
  return m;
}
export const plain = (color, roughness = 0.6, metalness = 0, extra = {}) => new MeshStandardMaterial({ color, roughness, metalness, ...extra });
export const BRASS = () => plain('#c79a4a', 0.28, 1);
export const BRONZE = () => plain('#2a241e', 0.42, 0.75);

/* ---------- Outlines ([x, z] lists, convex unless said) ---------- */
export const rect = (x, z, w, d) => [[x, z], [x + w, z], [x + w, z + d], [x, z + d]];
const area = (p) => p.reduce((s, [x, z], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * z; }, 0) / 2;
export const centre = (p) => { let x = 0, z = 0; for (const q of p) { x += q[0]; z += q[1]; } return [x / p.length, z / p.length]; };
// Keeps the part of a convex outline where (p - at) · n <= 0
export function cut(p, [ax, az], [nx, nz]) {
  const out = [];
  for (let i = 0; i < p.length; i += 1) {
    const a = p[i], b = p[(i + 1) % p.length];
    const da = (a[0] - ax) * nx + (a[1] - az) * nz, db = (b[0] - ax) * nx + (b[1] - az) * nz;
    if (da <= 1e-6) out.push(a);
    if ((da < -1e-6 && db > 1e-6) || (da > 1e-6 && db < -1e-6)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}
export const cutRect = (p, x0, z0, x1, z1) => cut(cut(cut(cut(p, [x0, 0], [-1, 0]), [x1, 0], [1, 0]), [0, z0], [0, -1]), [0, z1], [0, 1]);
function inset(p, d) {
  const n = p.length;
  const no = p.map((a, i) => { const b = p[(i + 1) % n]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
  return p.map((v, i) => { const a = no[(i + n - 1) % n], b = no[i]; const k = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [v[0] - ((a[0] + b[0]) * d) / k, v[1] - ((a[1] + b[1]) * d) / k]; });
}

/* ---------- A solid with that outline: soft top edge, sides that darken towards the ground ---------- */
export function prism(poly, { h = 0.1, bevel = 0.01, gap = 0, scale = 1, off = [0, 0], bottom = false, shade = 0.3, jag = 0, rnd = Math.random } = {}) {
  let p = poly.filter((v, i) => { const q = poly[(i + 1) % poly.length]; return Math.hypot(v[0] - q[0], v[1] - q[1]) > 0.004; });
  if (area(p) < 0) p = [...p].reverse();
  const base = inset(p, gap / 2);
  if (jag) base.forEach((v) => { v[0] += (rnd() - 0.5) * jag; v[1] += (rnd() - 0.5) * jag; });
  const rings = [[inset(base, bevel), 0, 0.94, 1], [inset(base, bevel * 0.32), -bevel * 0.38, 0.72, 1], [base, -bevel * 1.05, 0.12, 0.9], [base, -h * 0.55, 0, 0.62], [base, -h, 0, shade]];
  const pos = [], nor = [], uv = [], col = [];
  const n = base.length;
  const put = (x, y, z, a, b, c, u, v, s) => { pos.push(x, y, z); nor.push(a, b, c); uv.push(u * scale + off[0], v * scale + off[1]); col.push(s, s, s); };
  const top = rings[0][0];
  for (let i = 1; i < n - 1; i += 1) for (const q of [top[0], top[i + 1], top[i]]) put(q[0], 0, q[1], 0, 1, 0, q[0], q[1], 1);
  let run = 0;
  for (let i = 0; i < n; i += 1) {
    const j = (i + 1) % n, a = base[i], b = base[j], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const nx = (b[1] - a[1]) / len, nz = -(b[0] - a[0]) / len;
    for (let k = 0; k < rings.length - 1; k += 1) {
      const [A, ya, ua, sa] = rings[k], [B, yb, ub, sb] = rings[k + 1];
      const v = [[A[i], ya, ua, sa, run], [B[i], yb, ub, sb, run], [B[j], yb, ub, sb, run + len], [A[j], ya, ua, sa, run + len]];
      for (const q of [0, 3, 2, 0, 2, 1]) { const [w, y, up, s, r] = v[q]; const o = Math.sqrt(1 - up * up); put(w[0], y, w[1], nx * o, up, nz * o, r, y, s); }
    }
    run += len;
  }
  if (bottom) for (let i = 1; i < n - 1; i += 1) for (const q of [base[0], base[i], base[i + 1]]) put(q[0], -h, q[1], 0, -1, 0, q[0], q[1], shade);
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
  return g;
}
// A box standing on y (its foot), with softened top edges
export function block(w, h, d, material, x = 0, y = 0, z = 0, opt = {}) {
  const m = new Mesh(prism(rect(-w / 2, -d / 2, w, d), { h, bevel: Math.min(0.012, w / 6, d / 6), scale: material.userData?.scale ?? 1, bottom: true, shade: 0.9, ...opt }), material);
  m.position.set(x, y + h, z); m.castShadow = m.receiveShadow = true;
  return m;
}

/* ---------- Many stones in one draw ---------- */
const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3(), M = new Matrix4(), C = new Color();
const FETCH = `attribute float stone; uniform highp sampler2D stones; vec4 sA, sQ, sC;
void stoneAt() { int i = int(stone + .5) * 3, w = textureSize(stones, 0).x; sA = texelFetch(stones, ivec2(i % w, i / w), 0); sQ = texelFetch(stones, ivec2((i + 1) % w, (i + 1) / w), 0); sC = texelFetch(stones, ivec2((i + 2) % w, (i + 2) / w), 0); }
vec3 turn(vec3 v) { return v + 2. * cross(sQ.xyz, cross(sQ.xyz, v) + sQ.w * v); }
`;
const MOVE = '#include <begin_vertex>\nstoneAt(); transformed = turn(transformed * sA.w) + sA.xyz;';
// All stones of a surface in one mesh and one draw: a small float texture holds each stone's place, turn, size and colour. (Three's BatchedMesh does
// the same with one draw per stone on Apple's Metal, which is far slower.)
export class Surface extends Mesh {
  // stones: [{ poly, color, ...anything }]
  constructor(stones, material, { h = 0.1, bevel = 0.012, gap = 0.012, seed = 5, jag = 0, shade = 0.3, scale } = {}) {
    const rnd = seeded(seed);
    const k = scale ?? material.userData.scale ?? 1;
    const items = [], parts = []; let total = 0;
    for (const s of stones) {
      if (s.poly.length < 3 || Math.abs(area(s.poly)) < (s.min ?? 0.0012)) continue;
      const c = centre(s.poly);
      const g = s.geometry ?? prism(s.poly.map(([x, z]) => [x - c[0], z - c[1]]), { h: s.h ?? h, bevel, gap, scale: k, off: [rnd(), rnd()], jag, rnd, shade });
      parts.push(g); total += g.attributes.position.count;
      items.push({ ...s, id: items.length, x: c[0], y: 0, z: c[1], hx: c[0], hz: c[1], rx: 0, ry: 0, rz: 0, s: 1, k: rnd() });
    }
    const geo = new BufferGeometry(); const ids = new Float32Array(total); let at = 0;
    for (const [name, n] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = new Float32Array(total * n); let o = 0; for (const g of parts) { a.set(g.attributes[name].array, o); o += g.attributes[name].array.length; } geo.setAttribute(name, new BufferAttribute(a, n)); }
    parts.forEach((g, i) => { ids.fill(i, at, at + g.attributes.position.count); at += g.attributes.position.count; g.dispose(); });
    geo.setAttribute('stone', new BufferAttribute(ids, 1));
    const width = 96, rows = Math.max(1, Math.ceil((items.length * 3) / width));
    const data = new DataTexture(new Float32Array(width * rows * 4), width, rows, RGBAFormat, FloatType);
    const mat = material.clone(); const depth = new MeshDepthMaterial();
    mat.onBeforeCompile = (s) => {
      s.uniforms.stones = { value: data };
      s.vertexShader = FETCH + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nstoneAt(); objectNormal = turn(objectNormal);').replace('#include <begin_vertex>', MOVE).replace('#include <color_vertex>', '#include <color_vertex>\nstoneAt(); vColor.rgb *= sC.rgb;');
    };
    depth.onBeforeCompile = (s) => { s.uniforms.stones = { value: data }; s.vertexShader = FETCH + s.vertexShader.replace('#include <begin_vertex>', MOVE); };
    mat.customProgramCacheKey = depth.customProgramCacheKey = () => 'stones';
    super(geo, mat);
    this.customDepthMaterial = depth; this.items = items; this.data = data;
    for (const i of items) this.tint(i, i.color ?? '#fff');
    this.frustumCulled = false; this.castShadow = this.receiveShadow = true;
    this.flush();
  }

  tint(i, color) { i.now = (i.now ?? new Color()).set(color); this.dye(i); }

  tintToward(i, target, k) { i.now.lerp(target, k); this.dye(i); }

  dye(i) { const a = this.data.image.data, o = i.id * 12 + 8; a[o] = i.now.r; a[o + 1] = i.now.g; a[o + 2] = i.now.b; this.data.needsUpdate = true; }

  flush() {
    const a = this.data.image.data;
    for (const i of this.items) { const o = i.id * 12; Q.setFromEuler(E.set(i.rx, i.ry, i.rz)); a[o] = i.x; a[o + 1] = i.y; a[o + 2] = i.z; a[o + 3] = Math.max(0.0001, i.s); a[o + 4] = Q.x; a[o + 5] = Q.y; a[o + 6] = Q.z; a[o + 7] = Q.w; }
    this.data.needsUpdate = true;
  }

  dispose() { this.geometry.dispose(); this.material.dispose(); this.customDepthMaterial.dispose(); this.data.dispose(); }
}

/* ---------- Grass ---------- */
export function grass(kit, count, place, { seed = 9, tall = 0.075, tint = ['#56642f', '#6f7a3c', '#434f27'], time } = {}) {
  const rnd = seeded(seed);
  const pos = [], nor = [], col = [];
  for (let b = 0; b < 9; b += 1) {
    const a = (b / 9) * 6.283 + rnd(), r = 0.01 + rnd() * 0.045, w = 0.0055 + rnd() * 0.003, h = tall * (0.6 + rnd() * 0.6), lean = 0.35 + rnd() * 0.5;
    const [cx, cz, dx, dz] = [Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)];
    const at = (t, s) => [cx + dx * lean * h * t * t - dz * w * s * (1 - t), h * t * (1 - 0.2 * t * lean), cz + dz * lean * h * t * t + dx * w * s * (1 - t)];
    const tri = (...v) => v.forEach(([t, s]) => { pos.push(...at(t, s)); nor.push(dx * 0.35, 0.93, dz * 0.35); const k = 0.28 + 0.95 * t; col.push(k, k, k * 0.92); });
    tri([0, -1], [0, 1], [0.6, 0.6]); tri([0, -1], [0.6, 0.6], [1, 0]);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
  const m = new MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: DoubleSide });
  const wind = time ?? { value: 0 };
  m.onBeforeCompile = (s) => { s.uniforms.wind = wind; s.vertexShader = `uniform float wind;\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec3 at = instanceMatrix[3].xyz; float k = transformed.y * transformed.y * 26.; transformed.x += sin(wind * 1.7 + at.x * 1.9 + at.z * 1.3) * .035 * k; transformed.z += cos(wind * 1.3 + at.x * 2.3) * .02 * k; }`); };
  const n = Math.round(count * (kit.small ? 0.5 : 1));
  const mesh = new InstancedMesh(g, m, n);
  const cols = tint.map((c) => new Color(c));
  let i = 0;
  for (let k = 0; k < n * 5 && i < n; k += 1) {
    const at = place(rnd);
    if (!at) continue;
    mesh.setMatrixAt(i, M.compose(P.set(at[0], at[1] ?? 0, at[2]), Q.setFromEuler(E.set(0, rnd() * 6.28, 0)), S.setScalar(0.75 + rnd() * 0.6)));
    mesh.setColorAt(i, C.copy(cols[Math.floor(rnd() * cols.length)]).multiplyScalar(0.75 + rnd() * 0.5)); i += 1;
  }
  mesh.count = i; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.userData.wind = wind;
  return mesh;
}

/* ---------- Planting: every leaf its own small blade ---------- */
const leafShape = (l, w) => {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, -w, l * 0.45, 0.12 * l, 0, l * 0.5, 0, 0, 0, 0, 0, l * 0.5, 0, w, l * 0.45, 0.12 * l, -w, l * 0.45, 0.12 * l, 0, l, 0.04 * l, 0, l * 0.5, 0, 0, l * 0.5, 0, 0, l, 0.04 * l, w, l * 0.45, 0.12 * l]), 3));
  g.computeVertexNormals();
  return g;
};
export function foliage(clumps, { seed = 3, leaf = 0.05, wide = 0.3, density = 900, color = '#4c5b34', roughness = 0.6 } = {}) {
  const rnd = seeded(seed);
  const total = clumps.reduce((n, c) => n + Math.round(density * c.r * (c.n ?? 1)), 0);
  const mesh = new InstancedMesh(leafShape(leaf, leaf * wide), new MeshStandardMaterial({ color: '#fff', roughness, side: DoubleSide }), total);
  const up = new Vector3(0, 1, 0), dir = new Vector3(), q2 = new Quaternion(), base = new Color(color);
  let i = 0;
  for (const c of clumps) {
    const n = Math.round(density * c.r * (c.n ?? 1));
    for (let k = 0; k < n; k += 1) {
      const y = 1 - 2 * rnd(), a = rnd() * 6.283, s = Math.sqrt(1 - y * y), rr = c.r * (0.72 + 0.3 * Math.pow(rnd(), 0.5)) * (0.92 + 0.12 * Math.sin(a * 3 + y * 5));
      dir.set(Math.cos(a) * s, y, Math.sin(a) * s);
      P.set(c.x + dir.x * rr, c.y + dir.y * rr * (c.flat ?? 1), c.z + dir.z * rr);
      dir.x += (rnd() - 0.5) * 1.1; dir.y += (rnd() - 0.2) * 0.9; dir.z += (rnd() - 0.5) * 1.1; dir.normalize();
      Q.setFromUnitVectors(up, dir).multiply(q2.setFromEuler(E.set(0, rnd() * 6.28, 0)));
      mesh.setMatrixAt(i, M.compose(P, Q, S.setScalar((0.7 + rnd() * 0.6) * (c.s ?? 1))));
      mesh.setColorAt(i, C.set(c.color ?? base).multiplyScalar((0.55 + 0.45 * (y * 0.5 + 0.5)) * (0.75 + rnd() * 0.5))); i += 1;
    }
  }
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}
/* ---------- Light ---------- */
let halo;
const haloMap = () => {
  if (halo) return halo;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.42)'); r.addColorStop(0.5, 'rgba(255,255,255,.1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); halo = new CanvasTexture(c); return halo;
};
export function glow(size, x, y, z, color = '#ffb45e', k = 0.5) {
  const s = new Sprite(new SpriteMaterial({ map: haloMap(), color, opacity: k, blending: AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(size); s.position.set(x, y, z); return s;
}
export const bulb = (color = '#ffd59a', k = 3) => new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k) });
export function lamp(x, y, z, k = 1, reach = 3, color = '#ffac58') { const l = new PointLight(color, k, reach, 2); l.position.set(x, y, z); return l; }
export function world({ fov = 30, sun = [-5, 5.2, 4], reach = 5, power = 3.4, sky = 0.32, map = 2048, small = false, color = '#ffd3a0' } = {}) {
  const scene = new Scene();
  scene.environmentIntensity = 0.62;
  const camera = new PerspectiveCamera(fov, 1.5, 0.1, 60);
  const key = new DirectionalLight(color, power);
  key.position.set(...sun); key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? map / 2 : map);
  Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 24 });
  key.shadow.radius = 3.2; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.intensity = 0.94;
  scene.add(key, key.target, new HemisphereLight('#a9c0e6', '#4a4030', sky));
  return { scene, camera, key };
}
// The camera on a small orbit round `look`; the pointer leans it. Returns a function to call every frame.
export function orbit(camera, { yaw = 0.5, pitch = 0.5, dist = 6, look = [0, 0, 0], sway = 0.12, drift = 0.05, low = 0.06 }) {
  const now = { yaw, pitch, dist, look: [...look] };
  const to = { yaw, pitch, dist, look: [...look] };
  const go = (t, dt, p, still) => {
    const k = still ? 1 : 1 - Math.exp(-dt * 2.1);
    for (const n of ['yaw', 'pitch', 'dist']) now[n] += (to[n] - now[n]) * k;
    for (let i = 0; i < 3; i += 1) now.look[i] += (to.look[i] - now.look[i]) * k;
    const y = now.yaw + Math.sin(t * 0.23) * drift + p.x * sway, e = clamp(now.pitch + Math.sin(t * 0.17) * drift * 0.3 + p.y * sway * 0.45, low, 1.5), d = now.dist * (go.fit ?? 1);
    camera.position.set(now.look[0] + Math.sin(y) * Math.cos(e) * d, now.look[1] + Math.sin(e) * d, now.look[2] + Math.cos(y) * Math.cos(e) * d);
    camera.lookAt(now.look[0], now.look[1], now.look[2]);
  };
  go.to = to; go.now = now;
  return go;
}
// A lit window or door glass: a warm room behind panes
export function windowPane(w, h, { seed = 1, warm = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * h / w); const g = c.getContext('2d'); const r = seeded(seed + 11);
  const H = c.height;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#7d4517'); bg.addColorStop(0.35, '#d08e45'); bg.addColorStop(0.75, '#a3642b'); bg.addColorStop(1, '#3a200d'); g.fillStyle = bg; g.fillRect(0, 0, 256, H);
  g.filter = 'blur(5px)'; const lx = 60 + r() * 130; const gl = g.createRadialGradient(lx, H * 0.36, 2, lx, H * 0.36, 90); gl.addColorStop(0, '#fff2cf'); gl.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gl; g.fillRect(0, 0, 256, H);
  g.fillStyle = 'rgba(66,36,14,.75)'; g.fillRect(20 + r() * 60, H * 0.66, 120, H * 0.4); g.fillRect(170 + r() * 30, H * 0.42, 34, H * 0.6); g.fillStyle = 'rgba(255,226,170,.55)'; g.fillRect(0, 0, 22, H); g.fillRect(234, 0, 22, H); g.filter = 'none';
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  const m = new MeshBasicMaterial({ map: t, color: new Color('#fff').multiplyScalar(1.15 * warm) }); m.userData.own = true;
  return new Mesh(new PlaneGeometry(w, h), m);
}
