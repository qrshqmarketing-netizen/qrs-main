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
