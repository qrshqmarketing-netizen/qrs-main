'use client';

import { useEffect, useRef, useState } from 'react';
import './HeroMapBg.css';

// A faded street map of the place behind a location page's hero (owner, December 11 2026: "the map in the background, faded, with the blue
// overlay, the location only and lightweight"). No map library: after the page has loaded and the browser is idle, a handful of OpenStreetMap
// tiles (z tiles shown at 512px, so few of them) are laid out around the place, tinted blue-gray, faded, under the hero's blue overlay; a city
// gets a gold pin, a county its gold outline. Nothing for Data Saver or in print; the hero is complete without it, so it never delays the first
// paint or the largest paint. Decorative (aria-hidden), with the OpenStreetMap credit the tiles require.
//   lat, lng: the place; zoom: tile zoom (a city 13, a county 8-9); ring: [[lng, lat]...] outline to draw (a county); pin: show a pin;
//   center: put the place in the middle of the hero instead of right of the copy
const T = 512; // shown size of one 256px tile, so z tiles look like z+1 and half as many are needed in each direction
const MAX_TILES = 20;
const toWorld = (lat, lng, z) => {
  const n = 2 ** z * T, s = Math.sin((lat * Math.PI) / 180);
  return [((lng + 180) / 360) * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n];
};

export default function HeroMapBg({ lat, lng, zoom = 12, ring = null, pin = true, center = false }) {
  const box = useRef(null);
  const [view, setView] = useState(null); // { tiles: [{ key, src, left, top }], pin: [x, y], path, w, h }

  useEffect(() => {
    if (lat == null || lng == null) return undefined;
    const c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return undefined;
    let cancelled = false, idle = 0;
    const build = () => {
      const el = box.current;
      if (cancelled || !el) return;
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const wide = window.matchMedia('(min-width: 1081px)').matches;
      // the place sits right of the copy on wide screens, near the top on phones (behind the heading area, under the overlay)
      // center: the place in the middle of the hero (a city page, whose form covers the right side)
      const ax = w * (center ? 0.5 : wide ? 0.7 : 0.5), ay = h * (center ? 0.5 : wide ? 0.46 : 0.3);
      const [px, py] = toWorld(lat, lng, zoom);
      const ox = px - ax, oy = py - ay; // world pixel at the box's top left
      const x0 = Math.floor(ox / T), y0 = Math.floor(oy / T);
      const x1 = Math.floor((ox + w) / T), y1 = Math.floor((oy + h) / T);
      const max = 2 ** zoom, tiles = [];
      for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
        if (ty < 0 || ty >= max || tiles.length >= MAX_TILES) continue;
        const wx = ((tx % max) + max) % max;
        tiles.push({ key: tx + ':' + ty, src: `https://tile.openstreetmap.org/${zoom}/${wx}/${ty}.png`, left: tx * T - ox, top: ty * T - oy });
      }
      let path = null;
      if (ring && ring.length > 2) {
        path = 'M' + ring.map(([rlng, rlat]) => { const [x, y] = toWorld(rlat, rlng, zoom); return (x - ox).toFixed(1) + ' ' + (y - oy).toFixed(1); }).join('L') + 'Z';
      }
      setView({ tiles, pin: pin ? [ax, ay] : null, path, w, h });
    };
    const start = () => {
      idle = 'requestIdleCallback' in window ? window.requestIdleCallback(build, { timeout: 2500 }) : setTimeout(build, 600);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', start);
      if ('cancelIdleCallback' in window && typeof idle === 'number') window.cancelIdleCallback(idle);
      clearTimeout(idle);
    };
  }, [lat, lng, zoom, ring, pin, center]);

  return (
    <div className={'hmb' + (view ? ' is-on' : '')} ref={box} aria-hidden="true">
      {view && (
        <>
          <div className="hmb-tiles">
            {view.tiles.map((t) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={t.key} src={t.src} alt="" width={T} height={T} decoding="async" fetchPriority="low" referrerPolicy="strict-origin-when-cross-origin" style={{ left: t.left, top: t.top }} />
            ))}
          </div>
          {(view.path || view.pin) && (
            <svg className="hmb-mark" width={view.w} height={view.h} viewBox={`0 0 ${view.w} ${view.h}`}>
              {view.path && <path d={view.path} className="hmb-ring" />}
              {view.pin && (
                <g transform={`translate(${view.pin[0]} ${view.pin[1]})`}>
                  <circle r="34" className="hmb-pulse" />
                  <circle r="12" className="hmb-dot" />
                  <circle r="4.5" className="hmb-core" />
                </g>
              )}
            </svg>
          )}
          <span className="hmb-credit">© OpenStreetMap contributors</span>
        </>
      )}
    </div>
  );
}
