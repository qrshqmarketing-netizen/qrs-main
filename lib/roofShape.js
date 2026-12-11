// The roof as it is worked on: what Google's imagery says (lib/roofImagery.js) with the hand edits laid over it (OutlineEditor: the outline,
// cut-outs, material sections, other buildings, solar areas, edge types, measurements). Shared by the Instant Quote (components/widgets/
// InstantQuote.jsx) and the team's measuring workspace (components/admin/RoofWorkspace.jsx), so both show the same numbers.
// `edit` is in picture pixels: { pts, holes, sections: [{ pts, material }], extras: [{ pts, material }], main, solar: [pts], edges, measures }.

import { latLngToPixel, pictureToLatLng, ringArea, ringLength } from './roofImagery';
import { applyEdgeEdits, classifyEdges, edgeTotals, parapetSummary, solarSummary } from './roofEdges';
import { measure } from './roofMeasure';

const NONE = [];

// Google's roof sections on the picture (their boxes, lib/roof3d.js roofPlanes), with their pitch, for the editor's "roof sections" layer
export function facetsOnPicture(roof, pic) {
  if (!roof?.planes?.length || !pic?.geo) return [];
  return roof.planes.map((p) => ({
    pts: p.corners.map((c) => latLngToPixel(pic.geo, c.lat, c.lng)),
    rise: Math.round(p.slope * 12),
  }));
}

// The imagery with the edits applied: outline and shapes as map points, the report's footprint, edges, parapets and solar redone, Google's
// sections and the measurements' results on the picture
export function shapeRoof(base, roof, edit) {
  if (!base?.picture) return base;
  const pic = base.picture;
  const fixed = edit?.pts || null;
  const holes = edit?.holes || NONE, sections = edit?.sections || NONE, extras = edit?.extras || NONE;
  let shaped = base;
  if (fixed) {
    const holesArea = holes.reduce((n, h) => n + ringArea(h), 0);
    const holesEdge = holes.reduce((n, h) => n + ringLength(h), 0);
    const extraArea = extras.reduce((n, x) => n + ringArea(x.pts), 0);
    const extraEdge = extras.reduce((n, x) => n + ringLength(x.pts), 0);
    shaped = {
      ...base,
      outline: fixed.map((p) => pictureToLatLng(pic, p)),
      holes: holes.map((h) => h.map((p) => pictureToLatLng(pic, p))),
      sections: [
        ...sections.map((x) => ({ material: x.material, pts: x.pts.map((p) => pictureToLatLng(pic, p)) })),
        ...extras.map((x) => ({ material: x.material, extra: true, pts: x.pts.map((p) => pictureToLatLng(pic, p)) })),
      ],
      picture: { ...pic, outline: fixed, holes, sections: [...sections, ...extras.map((x) => ({ ...x, extra: true }))] },
      report: base.report && {
        ...base.report,
        footprintSqft: Math.round((Math.max(0, ringArea(fixed) - holesArea) + extraArea) * pic.pixelM ** 2 * 10.7639),
        edgeFt: Math.round((ringLength(fixed) + holesEdge + extraEdge) * pic.pixelM * 3.28084),
      },
    };
  }
  // The roof's edges (eaves, rakes, flat roof edges, parapet walls, wall flashing), redone for an outline fixed by hand, with the edge types
  // set by hand; the solar panel areas
  const sp = shaped.picture, ctx = base.edgeCtx, rise = roof?.rise || 0;
  let lines = sp.lines || null;
  if (fixed && ctx) {
    const { x: cx, y: cy } = ctx.crop;
    const sh = (pts) => pts.map(([x, y]) => [x + cx, y + cy]);
    const outer = applyEdgeEdits(classifyEdges(ctx, [{ pts: sh(fixed) }]), edit.edges || NONE, rise);
    const rest = classifyEdges(ctx, [...holes.map((h) => ({ pts: sh(h), hole: true })), ...extras.map((x) => ({ pts: sh(x.pts) }))]);
    lines = [...outer, ...rest].map((l) => ({ ...l, a: [l.a[0] - cx, l.a[1] - cy], b: [l.b[0] - cx, l.b[1] - cy] }));
  }
  const solarRings = edit?.solar || pic.panelRings || NONE;
  const solar = solarSummary(solarRings, pic.pixelM, rise);
  const measures = ctx ? (edit?.measures || NONE).map((m) => ({ ...m, result: measure(ctx, pic, m) })) : NONE;
  return {
    ...shaped,
    picture: { ...sp, lines, solar: solarRings, facets: facetsOnPicture(roof, pic), measures },
    report: shaped.report && { ...shaped.report, edges: lines ? edgeTotals(lines) : null, parapet: lines ? parapetSummary(lines) : null, solar, measures },
  };
}

