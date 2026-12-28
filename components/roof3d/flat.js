// Parts for the commercial scenes: flat roofs with parapet walls, rooftop equipment, storefronts, people and vehicles. About six metres to the unit.
import { BoxGeometry, CanvasTexture, CapsuleGeometry, Color, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SphereGeometry, SRGBColorSpace, TorusGeometry } from 'three';
import { BRONZE, block, bulb, glow, plain, surfaceMaterial, windowPane } from './kit';
import { GOLD, light } from './roof';

export const box = (x0, x1, y0, y1, z0, z1, m, o) => block(x1 - x0, y1 - y0, z1 - z0, m, (x0 + x1) / 2, y0, (z0 + z1) / 2, o);
const put = (m, x, y, z) => { m.position.set(x, y, z); return m; };
export const tube = (r, h, m, x = 0, y = 0, z = 0, r2 = r, n = 22) => { const c = new Mesh(new CylinderGeometry(r2, r, h, n), m); c.position.set(x, y + h / 2, z); c.castShadow = c.receiveShadow = true; return c; };

/* A flat roof inside its parapet walls: cap sheet in strips, coping on the walls. `open` leaves out sides: n, s, e, w */
export function flatRoof(kit, { x0, x1, z0, z1, y, wall = 0.13, t = 0.06, strip = 0.36, color = '#d3d8dc', st, cope = plain('#8f99a3', 0.4, 0.7), open = '', seed = 0 }) {
  const g = new Group(); const sheet = surfaceMaterial(kit, 'sheet', color, { scale: 1.5 }); const n = Math.max(1, Math.round((x1 - x0) / strip)), w = (x1 - x0) / n;
  for (let i = 0; i < n; i += 1) g.add(block(w + 0.012, 0.018, z1 - z0, sheet, x0 + w * (i + 0.5), y + (i % 2) * 0.005, (z0 + z1) / 2, { off: [i * 0.37 + seed, i * 0.21], bevel: 0.003 }));
  for (const [k, a, b, c, d] of [['n', x0, x1, z0, z0 + t], ['s', x0, x1, z1 - t, z1], ['w', x0, x0 + t, z0, z1], ['e', x1 - t, x1, z0, z1]]) if (!open.includes(k)) g.add(box(a, b, y, y + wall, c, d, st), box(a - 0.018, b + 0.018, y + wall, y + wall + 0.018, c - 0.018, d + 0.018, cope));
  g.userData = { sheet, y: y + 0.024 }; return g;
}

/* Rooftop equipment; each stands on its own foot at y = 0 */
export function ac(s = 1, { color = '#aab4bd' } = {}) {
  const g = new Group(), dark = BRONZE(), body = plain(color, 0.45, 0.45), rib = plain('#77828d', 0.5, 0.5);
  g.add(block(0.42, 0.045, 0.32, plain('#c8a45a', 0.4, 0.7), 0, 0, 0), block(0.38, 0.2, 0.28, body, 0, 0.045, 0)); for (let i = 0; i < 5; i += 1) g.add(block(0.386, 0.008, 0.2, rib, 0, 0.075 + i * 0.027, 0, { bevel: 0.001 }), block(0.3, 0.008, 0.286, rib, 0, 0.075 + i * 0.027, 0, { bevel: 0.001 }));
  const spin = new Group(); for (let i = 0; i < 3; i += 1) { const q = block(0.19, 0.004, 0.026, body, 0, 0, 0); q.rotation.y = (i * Math.PI) / 3; spin.add(q); } spin.position.set(0.05, 0.254, 0); g.add(tube(0.112, 0.012, dark, 0.05, 0.245, 0, 0.112, 28), spin); const rim = new Mesh(new TorusGeometry(0.112, 0.008, 8, 32), rib); rim.rotation.x = Math.PI / 2; g.add(put(rim, 0.05, 0.258, 0));
  g.scale.setScalar(s); g.userData.spin = spin; return g;
}
export function dome(w = 0.34, d = 0.24) { const g = new Group(); const glass = plain('#a8c9e2', 0.06, 0.15, { emissive: '#ffc97c', emissiveIntensity: 0.42 }); g.add(block(w, 0.055, d, plain('#8c96a0', 0.4, 0.6), 0, 0, 0), block(w - 0.035, 0.05, d - 0.035, glass, 0, 0.05, 0, { bevel: 0.034 })); return g; }
export function pipe(h = 0.16, r = 0.018) { const g = new Group(); g.add(tube(r, h, plain('#98a3ad', 0.4, 0.6)), tube(r * 2.5, 0.035, BRONZE(), 0, 0, 0, r * 1.15)); return g; }
export function drain(r = 0.06) { const g = new Group(), m = plain('#30363d', 0.45, 0.6); g.add(tube(r * 1.5, 0.008, plain('#8c96a0', 0.4, 0.7), 0, 0, 0, r * 1.5, 30)); for (let i = 0; i < 6; i += 1) { const a = new Mesh(new TorusGeometry(r, r * 0.09, 6, 20, Math.PI), m); a.rotation.y = (i * Math.PI) / 6; a.position.y = 0.006; a.scale.y = 0.85; a.castShadow = true; g.add(a); } return g; }
export function stack(h = 0.9, r = 0.09) { const g = new Group(), m = plain('#a4adb6', 0.38, 0.7), b = plain('#7c8791', 0.4, 0.7); g.add(tube(r, h, m, 0, 0, 0, r * 0.94, 30), tube(r * 1.7, 0.05, plain('#c8a45a', 0.4, 0.7), 0, 0, 0, r * 1.1, 30)); for (const y of [0.3, 0.62, 0.97]) g.add(tube(r * 1.08, 0.022, b, 0, h * y - 0.01, 0, r * 1.08, 30)); return g; }
export function duct(x0, x1, z, y, m = plain('#b4bec7', 0.35, 0.65)) { const g = new Group(); g.add(box(x0, x1, y, y + 0.13, z - 0.08, z + 0.08, m)); for (let x = x0 + 0.12; x < x1 - 0.04; x += 0.2) g.add(box(x, x + 0.014, y - 0.008, y + 0.138, z - 0.088, z + 0.088, plain('#8b96a0', 0.4, 0.65))); return g; }
export function ring(r = 0.26) { const m = light(GOLD, 0); const g = new Mesh(new TorusGeometry(r, 0.012, 10, 64), m); g.rotation.x = Math.PI / 2; g.userData.m = m; return g; }

