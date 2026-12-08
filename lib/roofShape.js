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

// The roof size (sq ft along the roof) after hand edits: Google's measured size times the change in area from above
export function sizeFor(roof, pic, edit) {
  if (!edit?.pts || !pic) return roof.sqft;
  const cut = (edit.holes || NONE).reduce((a, h) => a + ringArea(h), 0);
  const added = (edit.extras || NONE).reduce((a, x) => a + ringArea(x.pts), 0); // other buildings add their area
  const ratio = (Math.max(0.05, ringArea(edit.pts) - cut) + added) / Math.max(1, ringArea(pic.outline));
  return Math.max(500, Math.round(roof.sqft * ratio));
}

// A roof marked in sections of different materials: each material's share of the roof (from above), applied to the roof size; null when
// it is one material all over
export function mixFor(edit, sqft) {
  if (!edit?.pts || (!edit.sections?.length && !edit.extras?.length) || !edit.main) return null;
  const total = Math.max(1, ringArea(edit.pts) - (edit.holes || NONE).reduce((n, h) => n + ringArea(h), 0));
  const share = {};
  let used = 0;
  for (const x of edit.sections || NONE) {
    const a = ringArea(x.pts);
    share[x.material] = (share[x.material] || 0) + a;
    used += a;
  }
  share[edit.main] = (share[edit.main] || 0) + Math.max(0, total - used);
  for (const x of edit.extras || NONE) share[x.material] = (share[x.material] || 0) + ringArea(x.pts);
  const sum = Object.values(share).reduce((n, a) => n + a, 0) || 1;
  const parts = ['Shingle', 'Tile', 'Flat'].filter((m) => share[m] > 0).map((m) => ({ material: m, sqft: Math.round((sqft * share[m]) / sum) }));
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
