// Instant Quote: the roof's edges, read from Google's height model (the Solar API "dsm" layer) along the roof outline (owner, December 8
// 2026, after a Roofr report he liked). Each stretch of the outline is an eave (the roof rises from it), a rake (the roof rises along it), a
// flat roof's open edge, a parapet wall (a raised rim around a flat roof, with its height above the roof), or wall flashing (the roof runs
// into a higher wall just outside). Lengths are along the roof, so a rake is longer than it looks from above.
//
// Only the outline is read: ridges, hips and valleys inside the roof were tried from the same height model and came out wrong too often
// (a Roofr report of 3237 Benda St measured 79 ft of valleys; the height model gave 32), so the report leaves them to the site visit.
// Everything here is an estimate from imagery; the app says so. Browser and Node alike: no DOM.

const FT = 3.28084;

export const EDGE_TYPES = [
  // key, label, color (as on a Roofr report where the type is the same, so a roofer reads it the same way)
  ['eave', 'Eaves', '#3fa34d'],
  ['rake', 'Rakes', '#e3b506'],
  ['edge', 'Flat roof edges', '#2f8fd8'],
  ['parapet', 'Parapet walls', '#f29b0c'],
  ['wall', 'Wall flashing', '#1aa6c9'],
  ['unknown', 'Unspecified', '#9aa8b5'],
];
export const EDGE_COLOR = Object.fromEntries(EDGE_TYPES.map(([k, , c]) => [k, c]));

const FLAT = 0.2; // rise per run under about 2.4/12: flat (flat roofs have drainage slopes, and the height model is noisy)
const PARAPET = 0.22; // a rim at least 22 cm above the roof beside it

