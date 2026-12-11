// The lot (parcel) a roof sits on, from the county's public parcel map, so the Instant Quote can count every roof on the property (a
// detached garage, an ADU, a shed) and leave the neighbors' out (owner, December 11 2026). Public ArcGIS services, no key, called from
// the browser (both allow it): Los Angeles County (Assessor parcels) and Orange County (OC Survey). Riverside and Santa Clara Counties
// block automated requests and San Bernardino's needs a token, so there the visitor adds detached roofs by hand (picture.nearby list).
// Only the building's coordinates are sent. A failed or empty answer returns null and the estimator works as before.

const SERVICES = [
  { name: 'Los Angeles County', url: 'https://public.gis.lacounty.gov/public/rest/services/LACounty_Cache/LACounty_Parcel/MapServer/0/query' },
  { name: 'Orange County', url: 'https://www.ocgis.com/arcpub/rest/services/Map_Layers/Parcels/MapServer/0/query' },
];

// Rough boxes, to ask the likely county first (a point near the county line is tried in both)
const inOC = (lat, lng) => lat > 33.38 && lat < 33.95 && lng > -118.13 && lng < -117.41;

async function query(url, lat, lng) {
  const q = new URLSearchParams({
    geometry: lng.toFixed(7) + ',' + lat.toFixed(7),
    geometryType: 'esriGeometryPoint',
    inSR: '4326',
    spatialRel: 'esriSpatialRelIntersects',
    outFields: 'OBJECTID',
    returnGeometry: 'true',
    outSR: '4326',
    f: 'json',
  });
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch(url + '?' + q, { signal: ctl.signal });
    if (!r.ok) return null;
    const d = await r.json();
    const rings = d?.features?.[0]?.geometry?.rings;
    return rings?.length ? rings.map((ring) => ring.map(([x, y]) => ({ lat: y, lng: x }))) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

// { rings: [[{ lat, lng }]], source } or null
export async function fetchParcel(lat, lng) {
  const order = inOC(lat, lng) ? [SERVICES[1], SERVICES[0]] : SERVICES;
  for (const s of order) {
    const rings = await query(s.url, lat, lng);
    if (rings) return { rings, source: s.name };
  }
  return null;
}

// A point inside any of the rings (even-odd, so a hole in a parcel counts as outside)
export function inRings(rings, [x, y]) {
  let inside = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

// Detected roofs next to the house (picture.nearby) cut along the lot line: a roof that crosses it (two garages built against each other
// across the property line, as at 1930 S Longwood Ave) becomes a piece on the lot and a piece next door, each traced from the picture's
// pixels. Every piece gets lot: true or false; a roof all on one side keeps its shape. lotPx: the lot's rings in picture pixels.
const SQFT = 10.7639;
export function splitByLot(pic, nearby, lotPx, traceRing, simplify) {
  const { w, h, pixelM: px } = pic;
  const minPx = 8 / (px * px); // 8 m², as the detection itself
  const out = [];
  for (const n of nearby) {
    const cells = rasterize(n.pts, w, h);
    const side = new Int8Array(w * h); // 0 outside the roof, 1 on the lot, 2 next door
    let on = 0;
    for (const i of cells) {
      const x = i % w, y = (i - x) / w;
      const lot = inRings(lotPx, [x + 0.5, y + 0.5]);
      side[i] = lot ? 1 : 2;
      if (lot) on++;
    }
    if (on < minPx || cells.length - on < minPx) {
      // A big shape (most likely the neighbor's house) only counts for its part on the lot
      if (!n.big || on * 2 > cells.length) out.push({ ...n, lot: on * 2 > cells.length });
      continue;
    }
    for (const want of [1, 2]) {
      const seen = new Uint8Array(w * h);
      for (const s of cells) {
        if (side[s] !== want || seen[s]) continue;
        const part = [];
        const stack = [s];
        seen[s] = 1;
        let tx = w, ty = h;
        while (stack.length) {
          const i = stack.pop();
          part.push(i);
          const x = i % w, y = (i - x) / w;
          if (y < ty || (y === ty && x < tx)) { tx = x; ty = y; }
          for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) {
            if (j >= 0 && !seen[j] && side[j] === want) { seen[j] = 1; stack.push(j); }
          }
        }
        if (part.length < minPx) continue;
        const pts = simplify(traceRing((j) => side[j] === want && seen[j] === 1, w, h, tx, ty), 0.4 / px);
        // the next-door part of a big shape is the neighbor's house: left out of the list
        if (pts.length >= 3 && !(n.big && want === 2)) out.push({ pts, sqft: Math.round(part.length * px * px * SQFT), gapM: n.gapM, lot: want === 1 });
      }
    }
  }
  return out;
}

// The picture cells whose centers are inside a ring
function rasterize(pts, w, h) {
  const ys = pts.map((p) => p[1]);
  const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(h - 1, Math.ceil(Math.max(...ys)));
  const cells = [];
  for (let y = y0; y <= y1; y++) {
    const cy = y + 0.5, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if ((ay <= cy && by > cy) || (by <= cy && ay > cy)) xs.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = Math.max(0, Math.ceil(xs[k] - 0.5)); x <= Math.min(w - 1, Math.floor(xs[k + 1] - 0.5)); x++) cells.push(y * w + x);
    }
  }
  return cells;
}