/* Fronts */
export function pane(w, h, { cols = 1, rows = 1, seed = 1, warm = 1.05, frame = BRONZE(), t = 0.012 } = {}) {
  const g = new Group(); g.add(put(windowPane(w, h, { seed, warm }), 0, h / 2, 0.004)); for (let i = 0; i <= cols; i += 1) g.add(block(t, h, 0.018, frame, -w / 2 + (w * i) / cols, 0, 0.009)); for (let i = 0; i <= rows; i += 1) g.add(block(w + t, t, 0.018, frame, 0, (h * i) / rows - t / 2, 0.01)); return g;
}
// Cool daylight-blue glass with a few lit rooms: an office front
export function ribbon(w, h, { cols = 8, seed = 1 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'); let s = seed * 97; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; const cw = 512 / cols;
  for (let i = 0; i < cols; i += 1) { const lit = r() > 0.42; const q = g.createLinearGradient(0, 0, 0, 64); if (lit) { q.addColorStop(0, '#ffdf9e'); q.addColorStop(1, '#b9722f'); } else { q.addColorStop(0, '#5a7d9c'); q.addColorStop(1, '#1d3650'); } g.fillStyle = q; g.fillRect(i * cw, 0, cw, 64); if (lit) { g.fillStyle = 'rgba(60,34,14,.6)'; g.fillRect(i * cw + cw * 0.2, 40, cw * 0.5, 24); } }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; const m = new MeshBasicMaterial({ map: t }); m.userData.own = true; const o = new Group(); o.add(put(new Mesh(new PlaneGeometry(w, h), m), 0, h / 2, 0.004)); const f = plain('#1c2630', 0.4, 0.6); for (let i = 0; i <= cols; i += 1) o.add(block(0.011, h, 0.02, f, -w / 2 + (w * i) / cols, 0, 0.01)); for (const y of [0, h]) o.add(block(w + 0.011, 0.012, 0.024, f, 0, y - 0.006, 0.012)); return o;
}
export function board(w, h, text, { bg = '#0f3f70', ink = '#fff', k = 1.2 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round((512 * h) / w); const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 512, c.height);
  if (text) { g.fillStyle = ink; g.font = `600 ${c.height * 0.62}px "Helvetica Neue", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, c.height * 0.54); } else { g.fillStyle = ink; g.globalAlpha = 0.9; g.fillRect(150, c.height * 0.42, 212, c.height * 0.16); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; const m = new MeshBasicMaterial({ map: t, color: new Color('#fff').multiplyScalar(k) }); m.userData.own = true; const o = new Group(); o.add(block(w + 0.03, h + 0.03, 0.03, BRONZE(), 0, -0.015, 0), put(new Mesh(new PlaneGeometry(w, h), m), 0, h / 2, 0.0165)); return o;
}
export function awning(w, d, m) { const g = new Group(); const a = block(w, 0.016, d, m, 0, 0, 0); a.position.set(0, 0, d / 2 - 0.01); a.rotation.x = 0.36; g.add(a, block(w, 0.045, 0.012, m, 0, -0.092, d * 0.95)); return g; }
export function rollup(w, h, m = plain('#8d97a1', 0.5, 0.4)) { const g = new Group(); const n = Math.round(h / 0.055); for (let i = 0; i < n; i += 1) g.add(block(w, h / n - 0.006, 0.022, m, 0, (i * h) / n, 0.008)); g.add(block(w + 0.05, 0.03, 0.04, BRONZE(), 0, h, 0.012)); return g; }

/* People and vehicles, plain and small, as in an architect's model */
export function person({ coat = '#3d5a78', hat, s = 1 } = {}) {
  const g = new Group(); const legs = [-1, 1].map((k) => { const l = new Group(); const m = new Mesh(new CapsuleGeometry(0.014, 0.085, 4, 8), plain('#232c37', 0.9)); m.position.y = -0.055; m.castShadow = true; l.add(m); l.position.set(k * 0.018, 0.125, 0); g.add(l); return l; });
  const body = new Mesh(new CapsuleGeometry(0.036, 0.075, 6, 14), plain(coat, 0.85)); body.position.y = 0.185; body.scale.z = 0.72; body.castShadow = true; const head = new Mesh(new SphereGeometry(0.026, 16, 12), plain('#c9956f', 0.8)); head.position.y = 0.272; head.castShadow = true;
  const arms = [-1, 1].map((k) => { const a = new Group(); const m = new Mesh(new CapsuleGeometry(0.01, 0.075, 4, 8), plain(coat, 0.85)); m.position.y = -0.044; a.add(m); a.position.set(k * 0.045, 0.228, 0); g.add(a); return a; }); g.add(body, head);
  if (hat) { const h = new Mesh(new SphereGeometry(0.031, 18, 10, 0, 6.3, 0, 1.6), plain(hat, 0.35)); h.position.y = 0.278; g.add(h, tube(0.037, 0.004, plain(hat, 0.35), 0, 0.276, 0)); }
  g.scale.setScalar(s); g.userData.walk = (t, k = 1) => { legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 7 + i * Math.PI) * 0.5 * k; }); arms.forEach((l, i) => { l.rotation.x = -Math.sin(t * 7 + i * Math.PI) * 0.4 * k; }); g.children[4].rotation.x = 0; }; return g;
}
const wheel = (r, w) => { const c = new Mesh(new CylinderGeometry(r, r, w, 20), plain('#14181d', 0.8)); c.rotation.z = Math.PI / 2; c.castShadow = true; const h = new Mesh(new CylinderGeometry(r * 0.5, r * 0.5, w + 0.004, 14), plain('#aab3bb', 0.35, 0.8)); h.rotation.z = Math.PI / 2; const g = new Group(); g.add(c, h); return g; };
// Pointing along +z
export function car(color = '#5b6f86') {
  const g = new Group(), m = plain(color, 0.28, 0.35), gl = plain('#0f1b29', 0.08, 0.4); g.add(block(0.29, 0.085, 0.72, m, 0, 0.045, 0, { bevel: 0.026 }), block(0.25, 0.08, 0.36, gl, 0, 0.128, -0.03, { bevel: 0.03 }), block(0.2, 0.012, 0.24, m, 0, 0.202, -0.03));
  for (const [x, z] of [[-1, -0.22], [1, -0.22], [-1, 0.22], [1, 0.22]]) g.add(put(wheel(0.052, 0.045), x * 0.128, 0.052, z)); for (const x of [-0.1, 0.1]) { g.add(put(new Mesh(new BoxGeometry(0.05, 0.02, 0.01), bulb('#fff0cf', 2.2)), x, 0.1, 0.362), put(new Mesh(new BoxGeometry(0.05, 0.018, 0.01), bulb('#ff3b2a', 1.6)), x, 0.1, -0.362)); } return g;
}
export function truck(color = '#e8ecef') {
  const g = new Group(), m = plain(color, 0.45, 0.1), cab = plain('#c8922e', 0.35, 0.2); g.add(block(0.44, 0.44, 1.2, m, 0, 0.13, -0.2), block(0.42, 0.05, 1.7, plain('#22282f', 0.7), 0, 0.085, 0), block(0.42, 0.3, 0.36, cab, 0, 0.13, 0.66, { bevel: 0.03 }), block(0.36, 0.12, 0.02, plain('#0f1b29', 0.06, 0.4), 0, 0.27, 0.836));
  for (const z of [-0.62, -0.42, 0.62]) for (const x of [-1, 1]) g.add(put(wheel(0.075, 0.07), x * 0.185, 0.075, z)); for (const x of [-0.15, 0.15]) g.add(put(new Mesh(new BoxGeometry(0.06, 0.03, 0.01), bulb('#fff0cf', 2.4)), x, 0.18, 0.845)); return g;
}
export function lampPost(h = 0.75) { const g = new Group(); g.add(tube(0.012, h, BRONZE()), put(new Mesh(new SphereGeometry(0.032, 16, 12), bulb('#ffd59a', 3)), 0, h + 0.02, 0), glow(0.5, 0, h + 0.02, 0, '#ffb45e', 0.5)); return g; }
export const bright = (c, k) => new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: DoubleSide });
