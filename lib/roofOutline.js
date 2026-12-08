// Instant Quote: the roof's own outline, traced from the Solar API's roof mask (dataLayers:get → maskUrl, a small GeoTIFF where
// every rooftop pixel is 1). Only what Google sends is read: one band, 8-bit, deflate or no compression, in strips or tiles, placed
// with a ModelTransformation or ModelPixelScale + ModelTiepoint, in UTM (EPSG 326xx). Anything else throws, and the map keeps the
// section shapes instead. No libraries: the browser's DecompressionStream inflates the pixels.

import { GOOGLE_KEY } from '@/data/instantQuote';

// dataLayers:get is billed per request (Solar API Data Layers, an Enterprise SKU), so this runs once per measured building
export async function fetchRoofOutline(center, bounds) {
  if (!GOOGLE_KEY) throw new Error('no key');
  let radius = 25;
  if (bounds) {
    const [[s, w], [n, e]] = bounds;
    const kx = 111320 * Math.cos((center.latitude * Math.PI) / 180);
    radius = Math.min(100, Math.max(15, Math.hypot((n - s) * 111320, (e - w) * kx) / 2 + 6));
  }
  const px = radius > 50 ? 0.5 : 0.25;
  const r = await fetch(
    'https://solar.googleapis.com/v1/dataLayers:get?location.latitude=' + center.latitude.toFixed(6) +
      '&location.longitude=' + center.longitude.toFixed(6) + '&radiusMeters=' + Math.round(radius) +
      '&view=IMAGERY_LAYERS&requiredQuality=LOW&pixelSizeMeters=' + px + '&key=' + GOOGLE_KEY
  );
  if (!r.ok) throw new Error('layers');
  const { maskUrl } = await r.json();
  if (!maskUrl) throw new Error('no mask');
  const buf = await fetch(maskUrl + '&key=' + GOOGLE_KEY).then((x) => {
    if (!x.ok) throw new Error('mask');
    return x.arrayBuffer();
  });
  return outlineFromMask(await readMask(buf), center);
}

// ----- GeoTIFF (just enough of it) -----
async function inflate(bytes) {
  const out = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  return new Uint8Array(out);
}

export async function readMask(buf) {
  const v = new DataView(buf);
  const le = v.getUint16(0) === 0x4949;
  const u16 = (o) => v.getUint16(o, le);
  const u32 = (o) => v.getUint32(o, le);
  const SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 11: 4, 12: 8, 16: 8 };
  const ifd = u32(4);
  const tags = {};
  for (let i = 0, n = u16(ifd); i < n; i++) {
    const o = ifd + 2 + i * 12;
    const tag = u16(o), type = u16(o + 2), cnt = u32(o + 4);
    const at = (SIZE[type] || 1) * cnt <= 4 ? o + 8 : u32(o + 8);
    const vals = [];
    for (let j = 0; j < cnt && j < 64; j++) {
      vals.push(type === 3 ? u16(at + j * 2) : type === 4 ? u32(at + j * 4) : type === 12 ? v.getFloat64(at + j * 8, le) : v.getUint8(at + j));
    }
    tags[tag] = vals;
  }
  const w = tags[256][0], h = tags[257][0];
  if ((tags[258]?.[0] || 1) !== 8 || (tags[277]?.[0] || 1) !== 1) throw new Error('format');
  const comp = tags[259]?.[0] || 1;
  if (comp !== 1 && comp !== 8 && comp !== 32946) throw new Error('compression');
  const decode = (o, len) => (comp === 1 ? Promise.resolve(new Uint8Array(buf, o, len)) : inflate(new Uint8Array(buf, o, len)));
  const pix = new Uint8Array(w * h);
  if (tags[324]) {
    const tw = tags[322][0], th = tags[323][0], across = Math.ceil(w / tw);
    for (let t = 0; t < tags[324].length; t++) {
      const data = await decode(tags[324][t], tags[325][t]);
      const tx = (t % across) * tw, ty = Math.floor(t / across) * th;
      for (let y = 0; y < th && ty + y < h; y++) for (let x = 0; x < tw && tx + x < w; x++) pix[(ty + y) * w + tx + x] = data[y * tw + x];
    }
  } else {
    const rows = tags[278]?.[0] || h;
    for (let s = 0, y0 = 0; s < tags[273].length; s++, y0 += rows) {
      const data = await decode(tags[273][s], tags[279][s]);
      pix.set(data.subarray(0, Math.min(rows, h - y0) * w), y0 * w);
    }
  }
  // Pixel (col, row) → UTM easting / northing
  let x0, y0, sx, sy;
  if (tags[34264]) [sx, , , x0, , sy, , y0] = tags[34264];
  else {
    const [px, py] = tags[33550], tp = tags[33922];
    sx = px; sy = -py; x0 = tp[3] - tp[0] * px; y0 = tp[4] + tp[1] * py;
  }
  // GeoKeys: ProjectedCSTypeGeoKey 3072 → EPSG code; UTM north zones are 32601-32660
  const keys = tags[34735] || [];
  let epsg = 0;
  for (let i = 4; i < keys.length; i += 4) if (keys[i] === 3072) epsg = keys[i + 3];
  if (epsg < 32601 || epsg > 32660) throw new Error('projection');
  return { w, h, pix, x0, y0, sx, sy, zone: epsg - 32600 };
}

