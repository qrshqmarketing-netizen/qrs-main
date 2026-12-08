// Measuring on the roof picture, Nearmap-style (owner, December 8 2026): lines, areas, heights and pitch read from Google's height model
// (the Solar API's DSM, lib/roofImagery.js). Everything works in picture pixels (the cropped top-down picture the editor shows); `ctx` is
// the edge context roofImagery returns (the full height grid, its pixel size and the crop), and `pic` the picture (pixelM, groundZ).
// The numbers are estimates from imagery: the height model is about 10 cm a pixel for a house and a few centimeters off up and down.

export const FT = 3.28084;
export const SQFT = 10.7639;

// Height (meters above sea level) at a picture point: the average of the finite heights within about 15 cm, so one noisy pixel doesn't
// throw a reading. null where there is no height.
export function zAt(ctx, pic, x, y) {
  if (!ctx?.z) return null;
  const r = Math.max(1, Math.round(0.15 / ctx.px));
  const gx = Math.round(x + ctx.crop.x), gy = Math.round(y + ctx.crop.y);
  let s = 0, n = 0;
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    const xx = gx + dx, yy = gy + dy;
    if (xx < 0 || yy < 0 || xx >= ctx.w || yy >= ctx.h) continue;
    const v = ctx.z[yy * ctx.w + xx];
    if (Number.isFinite(v)) { s += v; n++; }
  }
  return n ? s / n : null;
}

const pitchOf = (rise, run) => (run > 0.05 ? (Math.abs(rise) / run) * 12 : null);
export const pitchText = (p) => (p == null ? '–' : p < 0.6 ? 'Flat' : `${p < 10 ? p.toFixed(1).replace(/\.0$/, '') : Math.round(p)}/12`);

// A straight line between two points: its length seen from above, the height difference and its length along the slope
export function measureLine(ctx, pic, a, b) {
  const run = Math.hypot(b[0] - a[0], b[1] - a[1]) * pic.pixelM;
  const za = zAt(ctx, pic, a[0], a[1]), zb = zAt(ctx, pic, b[0], b[1]);
  const rise = za != null && zb != null ? zb - za : null;
  return {
    planFt: run * FT,
    riseFt: rise == null ? null : rise * FT,
    slopeFt: rise == null ? null : Math.hypot(run, rise) * FT,
    pitch: rise == null ? null : pitchOf(rise, run),
  };
}

// One point: height above the ground around the building (picture.groundZ), and above sea level
export function measureHeight(ctx, pic, p) {
  const z = zAt(ctx, pic, p[0], p[1]);
  if (z == null) return { aboveGroundFt: null };
  return { aboveGroundFt: pic.groundZ != null ? (z - pic.groundZ) * FT : null, elevationFt: z * FT };
}

// Cells of a w x h grid inside a polygon (even-odd, sampled at cell centers), as a Uint8Array
export function polyMask(pts, w, h) {
  const out = new Uint8Array(w * h);
  if (!pts || pts.length < 3) return out;
  const ys = pts.map((p) => p[1]);
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(h - 1, Math.ceil(Math.max(...ys)));
  for (let y = y0; y <= y1; y++) {
    const cy = y + 0.5, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xs.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const from = Math.max(0, Math.ceil(xs[k] - 0.5)), to = Math.min(w - 1, Math.floor(xs[k + 1] - 0.5));
      for (let x = from; x <= to; x++) out[y * w + x] = 1;
    }
  }
  return out;
}