// ctx: { w, h, px, z (height model, meters), rgb (aerial photo, to tell a tree from a wall) } on the height model's grid.
// rings: closed outlines in that grid's pixels, each { pts, hole } (hole: the roof is outside it, as around a courtyard cut-out).
export function classifyEdges(ctx, rings) {
  const { w, h, px, z, rgb } = ctx;
  const height = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    if (xi < 0 || yi < 0 || xi >= w || yi >= h) return NaN;
    return z[yi * w + xi];
  };
  // Height near a point: the median of a 3 x 3 window, so one noisy pixel doesn't decide
  const near = (x, y) => {
    const v = [];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const s = height(x + dx, y + dy);
      if (Number.isFinite(s)) v.push(s);
    }
    return v.length ? v.sort((p, q) => p - q)[v.length >> 1] : NaN;
  };
  const green = (x, y) => {
    if (!rgb) return false;
    const xi = Math.floor(x), yi = Math.floor(y);
    if (xi < 0 || yi < 0 || xi >= w || yi >= h) return false;
    const i = (yi * w + xi) * 3, r = rgb.data[i], g = rgb.data[i + 1], b = rgb.data[i + 2];
    return g > r + 6 && g > b + 6; // a tree beside the edge, not a wall
  };
  const med = (arr) => (arr.length ? [...arr].sort((p, q) => p - q)[arr.length >> 1] : NaN);
  const lines = [];
  for (const { pts, hole } of rings) {
    if (!pts || pts.length < 3) continue;
    // In image coordinates (y down) a positive signed area runs clockwise on screen, with the inside on the right of each edge
    let area2 = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
      area2 += x1 * y2 - x2 * y1;
    }
    const inSign = (area2 > 0 ? 1 : -1) * (hole ? -1 : 1);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (!(len > 0)) { lines.push({ type: 'unknown', a, b, ft: 0, planFt: 0, rimFt: 0, along: 0 }); continue; }
      const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
      const n = [-u[1] * inSign, u[0] * inSign]; // toward the roof
      const at = (x, y, d) => [x + (n[0] * d) / px, y + (n[1] * d) / px];
      const k = Math.max(3, Math.ceil((len * px) / 0.3));
      const rims = [], ins = [], alongs = [], outs = [];
      let greens = 0, tN = 0;
      for (let s = 0; s < k; s++) {
        const t = (s + 0.5) / k, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
        const z1 = near(...at(x, y, 1)), z2 = near(...at(x, y, 2.2));
        if (!Number.isFinite(z1) || !Number.isFinite(z2)) continue;
        ins.push((z2 - z1) / 1.2); // rise per meter going into the roof
        alongs.push([t * len * px, z1]);
        // Raised rim: the highest point from 20 cm outside to 60 cm inside, above the roof 1 m in
        let rim = -Infinity;
        for (let d = -0.2; d <= 0.6; d += px) {
          const v = height(...at(x, y, d));
          if (Number.isFinite(v)) rim = Math.max(rim, v);
        }
        if (Number.isFinite(rim)) rims.push(rim - z1);
        // Outside: 60 cm to 1.2 m out, how much higher than the roof at its edge (a wall rising beside it)
        let out = -Infinity;
        for (let d = 0.6; d <= 1.2; d += px * 2) {
          const [ox, oy] = at(x, y, -d);
          const v = height(ox, oy);
          if (Number.isFinite(v)) out = Math.max(out, v);
          if (green(ox, oy)) greens++;
          tN++;
        }
        const zEdge = near(...at(x, y, 0.3));
        if (Number.isFinite(out) && Number.isFinite(zEdge)) outs.push(out - zEdge);
      }
      // Rise per meter along the edge, from straight-line fits over about 1.5 m at a time (a gable's rake rises to the peak and falls again,
      // so one fit over the whole edge would see none; single steps are too noisy), and the length along the roof surface
      const fit = (arr) => {
        let sx = 0, sy = 0, sxx = 0, sxy = 0;
        for (const [p, q] of arr) { sx += p; sy += q; sxx += p * p; sxy += p * q; }
        const m = arr.length, den = m * sxx - sx * sx;
        return den > 1e-9 ? (m * sxy - sx * sy) / den : 0;
      };
      const span = Math.max(4, Math.round(1.5 / 0.3));
      const fits = [];
      if (alongs.length >= span) for (let s = 0; s + span <= alongs.length; s++) fits.push(Math.abs(fit(alongs.slice(s, s + span))));
      else if (alongs.length >= 3) fits.push(Math.abs(fit(alongs)));
      const gAlong = fits.length ? med(fits) : 0;
      const gIn = med(ins), rim = med(rims), out = med(outs);
      const treey = tN > 0 && greens > tN * 0.4;
      const wallBeside = out > 0.9 && !treey;
      let type = 'unknown', ft = len * px * FT, rimFt = 0;
      if (ins.length) {
        const slope = Math.hypot(gIn, gAlong);
        if (slope < FLAT) {
          if (rim > PARAPET && rim < 2.5) { type = 'parapet'; rimFt = rim * FT; }
          else type = out > 1 && !treey ? 'wall' : 'edge';
        } else if (gAlong > Math.abs(gIn)) {
          type = wallBeside ? 'wall' : 'rake';
          // Along the slope: the sampled run, scaled up to the whole edge
          ft = len * px * Math.sqrt(1 + gAlong * gAlong) * FT;
        } else if (gIn > 0) type = 'eave'; // the roof rises away from this edge
        else type = wallBeside ? 'wall' : 'unknown'; // the roof falls toward the inside: the top of a slope
      }
      lines.push({ type, a, b, ft, planFt: len * px * FT, rimFt, along: gAlong });
    }
  }
  return lines;
}

// The edge types a person set by hand (in the outline editor), applied to the measured lines of the outline (same order): { type, h }
// where h is a parapet's height in feet typed in by hand. A rake's length follows the measured slope along it, or the roof's main pitch
// (rise per 12) when the imagery saw none.
export function applyEdgeEdits(lines, edits, rise = 0) {
  if (!edits?.length) return lines;
  return lines.map((l, i) => {
    const e = edits[i];
    if (!e?.type || e.type === l.type && e.h == null) return l;
    const g = l.along > FLAT ? l.along : rise / 12;
    const ft = e.type === 'rake' ? l.planFt * Math.sqrt(1 + g * g) : l.planFt;
    const rimFt = e.type === 'parapet' ? (Number(e.h) > 0 ? Number(e.h) : l.type === 'parapet' ? l.rimFt : 0) : 0;
    return { ...l, type: e.type, ft, rimFt, byHand: true };
  });
}

