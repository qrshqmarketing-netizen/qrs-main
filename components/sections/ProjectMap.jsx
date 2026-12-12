'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from '@/components/ui/icons';
import { ALL_PLACES, REGIONS } from '@/data/locations';
import { OFFICES } from '@/data/site';
import { miles, nominatimSearch } from '@/lib/geo';
import { loadLeaflet } from '@/lib/leaflet';
import { countyLabels, officePin, officePopup, outsideMask, zipPin } from './saMapParts';
import './ServiceArea.css'; // the premium map's shell and skin (#project-map.sa-premium shares the home pages' styles)
import './ProjectMap.css';

// A visitor farther than this from every project (by IP location) keeps the overview of all pins
const NEARBY_MI = 100;
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TONE_ICON = { ok: '✓', busy: '…', err: '!' };
const tr = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? vars[k] : ''));
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// The project closest to a [lat, lng] point: { index, distance } (miles)
function nearestProject(projects, point) {
  let index = 0, distance = Infinity;
  projects.forEach((p, i) => {
    const d = miles(point, p.geo);
    if (d < distance) { distance = d; index = i; }
  });
  return { index, distance };
}
// The county a project is in: the county of the place nearest its pin
const regionOf = (geo) => ALL_PLACES.reduce((best, pl) => { const d = miles(geo, [pl.lat, pl.lng]); return d < best.d ? { d, region: pl.region } : best; }, { d: Infinity, region: null }).region;
// The project's photo at card size, through the site's image optimizer
const thumb = (src, w = 384) => (src && src.startsWith('/') ? `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=60` : src);

