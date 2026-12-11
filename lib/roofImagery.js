// Instant Quote: what Google's Solar API "data layers" say about one roof, read in the browser with no libraries.
// One dataLayers:get request (billed per request: Solar API Data Layers, an Enterprise SKU) returns links to three GeoTIFFs on the same grid:
//   mask  - every rooftop pixel is 1
//   rgb   - the aerial photo
//   dsm   - height of the surface above sea level, in meters (float32)
// From them: the roof's outline (for the map), a top-down picture of the roof (for the report and the shingle color preview), and a report:
// roof footprint, roof edge length, peak height, solar panels and raised items (chimneys, vents, AC units, skylight curbs). The report numbers
// are estimates from imagery and the app says so.
//
// Only what Google sends is read: tiles or strips, deflate or no compression, 8-bit (1 or 3 samples) or 32-bit float, placed with a
// ModelTransformation (or ModelPixelScale + ModelTiepoint), in UTM (EPSG 326xx). Anything else throws, and the app carries on without it.

import { GOOGLE_KEY } from '@/data/instantQuote';
import { classifyEdges, parapetSummary, edgeTotals, shiftLines } from './roofEdges';
import { polyMask } from './roofMeasure';

const FT = 3.28084;
const SQFT = 10.7639;
const NEAR_M = 12; // how far from the house a detached roof can be to be suggested (picture.nearby)

export async function fetchRoofImagery(center, bounds) {
  if (!GOOGLE_KEY) throw new Error('no key');
  let radius = 32;
  if (bounds) {
    const [[s, w], [n, e]] = bounds;
    const kx = 111320 * Math.cos((center.latitude * Math.PI) / 180);
    // +26 m: room for a detached garage, ADU or shed up to NEAR_M from the house plus its own size. It was +14 m, which cut off the detached
    // garage of 4308 Lima St (9 m from the house, 6 m across) at the picture's edge, so it was never suggested (owner, December 11 2026).
    radius = Math.min(100, Math.max(20, Math.hypot((n - s) * 111320, (e - w) * kx) / 2 + 26));
  }
  // 10 cm pixels for a house (an 80 x 80 m picture is 800 x 800), coarser for big buildings so the files stay small
  const px = radius <= 42 ? 0.1 : radius <= 64 ? 0.25 : 0.5;
  const r = await fetch(
    'https://solar.googleapis.com/v1/dataLayers:get?location.latitude=' + center.latitude.toFixed(6) +
      '&location.longitude=' + center.longitude.toFixed(6) + '&radiusMeters=' + Math.round(radius) +
      '&view=IMAGERY_LAYERS&requiredQuality=LOW&pixelSizeMeters=' + px + '&key=' + GOOGLE_KEY
  );
  if (!r.ok) throw new Error('layers');
  const layers = await r.json();
  if (!layers.maskUrl) throw new Error('no mask');
  const get = (url) => fetch(url + '&key=' + GOOGLE_KEY).then((x) => {
    if (!x.ok) throw new Error('tiff');
    return x.arrayBuffer();
  });
  const [mask, rgb, dsm] = await Promise.all([
    get(layers.maskUrl).then(readTiff),
    layers.rgbUrl ? get(layers.rgbUrl).then(readTiff).catch(() => null) : null,
    layers.dsmUrl ? get(layers.dsmUrl).then(readTiff).catch(() => null) : null,
  ]);
  return analyze(mask, rgb, dsm, center, bounds);
}

// ----- GeoTIFF (just enough of it) -----
async function inflate(bytes) {
  const out = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  return new Uint8Array(out);
}