// An area: seen from above, and along the roof's surface (each cell tilted by the height model's slope there, 0.5 m across), with the
// typical pitch inside it
export function measureArea(ctx, pic, pts) {
  const { w, h, pixelM } = pic;
  const inside = polyMask(pts, w, h);
  let cells = 0, surface = 0;
  const slopes = [];
  const k = Math.max(1, Math.round(0.25 / pixelM));
  const at = (x, y) => {
    const gx = x + ctx.crop.x, gy = y + ctx.crop.y;
    if (gx < 0 || gy < 0 || gx >= ctx.w || gy >= ctx.h) return NaN;
    return ctx.z[gy * ctx.w + gx];
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inside[y * w + x]) continue;
    cells++;
    let s = 0;
    if (ctx?.z) {
      // The slope from the cells on either side, using only cells inside the area (at its edge, one side and the cell itself), so the drop
      // off the roof edge isn't counted
      const d = (dx, dy) => {
        const inA = (xx, yy) => xx >= 0 && yy >= 0 && xx < w && yy < h && inside[yy * w + xx];
        const a = inA(x - dx, y - dy) ? at(x - dx, y - dy) : at(x, y), b = inA(x + dx, y + dy) ? at(x + dx, y + dy) : at(x, y);
        const span = (inA(x - dx, y - dy) ? k : 0) + (inA(x + dx, y + dy) ? k : 0);
        return span ? (b - a) / (span * pixelM) : 0;
      };
      const gx = d(k, 0), gy = d(0, k);
      if (Number.isFinite(gx) && Number.isFinite(gy)) s = Math.min(1.5, Math.hypot(gx, gy)); // steeper than 18/12 is a wall, a chimney side or a tree
    }
    surface += Math.sqrt(1 + s * s);
    if (cells % 3 === 0) slopes.push(s);
  }
  slopes.sort((p, q) => p - q);
  const median = slopes.length ? slopes[Math.floor(slopes.length / 2)] : 0;
  const cell = pixelM * pixelM * SQFT;
  return { planSqft: cells * cell, surfaceSqft: ctx?.z ? surface * cell : null, pitch: ctx?.z ? median * 12 : null };
}

// A measurement's result from its tool and points (recomputed on load, so saved measurements only keep the points)
export function measure(ctx, pic, m) {
  if (m.tool === 'line') return m.pts.length >= 2 ? measureLine(ctx, pic, m.pts[0], m.pts[1]) : null;
  if (m.tool === 'pitch') return m.pts.length >= 2 ? measureLine(ctx, pic, m.pts[0], m.pts[1]) : null;
  if (m.tool === 'height') return m.pts.length ? measureHeight(ctx, pic, m.pts[0]) : null;
  if (m.tool === 'area') return m.pts.length >= 3 ? measureArea(ctx, pic, m.pts) : null;
  return null;
}

const ft = (n) => (n == null ? '–' : `${n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString('en-US')} ft`);
const sf = (n) => (n == null ? '–' : `${Math.round(n).toLocaleString('en-US')} sq ft`);

// One line of text for a measurement (the list, the labels on the picture and the printed report)
export function measureText(m, r = m.result) {
  if (!r) return '';
  if (m.tool === 'line') return `${ft(r.planFt)} from above` + (r.slopeFt != null && Math.abs(r.riseFt) >= 0.3 ? ` · ${ft(r.slopeFt)} along the slope · ${ft(Math.abs(r.riseFt))} rise` : '');
  if (m.tool === 'pitch') return `${pitchText(r.pitch)}` + (r.riseFt != null ? ` (${ft(Math.abs(r.riseFt))} rise over ${ft(r.planFt)})` : '');
  if (m.tool === 'height') return r.aboveGroundFt != null ? `${ft(Math.max(0, r.aboveGroundFt))} above the ground` : 'No height here';
  if (m.tool === 'area') return `${sf(r.planSqft)} from above` + (r.surfaceSqft != null ? ` · ${sf(r.surfaceSqft)} along the roof · ${pitchText(r.pitch)}` : '');
  return '';
}
export const measureShort = (m, r = m.result) => {
  if (!r) return '';
  if (m.tool === 'line') return ft(r.slopeFt != null && Math.abs(r.riseFt) >= 0.3 ? r.slopeFt : r.planFt);
  if (m.tool === 'pitch') return pitchText(r.pitch);
  if (m.tool === 'height') return r.aboveGroundFt != null ? ft(Math.max(0, r.aboveGroundFt)) : '–';
  if (m.tool === 'area') return sf(r.surfaceSqft ?? r.planSqft);
  return '';
};
export const TOOLS = [
  ['line', 'Distance', 'Tap two points: length from above and along the slope'],
  ['area', 'Area', 'Tap the corners, then Finish (or tap the first corner): area from above and along the roof'],
  ['height', 'Height', 'Tap a point: its height above the ground'],
  ['pitch', 'Pitch', 'Tap two points up the slope: the pitch between them'],
];