// The roof size (owner, December 11 2026: dragging the outline made the size go up and down, which could inflate or shrink it). The size
// is Google's measurement (summarize in lib/roofQuote.js: its footprint of the roof times the measured pitch) whatever the outline, cut-outs
// and sections do: they only place the edges, materials and solar areas. Roof added by hand ("Add roof we missed": a wing under trees, a
// detached garage, an ADU) adds its own size: Google's measurement of that building when it is a separate building Google has (useExtraSizes
// looks it up), else the part of the drawn shape that isn't already in Google's roof, times the measured pitch.
export const pitchFactor = (rise) => Math.sqrt(1 + ((rise || 0) / 12) ** 2);
export function extraPoint(pic, x) {
  const n = x.pts.length || 1;
  const c = x.pts.reduce((a, [px, py]) => [a[0] + px / n, a[1] + py / n], [0, 0]);
  const ll = pictureToLatLng(pic, c);
  return { lat: ll.lat, lng: ll.lng, key: ll.lat.toFixed(5) + ',' + ll.lng.toFixed(5) };
}
// Picture pixels inside a ring that Google's roof (pic.roof) doesn't already cover
function uncoveredPixels(pic, pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.max(0, Math.floor(Math.min(...xs))), x1 = Math.min((pic.w || 0) - 1, Math.ceil(Math.max(...xs)));
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min((pic.h || 0) - 1, Math.ceil(Math.max(...ys)));
  if (!pic.roof || x1 < x0 || y1 < y0) return ringArea(pts);
  let n = 0;
  for (let y = y0; y <= y1; y++) {
    const cy = y + 0.5;
    // the ring's crossings of this pixel row, then count the pixels between pairs of them
    const xsAt = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xsAt.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    }
    xsAt.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xsAt.length; k += 2) {
      for (let x = Math.max(x0, Math.ceil(xsAt[k] - 0.5)); x <= Math.min(x1, Math.floor(xsAt[k + 1] - 0.5)); x++) if (!pic.roof[y * pic.w + x]) n++;
    }
  }
  return n;
}
// One piece of added roof's size and where it came from: { sqft, source: 'google' | 'drawn' } ('drawn' is 0 when it is all Google's roof)
export function extraSize(roof, pic, x, sizes) {
  const found = sizes?.get(extraPoint(pic, x).key);
  const factor = roof?.factor || pitchFactor(roof?.rise);
  const drawn = Math.round(uncoveredPixels(pic, x.pts) * pic.pixelM ** 2 * 10.7639 * factor);
  // A roof traced from Google's mask (x.detected, the list of roofs next to the house) is already its true outline: Google's building
  // there only wins when it is about the same size. Two garages built against each other across the lot line can be one Google
  // building, and the lookup can land on the neighbor's (1930 S Longwood Ave, December 11 2026).
  if (found?.sqft && (!x.detected || (found.sqft > drawn * 0.7 && found.sqft < drawn * 1.35))) return { sqft: found.sqft, source: 'google' };
  return { sqft: drawn, source: 'drawn' };
}
export function sizeFor(roof, pic, edit, sizes) {
  const extras = edit?.extras || NONE;
  if (!extras.length || !pic) return roof.sqft;
  return roof.sqft + extras.reduce((t, x) => t + extraSize(roof, pic, x, sizes).sqft, 0);
}

// A roof marked in sections of different materials: each material's share of the main roof (from above) applied to Google's size, plus
// the other buildings' own sizes; null when it is one material all over
export function mixFor(edit, roof, pic, sizes) {
  if (!roof || !pic || !edit?.pts || (!edit.sections?.length && !edit.extras?.length) || !edit.main) return null;
  const total = Math.max(1, ringArea(edit.pts) - (edit.holes || NONE).reduce((n, h) => n + ringArea(h), 0));
  const share = {};
  let used = 0;
  for (const x of edit.sections || NONE) {
    const a = Math.min(ringArea(x.pts), total);
    share[x.material] = (share[x.material] || 0) + a;
    used += a;
  }
  share[edit.main] = (share[edit.main] || 0) + Math.max(0, total - used);
  const sum = Object.values(share).reduce((n, a) => n + a, 0) || 1;
  const sqft = {};
  for (const [m, a] of Object.entries(share)) sqft[m] = (roof.sqft * a) / sum;
  for (const x of edit.extras || NONE) sqft[x.material] = (sqft[x.material] || 0) + extraSize(roof, pic, x, sizes).sqft;
  const parts = ['Shingle', 'Tile', 'Flat'].filter((m) => sqft[m] > 0).map((m) => ({ material: m, sqft: Math.round(sqft[m]) }));
  return parts.length > 1 ? parts : null;
}

// The likely roof material from the colors on the roof and its pitch (an estimate from imagery; checked on site)
export function likelyMaterial(report, rise) {
  const c = report?.colors;
  if (!c) return null;
  if (c.tile >= 0.45) return 'Tile (clay-tile colors)';
  if (rise < 2) return c.light >= 0.45 ? 'Flat roof, light surface (cap sheet or membrane)' : 'Flat roof, dark surface';
  if (c.light >= 0.6) return 'Light-colored shingles or tile';
  return 'Shingles or concrete tile';
}

