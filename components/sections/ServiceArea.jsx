'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from '@/components/ui/icons';
import { ALL_PLACES, hasPage, LOCATIONS, placeLinkName, placePath, REGIONS, regionPath, SERVICE_RADIUS_MI } from '@/data/locations';
import { OFFICES, PHONE, TEL } from '@/data/site';
import { miles, nominatimSearch, pointInGeoJson, zipPrefixServed } from '@/lib/geo';
import { loadLeaflet, qrsPin } from '@/lib/leaflet';
import './ServiceArea.css';
import Mark from '@/components/ui/Mark';
import useLang from '@/components/ui/useLang';
import { countyLabels, OFFICE_CITIES, officePin, officePopup, outsideMask, placePin, placePopup, zipPin } from './saMapParts';

// Regional context only. Coverage polygons and ZIP checks stay independent of the viewport.
const SOUTHERN_CALIFORNIA = [[32.48, -120.7], [35.8, -114.13]];
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// The ZIP answer's icon, drawn in the glyph font (never the web font)
const TONE_ICON = { ok: '✓', maybe: '!', out: '×', busy: '…', err: '!' };

// The QRS location closest to a [lat, lng] point: { location, index, distance } (miles)
function nearestLocation(point) {
  let location = ALL_PLACES[0], index = 0, distance = Infinity;
  ALL_PLACES.forEach((l, i) => {
    const d = miles(point, [l.lat, l.lng]);
    if (d < distance) { distance = d; location = l; index = i; }
  });
  return { location, index, distance };
}

