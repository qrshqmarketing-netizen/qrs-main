// Instant Quote map: Google's photorealistic 3D view of the home, with the roof sections Google's Solar API found drawn on it.
// Browser only. Needs NEXT_PUBLIC_GOOGLE_MAPS_KEY with Maps JavaScript API and Map Tiles API allowed (each 3D map is billed as
// one "Immersive Maps" load; the element is made once per visit and reused when the roof changes). Without the key, without
// WebGL, with Data Saver, or if Google refuses the key, load3d() rejects and the drawer keeps its flat Leaflet map.

import { GOOGLE_KEY } from '@/data/instantQuote';

let maps3d;

export function can3d() {
  if (!GOOGLE_KEY || typeof window === 'undefined') return false;
  if (navigator.connection?.saveData) return false;
  if (!window.WebGL2RenderingContext) return false;
  return true;
}

export function load3d() {
  if (!can3d()) return Promise.reject(new Error('3d off'));
  maps3d ??= new Promise((resolve, reject) => {
    // Google calls this when the key isn't allowed to use the Maps JavaScript API
    window.gm_authFailure = () => {
      window.__qrs3dFailed = true;
      window.dispatchEvent(new Event('qrs-3d-failed'));
      reject(new Error('auth'));
    };
    window.__qrsMapsReady = () => {
      window.google.maps.importLibrary('maps3d').then(resolve, reject);
    };
    const s = document.createElement('script');
    s.src =
      'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(GOOGLE_KEY) +
      '&v=beta&loading=async&callback=__qrsMapsReady';
    s.async = true;
    s.onerror = () => reject(new Error('script'));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error('timeout')), 15000);
  }).catch((e) => {
    maps3d = Promise.reject(e); // don't try again this visit
    maps3d.catch(() => {});
    throw e;
  });
  return maps3d;
}

// ----- Roof sections -----
// Each Solar API roof section has a center, a height above sea level at that center, a pitch, the direction it faces (azimuth) and a
// north-up bounding box. The section is drawn as a rectangle turned to face the same way, sized so its north-up box matches Google's,
// and its corners are lifted onto the section's sloped plane so it lies on the roof in 3D. Used when the traced outline isn't there.

const M_PER_DEG = 111320;
const LIFT = 0.35; // meters above the roof, so shapes aren't hidden inside the 3D mesh
const STEEP = 50; // steeper "sections" are usually a wall or a tree edge (see summarize in lib/roofQuote.js)

export function roofPlanes(segs) {
  return (segs || [])
    .filter((s) => s.boundingBox && s.center && typeof s.planeHeightAtCenterMeters === 'number')
    .filter((s) => s.stats?.areaMeters2 > 2 && (s.pitchDegrees || 0) <= STEEP)
    .map((s) => {
      const c = { lat: s.center.latitude, lng: s.center.longitude };
      const kx = M_PER_DEG * Math.cos((c.lat * Math.PI) / 180);
      const a = ((s.azimuthDegrees || 0) * Math.PI) / 180;
      const slope = Math.tan(((s.pitchDegrees || 0) * Math.PI) / 180);
      const { sw, ne } = s.boundingBox;
      const W = (ne.longitude - sw.longitude) * kx, H = (ne.latitude - sw.latitude) * M_PER_DEG;
      const sn = Math.abs(Math.sin(a)), cs = Math.abs(Math.cos(a)), det = sn * sn - cs * cs;
      const ground = s.stats.groundAreaMeters2 || s.stats.areaMeters2;
      // Side lengths along the slope (L) and across it (X) whose north-up box is W x H; near 45° that has no answer, so a square
      let L = 0, X = 0;
      if (Math.abs(det) > 0.25) { L = (sn * W - cs * H) / det; X = (sn * H - cs * W) / det; }
      if (!(L > 1 && X > 1)) L = X = Math.sqrt(ground);
      const shrink = Math.max(0.8, Math.min(1, Math.sqrt(ground / (L * X))));
      L *= shrink; X *= shrink;
      const d = [Math.sin(a), Math.cos(a)], q = [Math.cos(a), -Math.sin(a)];
      const corners = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => {
        const x = (d[0] * L * i + q[0] * X * j) / 2, y = (d[1] * L * i + q[1] * X * j) / 2;
        return { lat: c.lat + y / M_PER_DEG, lng: c.lng + x / kx, altitude: s.planeHeightAtCenterMeters - (L / 2) * i * slope + LIFT };
      });
      return { corners, height: s.planeHeightAtCenterMeters, c, az: a, slope, area: s.stats.areaMeters2 };
    });
}

