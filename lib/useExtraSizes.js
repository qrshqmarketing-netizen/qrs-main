'use client';

// Roof added by hand in the outline editor ("Add roof we missed": a wing under trees, a detached garage, an ADU): looks each one up in
// Google's roof data (the Solar API's building nearest the shape's center), so a separate building's size is Google's measurement rather than the drawn square (owner, December 11 2026). Used by
// the Instant Quote and the team's Roof measure page with sizeFor / mixFor (lib/roofShape.js). One lookup per shape position, at most
// MAX_LOOKUPS per roof; nothing without a Google key (the demo data has no real buildings).
import { useEffect, useRef, useState } from 'react';
import { buildingInsights, DEMO, summarize } from './roofQuote';
import { extraPoint } from './roofShape';

const MAX_LOOKUPS = 6;
const NONE = [];

// A point inside a [[s, w], [n, e]] box, with a margin in degrees (about 2 m)
const inBox = (b, p, m = 0.00002) => Boolean(b) && p.lat >= b[0][0] - m && p.lat <= b[1][0] + m && p.lng >= b[0][1] - m && p.lng <= b[1][1] + m;

export function useExtraSizes(roof, pic, extras = NONE) {
  const [sizes, setSizes] = useState(() => new Map());
  const asked = useRef(new Set());
  useEffect(() => {
    asked.current = new Set();
    setSizes(new Map());
  }, [roof]);
  useEffect(() => {
    if (DEMO || !roof || !pic || !extras.length) return;
    const todo = extras.map((x) => extraPoint(pic, x)).filter((p) => !asked.current.has(p.key));
    for (const p of todo) {
      if (asked.current.size >= MAX_LOOKUPS) break;
      asked.current.add(p.key);
      // On the main building's box: it's part of the house (a wing under trees, an attached garage); only the part of it outside
      // Google's roof counts (extraSize), so no lookup
      if (inBox(roof.bounds, p)) {
        setSizes((s) => new Map(s).set(p.key, { none: true }));
        continue;
      }
      buildingInsights(p.lat, p.lng)
        .then((b) => {
          const r = summarize(b, '', p);
          // Only Google's measurement of a building that is where the shape was drawn; anything else keeps the drawn size
          const own = inBox(r.bounds, p) && !inBox(roof.bounds, { lat: r.center.latitude, lng: r.center.longitude }, 0);
          setSizes((s) => new Map(s).set(p.key, own ? { sqft: r.sqft } : { none: true }));
        })
        .catch(() => setSizes((s) => new Map(s).set(p.key, { none: true })));
    }
  }, [roof, pic, extras]);
  return sizes;
}