// Service area map: a ZIP code check, the Los Angeles and Orange County borders plus the Inland Empire (western Riverside County
// and the southwest corner of San Bernardino County, from Pomona to Riverside, Corona and Temecula) outlined on an OpenStreetMap
// map (data/serviceAreaOutline.js), a pin for every place and, beside the map (under it on phones), a column of those places
// labelled "Santa Monica Area" and so on. Tapping a label flies the map to that pin and opens its popup; the popup and the label's link
// go to the city's page (a place with no page of its own links to its county page, labelled "County"). The places with no page are also listed by county
// in components/sections/AlsoServing.jsx (OTHER_PLACES in data/locations.js). The map library, its tiles and the outline load only when the map is about to scroll into view. Mobile
// keeps the map still so it never traps a page swipe.
export default function ServiceArea({
  allAreasLink = false, // true: a text link under the map goes to the all-locations hub, /service-areas/ (home page)
  // true: the premium look (home pages): brand-tinted tiles, the area outlined in gold with everything outside it shaded, county labels,
  // custom pins (city pages, other places, gold office pins with their own popups), a map key, a counts strip, a styled ZIP answer and
  // a short entrance (outline drawing in, pins dropping in a west-to-east sweep), all off for reduced motion. Styles: .sa-premium in ServiceArea.css.
  premium = false,
  regionalView = false,
  mapTitle,
  heading = 'Locations We Proudly __Serve__',
  sub = 'The outlined area is where we work: Los Angeles County, Orange County, and the Inland Empire from Pomona to Riverside, Corona and Temecula. Enter your ZIP code to confirm we cover you.',
}) {
  const { tr } = useLang(); // Spanish on /es/ (data/i18n/es.js)
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const mapBox = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const pending = useRef(null); // a location picked before the map was ready
  const map = useRef(null); // { L, map, markers, zipPin, active }

  const [zip, setZip] = useState('');
  const [msg, setMsg] = useState(null);
  const [tone, setTone] = useState('busy'); // the ZIP answer: ok, maybe (inside the outline, call), out, busy (checking), err (bad ZIP)
  const [offline, setOffline] = useState(false);
  const [active, setActive] = useState(-1);

  // Highlight a location in the column and on the map (only uses refs and setActive, so the map's pin clicks can call it). fly: also move the map to
  // it and open its popup; toMap: on phones, scroll the page so the map is in view (the column sits under the map there).
  const select = (i, fly, toMap = false) => {
    setActive(i);
    const m = map.current;
    if (!m) {
      pending.current = fly ? i : null; // the map isn't ready yet: do it when it is
      return;
    }
    if (premium) {
      // the premium pins switch a class, so the marker isn't redrawn (and doesn't replay its drop-in)
      if (m.active > -1) m.markers[m.active].getElement()?.classList.remove('is-active');
      m.active = i;
      m.markers[i].getElement()?.classList.add('is-active');
    } else {
      if (m.active > -1) m.markers[m.active].setIcon(qrsPin(m.L, false));
      m.active = i;
      m.markers[i].setIcon(qrsPin(m.L, true));
    }

    // Keep the selected location visible in the column (when it is a column beside the map)
    const list = listRef.current, li = itemRefs.current[i];
    if (list && li && window.matchMedia('(min-width: 901px)').matches) {
      const top = li.offsetTop, bottom = top + li.offsetHeight;
      if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) list.scrollTo({ top: top - 48, behavior: 'smooth' });
    }
    if (fly) {
      m.map.flyTo(m.markers[i].getLatLng(), 11, { duration: 0.8 });
      if (premium) {
        // open the popup once the map has arrived, so it pans the popup fully into view (on a 360px phone map it was cut off at the top)
        let opened = false;
        const open = () => { if (!opened) { opened = true; m.markers[i].openPopup(); } };
        m.map.once('moveend', open);
        setTimeout(open, 1100);
      } else m.markers[i].openPopup();
      if (toMap && window.matchMedia('(max-width: 900px)').matches) mapBox.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    let cancelled = false, watcher, player, playTimer;
    const mobileLayout = window.matchMedia('(max-width: 900px)').matches;
    const begin = async () => {
      try {
        const [L, { SERVICE_AREA_OUTLINE, SANTA_CLARA_OUTLINE, SERVICE_AREA_BOUNDS }] = await Promise.all([loadLeaflet(), import('@/data/serviceAreaOutline')]);
        if (cancelled || !mapEl.current) return;
        const leafletMap = L.map(mapEl.current, {
          dragging: !mobileLayout,
          touchZoom: !mobileLayout,
          doubleClickZoom: !mobileLayout,
          boxZoom: !mobileLayout,
          keyboard: !mobileLayout,
          scrollWheelZoom: false,
          zoomControl: !premium, // the premium map puts its zoom buttons at the bottom left, out of the popups' way
          attributionControl: true,
          ...(premium ? { zoomSnap: 0.25, zoomDelta: 0.5 } : {}), // the premium map fits the area more closely
        });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          className: premium ? 'sa-tiles' : '',
          referrerPolicy: 'strict-origin-when-cross-origin',
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(leafletMap);
        const features = [...SERVICE_AREA_OUTLINE.features, ...SANTA_CLARA_OUTLINE.features];
        if (premium) {
          L.control.zoom({ position: 'bottomleft' }).addTo(leafletMap);
          const box = leafletMap.getContainer();
          leafletMap.on('popupopen', () => box.classList.add('sa-pop-open')).on('popupclose', () => box.classList.remove('sa-pop-open'));
        }
        if (premium) {
          // Shade outside the area, a soft gold glow under a crisp gold line, a faint fill, and the county names. Colors: ServiceArea.css.
          outsideMask(L, features).addTo(leafletMap);
          const area = { type: 'FeatureCollection', features };
          L.geoJSON(area, { interactive: false, style: { className: 'sa-glow', weight: 9, fill: false } }).addTo(leafletMap);
          const line = L.geoJSON(area, { interactive: false, style: { className: 'sa-line', weight: 2.2, fillOpacity: 1 } }).addTo(leafletMap);
          // pathLength 1 lets the CSS draw the outline in, whatever its real length
          line.eachLayer((l) => l.getElement?.()?.setAttribute('pathLength', '1'));
          countyLabels(L, features, tr).forEach((l) => l.addTo(leafletMap));
        } else {
          L.geoJSON({ type: 'FeatureCollection', features }, {
            interactive: false,
            style: { color: '#062d57', weight: 3, opacity: 0.9, fillColor: '#d4b572', fillOpacity: 0.22 },
          }).addTo(leafletMap);
        }
        const bounds = regionalView ? SOUTHERN_CALIFORNIA : SERVICE_AREA_BOUNDS;
        if (regionalView) {
          const updateDetail = () => mapEl.current?.classList.toggle('sa-overview', leafletMap.getZoom() < 9);
          leafletMap.on('zoomend', updateDetail);
        }
        leafletMap.fitBounds(bounds, premium ? { padding: [12, 12] } : {});

        // A pin for every place: its popup names it and links to its page (a place with no page of its own links to its county's page)
        const markers = ALL_PLACES.map((place, i) => {
          const { city, lat, lng } = place;
          const area = tr('{city} Area', { city });
          if (premium) {
            return L.marker([lat, lng], { icon: placePin(L, place), title: area, alt: area, riseOnHover: true, zIndexOffset: hasPage(place) ? 200 : 0 })
              .addTo(leafletMap)
              .bindPopup(placePopup(place, tr), { className: 'sa-pop', maxWidth: 260, minWidth: 220, autoPanPadding: [14, 58] })
              .on('click', () => select(i, false));
          }
          const link = tr('{name} roofing page', { name: placeLinkName(place) }) + ' →';
          return L.marker([lat, lng], { icon: qrsPin(L, false), title: area, alt: area })
            .addTo(leafletMap)
            .bindPopup('<b>' + area + '</b><a href="' + placePath(place) + '">' + link + '</a><br><a href="' + TEL + '">' + PHONE + '</a>')
            .on('click', () => select(i, false));
        });
        // The offices: gold pins above the others, each with its address, its own number, directions and its city's page
        if (premium) {
          OFFICES.forEach((office) => {
            L.marker([office.geo.latitude, office.geo.longitude], { icon: officePin(L), title: office.name, alt: office.name, zIndexOffset: 1000, riseOnHover: true })
              .addTo(leafletMap)
              .bindPopup(officePopup(office, tr), { className: 'sa-pop sa-pop--office', maxWidth: 270, minWidth: 230, autoPanPadding: [14, 58] });
          });
        }
        map.current = { L, map: leafletMap, markers, zipPin: null, zipLine: null, active: -1, bounds };
        // The entrance plays once, when the map itself is on screen (the map loads 400px early)
        const wrap = wrapRef.current;
        if (premium && wrap && !reduceMotion()) {
          wrap.classList.add('sa-anim');
          const play = () => { wrap.classList.add('sa-play'); player?.disconnect(); clearTimeout(playTimer); };
          const box = (mapBox.current || wrap).getBoundingClientRect();
          if (box.top < window.innerHeight * 0.75 && box.bottom > 0) play();
          else if ('IntersectionObserver' in window) {
            player = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) play(); }, { threshold: 0.3 });
            player.observe(mapBox.current || wrap);
            playTimer = setTimeout(play, 7000); // never leave the pins hidden if the observer doesn't report (a hidden tab, an old browser)
          } else play();
        }
        if (pending.current !== null) select(pending.current, true); // a label was tapped while the map was loading
        pending.current = null;
      } catch {
        if (!cancelled) setOffline(true); // map library didn't load: the ZIP check and the city links still work
      }
    };

    // The map library and its tiles are fetched only once the map is about to scroll into view
    const wrap = wrapRef.current;
    if (wrap && 'IntersectionObserver' in window) {
      watcher = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          watcher.disconnect();
          begin();
        }
      }, { rootMargin: '400px' });
      watcher.observe(wrap);
    } else {
      begin();
    }

    const onFullscreen = () => setTimeout(() => map.current?.map.invalidateSize(), 150);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      cancelled = true;
      watcher?.disconnect();
      player?.disconnect();
      clearTimeout(playTimer);
      document.removeEventListener('fullscreenchange', onFullscreen);
      map.current?.map.remove();
      map.current = null;
    };
  }, [regionalView]);

  // ZIP lookup via OpenStreetMap Nominatim, with an LA/OC ZIP-prefix fallback. Three answers: within SERVICE_RADIUS_MI of one of
  // our cities ("in our service area"), inside the outlined counties but farther out (call to confirm), or outside the outline.
  const onSearch = async (e) => {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) {
      setTone('err');
      setMsg(tr('Please enter a 5-digit ZIP code.'));
      return;
    }
    setTone('busy');
    setMsg(tr('Checking {zip}…', { zip: z }));
    try {
      const hit = await nominatimSearch('postalcode=' + z);
      if (!hit) throw new Error('none');
      const pt = [+hit.lat, +hit.lon];
      const { location, index, distance } = nearestLocation(pt);
      const inArea = distance <= SERVICE_RADIUS_MI;
      const { SERVICE_AREA_OUTLINE, SANTA_CLARA_OUTLINE } = await import('@/data/serviceAreaOutline');
      const insideOutline = inArea || pointInGeoJson(pt, SERVICE_AREA_OUTLINE) || pointInGeoJson(pt, SANTA_CLARA_OUTLINE);
      const m = map.current;
      if (m) {
        m.zipPin?.remove();
        m.zipLine?.remove();
        if (premium) {
          // the ZIP as a "you" dot, with a dashed line to the nearest place we serve
          m.zipPin = m.L.marker(pt, { icon: zipPin(m.L), title: tr('ZIP {zip}', { zip: z }), alt: tr('ZIP {zip}', { zip: z }), zIndexOffset: 1200, keyboard: false }).addTo(m.map);
          m.zipLine = m.L.polyline([pt, [location.lat, location.lng]], { interactive: false, className: 'sa-route', weight: 2, dashArray: '2 7' }).addTo(m.map);
        } else {
          m.zipPin = m.L.circleMarker(pt, { radius: 8, color: '#fff', weight: 3, fillColor: '#062d57', fillOpacity: 1 }).addTo(m.map);
        }
        m.map.flyToBounds(m.L.latLngBounds([pt, [location.lat, location.lng]]).pad(inArea ? 0.6 : 0.3), { duration: 0.8, maxZoom: 12 });
      }
      if (inArea) select(index, false);
      setTone(inArea ? 'ok' : insideOutline ? 'maybe' : 'out');
      setMsg(inArea
        ? <><b>{tr('Good news!')}</b> {tr('{zip} is in our service area. Nearest:', { zip: z })} <Link href={placePath(location)} prefetch={false}>{tr('{city} Area', { city: location.city })}</Link>.</>
        : insideOutline
          ? <><b>{tr('Good news!')}</b> {tr('{zip} is inside the area we serve, a longer drive from our nearest city. Call', { zip: z })} <b>{PHONE}</b> {tr('to confirm scheduling.')}</>
          : <>{tr('{zip} looks outside our current area. Call', { zip: z })} <b>{PHONE}</b> {tr('and we’ll let you know.')}</>);
    } catch {
      setTone(zipPrefixServed(z) ? 'ok' : 'maybe');
      setMsg(zipPrefixServed(z)
        ? <><b>{tr('Good news!')}</b> {tr('{zip} is in our Southern California service area.', { zip: z })}</>
        : <>{tr('{zip} may be outside our area. Call', { zip: z })} <b>{PHONE}</b> {tr('to confirm.')}</>);
    }
  };

  // Back to the whole service area (premium map)
  const resetView = () => {
    const m = map.current;
    if (!m) return;
    m.map.closePopup();
    if (reduceMotion()) m.map.fitBounds(m.bounds, { padding: [12, 12] });
    else m.map.flyToBounds(m.bounds, { duration: 0.8, padding: [12, 12] });
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapRef.current.requestFullscreen?.();
  };

  return (
    <section className={'area' + (premium ? ' sa-premium' : '')} id="service-area">
      <div className="container">
        {heading && <h2><Mark text={tr(heading)} /></h2>}
        {sub && <p className="area-sub">{tr(sub)}</p>}

        <div className="sa-wrap" id="locWrap" ref={wrapRef}>
          <div className="loc-search">
            <div className="loc-search-title">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="15" fill="none" stroke="#d4b572" strokeWidth="1.6" />
                <path d="M16 7.5a6 6 0 0 0-6 6c0 4.5 6 10.5 6 10.5s6-6 6-10.5a6 6 0 0 0-6-6Z" fill="#d4b572" />
                <circle cx="16" cy="13.5" r="2.3" fill="#0f2c55" />
              </svg>
              {mapTitle ? <h1>{mapTitle}</h1> : <span>{tr('Find Your Nearest QRS Service Area')}</span>}
            </div>
            {premium && (
              <ul className="sa-stats" aria-label={tr('The area we serve, in numbers')}>
                {[
                  [LOCATIONS.length, tr('city guides')],
                  [ALL_PLACES.length, tr('places we serve')],
                  [OFFICES.length, tr('offices')],
                  [REGIONS.length, tr('counties')],
                ].map(([n, label]) => (
                  <li key={label}><b>{n}</b><span>{label}</span></li>
                ))}
              </ul>
            )}
            <div className="sa-zip">
              <form className="loc-form" id="locForm" noValidate onSubmit={onSearch}>
                <label htmlFor="locZip" className="sr-only">{tr('ZIP code')}</label>
                {/* A lookup box, not an address form: password managers are told to leave it alone (LastPass otherwise inserts its icon into the form
                    before React loads, which breaks hydration) */}
                <input id="locZip" inputMode="numeric" maxLength={5} autoComplete="off" data-lpignore="true" data-1p-ignore data-bwignore data-form-type="other" placeholder={tr('Enter Zip Code')} value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} />
                <button type="submit" aria-label={tr('Search ZIP code')}>
                  <ArrowRight />
                </button>
              </form>
              <div className={'loc-msg' + (premium && msg ? ' sa-msg is-' + tone : '')} id="locMsg" role="status" aria-live="polite">
                {premium && msg ? <><span className="sa-msg-ic" aria-hidden="true">{TONE_ICON[tone]}</span><span className="sa-msg-t">{msg}</span></> : msg}
              </div>
            </div>
          </div>

          <div className="loc-map-box" ref={mapBox}>
            <div id="qrsMap" ref={mapEl} role="region" aria-label={tr('Map outlining the Los Angeles County, Orange County and Inland Empire area QRS serves')}>
              {offline && (
                <div style={{ display: 'grid', placeItems: 'center', height: '100%', color: '#cfdae5', fontSize: '.9rem' }}>{tr('Map unavailable offline')}</div>
              )}
            </div>
            {premium && (
              <button className="loc-full sa-reset" type="button" aria-label={tr('Show the whole service area')} title={tr('Show the whole service area')} onClick={resetView}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" />
                </svg>
              </button>
            )}
            <button className="loc-full" id="locFull" type="button" aria-label={tr('Toggle full screen map')} onClick={toggleFullscreen}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
              </svg>
            </button>
          </div>

          {premium && (
            <ul className="sa-legend" aria-label={tr('Map key')}>
              <li><i className="k-area" aria-hidden="true" />{tr('Service area')}</li>
              <li><i className="k-city" aria-hidden="true" />{tr('City guide')}</li>
              <li><i className="k-place" aria-hidden="true" />{tr('Other places we serve')}</li>
              <li><i className="k-office" aria-hidden="true" />{tr('QRS office')}</li>
            </ul>
          )}

          {/* The locations: "Santa Monica Area" and so on. The label moves the map to that pin; "Page" opens the city's page. */}
          <div className="sa-list" ref={listRef} role="group" aria-label={tr('Our locations')}>
            {REGIONS.map((region) => (
              <div className="sa-region" key={region.slug}>
                <h3>
                  {tr(region.name)}
                  {premium && <span className="sa-count">{ALL_PLACES.filter((p) => p.region === region.slug).length}</span>}
                </h3>
                <ul>
                  {ALL_PLACES.filter((p) => p.region === region.slug).map((place) => {
                    const { city, slug } = place;
                    const i = ALL_PLACES.indexOf(place);
                    return (
                      <li className={'sa-item' + (active === i ? ' active' : '')} key={slug} ref={(el) => { itemRefs.current[i] = el; }}>
                        <button type="button" className="sa-pick" aria-pressed={active === i} onClick={() => select(i, true, true)}>
                          {premium && <i className={'sa-dot ' + (OFFICE_CITIES.has(slug) ? 'is-office' : hasPage(place) ? 'is-city' : 'is-place')} aria-hidden="true" />}
                          <span>{tr('{city} Area', { city })}</span>
                          {premium && OFFICE_CITIES.has(slug) && <em className="sa-tag">{tr('Office')}</em>}
                        </button>
                        <Link className="sa-go" href={placePath(place)} prefetch={false} aria-label={tr('{name} roofing page', { name: placeLinkName(place) })}>
                          {tr(hasPage(place) || place.servedBy ? 'Page' : 'County')} <ArrowRight />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {allAreasLink && (
          <p className="sa-all">
            <Link className="text-link" href="/service-areas/" prefetch={false}>{tr('View all service areas')}</Link>
          </p>
        )}
      </div>
    </section>
  );
}