// ----- UTM (WGS84, northern hemisphere) -----
export function utmToLatLng(E, N, zone) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const x = E - 500000, M = N / k0;
  const mu = M / (a * (1 - e2 / 4 - (3 * e2 * e2) / 64 - (5 * e2 ** 3) / 256));
  const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
  const p = mu + ((3 * e1) / 2 - (27 * e1 ** 3) / 32) * Math.sin(2 * mu) + ((21 * e1 * e1) / 16 - (55 * e1 ** 4) / 32) * Math.sin(4 * mu) +
    ((151 * e1 ** 3) / 96) * Math.sin(6 * mu);
  const C = ep2 * Math.cos(p) ** 2, T = Math.tan(p) ** 2, Nn = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2);
  const R = (a * (1 - e2)) / (1 - e2 * Math.sin(p) ** 2) ** 1.5, D = x / (Nn * k0);
  const lat = p - ((Nn * Math.tan(p)) / R) * (D * D / 2 - ((5 + 3 * T + 10 * C - 4 * C * C - 9 * ep2) * D ** 4) / 24 +
    ((61 + 90 * T + 298 * C + 45 * T * T - 252 * ep2 - 3 * C * C) * D ** 6) / 720);
  const lng = (D - ((1 + 2 * T + C) * D ** 3) / 6 + ((5 - 2 * C + 28 * T - 3 * C * C + 8 * ep2 + 24 * T * T) * D ** 5) / 120) / Math.cos(p);
  return { lat: (lat * 180) / Math.PI, lng: ((zone - 1) * 6 - 180 + 3) + (lng * 180) / Math.PI };
}

export function latLngToPixel(m, lat, lng) {
  // Inverse by a few Newton steps on utmToLatLng (cheap, and avoids a second set of formulas)
  let E = 500000, N = lat * 110900;
  for (let i = 0; i < 6; i++) {
    const g = utmToLatLng(E, N, m.zone);
    const kx = 111320 * Math.cos((lat * Math.PI) / 180);
    E += (lng - g.lng) * kx;
    N += (lat - g.lat) * 110950;
  }
  return [Math.round((E - m.x0) / m.sx), Math.round((N - m.y0) / m.sy)];
}

// ----- Mask → outline -----
// Keeps the rooftop blob under (or nearest to) the building's center, traces its outer edge and simplifies it to roughly 0.4 m.
export function outlineFromMask(m, center) {
  const { w, h, pix } = m;
  let [cx, cy] = latLngToPixel(m, center.latitude, center.longitude);
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && pix[y * w + x] > 0;
  if (!on(cx, cy)) {
    let best = null;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!pix[y * w + x]) continue;
      const d = (x - cx) ** 2 + (y - cy) ** 2;
      if (!best || d < best[2]) best = [x, y, d];
    }
    if (!best || best[2] > (6 / Math.abs(m.sx)) ** 2) throw new Error('no roof');
    [cx, cy] = best;
  }
  const blob = new Uint8Array(w * h);
  const stack = [cy * w + cx];
  blob[cy * w + cx] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i - x) / w;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, j = ny * w + nx;
      if (on(nx, ny) && !blob[j]) { blob[j] = 1; stack.push(j); }
    }
  }
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? blob[y * w + x] : 0);
  // Square tracing on pixel corners: start at the top-left corner of the first blob pixel and keep the blob on the right
  let sx0 = -1, sy0 = -1;
  outer: for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (blob[y * w + x]) { sx0 = x; sy0 = y; break outer; }
  const pts = [];
  let x = sx0, y = sy0, dir = 0; // 0 right, 1 down, 2 left, 3 up (corner coordinates)
  const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
  for (let guard = 0; guard < 4 * w * h; guard++) {
    pts.push([x, y]);
    x += DX[dir]; y += DY[dir];
    if (x === sx0 && y === sy0) break;
    // The two pixels ahead of corner (x, y), on the left and right of the direction of travel
    const L = [at(x - 1, y - 1), at(x, y - 1), at(x, y), at(x - 1, y)]; // up-left, up-right, down-right, down-left
    const ahead = [[L[1], L[2]], [L[2], L[3]], [L[3], L[0]], [L[0], L[1]]][dir]; // [left of ahead, right of ahead]
    if (ahead[0]) dir = (dir + 3) % 4; // turn left
    else if (!ahead[1]) dir = (dir + 1) % 4; // turn right
  }
  const simple = simplify(pts, 0.4 / Math.abs(m.sx));
  return simple.map(([px, py]) => utmToLatLng(m.x0 + px * m.sx, m.y0 + py * m.sy, m.zone));
}

function simplify(pts, tol) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    let far = -1, fd = 0;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / len;
      if (d > fd) { fd = d; far = i; }
    }
    if (fd > tol) { keep[far] = 1; stack.push([a, far], [far, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
