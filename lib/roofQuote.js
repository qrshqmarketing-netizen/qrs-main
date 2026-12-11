// Instant Quote: address lookup, roof measurement (Google Solar API) and price math.
// Settings and prices live in data/instantQuote.js.

import { COATING, FINANCE, GOOGLE_KEY, LAYER_ADD, MIN_JOB, PITCH_ADJ, PRICING, STORY_ADJ, WASTE } from '@/data/instantQuote';
import { nominatimSearch } from './geo';
import { roofPlanes } from './roof3d';

export const DEMO = !GOOGLE_KEY;

const SQFT_PER_M2 = 10.7639;
const CALIBRATION = 0.96; // Google footprint x pitch vs Roofr reports, pitched parts only, see summarize
const FLAT_DEG = 9.46; // under 2/12: a flat roof, counted at its footprint
const STEEP_DEG = 50; // about 14/12: steeper "sections" are left out of the measured pitch (see summarize)
const FACING = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];

// Errors are thrown as short codes: 'addr' (address not found), 'geo' (no location), 'roof' (no roof data), 'api'

export async function geocode(q) {
  if (DEMO) {
    const hit = await nominatimSearch('q=' + encodeURIComponent(q));
    if (!hit) throw 'addr';
    return { lat: +hit.lat, lng: +hit.lon, label: hit.display_name.split(',').slice(0, 4).join(',') };
  }
  const r = await fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + encodeURIComponent(q) + '&key=' + GOOGLE_KEY);
  const d = await r.json();
  if (d.status !== 'OK') throw 'addr';
  const g = d.results[0];
  // precise: Google knows this address's own spot (ROOFTOP). Otherwise it estimated the spot along the street (RANGE_INTERPOLATED, or only
  // the street or area), and the nearest building may be a neighbor's: the drawer then asks the visitor to check the outline.
  return {
    lat: g.geometry.location.lat,
    lng: g.geometry.location.lng,
    label: g.formatted_address.replace(/, USA$/, ''),
    precise: g.geometry.location_type === 'ROOFTOP' && !g.partial_match,
  };
}