// Height of the roof at a point: the plane of the nearest section, kept between the lowest section (less a story-ish margin, for eaves)
// and the highest one
export function roofHeightAt(planes, p) {
  if (!planes?.length) return 0;
  let best = null;
  for (const s of planes) {
    const kx = M_PER_DEG * Math.cos((s.c.lat * Math.PI) / 180);
    const x = (p.lng - s.c.lng) * kx, y = (p.lat - s.c.lat) * M_PER_DEG, dist = Math.hypot(x, y);
    if (!best || dist < best.dist) best = { dist, h: s.height - (x * Math.sin(s.az) + y * Math.cos(s.az)) * s.slope };
  }
  const hs = planes.map((s) => s.height);
  return Math.min(Math.max(...hs), Math.max(Math.min(...hs) - 2.5, best.h));
}

const GOLD = '#f2b632';

// Shows the roof: makes the 3D map on first use (inside host), then points the camera at this building. onPick(latlng) is called
// when someone taps the map. Shapes are drawn by drawRoof3d. Returns the map element.
export async function show3d(host, roof, onPick) {
  const { Map3DElement } = await load3d();
  if (window.__qrs3dFailed) throw new Error('auth');
  let map = host.__qrsMap3d;
  if (!map) {
    map = new Map3DElement({ mode: 'SATELLITE' });
    map.defaultUIHidden = true;
    map.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    map.addEventListener('gmp-click', (e) => {
      map.stopCameraAnimation?.();
      if (Date.now() - (host.__qrsQuiet || 0) < 800) return; // a tap on the full-screen button, not on the map
      const p = e.position;
      if (p) host.__qrsPick?.({ lat: typeof p.lat === 'function' ? p.lat() : p.lat, lng: typeof p.lng === 'function' ? p.lng() : p.lng });
    });
    host.appendChild(map);
    host.__qrsMap3d = map;
    // Google's 3D view stops drawing lines and shapes after it is resized (full screen and back), so they are put back each time
    let t;
    new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => {
        for (const el of [...map.querySelectorAll('[data-qrs-roof]')]) {
          el.remove();
          map.append(el);
        }
      }, 250);
    }).observe(host);
  }
  host.__qrsPick = onPick;

  // Camera: look at the roof from the southwest, far enough back to see the whole building
  const top = roof.planes?.length ? Math.max(...roof.planes.map((p) => p.height)) : 0;
  let span = 30;
  if (roof.bounds) {
    const [[s, w], [n, e]] = roof.bounds;
    const kx = M_PER_DEG * Math.cos((roof.center.latitude * Math.PI) / 180);
    span = Math.max(20, Math.hypot((n - s) * M_PER_DEG, (e - w) * kx));
  }
  const camera = {
    center: { lat: roof.center.latitude, lng: roof.center.longitude, altitude: top || 0 },
    range: Math.min(300, span * 1.5 + 18),
    tilt: 50,
    heading: 25,
  };
  map.__qrsHome = camera;
  map.stopCameraAnimation?.();
  if (map.__qrsShown && map.flyCameraTo) map.flyCameraTo({ endCamera: camera, durationMillis: 1500 });
  else Object.assign(map, camera);
  map.__qrsShown = true;
  // One slow turn around the house, unless the visitor prefers less motion
  if (map.flyCameraAround && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    clearTimeout(map.__qrsSpin);
    map.__qrsSpin = setTimeout(() => map.flyCameraAround({ camera, durationMillis: 30000, repeatCount: 1 }), 1700);
  }
  return map;
}