export async function readTiff(buf) {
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
  const spp = tags[277]?.[0] || 1;
  const bits = tags[258]?.[0] || 1;
  const float = (tags[339]?.[0] || 1) === 3;
  if (!((bits === 8 && !float) || (bits === 32 && float))) throw new Error('format');
  if ((tags[284]?.[0] || 1) !== 1 || (tags[317]?.[0] || 1) !== 1) throw new Error('layout');
  const comp = tags[259]?.[0] || 1;
  if (comp !== 1 && comp !== 8 && comp !== 32946) throw new Error('compression');
  const bpp = (bits / 8) * spp;
  const decode = (o, len) => (comp === 1 ? Promise.resolve(new Uint8Array(buf, o, len)) : inflate(new Uint8Array(buf, o, len)));
  const data = float ? new Float32Array(w * h) : new Uint8Array(w * h * spp);
  const copy = (src, srcW, x0, y0, cw, ch) => {
    const sv = float ? new DataView(src.buffer, src.byteOffset, src.byteLength) : null;
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const s = (y * srcW + x) * bpp, d = (y0 + y) * w + x0 + x;
        if (float) data[d] = sv.getFloat32(s, le);
        else for (let c = 0; c < spp; c++) data[d * spp + c] = src[s + c];
      }
    }
  };
  if (tags[324]) {
    const tw = tags[322][0], th = tags[323][0], across = Math.ceil(w / tw);
    for (let t = 0; t < tags[324].length; t++) {
      const src = await decode(tags[324][t], tags[325][t]);
      const tx = (t % across) * tw, ty = Math.floor(t / across) * th;
      copy(src, tw, tx, ty, Math.min(tw, w - tx), Math.min(th, h - ty));
    }
  } else {
    const rows = tags[278]?.[0] || h;
    for (let s = 0, y0 = 0; s < tags[273].length; s++, y0 += rows) {
      const src = await decode(tags[273][s], tags[279][s]);
      copy(src, w, 0, y0, w, Math.min(rows, h - y0));
    }
  }
  let x0, y0, sx, sy;
  if (tags[34264]) [sx, , , x0, , sy, , y0] = tags[34264];
  else {
    const [px, py] = tags[33550], tp = tags[33922];
    sx = px; sy = -py; x0 = tp[3] - tp[0] * px; y0 = tp[4] + tp[1] * py;
  }
  const keys = tags[34735] || [];
  let epsg = 0;
  for (let i = 4; i < keys.length; i += 4) if (keys[i] === 3072) epsg = keys[i + 3];
  if (epsg < 32601 || epsg > 32660) throw new Error('projection');
  return { w, h, spp, data, x0, y0, sx, sy, zone: epsg - 32600 };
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
  let E = 500000, N = lat * 110900;
  for (let i = 0; i < 6; i++) {
    const g = utmToLatLng(E, N, m.zone);
    E += (lng - g.lng) * 111320 * Math.cos((lat * Math.PI) / 180);
    N += (lat - g.lat) * 110950;
  }
  return [Math.round((E - m.x0) / m.sx), Math.round((N - m.y0) / m.sy)];
}

const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const N8 = [...N4, [1, 1], [-1, -1], [1, -1], [-1, 1]];

// Connected pixels where test(i) is true, starting at i0; marks them in `mark` and returns their indexes
function flood(w, h, i0, test, mark, nb = N4) {
  const out = [i0];
  mark[i0] = 1;
  for (let k = 0; k < out.length; k++) {
    const i = out[k], x = i % w, y = (i - x) / w;
    for (const [dx, dy] of nb) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const j = ny * w + nx;
      if (!mark[j] && test(j)) { mark[j] = 1; out.push(j); }
    }
  }
  return out;
}

// Min or max over a square window, as two 1-D passes
function filter2d(src, w, h, r, max) {
  const pass = (a, horiz) => {
    const o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let m = a[y * w + x];
      for (let k = -r; k <= r; k++) {
        const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const v = a[yy * w + xx];
        if (max ? v > m : v < m) m = v;
      }
      o[y * w + x] = m;
    }
    return o;
  };
  return pass(pass(src, true), false);
}

// Distance (in pixels, 3-4 chamfer) from every pixel to the nearest marked one: two passes, so big margins cost nothing extra
function chamfer(mark, w, h) {
  const BIG = 1e9, d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mark[i] ? 0 : BIG;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (x > 0) d[i] = Math.min(d[i], d[i - 1] + 3);
    if (y > 0) {
      d[i] = Math.min(d[i], d[i - w] + 3);
      if (x > 0) d[i] = Math.min(d[i], d[i - w - 1] + 4);
      if (x < w - 1) d[i] = Math.min(d[i], d[i - w + 1] + 4);
    }
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x;
    if (x < w - 1) d[i] = Math.min(d[i], d[i + 1] + 3);
    if (y < h - 1) {
      d[i] = Math.min(d[i], d[i + w] + 3);
      if (x < w - 1) d[i] = Math.min(d[i], d[i + w + 1] + 4);
      if (x > 0) d[i] = Math.min(d[i], d[i + w - 1] + 4);
    }
  }
  for (let i = 0; i < w * h; i++) d[i] /= 3;
  return d;
}