// Totals by type, in feet
export function edgeTotals(lines) {
  const t = Object.fromEntries(EDGE_TYPES.map(([k]) => [k, 0]));
  for (const l of lines || []) t[l.type] += l.ft;
  return t;
}

// The parapet walls: total length and heights (length-weighted average, lowest, highest), in feet; null when there are none
// A parapet wall adds roofing: the membrane runs up its inside face and over the top under the coping. Its area is counted as
// length x (height + PARAPET_TOP_FT); runs with no height known are left out (and counted in unknownFt).
export const PARAPET_TOP_FT = 1;

export function parapetSummary(lines) {
  const ps = (lines || []).filter((l) => l.type === 'parapet');
  const ft = ps.reduce((t, l) => t + l.ft, 0);
  if (!ft) return null;
  // Heights only where one is known (measured, or typed in by hand)
  const known = ps.filter((l) => l.rimFt > 0);
  const kft = known.reduce((t, l) => t + l.ft, 0);
  const hs = known.map((l) => l.rimFt).sort((a, b) => a - b);
  return {
    ft,
    runs: ps.length,
    avgFt: kft ? known.reduce((t, l) => t + l.ft * l.rimFt, 0) / kft : null,
    minFt: hs.length ? hs[0] : null,
    maxFt: hs.length ? hs[hs.length - 1] : null,
    unknownFt: ft - kft,
    wallSqft: known.reduce((t, l) => t + l.ft * (l.rimFt + PARAPET_TOP_FT), 0),
  };
}

// 160.33 → "160 ft 4 in"
export const ftIn = (ft) => {
  let f = Math.floor(ft), i = Math.round((ft - f) * 12);
  if (i === 12) { f += 1; i = 0; }
  return `${f} ft ${i} in`;
};

// The lines moved by an offset (the picture is a crop of the height model's grid)
export const shiftLines = (lines, dx, dy) => (lines || []).map((l) => ({ ...l, a: [l.a[0] + dx, l.a[1] + dy], b: [l.b[0] + dx, l.b[1] + dy] }));

export const WASTE_STEPS = [0, 0.1, 0.12, 0.15, 0.17, 0.2, 0.22];

// A solar panel's footprint, for a rough count: a common residential module is about 65 x 39 in (17.6 sq ft); with gaps, about 19 sq ft
export const SQFT_PER_PANEL = 19;

// Solar panel areas marked on the picture (rings in picture pixels): area along the roof (the plan area tilted by the main pitch) and a
// rough panel count, each and in all
export function solarSummary(rings, pixelM, rise = 0) {
  if (!rings?.length) return null;
  const tilt = Math.sqrt(1 + (rise / 12) ** 2);
  const areas = rings.map((pts) => {
    let a = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
      a += x1 * y2 - x2 * y1;
    }
    const sqft = (Math.abs(a) / 2) * pixelM * pixelM * 10.7639 * tilt;
    return { sqft, panels: Math.max(1, Math.round(sqft / SQFT_PER_PANEL)) };
  });
  const sqft = areas.reduce((t, x) => t + x.sqft, 0);
  return { areas, sqft, panels: areas.reduce((t, x) => t + x.panels, 0) };
}

// Quantities for an asphalt shingle roof that need only the roof's area and its edge (no brand: plain units a roofer orders by). Hip and
// ridge cap, valley metal and ice and water membrane need the ridges, hips and valleys, which are measured on site.
export function shingleMaterials(pitchedSqft, t, waste) {
  const k = 1 + waste;
  const edge = t.eave + t.rake; // starter and drip edge run along the eaves and rakes
  return [
    ['Shingles', 'bundles (3 per square)', Math.ceil((pitchedSqft * k * 3) / 100)],
    ['Synthetic underlayment', 'rolls (10 squares each)', Math.ceil((pitchedSqft * k) / 1000)],
    ['Starter strip (eaves and rakes)', 'bundles (about 100 ft each)', Math.ceil((edge * k) / 100)],
    ['Drip edge (eaves and rakes)', '10 ft pieces', Math.ceil((edge * k) / 10)],
  ];
}