// A project pin: a navy disc with a gold ring and a small roof, dropping in west to east (the delay comes from its longitude)
function projectPin(L, delay) {
  return L.divIcon({
    className: 'sa-pin sa-pin--city sa-pin--proj',
    html: `<span class="sa-pin-in" style="--d:${delay}ms"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 13 12 6.5l7.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></i></span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -16],
  });
}
// A project's popup: the photo, the place, the title, the kind of work and its photo count, and a button to the project
function projectPopup(p) {
  return (
    (p.image ? `<img class="pm-pop-img" src="${esc(thumb(p.image))}" alt="" loading="lazy" width="384" height="216">` : '') +
    `<div class="sa-pop-k">${esc(p.place)}</div>` +
    `<div class="sa-pop-t">${esc(p.label || p.title)}</div>` +
    (p.photos ? `<div class="sa-pop-m">${p.photos} job photos and the story of the work</div>` : '') +
    `<a class="sa-pop-go" href="${esc(p.path)}">View the project<span class="sa-arrow" aria-hidden="true">→</span></a>`
  );
}

// Map of finished projects on /projects/, in the premium map's look (owner, December 11 2026; the home pages' service area map,
// ServiceArea.jsx with `premium`): the navy band with the counts and the ZIP search, the tinted map with the service area outlined in gold
// and everything outside it shaded, a pin per project (photo popup with a button to its page), the offices, a map key and the projects
// listed by county (each name moves the map to it; "View" opens its page, so every project stays a crawlable link).
// projects: [{ title, label, path, place, geo: [lat, lng], image, photos }] (PROJECT_PAGES). heading, sub: optional.
// On load it zooms to the project closest to the visitor's approximate IP location; a ZIP code search does the same for that ZIP.
export default function ProjectMap({ projects, heading, sub }) {
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const mapBox = useRef(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const pending = useRef(null);
  const map = useRef(null); // { L, map, markers, zipPin, zipLine, active, bounds }

  const [active, setActive] = useState(-1);
  const [zip, setZip] = useState('');
  const [msg, setMsg] = useState(null);
  const [tone, setTone] = useState('busy');
  const [offline, setOffline] = useState(false);

  const rows = projects.map((p, i) => ({ ...p, i, region: p.geo ? regionOf(p.geo) : null, photos: Array.isArray(p.photos) ? p.photos.length : p.photos || 0 }));
  const groups = REGIONS.map((r) => ({ ...r, items: rows.filter((p) => p.region === r.slug) })).filter((g) => g.items.length);
  const places = new Set(projects.map((p) => (p.place || '').replace(/\s*\d{5}.*$/, '').trim())).size;

  // Highlight a project (refs and setState only, so the map's click handlers can call it)
  const select = (i, fly) => {
    setActive(i);
    const m = map.current;
    if (!m) {
      pending.current = fly ? i : null;
      return;
    }
    if (m.active > -1) m.markers[m.active].getElement()?.classList.remove('is-active');
    m.active = i;
    m.markers[i].getElement()?.classList.add('is-active');
    const list = listRef.current, li = itemRefs.current[i];
    if (list && li && window.matchMedia('(min-width: 901px)').matches) {
      const top = li.offsetTop, bottom = top + li.offsetHeight;
      if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) list.scrollTo({ top: top - 48, behavior: 'smooth' });
    }
    if (fly) {
      m.map.flyTo(projects[i].geo, 13, { duration: 0.8 });
      // open the popup once the map has arrived, so it pans fully into view
      let opened = false;
      const open = () => { if (!opened) { opened = true; m.markers[i].openPopup(); } };
      m.map.once('moveend', open);
      setTimeout(open, 1200);
      if (!window.matchMedia('(min-width: 901px)').matches) mapBox.current?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    let cancelled = false, watcher = null, player = null, playTimer = 0;
    const begin = async () => {
      try {
        const mobileLayout = window.matchMedia('(max-width: 900px)').matches;
        const [L, { SERVICE_AREA_OUTLINE, SANTA_CLARA_OUTLINE }] = await Promise.all([loadLeaflet(), import('@/data/serviceAreaOutline')]);
        if (cancelled || !mapEl.current) return;
        const leafletMap = L.map(mapEl.current, {
          dragging: !mobileLayout,
          touchZoom: !mobileLayout,
          doubleClickZoom: !mobileLayout,
          boxZoom: !mobileLayout,
          keyboard: !mobileLayout,
          scrollWheelZoom: false,
          zoomControl: false,
          zoomSnap: 0.25,
          zoomDelta: 0.5,
        });
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          className: 'sa-tiles',
          referrerPolicy: 'strict-origin-when-cross-origin',
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(leafletMap);
        L.control.zoom({ position: 'bottomleft' }).addTo(leafletMap);
        const box = leafletMap.getContainer();
        leafletMap.on('popupopen', () => box.classList.add('sa-pop-open')).on('popupclose', () => box.classList.remove('sa-pop-open'));

        // The service area: shaded outside, a gold glow under a gold line, the county names
        const features = [...SERVICE_AREA_OUTLINE.features, ...SANTA_CLARA_OUTLINE.features];
        outsideMask(L, features).addTo(leafletMap);
        const area = { type: 'FeatureCollection', features };
        L.geoJSON(area, { interactive: false, style: { className: 'sa-glow', weight: 9, fill: false } }).addTo(leafletMap);
        const line = L.geoJSON(area, { interactive: false, style: { className: 'sa-line', weight: 2.2, fillOpacity: 1 } }).addTo(leafletMap);
        line.eachLayer((l) => l.getElement?.()?.setAttribute('pathLength', '1'));
        countyLabels(L, features, tr).forEach((l) => l.addTo(leafletMap));

        // A pin per project, dropping in west to east
        const lngs = projects.map((p) => p.geo[1]);
        const w = Math.min(...lngs), e = Math.max(...lngs);
        const markers = projects.map((p, i) =>
          L.marker(p.geo, { icon: projectPin(L, Math.round(250 + ((p.geo[1] - w) / (e - w || 1)) * 900)), title: p.title, alt: p.title, riseOnHover: true, zIndexOffset: 200 })
            .addTo(leafletMap)
            .bindPopup(projectPopup(rows[i]), { className: 'sa-pop pm-pop', maxWidth: 280, minWidth: 240, autoPanPadding: [14, 58] })
            .on('click', () => select(i, false))
        );
        // The offices, above the project pins
        OFFICES.filter((o) => o.geo?.latitude < 35).forEach((office) => {
          L.marker([office.geo.latitude, office.geo.longitude], { icon: officePin(L), title: office.name, alt: office.name, zIndexOffset: 1000, riseOnHover: true })
            .addTo(leafletMap)
            .bindPopup(officePopup(office, tr), { className: 'sa-pop sa-pop--office', maxWidth: 270, minWidth: 230, autoPanPadding: [14, 58] });
        });
        const bounds = L.featureGroup(markers).getBounds().pad(0.12);
        leafletMap.fitBounds(bounds, { padding: [12, 12], maxZoom: 12 });
        map.current = { L, map: leafletMap, markers, zipPin: null, zipLine: null, active: -1, bounds };

        // The entrance plays once, when the map itself is on screen
        const wrap = wrapRef.current;
        if (wrap && !reduceMotion()) {
          wrap.classList.add('sa-anim');
          const play = () => { wrap.classList.add('sa-play'); player?.disconnect(); clearTimeout(playTimer); };
          const r = (mapBox.current || wrap).getBoundingClientRect();
          if (r.top < window.innerHeight * 0.75 && r.bottom > 0) play();
          else if ('IntersectionObserver' in window) {
            player = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) play(); }, { threshold: 0.3 });
            player.observe(mapBox.current || wrap);
            playTimer = setTimeout(play, 7000); // never leave the pins hidden
          } else play();
        }
        if (pending.current !== null) select(pending.current, true);
        pending.current = null;

        // Start on the project closest to the visitor, unless they've already picked one or searched a ZIP code
        fetch('/api/location/')
          .then((res) => res.json())
          .then(({ lat, lng }) => {
            const m = map.current;
            if (cancelled || !m || lat == null || m.active > -1) return;
            const { index, distance } = nearestProject(projects, [lat, lng]);
            if (distance > NEARBY_MI) return;
            m.map.setView(projects[index].geo, 12);
            select(index, false);
            setTone('ok');
            setMsg((current) => current || <>The closest project to you: <b>{projects[index].label || projects[index].title}</b>, {projects[index].place}.</>);
          })
          .catch(() => {}); // no location: keep the overview of every project
      } catch {
        if (!cancelled) setOffline(true); // map library didn't load: the list still works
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
    } else begin();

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ZIP lookup via OpenStreetMap Nominatim: show that ZIP, a dashed line to the closest project and how far it is
  const onSearch = async (e) => {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) {
      setTone('err');
      setMsg('Please enter a 5-digit ZIP code.');
      return;
    }
    setTone('busy');
    setMsg('Checking ' + z + '…');
    try {
      const m = map.current;
      const hit = await nominatimSearch('postalcode=' + z);
      if (!hit || !m) throw new Error('none');
      const pt = [+hit.lat, +hit.lon];
      const { index, distance } = nearestProject(projects, pt);
      m.zipPin?.remove();
      m.zipLine?.remove();
      m.zipPin = m.L.marker(pt, { icon: zipPin(m.L), interactive: false, keyboard: false, zIndexOffset: 1500 }).addTo(m.map);
      m.zipLine = m.L.polyline([pt, projects[index].geo], { interactive: false, className: 'sa-route', weight: 2, dashArray: '2 7' }).addTo(m.map);
      select(index, false);
      m.map.flyToBounds(m.L.latLngBounds([pt, projects[index].geo]).pad(0.5), { duration: 0.8, maxZoom: 12 });
      const away = distance < 1 ? 'less than a mile away' : `about ${Math.round(distance)} mile${Math.round(distance) === 1 ? '' : 's'} away`;
      setTone('ok');
      setMsg(<>Closest to {z}: <b>{projects[index].label || projects[index].title}</b>, {away}.</>);
    } catch {
      setTone('err');
      setMsg(<>We couldn&rsquo;t find {z}. Check the ZIP code and try again.</>);
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrapRef.current.requestFullscreen?.();
  };
  const resetView = () => {
    const m = map.current;
    if (!m) return;
    m.map.closePopup();
    if (reduceMotion()) m.map.fitBounds(m.bounds, { padding: [12, 12], maxZoom: 12 });
    else m.map.flyToBounds(m.bounds, { duration: 0.8, padding: [12, 12], maxZoom: 12 });
  };

  return (
    <section className="area proj-area sa-premium" id="project-map">
      <div className="container">
        {heading && <h2>{heading}</h2>}
        {sub && <p className="area-sub">{sub}</p>}

        <div className="sa-wrap" ref={wrapRef}>
          <div className="loc-search">
            <div className="loc-search-title">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="15" fill="none" stroke="#d4b572" strokeWidth="1.6" />
                <path d="M16 7.5a6 6 0 0 0-6 6c0 4.5 6 10.5 6 10.5s6-6 6-10.5a6 6 0 0 0-6-6Z" fill="#d4b572" />
                <circle cx="16" cy="13.5" r="2.3" fill="#0f2c55" />
              </svg>
              <span>Find the Project Closest to You</span>
            </div>
            <ul className="sa-stats" aria-label="Our projects, in numbers">
              {[
                [projects.length, 'finished projects'],
                [places, 'neighborhoods & cities'],
                [groups.length, groups.length === 1 ? 'county' : 'counties'],
                [OFFICES.length, 'offices'],
              ].map(([n, label]) => (
                <li key={label}><b>{n}</b><span>{label}</span></li>
              ))}
            </ul>
            <div className="sa-zip">
              <form className="loc-form" noValidate onSubmit={onSearch}>
                <label htmlFor="projZip" className="sr-only">ZIP code</label>
                <input id="projZip" inputMode="numeric" maxLength={5} autoComplete="off" data-lpignore="true" data-1p-ignore data-bwignore data-form-type="other" placeholder="Enter Zip Code" value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} />
                <button type="submit" aria-label="Search ZIP code">
                  <ArrowRight />
                </button>
              </form>
              <div className={'loc-msg' + (msg ? ' sa-msg is-' + tone : '')} role="status" aria-live="polite">
                {msg ? <><span className="sa-msg-ic" aria-hidden="true">{TONE_ICON[tone]}</span><span className="sa-msg-t">{msg}</span></> : null}
              </div>
            </div>
          </div>

          <div className="loc-map-box" ref={mapBox}>
            <div className="proj-map" ref={mapEl} role="region" aria-label="Map of QRS roofing projects">
              {offline && (
                <div style={{ display: 'grid', placeItems: 'center', height: '100%', color: '#cfdae5', fontSize: '.9rem' }}>Map unavailable offline</div>
              )}
            </div>
            <button className="loc-full sa-reset" type="button" aria-label="Show every project" title="Show every project" onClick={resetView}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3" />
              </svg>
            </button>
            <button className="loc-full" type="button" aria-label="Toggle full screen map" onClick={toggleFullscreen}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
              </svg>
            </button>
          </div>

          <ul className="sa-legend" aria-label="Map key">
            <li><i className="k-area" aria-hidden="true" />Service area</li>
            <li><i className="k-city k-proj" aria-hidden="true" />Finished project</li>
            <li><i className="k-office" aria-hidden="true" />QRS office</li>
          </ul>

          {/* The projects by county: the name moves the map to it; "View" opens its page */}
          <div className="sa-list" ref={listRef} role="group" aria-label="Our projects">
            {groups.map((g) => (
              <div className="sa-region" key={g.slug}>
                <h3>
                  {g.name}
                  <span className="sa-count">{g.items.length}</span>
                </h3>
                <ul>
                  {g.items.map((p) => (
                    <li className={'sa-item pm-item' + (active === p.i ? ' active' : '')} key={p.path} ref={(el) => { itemRefs.current[p.i] = el; }}>
                      <button type="button" className="sa-pick" aria-pressed={active === p.i} onClick={() => select(p.i, true)}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {p.image && <img className="pm-thumb" src={thumb(p.image, 96)} alt="" width="44" height="34" loading="lazy" />}
                        <span>
                          {p.label || p.title}
                          <small>{p.place}</small>
                        </span>
                      </button>
                      <Link className="sa-go" href={p.path} prefetch={false} aria-label={'View the project: ' + p.title}>
                        View <ArrowRight />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