// ----- The roof -----
export function analyze(mask, rgb, dsm, center, bounds) {
  const { w, h } = mask;
  const px = Math.abs(mask.sx);
  // Only inside the building's own box from the Solar API (plus 0.75 m): a neighbor whose roof touches this one (a plaza, a row of
  // townhomes) is one blob in the mask, and without the box the outline ran onto it
  let box = null;
  if (bounds) {
    const [[s, wst], [n, e]] = bounds;
    const a = latLngToPixel(mask, s, wst), b = latLngToPixel(mask, n, e);
    const m = Math.ceil(0.75 / px);
    box = [Math.min(a[0], b[0]) - m, Math.min(a[1], b[1]) - m, Math.max(a[0], b[0]) + m, Math.max(a[1], b[1]) + m];
  }
  const inBox = (i) => {
    if (!box) return true;
    const x = i % w, y = (i - x) / w;
    return x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3];
  };
  const on = (i) => mask.data[i] > 0 && inBox(i);
  let [cx, cy] = latLngToPixel(mask, center.latitude, center.longitude);
  cx = Math.max(0, Math.min(w - 1, cx));
  cy = Math.max(0, Math.min(h - 1, cy));
  if (!on(cy * w + cx)) {
    let best = null;
    for (let i = 0; i < w * h; i++) {
      if (!on(i)) continue;
      const x = i % w, y = (i - x) / w, d = (x - cx) ** 2 + (y - cy) ** 2;
      if (!best || d < best[1]) best = [i, d];
    }
    if (!best || best[1] > (6 / px) ** 2) throw new Error('no roof');
    cy = Math.floor(best[0] / w);
    cx = best[0] % w;
  }
  // The roof: the rooftop blob under the building's center (neighbors' roofs are separate blobs)
  const blob = new Uint8Array(w * h);
  const roofIdx = flood(w, h, cy * w + cx, on, blob);
  const toLatLng = (x, y) => utmToLatLng(mask.x0 + x * mask.sx, mask.y0 + y * mask.sy, mask.zone);

  // Outline: trace the blob's edge along pixel corners, keeping the blob on the right
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? blob[y * w + x] : 0);
  let sx0 = w, sy0 = h;
  for (const i of roofIdx) {
    const x = i % w, y = (i - x) / w;
    if (y < sy0 || (y === sy0 && x < sx0)) { sx0 = x; sy0 = y; }
  }
  const pts = [];
  let x = sx0, y = sy0, dir = 0;
  const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
  for (let guard = 0; guard < 4 * w * h; guard++) {
    pts.push([x, y]);
    x += DX[dir]; y += DY[dir];
    if (x === sx0 && y === sy0) break;
    const L = [at(x - 1, y - 1), at(x, y - 1), at(x, y), at(x - 1, y)];
    const ahead = [[L[1], L[2]], [L[2], L[3]], [L[3], L[0]], [L[0], L[1]]][dir];
    if (ahead[0]) dir = (dir + 3) % 4;
    else if (!ahead[1]) dir = (dir + 1) % 4;
  }
  const ring = simplify(pts, 0.4 / px);
  let edge = 0;
  for (let i = 0; i < ring.length; i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[(i + 1) % ring.length];
    edge += Math.hypot(bx - ax, by - ay) * px;
  }

  // The picture is cropped to the roof plus a margin
  let bx0 = w, by0 = h, bx1 = 0, by1 = 0;
  for (const i of roofIdx) {
    const xx = i % w, yy = (i - xx) / w;
    if (xx < bx0) bx0 = xx;
    if (xx > bx1) bx1 = xx;
    if (yy < by0) by0 = yy;
    if (yy > by1) by1 = yy;
  }
  // Other roofs right next to the house (owner, December 11 2026: Roofr counts detached garages, ADUs and sheds on the lot, which the
  // estimator left out): separate roof patches in Google's mask whose nearest edge is within NEAR_M of the house's roof, from 8 m² (about
  // 85 sq ft) up to 80% of the house's own footprint (a bigger one is most likely a neighbor's house), not cut off by the picture's edge.
  // At most 4, nearest first. The Instant Quote lists them for the visitor to add (they can be a neighbor's, so nothing is added by itself).
  const nearbyParts = [];
  {
    const near = chamfer(blob, w, h);
    const seen = new Uint8Array(w * h);
    const maxPx = NEAR_M / px; // chamfer gives pixels
    for (let i = 0; i < w * h; i++) {
      if (seen[i] || blob[i] || !(mask.data[i] > 0) || near[i] > maxPx) continue;
      const part = flood(w, h, i, (j) => mask.data[j] > 0 && !blob[j], seen);
      const m2 = part.length * px * px;
      if (m2 < 8) continue;
      // Bigger than 80% of the house, or cut off at the picture's edge: most likely the neighbor's, so offered only where the county's lot
      // lines can cut out the part on this property (`big`; InstantQuote's splitByLot). Back units joined to the neighbors' roofs behind
      // them are one such shape (812 N Hobart Blvd: 2,279 sq ft, 1,103 of it on the lot, owner, December 11 2026).
      const big = m2 > 0.8 * roofIdx.length * px * px;
      let gap = Infinity, edge = false, tx = w, ty = h, x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (const j of part) {
        const x = j % w, y = (j - x) / w;
        if (near[j] < gap) gap = near[j];
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) edge = true;
        if (y < ty || (y === ty && x < tx)) { tx = x; ty = y; }
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
      nearbyParts.push({ part, gap: gap * px, tx, ty, box: [x0, y0, x1, y1], big: big || edge });
    }
    nearbyParts.sort((a, b) => a.gap - b.gap).splice(6);
    for (const n of nearbyParts) {
      if (n.box[0] < bx0) bx0 = n.box[0];
      if (n.box[2] > bx1) bx1 = n.box[2];
      if (n.box[1] < by0) by0 = n.box[1];
      if (n.box[3] > by1) by1 = n.box[3];
    }
  }
  const margin = Math.round(10 / px); // room to drag the outline out, or add a detached garage or ADU, in the editor
  const crop = { x: Math.max(0, bx0 - margin), y: Math.max(0, by0 - margin) };
  crop.w = Math.min(w, bx1 + margin + 1) - crop.x;
  crop.h = Math.min(h, by1 + margin + 1) - crop.y;

  const report = {
    imagery: true,
    pixelM: px,
    footprintSqft: Math.round(roofIdx.length * px * px * SQFT),
    edgeFt: Math.round(edge * FT),
    heightFt: null,
    panels: null,
    items: [],
  };

  // Solar panels: large patches of very dark, bluish pixels inside the roof (not touching its edge, where shadows are)
  let panelMask = null;
  if (rgb && rgb.spp >= 3 && rgb.w === w && rgb.h === h) {
    const inner = new Uint8Array(w * h);
    const er = Math.round(0.5 / px);
    const blobF = Float32Array.from(blob);
    const eroded = filter2d(blobF, w, h, er, false);
    for (const i of roofIdx) if (eroded[i] > 0) inner[i] = 1;
    const dark = new Uint8Array(w * h);
    for (const i of roofIdx) {
      if (!inner[i]) continue;
      const r = rgb.data[i * 3], g = rgb.data[i * 3 + 1], b = rgb.data[i * 3 + 2];
      if (0.299 * r + 0.587 * g + 0.114 * b < 60 && b >= r - 4) dark[i] = 1;
    }
    // Join the cells of a panel array (gaps between modules), then keep big patches
    const joined = filter2d(filter2d(Float32Array.from(dark), w, h, Math.round(0.25 / px), true), w, h, Math.round(0.25 / px), false);
    const seen = new Uint8Array(w * h);
    panelMask = new Uint8Array(w * h);
    let area = 0;
    for (const i of roofIdx) {
      if (seen[i] || !(joined[i] > 0) || !inner[i]) continue;
      const part = flood(w, h, i, (j) => joined[j] > 0 && inner[j] === 1, seen);
      if (part.length * px * px >= 2.5) {
        area += part.length;
        for (const j of part) panelMask[j] = 1;
      }
    }
    if (area) report.panels = { sqft: Math.round(area * px * px * SQFT) };
  }

  // Heights: the roof's top above the ground around it, and things that stick up out of the roof
  let groundZ = null, dist = null, treeFull = null;
  const rgb3 = rgb && rgb.spp >= 3 && rgb.w === w && rgb.h === h ? rgb : null;
  if (dsm && dsm.w === w && dsm.h === h) {
    const z = dsm.data;
    const roofZ = roofIdx.map((i) => z[i]).filter(Number.isFinite).sort((a, b) => a - b);
    // Ground: the lower values in a ring 1.5 to 5 m outside the roof (lawns, driveways; trees and other roofs are higher)
    dist = chamfer(blob, w, h); // pixels to the nearest roof pixel
    const ring2 = [];
    for (let i = 0; i < w * h; i++) {
      const d = dist[i] * px;
      if (d > 1.5 && d < 5 && !on(i) && Number.isFinite(z[i])) ring2.push(z[i]);
    }
    ring2.sort((a, b) => a - b);
    if (roofZ.length && ring2.length > 50) {
      const top = roofZ[Math.floor(roofZ.length * 0.98)];
      const ground = ring2[Math.floor(ring2.length * 0.2)];
      groundZ = ground;
      const hgt = top - ground;
      if (hgt > 2 && hgt < 60) report.heightFt = Math.round(hgt * FT);
    }
    // Raised items: higher than the roof surface around them (a morphological "top hat") by 40 cm or more, compact (not a ridge line),
    // between about 2 and 43 sq ft, no more than 2.4 m up, and at least 60 cm in from the roof edge
    const r = Math.max(2, Math.round(0.9 / px));
    const zz = Float32Array.from(z, (v) => (Number.isFinite(v) ? v : 0));
    const opened = filter2d(filter2d(zz, w, h, r, false), w, h, r, true);
    // Only inside the roof by 60 cm or more: branches hanging over the edge and walls beside it show up there as "bumps"
    const fromEdge = chamfer(Uint8Array.from(blob, (b) => (b ? 0 : 1)), w, h);
    const up = new Uint8Array(w * h);
    for (const i of roofIdx) if (zz[i] - opened[i] > 0.4 && fromEdge[i] * px >= 0.6 && !(panelMask && panelMask[i])) up[i] = 1;
    const seen = new Uint8Array(w * h);
    for (const i of roofIdx) {
      if (!up[i] || seen[i]) continue;
      const part = flood(w, h, i, (j) => up[j] === 1, seen, N8);
      const m2 = part.length * px * px;
      if (m2 < 0.18 || m2 > 4) continue;
      let ix0 = w, iy0 = h, ix1 = 0, iy1 = 0, rise = 0, sumx = 0, sumy = 0;
      for (const j of part) {
        const xx = j % w, yy = (j - xx) / w;
        ix0 = Math.min(ix0, xx); ix1 = Math.max(ix1, xx); iy0 = Math.min(iy0, yy); iy1 = Math.max(iy1, yy);
        sumx += xx; sumy += yy;
        rise = Math.max(rise, zz[j] - opened[j]);
      }
      const bw = (ix1 - ix0 + 1) * px, bh = (iy1 - iy0 + 1) * px;
      const fill = m2 / (bw * bh);
      if (Math.max(bw, bh) / Math.min(bw, bh) > 2.6 || fill < 0.4) continue; // long and thin: a ridge or a hip, not an item
      if (rise > 2.4) continue; // more than about 8 ft above the roof: a tree or a wall, not something on the roof
      report.items.push({
        x: sumx / part.length - crop.x,
        y: sumy / part.length - crop.y,
        sizeFt: [Math.max(1, Math.round(bw * FT)), Math.max(1, Math.round(bh * FT))].sort((a, b) => b - a),
        riseFt: Math.max(1, Math.round(rise * FT)),
        kind: m2 >= 1.2 ? 'large' : 'small', // large: chimney, AC unit, skylight; small: vent, pipe, small curb
      });
    }
    report.items.sort((a, b) => a.y - b.y || a.x - b.x);
    report.items = report.items.slice(0, 24);

    // Possible low spots on flat parts (owner, December 8 2026, after Nearmap's ponding layer): places on a flat part of the roof that sit 5 to
    // 40 cm below the roof around them (a morphological closing, 1 m), at least 2 m in from the edge (a parapet would make the strip beside it
    // look low), away from raised items and at least 1 m² in size. Water may stand there after rain; the height model is a few centimeters off
    // up and down, so they are shown as "possible" and checked on site.
    const rc = Math.max(2, Math.round(1 / px));
    const closed = filter2d(filter2d(zz, w, h, rc, true), w, h, rc, false);
    const nearItem = filter2d(Float32Array.from(up), w, h, Math.round(1 / px), true);
    const k = Math.max(1, Math.round(0.5 / px));
    const low = new Uint8Array(w * h), depth = new Float32Array(w * h);
    for (const i of roofIdx) {
      if (fromEdge[i] * px < 2 || nearItem[i] > 0) continue;
      const xx = i % w, yy = (i - xx) / w;
      if (xx < k || yy < k || xx >= w - k || yy >= h - k) continue;
      // Flatness from the closed surface (the low spot itself filled in), so the sides of a dip don't count as a slope
      const gx = (closed[i + k] - closed[i - k]) / (2 * k * px), gy = (closed[i + k * w] - closed[i - k * w]) / (2 * k * px);
      if (Math.hypot(gx, gy) > 0.07) continue; // not flat (more than about 1/12)
      const d = closed[i] - zz[i];
      if (d > 0.05 && d < 0.4) { low[i] = 1; depth[i] = d; }
    }
    const seenLow = new Uint8Array(w * h);
    report.lowSpots = [];
    for (const i of roofIdx) {
      if (!low[i] || seenLow[i]) continue;
      const part = flood(w, h, i, (j) => low[j] === 1, seenLow, N8);
      if (part.length * px * px < 1) continue;
      let sx = 0, sy = 0, dmax = 0;
      for (const j of part) { const xx = j % w; sx += xx; sy += (j - xx) / w; dmax = Math.max(dmax, depth[j]); }
      report.lowSpots.push({ x: sx / part.length - crop.x, y: sy / part.length - crop.y, sqft: Math.round(part.length * px * px * SQFT), depthIn: Math.round(dmax * 39.37) });
    }
    report.lowSpots.sort((a, b) => b.sqft - a.sqft);
    report.lowSpots = report.lowSpots.slice(0, 8);
  }

  // Trees over or against the roof (owner, December 8 2026, after Nearmap's vegetation layer): green pixels on the roof or within 1.5 m of
  // it that stand at least 1.5 m above the ground (a lawn is green too, but low). Branches over a roof drop leaves, hold moisture and wear
  // the roofing, so the report gives the area over the roof and the area touching its edge.
  if (rgb3 && dist && groundZ != null) {
    const z = dsm.data;
    const ringMask = polyMask(ring, w, h);
    treeFull = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      if (dist[i] * px > 1.5 || (panelMask && panelMask[i])) continue;
      const r = rgb3.data[i * 3], g = rgb3.data[i * 3 + 1], b = rgb3.data[i * 3 + 2];
      if (2 * g - r - b > 14 && g > r && g >= b && r + g + b > 60 && Number.isFinite(z[i]) && z[i] - groundZ > 1.5) treeFull[i] = 1;
    }
    // Leave out specks under half a square meter
    const seenT = new Uint8Array(w * h);
    let over = 0, near = 0;
    for (let i = 0; i < w * h; i++) {
      if (!treeFull[i] || seenT[i]) continue;
      const part = flood(w, h, i, (j) => treeFull[j] === 1, seenT, N8);
      if (part.length * px * px < 0.5) { for (const j of part) treeFull[j] = 0; continue; }
      for (const j of part) (blob[j] || ringMask[j] ? over++ : near++);
    }
    if ((over + near) * px * px * SQFT >= 5) report.trees = { overSqft: Math.round(over * px * px * SQFT), nearSqft: Math.round(near * px * px * SQFT) };
    // A branch over the roof stands up out of it like a raised item: those are trees, not items
    report.items = report.items.filter((it) => !treeFull[Math.round(it.y + crop.y) * w + Math.round(it.x + crop.x)]);
  }

  // Colors on the roof (owner, December 8 2026, after Nearmap's roof material layer): the share of the roof in clay-tile reds and oranges,
  // in white or light gray (often a flat cap sheet, TPO or a light shingle) and in grays, browns and blacks (shingles, concrete tile, a dark
  // flat roof). Solar panels and trees are left out. The app turns it into a "likely material" with the pitch, to be checked on site.
  if (rgb3) {
    let tile = 0, light = 0, other = 0;
    for (const i of roofIdx) {
      if ((panelMask && panelMask[i]) || (treeFull && treeFull[i])) continue;
      const r = rgb3.data[i * 3], g = rgb3.data[i * 3 + 1], b = rgb3.data[i * 3 + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0, lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (r > g * 1.12 && r > b * 1.3 && sat > 0.22 && lum > 50 && lum < 225) tile++;
      else if (lum > 170 && sat < 0.2) light++;
      else other++;
    }
    const n = tile + light + other;
    if (n > 100) report.colors = { tile: tile / n, light: light / n, other: other / n };
  }

  // The roof's edges (eaves, rakes, flat roof edges, parapet walls with their height, wall flashing) along the outline, from the height
  // model (lib/roofEdges.js). edgeCtx keeps what's needed to redo them for an outline fixed by hand.
  let edgeCtx = null, lines = null;
  if (dsm && dsm.w === w && dsm.h === h) {
    edgeCtx = { w, h, px, z: dsm.data, rgb: rgb && rgb.spp >= 3 && rgb.w === w && rgb.h === h ? rgb : null };
    lines = classifyEdges(edgeCtx, [{ pts: ring }]);
    report.edges = edgeTotals(lines);
    report.parapet = parapetSummary(lines);
  }

  // The picture for the report and the color preview (RGBA), with the roof marked in `roof` (1 = roof, 2 = solar panel)
  let picture = null;
  if (rgb && rgb.spp >= 3 && rgb.w === w && rgb.h === h) {
    const { x: ox, y: oy, w: cw, h: ch } = crop;
    const pixels = new Uint8ClampedArray(cw * ch * 4);
    const roof = new Uint8Array(cw * ch);
    for (let yy = 0; yy < ch; yy++) for (let xx = 0; xx < cw; xx++) {
      const s = (yy + oy) * w + xx + ox, d = yy * cw + xx;
      pixels[d * 4] = rgb.data[s * 3];
      pixels[d * 4 + 1] = rgb.data[s * 3 + 1];
      pixels[d * 4 + 2] = rgb.data[s * 3 + 2];
      pixels[d * 4 + 3] = 255;
      if (blob[s]) roof[d] = panelMask && panelMask[s] ? 2 : 1;
    }
    const outlinePx = ring.map(([rx, ry]) => [rx - ox, ry - oy]);
    // geo: how a picture pixel maps back to the map, for the outline editor
    const geo = { x0: mask.x0 + ox * mask.sx, y0: mask.y0 + oy * mask.sy, sx: mask.sx, sy: mask.sy, zone: mask.zone };
    picture = { w: cw, h: ch, pixels, roof, outline: outlinePx, pixelM: px, geo, groundZ };
    if (treeFull) {
      picture.trees = new Uint8Array(cw * ch);
      for (let yy = 0; yy < ch; yy++) for (let xx = 0; xx < cw; xx++) picture.trees[yy * cw + xx] = treeFull[(yy + oy) * w + xx + ox];
    }
    picture.panelRings = panelRings(picture);
    // The roofs next to the house (see nearbyParts above), as outlines on the picture: { pts, sqft (from above), gapM }
    picture.nearby = nearbyParts.map((n) => {
      const inPart = new Uint8Array(w * h);
      for (const j of n.part) inPart[j] = 1;
      const pts = simplify(traceRing((j) => inPart[j] === 1, w, h, n.tx, n.ty), 0.4 / px).map(([x, y]) => [x - ox, y - oy]);
      return { pts, sqft: Math.round(n.part.length * px * px * SQFT), gapM: Math.round(n.gap * 10) / 10, big: n.big };
    }).filter((n) => n.pts.length >= 3);
    if (lines) picture.lines = shiftLines(lines, -ox, -oy);
  }

  // edgeCtx: what lib/roofEdges.js needs to redo the outline's edges when the visitor fixes the outline by hand
  if (edgeCtx) edgeCtx.crop = crop;
  return { outline: ring.map(([rx, ry]) => toLatLng(rx, ry)), report, picture, edgeCtx };
}

