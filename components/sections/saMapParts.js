// The premium service area map's pieces (ServiceArea.jsx with `premium`, on the home pages): pins, popups, county labels and the
// shade outside the area. Plain functions that return Leaflet objects or HTML strings (Leaflet draws markers and popups itself);
// every color and size lives in ServiceArea.css (.sa-premium), so the light and dark themes follow the site's tokens.
import { ALL_PLACES, hasPage, placeLinkName, placePath, REGIONS } from '@/data/locations';
import { OFFICES, PHONE, TEL } from '@/data/site';
import { miles } from '@/lib/geo';

export const OFFICE_CITIES = new Set(OFFICES.map((o) => o.citySlug));
const regionName = (slug) => REGIONS.find((r) => r.slug === slug)?.name || '';
const shortOffice = (name) => name.replace(/ Office$/, '');

// Where a pin sits in the left-to-right sweep that drops the pins in (0 to 1), so they land across the map like a wave
const LNGS = ALL_PLACES.filter((p) => p.lat < 35).map((p) => p.lng);
const MIN_LNG = Math.min(...LNGS), MAX_LNG = Math.max(...LNGS);
const sweep = (lng) => Math.max(0, Math.min(1, (lng - MIN_LNG) / (MAX_LNG - MIN_LNG || 1)));

// A pin for a place: a navy disc with a gold ring for a city with its own page, a smaller dot for the other places we serve
export function placePin(L, place) {
  const city = hasPage(place);
  const size = city ? 20 : 12;
  const delay = Math.round(250 + sweep(place.lng) * 900);
  return L.divIcon({
    className: 'sa-pin ' + (city ? 'sa-pin--city' : 'sa-pin--place'),
    html: `<span class="sa-pin-in" style="--d:${delay}ms"><i></i></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
  });
}

// An office: a larger gold disc with the roof mark and a slow ring around it
export function officePin(L) {
  return L.divIcon({
    className: 'sa-pin sa-pin--office',
    html:
      '<span class="sa-pin-in" style="--d:1300ms"><b class="sa-ring"></b><i><svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M3.5 12.5 12 5l8.5 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M6.5 11v7.5h11V11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg></i></span>',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

// The ZIP that was checked: a small "you" dot with a ripple
export function zipPin(L) {
  return L.divIcon({ className: 'sa-pin sa-pin--zip', html: '<span class="sa-pin-in"><b class="sa-ring"></b><i></i></span>', iconSize: [18, 18], iconAnchor: [9, 9] });
}

export function nearestOffice(lat, lng) {
  let best = OFFICES[0], dist = Infinity;
  OFFICES.forEach((o) => {
    const d = miles([lat, lng], [o.geo.latitude, o.geo.longitude]);
    if (d < dist) { dist = d; best = o; }
  });
  return { office: best, distance: dist };
}

const ARROW = '<span class="sa-arrow" aria-hidden="true">→</span>';

// A place's popup: its county, its name, the nearest office (straight-line miles), its page and the phone number
export function placePopup(place, tr) {
  const { office, distance } = nearestOffice(place.lat, place.lng);
  const near = distance < 1 ? tr('Home of our {office}', { office: office.name }) : tr('Nearest office: {office} · about {n} mi', { office: shortOffice(office.name), n: Math.round(distance) });
  return (
    `<div class="sa-pop-k">${tr(regionName(place.region))}</div>` +
    `<div class="sa-pop-t">${tr('{city} Area', { city: place.city })}</div>` +
    `<div class="sa-pop-m">${near}</div>` +
    `<a class="sa-pop-go" href="${placePath(place)}">${tr('{name} roofing page', { name: placeLinkName(place) })}${ARROW}</a>` +
    `<a class="sa-pop-tel" href="${TEL}">${PHONE}</a>`
  );
}

// An office's popup: name, address, its own phone number, directions and its city's page
export function officePopup(office, tr) {
  const a = office.address;
  const city = ALL_PLACES.find((p) => p.slug === office.citySlug);
  const directions = office.gbpUrl || office.mapUrl;
  return (
    `<div class="sa-pop-k">${tr('QRS office')}</div>` +
    `<div class="sa-pop-t">${office.name}</div>` +
    `<div class="sa-pop-m">${a.street}<br>${a.city}, ${a.region} ${a.postalCode}</div>` +
    `<a class="sa-pop-tel" href="${office.tel || TEL}">${office.phone || PHONE}</a>` +
    `<div class="sa-pop-row">` +
    (city ? `<a class="sa-pop-go" href="${placePath(city)}">${tr('{name} roofing page', { name: placeLinkName(city) })}${ARROW}</a>` : '') +
    (directions ? `<a class="sa-pop-dir" href="${directions}" target="_blank" rel="noopener">${tr('Directions')}</a>` : '') +
    `</div>`
  );
}

// [lng, lat] rings of a GeoJSON feature's outer boundaries (a MultiPolygon has several: Los Angeles County's islands)
const outerRings = (f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map((p) => p[0]));

// Everything outside the service area, as one polygon with the counties cut out as holes: shaded so the area stands out
export function outsideMask(L, features) {
  const world = [[-85, -180], [-85, 180], [85, 180], [85, -180]];
  const holes = features.flatMap(outerRings).map((ring) => ring.map(([lng, lat]) => [lat, lng]));
  return L.polygon([world, ...holes], { interactive: false, stroke: false, className: 'sa-mask', fillOpacity: 1 });
}

// A small spaced-capitals label for each county, placed by hand where it doesn't sit on the pins (the Antelope Valley, off the Orange County
// coast, east of western Riverside County, above the San Bernardino corner); a county not listed here gets the middle of its largest piece.
const LABEL_SPOTS = {
  'Los Angeles County': { at: [34.6, -118.2] },
  'Orange County': { at: [33.45, -118.02] },
  'Western Riverside County': { at: [33.36, -117.22], text: 'Riverside County' },
  'Southwest San Bernardino County': { at: [34.3, -117.42], text: 'San Bernardino County' },
};
export function countyLabels(L, features, tr) {
  return features.map((f) => {
    const name = f.properties?.name || '';
    let spot = LABEL_SPOTS[name];
    if (!spot) {
      const ring = outerRings(f).reduce((big, r) => (r.length > big.length ? r : big));
      let [w, s, e, n] = [Infinity, Infinity, -Infinity, -Infinity];
      ring.forEach(([lng, lat]) => { w = Math.min(w, lng); e = Math.max(e, lng); s = Math.min(s, lat); n = Math.max(n, lat); });
      spot = { at: [(s + n) / 2, (w + e) / 2] };
    }
    return L.marker(spot.at, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({ className: 'sa-county' + (spot.align === 'left' ? ' is-left' : ''), html: `<span>${tr(spot.text || name)}</span>`, iconSize: null }),
    });
  });
}