// Saving a worked roof (the team workspace): the edits as map points, so they come back right even if Google's picture is cropped
// differently next time, and back again
const toMap = (pic, pts) => pts.map((p) => {
  const ll = pictureToLatLng(pic, p);
  return [Number(ll.lat.toFixed(7)), Number(ll.lng.toFixed(7))];
});
const toPic = (pic, pts) => pts.map(([lat, lng]) => latLngToPixel(pic.geo, lat, lng));
export function editToMap(pic, edit) {
  if (!edit || !pic) return null;
  return {
    pts: edit.pts ? toMap(pic, edit.pts) : null,
    holes: (edit.holes || NONE).map((h) => toMap(pic, h)),
    sections: (edit.sections || NONE).map((x) => ({ material: x.material, pts: toMap(pic, x.pts) })),
    extras: (edit.extras || NONE).map((x) => ({ material: x.material, pts: toMap(pic, x.pts) })),
    main: edit.main || null,
    solar: edit.solar ? edit.solar.map((r) => toMap(pic, r)) : null,
    edges: edit.edges || [],
    measures: (edit.measures || NONE).map((m) => ({ id: m.id, tool: m.tool, pts: toMap(pic, m.pts) })),
  };
}
export function editFromMap(pic, saved) {
  if (!saved || !pic?.geo) return null;
  return {
    pts: saved.pts ? toPic(pic, saved.pts) : null,
    holes: (saved.holes || NONE).map((h) => toPic(pic, h)),
    sections: (saved.sections || NONE).map((x) => ({ material: x.material, pts: toPic(pic, x.pts) })),
    extras: (saved.extras || NONE).map((x) => ({ material: x.material, pts: toPic(pic, x.pts) })),
    main: saved.main || null,
    solar: saved.solar ? saved.solar.map((r) => toPic(pic, r)) : null,
    edges: saved.edges || [],
    measures: (saved.measures || NONE).map((m) => ({ id: m.id, tool: m.tool, pts: toPic(pic, m.pts) })),
  };
}

// The roof's materials, found on their own (owner, December 11 2026: 812 N Hobart Blvd is a flat roof with clay tile slopes at its front,
// and the report said only "flat"). From Google's roof sections (roof.planes, with their pitch and sloped area): a section under 2/12 is
// Flat; a steeper one is Tile when at least 12% of the picture inside it has clay-tile colors, else Shingle (shingles, or a gray concrete
// tile, checked on site). Hobart: Flat 1,996 sq ft of sections, Tile 219, a 47 sq ft shingle-colored piece dropped. Returns
// [{ material, share, rise }] (rise: the material's sloped-area-weighted pitch), materials under 6% left out, or null for one material.
const AUTO_MIN_SHARE = 0.06;
const TILE_SHARE = 0.12;
const isTileColor = (r, g, b) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0, lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return r > g * 1.12 && r > b * 1.3 && sat > 0.22 && lum > 50 && lum < 225;
};
function redShare(pic, pts) {
  const ys = pts.map((p) => p[1]);
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(pic.h - 1, Math.ceil(Math.max(...ys)));
  let n = 0, red = 0;
  for (let y = y0; y <= y1; y++) {
    const cy = y + 0.5, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xs.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = Math.max(0, Math.ceil(xs[k] - 0.5)); x <= Math.min(pic.w - 1, Math.floor(xs[k + 1] - 0.5)); x++) {
        const d = (y * pic.w + x) * 4;
        n++;
        if (isTileColor(pic.pixels[d], pic.pixels[d + 1], pic.pixels[d + 2])) red++;
      }
    }
  }
  return n ? red / n : 0;
}
export function autoMaterials(roof, pic) {
  if (!roof?.planes?.length || !pic?.geo || !pic.pixels) return null;
  const area = {}, riseSum = {};
  for (const p of roof.planes) {
    const a = p.area || 0, rise = p.slope * 12;
    if (!(a > 0)) continue;
    let material = 'Flat';
    if (rise >= 2) material = redShare(pic, p.corners.map((c) => latLngToPixel(pic.geo, c.lat, c.lng))) >= TILE_SHARE ? 'Tile' : 'Shingle';
    area[material] = (area[material] || 0) + a;
    riseSum[material] = (riseSum[material] || 0) + a * rise;
  }
  const total = Object.values(area).reduce((t, a) => t + a, 0);
  if (!total) return null;
  let list = Object.keys(area).map((m) => ({ material: m, share: area[m] / total, rise: riseSum[m] / area[m] })).filter((m) => m.share >= AUTO_MIN_SHARE);
  const kept = list.reduce((t, m) => t + m.share, 0);
  list = list.map((m) => ({ ...m, share: m.share / kept })).sort((a, b) => b.share - a.share);
  return list.length >= 2 ? list : null;
}