// The outline of the region of `inside` cells (a w x h grid) that holds (x0, y0), traced along pixel corners, keeping the region on the
// right; (x0, y0) must be its top-left cell (topmost row, then leftmost)
export function traceRing(inside, w, h, x0, y0) {
  const at = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? inside(y * w + x) : false);
  const pts = [];
  let x = x0, y = y0, dir = 0;
  const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];
  for (let guard = 0; guard < 4 * w * h; guard++) {
    pts.push([x, y]);
    x += DX[dir]; y += DY[dir];
    if (x === x0 && y === y0) break;
    const L = [at(x - 1, y - 1), at(x, y - 1), at(x, y), at(x - 1, y)];
    const ahead = [[L[1], L[2]], [L[2], L[3]], [L[3], L[0]], [L[0], L[1]]][dir];
    if (ahead[0]) dir = (dir + 3) % 4;
    else if (!ahead[1]) dir = (dir + 1) % 4;
  }
  return pts;
}

// The solar panel arrays found on the picture (roof value 2), each as an outline cut down to its corners (about 0.5 m), to start the
// solar panel areas in the outline editor
export function panelRings(pic) {
  const { w, h, roof, pixelM } = pic;
  const seen = new Uint8Array(w * h), out = [];
  for (let i = 0; i < w * h; i++) {
    if (roof[i] !== 2 || seen[i]) continue;
    const part = flood(w, h, i, (j) => roof[j] === 2, seen);
    if (part.length * pixelM * pixelM < 2.5) continue;
    const inPart = new Uint8Array(w * h);
    let tx = w, ty = h;
    for (const j of part) {
      inPart[j] = 1;
      const x = j % w, y = (j - x) / w;
      if (y < ty || (y === ty && x < tx)) { tx = x; ty = y; }
    }
    const ring = simplify(traceRing((j) => inPart[j] === 1, w, h, tx, ty), 0.5 / pixelM);
    if (ring.length >= 3) out.push(ring);
  }
  return out.slice(0, 12);
}