// The roof's traced outline (lib/roofOutline.js) as a gold line along the roof edge; until it arrives, or if it can't be traced,
// the roof sections as faint gold shapes
// holes: cut-outs the visitor drew inside the outline (a courtyard, a light well), drawn as dashed white rings
export async function drawRoof3d(host, roof, outline, holes = [], sections = []) {
  const map = host.__qrsMap3d;
  if (!map) return;
  const { Polygon3DElement, Polyline3DElement } = await load3d();
  for (const el of [...map.querySelectorAll('[data-qrs-roof]')]) el.remove();
  const add = (el) => {
    el.setAttribute('data-qrs-roof', '');
    map.append(el);
  };
  if (outline?.length > 2) {
    const ring = [...outline, outline[0]].map((p) => ({ lat: p.lat, lng: p.lng, altitude: roofHeightAt(roof.planes, p) + 0.3 }));
    add(new Polyline3DElement({
      coordinates: ring,
      altitudeMode: 'ABSOLUTE',
      strokeColor: GOLD,
      strokeWidth: 7,
      outerColor: '#ffffff',
      outerWidth: 0.35,
      drawsOccludedSegments: true,
    }));
    for (const h of holes || []) {
      if (h.length < 3) continue;
      add(new Polyline3DElement({
        coordinates: [...h, h[0]].map((p) => ({ lat: p.lat, lng: p.lng, altitude: roofHeightAt(roof.planes, p) + 0.3 })),
        altitudeMode: 'ABSOLUTE',
        strokeColor: '#ffffff',
        strokeWidth: 5,
        outerColor: '#e5484d',
        outerWidth: 0.4,
        drawsOccludedSegments: true,
      }));
    }
    // Material sections marked by hand (a flat section on a shingle roof): a ring in the material's color
    const colors = { Flat: '#ffffff', Shingle: '#5b8def', Tile: '#e07a4f' };
    for (const x of sections || []) {
      if (x.pts.length < 3) continue;
      add(new Polyline3DElement({
        coordinates: [...x.pts, x.pts[0]].map((p) => ({ lat: p.lat, lng: p.lng, altitude: roofHeightAt(roof.planes, p) + 0.35 })),
        altitudeMode: 'ABSOLUTE',
        strokeColor: x.extra ? GOLD : colors[x.material] || '#ffffff', // another building: gold like the outline, edged in its material's color
        strokeWidth: x.extra ? 6 : 5,
        outerColor: x.extra ? colors[x.material] || '#ffffff' : '#031c38',
        outerWidth: 0.4,
        drawsOccludedSegments: true,
      }));
    }
    return;
  }
  for (const p of roof.planes || []) {
    add(new Polygon3DElement({
      outerCoordinates: p.corners,
      altitudeMode: 'ABSOLUTE',
      fillColor: 'rgba(242,182,50,0.28)',
      strokeColor: GOLD,
      strokeWidth: 2,
      drawsOccludedSegments: true,
    }));
  }
}

// ----- Camera controls for the Instant Quote's 3D view (MapControls.jsx): turn (yaw), tilt, zoom, presets, orbit -----
const num = (v) => (typeof v === 'function' ? v() : Number(v));
const wrap = (h) => ((h % 360) + 360) % 360;
const clampTilt = (t) => Math.max(0, Math.min(88, t));
const clampRange = (r) => Math.max(8, Math.min(2500, r));

export function cameraOf(map) {
  if (!map) return null;
  const c = map.center;
  return {
    center: c ? { lat: num(c.lat), lng: num(c.lng), altitude: num(c.altitude) || 0 } : null,
    heading: wrap(num(map.heading) || 0),
    tilt: num(map.tilt) || 0,
    range: num(map.range) || 100,
  };
}

// Stop the first slow turn (and any orbit) once the visitor takes the controls
export function takeControl(map) {
  if (!map) return;
  clearTimeout(map.__qrsSpin);
  map.__qrsOrbit = false;
  map.stopCameraAnimation?.();
}

// Move by a step: d = { heading, tilt, range (a factor) }; smooth when `ms` is given, else immediate (for held buttons and keys)
export function nudgeCamera(map, d, ms = 0) {
  const now = cameraOf(map);
  if (!now?.center) return;
  takeControl(map);
  const next = {
    center: now.center,
    heading: wrap(now.heading + (d.heading || 0)),
    tilt: clampTilt(now.tilt + (d.tilt || 0)),
    range: clampRange(now.range * (d.range || 1)),
  };
  if (ms && map.flyCameraTo) map.flyCameraTo({ endCamera: next, durationMillis: ms });
  else Object.assign(map, { heading: next.heading, tilt: next.tilt, range: next.range });
}

// Set the camera to an exact heading or tilt (the compass, the presets)
export function setCamera(map, part, ms = 600) {
  const now = cameraOf(map);
  if (!now?.center) return;
  takeControl(map);
  const next = { ...now, ...part };
  next.heading = wrap(next.heading);
  next.tilt = clampTilt(next.tilt);
  next.range = clampRange(next.range);
  if (map.flyCameraTo && ms) map.flyCameraTo({ endCamera: next, durationMillis: ms });
  else Object.assign(map, next);
}

export function homeCamera(map, ms = 900) {
  if (!map?.__qrsHome) return;
  takeControl(map);
  if (map.flyCameraTo) map.flyCameraTo({ endCamera: map.__qrsHome, durationMillis: ms });
  else Object.assign(map, map.__qrsHome);
}

// Keep circling the roof until stopped
export function orbitCamera(map, on) {
  if (!map) return false;
  takeControl(map);
  if (!on || !map.flyCameraAround) return false;
  const camera = cameraOf(map);
  map.__qrsOrbit = true;
  map.flyCameraAround({ camera, durationMillis: 24000, repeatCount: 50 });
  return true;
}