export const myLocation = () =>
  new Promise((res, rej) => {
    if (!navigator.geolocation) return rej('geo');
    navigator.geolocation.getCurrentPosition(
      (p) => res({ lat: p.coords.latitude, lng: p.coords.longitude, label: 'Your current location' }),
      () => rej('geo'),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

// https://developers.google.com/maps/documentation/solar/building-insights
export async function buildingInsights(lat, lng) {
  if (DEMO) return demoInsights(lat, lng);
  const r = await fetch(
    'https://solar.googleapis.com/v1/buildingInsights:findClosest' +
      '?location.latitude=' + lat.toFixed(6) + '&location.longitude=' + lng.toFixed(6) +
      '&requiredQuality=LOW&key=' + GOOGLE_KEY
  );
  if (r.status === 404) throw 'roof';
  if (!r.ok) throw 'api';
  return r.json();
}

// Sample response in the same shape as the Solar API: a hip roof with 4 sections
function demoInsights(lat, lng) {
  const box = (a, b, c, d) => ({ sw: { latitude: lat + a, longitude: lng + b }, ne: { latitude: lat + c, longitude: lng + d } });
  const seg = (pitch, az, m2, bb) => ({ pitchDegrees: pitch, azimuthDegrees: az, stats: { areaMeters2: m2 }, boundingBox: bb });
  return new Promise((res) =>
    setTimeout(() =>
      res({
        center: { latitude: lat, longitude: lng },
        imageryDate: { year: 2025, month: 6, day: 1 },
        boundingBox: box(-0.0001, -0.00012, 0.0001, 0.00012),
        solarPotential: {
          wholeRoofStats: { areaMeters2: 212.4 },
          roofSegmentStats: [
            seg(22.6, 180, 78.1, box(-0.00007, -0.00008, 0, 0.00008)),
            seg(22.6, 0, 78.1, box(0, -0.00008, 0.00007, 0.00008)),
            seg(24, 90, 28.1, box(-0.00005, 0.00008, 0.00005, 0.00011)),
            seg(24, 270, 28.1, box(-0.00005, -0.00011, 0.00005, -0.00008)),
          ],
        },
      }), 700)
  );
}

// Pitch in degrees → rise per 12" of run, and the matching pitch choice in the form
export const toRise = (deg) => Math.round(Math.tan((deg * Math.PI) / 180) * 12);
export const styleOf = (rise) => (rise < 2 ? 'Flat' : rise < 4 ? 'Low' : rise < 9 ? 'Conventional' : 'Steep');

// Turns a Solar API response into what the drawer shows. point: the address's coordinates ({ lat, lng }).
// The map pin goes on the building's center from the roof data, or on the address when there isn't one.
export function summarize(b, label, point) {
  const sp = b.solarPotential || {};
  const segs = (sp.roofSegmentStats || [])
    .filter((s) => s.stats && s.stats.areaMeters2 > 1)
    .sort((x, y) => y.stats.areaMeters2 - x.stats.areaMeters2);
  const segM2 = segs.reduce((t, s) => t + s.stats.areaMeters2, 0);
  // Roof size (owner, December 11 2026, calibrated against a Roofr report of 3371 N Knoll Dr): Google's footprint of the roof (from above)
  // times the measured pitch. Google's own sloped areas run high wherever it mistakes tree canopy or a wall for a steep roof section (Knoll
  // Dr: two "55°" sections on a roof that is 4/12 all over; on 8 other roofs its whole-building area was 3-28% above footprint x pitch), so
  // the slope comes only from the sections no steeper than STEEP_DEG. Knoll Dr: Google sees all of the house but a wing under trees; on the
  // part it sees this gives 1,443 sq ft against Roofr's 1,506 (the whole-building area gave 1,668). Roof Google misses is added by hand in
  // the outline editor ("Add roof we missed", lib/roofShape.js extraSize).
  const flatEnough = segs.filter((s) => (s.pitchDegrees || 0) <= STEEP_DEG);
  const fa = flatEnough.reduce((t, s) => t + s.stats.areaMeters2, 0);
  const fg = flatEnough.reduce((t, s) => t + (s.stats.groundAreaMeters2 || 0), 0);
  // Calibration against four Roofr reports (owner, December 11 2026; main house only, Roofr's own roof area):
  //   1930 S Longwood Ave (mostly flat): Google footprint x pitch 1,585, Roofr 1,489 (+6.4%)
  //   4308 Lima St (4/12 gable):                                 1,555, Roofr 1,530 (+1.6%)
  //   367 N Laurel Ave (flat + 5/12 tile):                       2,473, Roofr 2,348 (+5.3%)
  //   3371 N Knoll Dr (4/12 hip, wing under trees):  1,444 of the part Google sees, Roofr 1,506 (-4%)
  // On the three open lots Google's footprint runs about 4% large (it includes a little of the eaves' shadow and gutters), so the size is
  // scaled by CALIBRATION. Collect more reports before moving it; Google's whole-building area was 8-11% high on the same three.
  // Flat parts (sections under 2/12) count at their footprint, with no calibration (owner, December 11 2026: on 7511 Shoup Ave, a flat
  // roof, Google's footprint of 3,040 sq ft is the figure closest to Roofr and to other estimators; footprint x 0.96 gave 2,941). Only the
  // pitched share of the footprint gets its pitch and CALIBRATION. Longwood, also mostly flat, then reads about 5% over Roofr.
  const factor = fa && fg ? Math.min(1.45, Math.max(1, fa / fg)) : 1;
  const footprint = sp.buildingStats?.groundAreaMeters2 || sp.wholeRoofStats?.groundAreaMeters2 || 0;
  const flatG = flatEnough.filter((s) => (s.pitchDegrees || 0) < FLAT_DEG).reduce((t, s) => t + (s.stats.groundAreaMeters2 || 0), 0);
  const slopedG = fg - flatG;
  const slopedA = fa - flatEnough.filter((s) => (s.pitchDegrees || 0) < FLAT_DEG).reduce((t, s) => t + s.stats.areaMeters2, 0);
  const flatShare = fg ? flatG / fg : 0;
  const slopedFactor = slopedG > 0 ? Math.min(1.45, Math.max(1, slopedA / slopedG)) : factor;
  // A roof that is mostly flat (80% or more of it under 2/12) is its footprint exactly, as the report's "Roof footprint, seen from above"
  const m2 = footprint
    ? footprint * (flatShare >= 0.8 ? 1 : flatShare + (1 - flatShare) * slopedFactor * CALIBRATION)
    : (sp.wholeRoofStats && sp.wholeRoofStats.areaMeters2) || segM2;
  const buildingGround = sp.buildingStats?.groundAreaMeters2;
  // Area-weighted average pitch, so a big main roof counts more than a small porch. Sections steeper than STEEP_DEG are left out of it: Google
  // sometimes reads a wall or a tree edge beside the roof as a near-vertical section (3371 N Knoll Dr: two "17/12" sections pushed the average
  // to 6/12, while a Roofr report of the same roof measured 4/12 on all 24 facets, which is also the average without them).
  const sloped = segs.filter((s) => (s.pitchDegrees || 0) <= STEEP_DEG);
  const slopedM2 = sloped.reduce((t, s) => t + s.stats.areaMeters2, 0);
  const deg = slopedM2 ? sloped.reduce((t, s) => t + (s.pitchDegrees || 0) * s.stats.areaMeters2, 0) / slopedM2 : 0;
  // Roof Google saw but couldn't split into sections (often under trees or in shade): the whole building covers more than 10% more ground than
  // the sections. It is in the size above, but its pitch isn't measured, and trees can still hide some roof (Knoll Dr), so the drawer says so.
  const ground = sp.wholeRoofStats?.groundAreaMeters2;
  const d = b.imageryDate;
  return {
    label,
    center: b.center || { latitude: point.lat, longitude: point.lng },
    // The building's outline box, so the map can fit the whole roof; null when the response has none
    bounds: b.boundingBox ? [[b.boundingBox.sw.latitude, b.boundingBox.sw.longitude], [b.boundingBox.ne.latitude, b.boundingBox.ne.longitude]] : null,
    sqft: Math.round(m2 * SQFT_PER_M2),
    // The part of that size not in any section (for the roof breakdown, so its rows add up to the total)
    unsplit: Math.max(0, Math.round((m2 - segM2) * SQFT_PER_M2)),
    // Roof area per square foot from above (the measured pitch), for roof added by hand
    factor,
    // The roof sections Google found, as shapes for the map (3D corners; the flat map uses lat/lng only)
    planes: roofPlanes(segs),
    partial: Boolean(ground && buildingGround > ground * 1.1),
    rise: toRise(deg),
    date: d ? new Date(d.year, d.month - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '',
    facets: segs.map((s) => ({
      sqft: Math.round(s.stats.areaMeters2 * SQFT_PER_M2),
      rise: toRise(s.pitchDegrees || 0),
      facing: (s.pitchDegrees || 0) < 5 ? 'Flat section' : FACING[Math.round((s.azimuthDegrees || 0) / 45) % 8] + '-facing',
    })),
  };
}

// ----- Money -----
export const fmt = (n) => Math.round(n).toLocaleString('en-US');
export const money = (n) => '$' + fmt(n);
const round100 = (n) => Math.round(n / 100) * 100;

export const monthly = (amount, years) => {
  const r = FINANCE.apr / 100 / 12, n = years * 12;
  return r ? (amount * r) / (1 - Math.pow(1 + r, -n)) : amount / n;
};

// Price range for a material, from the answers in the drawer (quote: sqft, pitches, stories).
// With more than one pitch picked, the low end uses the easiest pitch and the high end the steepest.
// Extra shingle layers beyond the first (quote.layers: '2 layers' = 1, '3+ layers' = 2)
const extraLayers = (quote) => ({ '2 layers': 1, '3+ layers': 2 }[quote.layers] || 0);

// One material over `sqft` of roof, before rounding and the minimum job. A flat section of a mixed roof (`part`) is priced
// without the pitch adjustment, and pitched sections without the flat pitch.
function range(quote, material, sqft, part) {
  const p = PRICING[material];
  let pitches = quote.pitches.length ? quote.pitches : ['Not sure'];
  if (part) pitches = material === 'Flat' ? ['Flat'] : pitches.filter((x) => x !== 'Flat').length ? pitches.filter((x) => x !== 'Flat') : ['Not sure'];
  const adj = pitches.map((pitch) => PITCH_ADJ[pitch] || 1);
  const base = sqft * WASTE * (STORY_ADJ[quote.stories] || 1);
  const extra = material === 'Shingle' ? extraLayers(quote) : 0;
  return { low: base * Math.min(...adj) * (p.low + extra * LAYER_ADD.low), high: base * Math.max(...adj) * (p.high + extra * LAYER_ADD.high) };
}

// Parapet walls (quote.parapetSqft: inside face and top) are roofed with flat roof membrane whatever the main roof is: priced at the
// flat rate, without the pitch adjustment
const parapetRange = (quote) => (quote.parapetSqft > 0 ? range(quote, 'Flat', quote.parapetSqft, true) : { low: 0, high: 0 });

export function priceFor(quote, material) {
  const r0 = range(quote, material, quote.sqft);
  const pw = parapetRange(quote);
  const r = { low: r0.low + pw.low, high: r0.high + pw.high };
  return {
    label: PRICING[material].label + (quote.parapetSqft > 0 ? ' (parapet walls included)' : ''),
    low: round100(Math.max(MIN_JOB, r.low)),
    high: round100(Math.max(MIN_JOB * 1.2, r.high)),
  };
}

// A coating over the flat parts of the roof (flatSqft) at `rate` per sq ft: no waste or pitch adjustment, the stories adjustment and the
// minimum job as for the rest
export function priceCoating(quote, flatSqft, rate) {
  const walls = quote.parapetSqft > 0 ? quote.parapetSqft : 0; // the parapet walls are coated too
  const base = (flatSqft + walls) * rate * (STORY_ADJ[quote.stories] || 1);
  return {
    label: COATING.label + ' (' + fmt(flatSqft) + ' sq ft of flat roof' + (walls ? ' + ' + fmt(walls) + ' sq ft of parapet walls' : '') + ' at $' + rate.toFixed(2) + ' per sq ft)',
    low: round100(Math.max(MIN_JOB, base * COATING.spread[0])),
    high: round100(Math.max(MIN_JOB * 1.2, base * COATING.spread[1])),
  };
}

// A roof with sections of different materials, as marked on the outline: parts = [{ material, sqft }]
export function priceMix(quote, parts) {
  const pw = parapetRange(quote);
  let low = pw.low, high = pw.high;
  for (const { material, sqft } of parts) {
    if (!PRICING[material] || !(sqft > 0)) continue;
    const r = range(quote, material, sqft, true);
    low += r.low;
    high += r.high;
  }
  return {
    label: 'Roof replacement ' + (parts[0]?.auto ? 'as found on the roof' : 'as marked') + ': ' + parts.map((x) => x.material).join(' + ') + (quote.parapetSqft > 0 ? ' (parapet walls included)' : ''),
    low: round100(Math.max(MIN_JOB, low)),
    high: round100(Math.max(MIN_JOB * 1.2, high)),
  };
}