export function simplify(pts, tol) {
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

// The roof picture in a new shingle color (null hex: as it is), as a canvas. Each roof pixel keeps its brightness relative to the roof's
// average, scaled onto the color, so ridges, valleys and shadows stay (the same idea as components/roofColors/recolor.js). Solar panels
// are left as they are.
export function paintPicture(pic, hex) {
  const canvas = document.createElement('canvas');
  canvas.width = pic.w;
  canvas.height = pic.h;
  const ctx = canvas.getContext('2d');
  const out = new ImageData(new Uint8ClampedArray(pic.pixels), pic.w, pic.h);
  if (hex) {
    const t = [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    const d = out.data;
    pic.mean ??= (() => {
      let s = 0, n = 0;
      for (let i = 0; i < pic.roof.length; i++) if (pic.roof[i] === 1) { s += 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]; n++; }
      return s / Math.max(n, 1) || 1;
    })();
    for (let i = 0; i < pic.roof.length; i++) {
      if (pic.roof[i] !== 1) continue;
      const k = i * 4;
      const lum = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
      const shade = Math.min(1.6, Math.max(0.35, 1 + 1.1 * (lum / pic.mean - 1)));
      d[k] = t[0] * shade; d[k + 1] = t[1] * shade; d[k + 2] = t[2] * shade;
    }
  }
  ctx.putImageData(out, 0, 0);
  return canvas;
}

// ----- Outline editor helpers -----
export const pictureToLatLng = (pic, [x, y]) => utmToLatLng(pic.geo.x0 + x * pic.geo.sx, pic.geo.y0 + y * pic.geo.sy, pic.geo.zone);

// Area (in picture pixels) and perimeter (pixels) of a closed outline
export function ringArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}
export function ringLength(pts) {
  let l = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    l += Math.hypot(x2 - x1, y2 - y1);
  }
  return l;
}
