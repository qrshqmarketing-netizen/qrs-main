'use client';

import ContactConsent from '@/components/ui/ContactConsent';
import { CONSENT_VERSION } from '@/data/consent';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { QUOTE_PAGE_PATH } from '@/data/pages/freeRoofEstimate';
import { flushSync } from 'react-dom';
import { CloseIcon } from '@/components/ui/icons';
import { COATING, FINANCE, FINANCING_URL, PRICING, SHINGLE_LAYERS } from '@/data/instantQuote';
import { currentAttribution } from '@/lib/attribution';
import { trackEvent, trackLead } from '@/lib/tracking';
import { PHONE, TEL } from '@/data/site';
import { postLead } from '@/lib/endpoints';
import NewsletterCheck from '@/components/ui/NewsletterCheck';
import { subscribeNewsletter } from '@/lib/subscribeClient';
import { loadLeaflet, qrsPin } from '@/lib/leaflet';
import { can3d, drawRoof3d, show3d } from '@/lib/roof3d';
import { fetchRoofImagery, latLngToPixel, simplify, traceRing } from '@/lib/roofImagery';
import { fetchParcel, splitByLot } from '@/lib/parcel';
import { EDGE_TYPES } from '@/lib/roofEdges';
import { autoMaterials, likelyMaterial, mixFor, shapeRoof, sizeFor } from '@/lib/roofShape';
import { useExtraSizes } from '@/lib/useExtraSizes';
import OutlineEditor from './OutlineEditor';
import MapControls from './MapControls';
import RoofReport from './RoofReport';
import { printRoofReport } from '@/lib/printRoofReport';
import { buildingInsights, DEMO, fmt, geocode, money, monthly, priceCoating, priceFor, priceMix, styleOf, summarize } from '@/lib/roofQuote';
import './InstantQuote.css';

const SECTION_COLORS = { Flat: '#ffffff', Shingle: '#5b8def', Tile: '#e07a4f' };
const NO_HOLES = []; // a stable empty list, so the outline memo below doesn't rebuild every render

const STEPS = ['Address', 'Pitch', 'Stories', 'Roof', 'Contact', 'Estimate'];
const MAP_STEP = 6; // the estimate page, where the map and the measurements show
const PITCHES = [
  { value: 'Flat', note: '0–1/12', path: 'M4 11h36M4 16h36' },
  { value: 'Low', note: '2–3/12', path: 'M3 19 22 12l19 7Z' },
  { value: 'Conventional', note: '4–8/12', path: 'M5 21 22 7l17 14Z' },
  { value: 'Steep', note: '9+/12', path: 'M9 22 22 2l13 20Z' },
];
const PITCH_VALUES = PITCHES.map((p) => p.value);
const ROOF_TYPES = ['Tile', 'Shingle', 'Flat', 'Not sure'];
const MATERIALS = Object.keys(PRICING);
const STORIES = ['1 story', '2 stories', '3+ stories'];
const ERRORS = {
  addr: { msg: "We couldn't find that address. Try adding the city or ZIP code.", canSkip: true },
  geo: { msg: "We couldn't get your location. Type the address instead.", canSkip: false },
  roof: { msg: "Google doesn't have roof data for this address yet.", canSkip: true },
  api: { msg: 'Something went wrong while measuring.', canSkip: true },
};
const LONGEST_TERM = Math.max(...FINANCE.terms);

// Multi-select choices: adds or removes `value`, keeping the list in `order`.
// `alone` is a choice that can't be combined with others ("Not sure").
function toggle(list, value, order, alone) {
  const next = list.includes(value) ? list.filter((v) => v !== value) : value === alone ? [value] : [...list.filter((v) => v !== alone), value];
  return order.filter((v) => next.includes(v));
}

// "Instant Quote" tab on the right edge: address → roof measurement → contact → price range + financing.
// Prices and settings live in data/instantQuote.js; the measuring logic in lib/roofQuote.js.
const MAX_FIXES = 5; // map taps per address (see pickBuilding)
// The outline editor (adjust the outline and edges, mark sections and solar panels, add roof we missed): hidden for now (owner, December 11
// 2026); the code stays, and the team's Roof measure page keeps it. true brings the buttons back.
const SHOW_ADJUST = false;

// openFrom: a button tapped before this was loaded (InstantQuoteLoader), which opens the drawer; onReady: told once the
// drawer is mounted and listening for its own buttons.
// inline: the same four steps as a card in the page instead of the side tab and drawer (the Free Online Roof Estimate page,
// app/free-roof-estimate/page.js): always open, no tab, shade, close button or focus trap; title/kicker replace the drawer's heading.
export default function InstantQuote({ openFrom = null, onReady, inline = false, titleTag = 'h2', lead = '', title = 'Instant Quote', kicker = 'Free roof measurement · 30 seconds', tabTo = null, tabLabel = 'Instant Quote' }) {
  const [open, setOpen] = useState(inline);
  const [step, setStep] = useState(1);
  // Funnel events for GA4 (December 16 2026): iq_step with the step reached (2 pitch, 3 stories, 4 roof now, 5 contact, 6 estimate; since
  // December 17), once each per visit to the step, iq_error when measuring fails, and generate_lead when the contact step is sent.
  const seenStep = useRef(1);
  useEffect(() => {
    if (step === seenStep.current) return;
    seenStep.current = step;
    if (step > 1) trackEvent('iq_step', { step, step_name: STEPS[step - 1], iq_page: inline ? 'page' : 'drawer' });
  }, [step, inline]);
  const [news, setNews] = useState(true); // "email me the latest news": checked by default (owner, November 12 2026), counts only with an email, and a confirmation email still has to be clicked
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [roof, setRoof] = useState(null); // measured roof, or null when entered by hand
  const [address, setAddress] = useState('');
  const [sqft, setSqft] = useState({ value: 1800, max: 6000, step: 10 });
  const [pitches, setPitches] = useState([]); // several allowed, e.g. a conventional roof with a flat section
  const [roofTypes, setRoofTypes] = useState(['Not sure']);
  // The visitor's own answers always win over what Google's imagery suggests (owner, December 17 2026: a shingle roof was priced as a flat
  // roof with parapets): once they have touched the pitch or "What's on the roof now", the detection no longer changes it
  const typesTouched = useRef(false);
  const pitchTouched = useRef(false);
  const [stories, setStories] = useState('');
  const [layers, setLayers] = useState(''); // old shingle layers to tear off (owner, December 8 2026)
  const [quote, setQuote] = useState(null);
  const [term, setTerm] = useState(FINANCE.defaultTerm);

  const rootRef = useRef(null);
  const drawerRef = useRef(null);
  const tabRef = useRef(null);
  const bodyRef = useRef(null);
  const addrRef = useRef(null);
  const closeRef = useRef(null);
  const contactRef = useRef(null);
  const sendingLead = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [contactError, setContactError] = useState('');
  const mapEl = useRef(null);
  const wrapEl = useRef(null);
  // Full screen: the browser's own full screen where it has one for elements, else (iPhone) the map fills the window with CSS
  const [full, setFull] = useState(false);
  // The roof data card in the full-screen map: open on wider screens, folded on phones so the map stays in view
  const [dataOpen, setDataOpen] = useState(true);
  // The roof report's print and save buttons are for signed-in team members only (owner, December 8 2026): asked once, when a roof is measured
  const [teamUser, setTeamUser] = useState(false);
  const askedTeam = useRef(false);
  function toggleFull() {
    const el = wrapEl.current;
    if (!el) return;
    if (mapEl.current) mapEl.current.__qrsQuiet = Date.now(); // the 3D map ignores the tap that reaches it through the button
    if (full) {
      if (document.fullscreenElement) document.exitFullscreen?.();
      setFull(false);
    } else {
      setDataOpen(window.innerWidth >= 621);
      setFull(true);
      el.requestFullscreen?.().catch(() => {});
    }
  }
  useEffect(() => {
    const sync = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    const esc = (e) => e.key === 'Escape' && setFull(false);
    document.addEventListener('fullscreenchange', sync);
    window.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      window.removeEventListener('keydown', esc);
    };
  }, []);
  useEffect(() => {
    const t = setTimeout(() => map.current?.map.invalidateSize(), 80);
    return () => clearTimeout(t);
  }, [full]);
  const map = useRef(null); // { map, layer }
  const busyRef = useRef(false);
  const pickRef = useRef(null); // the latest pickBuilding, for the map's click handler
  const fixes = useRef(0); // map taps used for this address
  // Google could only estimate where this address sits on the street, so the building we measured may be a neighbor's (see geocode)
  const [unsure, setUnsure] = useState(false);
  const openerRef = useRef(null);
  const stepRef = useRef(step); // latest values for timers
  const openRef = useRef(open);

  useEffect(() => {
    stepRef.current = step;
    openRef.current = open;
  }, [step, open]);

  // opener: the button that opened the drawer, so focus can return to it (the tab is hidden on phones)
  function openDrawer(opener) {
    if (inline) {
      // A "Get an Instant Quote" button on the page: bring the estimator into view and start at the address
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (stepRef.current === 1) setTimeout(() => addrRef.current?.focus({ preventScroll: true }), 450);
      return;
    }
    openerRef.current = opener || tabRef.current;
    setOpen(true);
    setTimeout(() => {
      (stepRef.current === 1 ? addrRef : closeRef).current.focus({ preventScroll: true });
      map.current?.map.invalidateSize();
    }, 330);
  }

  function closeDrawer() {
    setOpen(false);
    (openerRef.current || tabRef.current)?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!inline) document.body.classList.toggle('rm-lock', open);
  }, [open, inline]);

  const firstStep = useRef(true);
  useEffect(() => {
    if (!inline) {
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      return;
    }
    // In the page: a new step brings the top of the estimator back into view when it has scrolled above the screen
    if (firstStep.current) {
      firstStep.current = false;
      return;
    }
    const top = rootRef.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 0) rootRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step, inline]);

  // Any element with a data-rm-open attribute opens the drawer (handy for extra buttons)
  useEffect(() => {
    const onClick = (e) => {
      const opener = e.target.closest('[data-rm-open]');
      if (opener) {
        e.preventDefault();
        openDrawer(opener);
      }
    };
    document.addEventListener('click', onClick);
    onReady?.(); // from here on the loader leaves clicks to this listener
    return () => document.removeEventListener('click', onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A button was tapped while this was still loading: open after one paint, so the drawer slides in
  useEffect(() => {
    if (!openFrom) return undefined;
    const t = setTimeout(() => openDrawer(openFrom), 40);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openFrom]);

  // ----- Step 1 → 2 -----
  // Step 2 works two ways: pre-filled from the Solar API, or entered by hand when there's no roof data
  function applyRoof(r) {
    typesTouched.current = false;
    pitchTouched.current = false;
    setRoof(r);
    setPitches(r ? [styleOf(r.rise)] : []);
    if (r) {
      setSqft({ value: r.sqft, max: Math.max(6000, Math.ceil((r.sqft * 1.5) / 50) * 50), step: 1 });
      if (styleOf(r.rise) === 'Flat') setRoofTypes(['Flat']);
    } else {
      setSqft({ value: 1800, max: 6000, step: 10 });
    }
    setStep(2);
  }

  async function measure(getPoint) {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    setError(null);
    try {
      const pt = await getPoint();
      applyRoof(summarize(await buildingInsights(pt.lat, pt.lng), pt.label, pt));
      setUnsure(pt.precise === false);
    } catch (e) {
      setError(ERRORS[e] || ERRORS.api);
      trackEvent('iq_error', { reason: ERRORS[e] ? String(e) : 'api' });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  // Tapping the map re-measures the building at that spot, for when the address landed on a neighbor, a garage or an ADU.
  // At most MAX_FIXES taps per address (each one is a Solar API lookup); a failed tap just keeps the current roof.
  async function pickBuilding(latlng) {
    if (busyRef.current || fixes.current >= MAX_FIXES || !roof) return;
    fixes.current += 1;
    busyRef.current = true;
    setBusy(true);
    try {
      const pt = { lat: latlng.lat, lng: latlng.lng };
      applyRoof(summarize(await buildingInsights(pt.lat, pt.lng), roof.label, pt));
      setUnsure(false);
    } catch {
      // no roof data at that spot: keep what's shown
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }
  pickRef.current = pickBuilding;

  const onAddress = (e) => {
    e.preventDefault();
    const q = address.trim();
    fixes.current = 0;
    if (q) measure(() => geocode(q));
  };

  // The roof: Google's photorealistic 3D view with the roof sections the Solar API found outlined (lib/roof3d.js), or, without it,
  // a flat satellite map with the same sections outlined and one pin on the building's center
  const [flat, setFlat] = useState(null); // null until the browser says whether 3D can run (same on the server and the first render)
  useEffect(() => {
    setFlat((f) => f || !can3d());
    const off = () => setFlat(true);
    window.addEventListener('qrs-3d-failed', off);
    return () => window.removeEventListener('qrs-3d-failed', off);
  }, []);

  // What Google's imagery says about the roof (lib/roofImagery.js): its traced outline for the map, a top-down picture and the roof report
  // for step 4. One extra Solar API request (data layers) per measured building.
  const [imagery, setImagery] = useState(null);
  useEffect(() => {
    if (!roof || DEMO) return;
    let cancelled = false;
    fetchRoofImagery(roof.center, roof.bounds).then(
      (data) => !cancelled && setImagery({ roof, data }),
      () => {} // nothing read: the map keeps the roof sections and the report shows the measurements only
    );
    return () => {
      cancelled = true;
    };
  }, [roof]);
  const baseImagery = imagery?.roof === roof ? imagery.data : null;
  useEffect(() => {
    if (!roof || askedTeam.current) return;
    askedTeam.current = true;
    fetch('/api/admin/me/', { credentials: 'same-origin', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTeamUser(Boolean(d?.admin)))
      .catch(() => {});
  }, [roof]);

  // The outline as the visitor fixed it by hand (OutlineEditor): points in picture pixels, for this roof only
  const [edit, setEdit] = useState(null);
  const [editing, setEditing] = useState(false);
  const fixed = edit?.roof === roof ? edit.pts : null;
  const fixedHoles = edit?.roof === roof ? edit.holes || NO_HOLES : NO_HOLES;
  const fixedSections = edit?.roof === roof ? edit.sections || NO_HOLES : NO_HOLES; // material sections: [{ pts, material }]
  const fixedMain = edit?.roof === roof ? edit.main : null;
  const fixedExtras = edit?.roof === roof ? edit.extras || NO_HOLES : NO_HOLES; // other buildings added by hand: [{ pts, material }]
  const fixedSolar = edit?.roof === roof ? edit.solar || null : null; // solar panel areas marked by hand: [pts]
  const fixedEdges = edit?.roof === roof ? edit.edges || NO_HOLES : NO_HOLES; // edge types set by hand: [{ type, h }] per outline edge
  const fixedMeasures = edit?.roof === roof ? edit.measures || NO_HOLES : NO_HOLES; // measurements (lib/roofMeasure.js)
  // The imagery with the hand edits laid over it (lib/roofShape.js, shared with the team's measuring workspace). Built once per change, so
  // the maps redraw only when the outline really changes.
  const roofImagery = useMemo(
    () => shapeRoof(baseImagery, roof, edit?.roof === roof ? edit : null),
    [baseImagery, roof, edit]
  );
  // The roof sections grouped by the way they face, small slivers folded together, for the "roof breakdown" list
  const sideGroups = useMemo(() => {
    if (!roof?.facets?.length) return [];
    const total = roof.facets.reduce((a, f) => a + f.sqft, 0) || 1;
    const by = new Map();
    for (const f of roof.facets) {
      const key = f.facing === 'Flat section' ? 'Flat parts' : f.facing.replace('-facing', '-facing side');
      const g = by.get(key) || { label: key, sqft: 0, count: 0, rises: [] };
      g.sqft += f.sqft; g.count += 1; g.rises.push(f.rise);
      by.set(key, g);
    }
    const big = []; const small = { label: 'Small pieces', sqft: 0, count: 0, rises: [] };
    for (const g of by.values()) {
      if (g.sqft >= total * 0.03) big.push(g);
      else { small.sqft += g.sqft; small.count += g.count; small.rises.push(...g.rises); }
    }
    big.sort((a, b) => b.sqft - a.sqft);
    if (small.count) big.push(small);
    // Roof in the total that Google couldn't split into sections (summarize: unsplit); shown so the rows add up
    const rest = roof.unsplit >= total * 0.03 ? [{ label: 'Not split into sections', sqft: roof.unsplit, count: 0, rises: [], pitch: 'pitch not measured' }] : [];
    return big.map((g) => {
      // Leave out near-vertical readings (walls or tree edges Google took for a roof section; over 14/12), as summarize does
      const rises = g.rises.filter((r) => r <= 14);
      const lo = Math.min(...(rises.length ? rises : g.rises)), hi = Math.max(...(rises.length ? rises : g.rises));
      return { ...g, pitch: g.label === 'Flat parts' ? 'Flat' : lo === hi ? `${lo}/12 pitch` : `${lo}–${hi}/12 pitch` };
    }).concat(rest);
  }, [roof]);
  const traced = roofImagery?.outline || null;
  const tracedHoles = roofImagery?.holes || null;
  const tracedSections = roofImagery?.sections || null;
  // A roof marked in sections of different materials: each material's share of the roof (from above), applied to the roof size
  // Other buildings drawn by hand, measured in Google's data (lib/useExtraSizes.js); the size follows when a lookup comes back
  const extraSizes = useExtraSizes(roof, baseImagery?.picture, fixedExtras);
  const extrasSqft = roof && baseImagery?.picture && fixedExtras.length ? sizeFor(roof, baseImagery.picture, { extras: fixedExtras }, extraSizes) - roof.sqft : 0;
  useEffect(() => {
    if (!roof || !baseImagery?.picture || !fixedExtras.length) return;
    const value = sizeFor(roof, baseImagery.picture, { extras: fixedExtras }, extraSizes);
    setSqft((s) => (s.value === value ? s : { value, max: Math.max(s.max, Math.ceil((value * 1.5) / 50) * 50), step: 1 }));
  }, [extraSizes, roof, baseImagery, fixedExtras]);
  // The materials as marked, on Google's size; scaled to the slider when the visitor moved it
  // Found on their own from Google's roof sections and the picture's colors (lib/roofShape.js autoMaterials: a flat roof with tile slopes is
  // Flat + Tile), used while the visitor's "What's on the roof now" still has all of them (or "Not sure") and nothing was marked by hand
  const found = useMemo(() => autoMaterials(roof, baseImagery?.picture), [roof, baseImagery]);
  const mix = useMemo(() => {
    const m = mixFor(edit?.roof === roof ? edit : null, roof, baseImagery?.picture, extraSizes);
    if (!m) {
      const picked = roofTypes.filter((t) => t !== 'Not sure');
      const same = picked.length === found?.length && found.every((x) => picked.includes(x.material));
      if (!found || !(roofTypes.includes('Not sure') || same)) return null;
      return found.map((x) => ({ material: x.material, sqft: Math.round(x.share * sqft.value), auto: true }));
    }
    const total = m.reduce((t, x) => t + x.sqft, 0) || 1;
    return m.map((x) => ({ ...x, sqft: Math.round((x.sqft * sqft.value) / total) }));
  }, [edit, roof, baseImagery, extraSizes, sqft.value, found, roofTypes]);
  // Once per roof: "What's on the roof now" and the pitch follow the materials found (a tile slope adds its own pitch)
  const foundDone = useRef(null);
  useEffect(() => {
    if (!found || foundDone.current === roof) return;
    foundDone.current = roof;
    if (!typesTouched.current) setRoofTypes(['Tile', 'Shingle', 'Flat'].filter((m) => found.some((x) => x.material === m)));
    const styles = found.map((x) => (x.material === 'Flat' ? 'Flat' : styleOf(Math.round(x.rise))));
    if (!pitchTouched.current) setPitches((list) => PITCH_VALUES.filter((v) => list.includes(v) || styles.includes(v)));
  }, [found, roof]);
  useEffect(() => setEditing(false), [roof]);
  // Roofs right next to the house that Google found (lib/roofImagery.js picture.nearby: a detached garage, an ADU, a shed, or a neighbor's
  // roof): listed in step 2 for the visitor to add, as roof added by hand (edit.extras), so they show on the maps and in the outline editor
  const nearby = baseImagery?.picture?.nearby || NO_HOLES;
  const centroid = (pts) => pts.reduce((a, [x, y]) => [a[0] + x / pts.length, a[1] + y / pts.length], [0, 0]);
  const sameRoof = (a, b) => {
    const [ax, ay] = centroid(a), [bx, by] = centroid(b);
    return Math.hypot(ax - bx, ay - by) * (baseImagery?.picture?.pixelM || 0.1) < 1.5;
  };
  const nearbyAdded = (n) => fixedExtras.some((x) => sameRoof(x.pts, n.pts));
  const startEdit = (pic) => {
    const main = roofTypes.find((m) => m === 'Shingle' || m === 'Tile' || m === 'Flat') || 'Shingle';
    return edit?.roof === roof ? edit : { roof, pts: pic.outline, holes: [], sections: [], main, extras: [], solar: null, edges: [], measures: [] };
  };
  const applyExtras = (cur, extras) => {
    setEdit({ ...cur, extras });
    const value = sizeFor(roof, baseImagery.picture, { extras }, extraSizes);
    setSqft((s) => ({ value, max: Math.max(s.max, Math.ceil((value * 1.5) / 50) * 50), step: 1 }));
  };
  // detected: traced from Google's roof mask, so its drawn size is trusted over a Google building lookup that doesn't match it (extraSize)
  const toExtra = (cur) => (n) => ({ pts: n.pts.map((p) => [...p]), material: cur.main, detected: true });
  const toggleNearby = (n) => {
    const cur = startEdit(baseImagery.picture);
    applyExtras(cur, nearbyAdded(n) ? cur.extras.filter((x) => !sameRoof(x.pts, n.pts)) : [...cur.extras, toExtra(cur)(n)]);
  };
  // The lot, from the county's parcel map (lib/parcel.js: Los Angeles and Orange Counties): every detected roof inside it is added to the
  // total by itself, once per address (taking one out again sticks); roofs outside it stay in the list as "next door"
  const [parcel, setParcel] = useState(null); // { roof, rings: [[{ lat, lng }]] | null, source }
  useEffect(() => {
    if (!roof || DEMO || !roof.center) return undefined;
    let live = true;
    fetchParcel(roof.center.latitude, roof.center.longitude)
      .then((p) => live && setParcel({ roof, rings: p?.rings || null, source: p?.source || '' }))
      .catch(() => live && setParcel({ roof, rings: null, source: '' }));
    return () => { live = false; };
  }, [roof]);
  const lotPx = useMemo(() => {
    const pic = baseImagery?.picture;
    if (!pic?.geo || parcel?.roof !== roof || !parcel.rings) return null;
    return parcel.rings.map((ring) => ring.map((p) => latLngToPixel(pic.geo, p.lat, p.lng)));
  }, [baseImagery, parcel, roof]);
  // The detected roofs cut along the lot line (a garage built against the neighbor's, as at 1930 S Longwood Ave, is two pieces)
  const pieces = useMemo(
    // big: bigger than 80% of the house or cut off at the picture's edge, offered only for its part inside the lot lines
    () => (lotPx && nearby.length ? splitByLot(baseImagery.picture, nearby, lotPx, traceRing, simplify) : nearby.filter((n) => !n.big)),
    [lotPx, nearby, baseImagery]
  );
  const onLot = (n) => Boolean(lotPx && n.lot);
  const lotDone = useRef(null);
  useEffect(() => {
    if (!lotPx || !pieces.length || lotDone.current === roof) return;
    lotDone.current = roof;
    const cur = startEdit(baseImagery.picture);
    const add = pieces.filter((n) => onLot(n) && !cur.extras.some((x) => sameRoof(x.pts, n.pts)));
    if (add.length) applyExtras(cur, [...cur.extras, ...add.map(toExtra(cur))]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lotPx, pieces, roof]);

  const saveOutline = (pts, holes = [], sections = [], main = 'Shingle', extras = [], more = {}) => {
    const next = { roof, pts, holes, sections, main, extras, solar: more.solar || [], edges: more.edges || [], measures: more.measures || [] };
    const value = sizeFor(roof, baseImagery.picture, next, extraSizes);
    setEdit(next);
    if (sections.length || extras.length) {
      // What's on the roof now follows the marked materials, and a flat section adds the flat pitch
      const marked = [...sections, ...extras];
      const mats = ['Tile', 'Shingle', 'Flat'].filter((m) => m === main || marked.some((x) => x.material === m));
      setRoofTypes(mats);
      if (mats.includes('Flat')) setPitches((list) => (list.includes('Flat') ? list : PITCH_VALUES.filter((v) => v === 'Flat' || list.includes(v))));
    }
    setSqft((s) => ({ value, max: Math.max(s.max, Math.ceil((value * 1.5) / 50) * 50), step: 1 }));
    setEditing(false);
  };

  useEffect(() => {
    if (step !== MAP_STEP || !roof || flat !== false) return;
    let cancelled = false;
    const t = setTimeout(() => {
      if (cancelled || !mapEl.current) return;
      show3d(mapEl.current, roof, (p) => pickRef.current?.(p)).catch(() => !cancelled && setFlat(true));
    }, 20);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [step, roof, flat]);

  useEffect(() => {
    if (step !== MAP_STEP || !roof || flat !== false) return;
    const t = setTimeout(() => mapEl.current && drawRoof3d(mapEl.current, roof, traced, tracedHoles || [], tracedSections || []).catch(() => {}), 60);
    return () => clearTimeout(t);
  }, [step, roof, flat, traced, tracedHoles, tracedSections]);

  useEffect(() => {
    if (step !== MAP_STEP || !roof || flat !== true) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      const L = await loadLeaflet().catch(() => null);
      if (cancelled || !L || !mapEl.current) return;
      if (!map.current) {
        mapEl.current.__qrsMap3d?.remove();
        mapEl.current.__qrsMap3d = null;
        const m = L.map(mapEl.current, { scrollWheelZoom: false, maxZoom: 21 });
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxNativeZoom: 19,
          maxZoom: 21,
          attribution: 'Imagery &copy; Esri',
        }).addTo(m);
        m.on('click', (e) => pickRef.current?.(e.latlng));
        map.current = { map: m, layer: L.layerGroup().addTo(m) };
      }
      const { map: m, layer } = map.current;
      m.invalidateSize();
      layer.clearLayers();
      for (const x of tracedSections || []) L.polygon(x.pts.map((c) => [c.lat, c.lng]), { color: x.extra ? '#f2b632' : SECTION_COLORS[x.material] || '#fff', fillColor: SECTION_COLORS[x.material] || '#fff', weight: x.extra ? 3 : 2, fillOpacity: 0.25, interactive: false }).addTo(layer);
      if (traced) L.polygon([traced.map((c) => [c.lat, c.lng]), ...(tracedHoles || []).map((h) => h.map((c) => [c.lat, c.lng]))], { color: '#f2b632', weight: 3, fillOpacity: 0.12, interactive: false }).addTo(layer);
      else for (const p of roof.planes || []) {
        L.polygon(p.corners.map((c) => [c.lat, c.lng]), { color: '#f2b632', weight: 2, fillOpacity: 0.25, interactive: false }).addTo(layer);
      }
      const point = [roof.center.latitude, roof.center.longitude];
      L.marker(point, { icon: qrsPin(L), interactive: false, keyboard: false }).addTo(layer);
      // A house fills the map at zoom 20; a larger building zooms out just enough to show the whole roof
      if (roof.bounds) m.fitBounds(roof.bounds, { padding: [20, 20], maxZoom: 20 });
      else m.setView(point, 20);
    }, 20);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [step, roof, flat, traced, tracedHoles, tracedSections]);

  useEffect(
    () => () => {
      map.current?.map.remove();
      map.current = null;
      mapEl.current?.__qrsMap3d?.remove();
    },
    []
  );

  // The layers question shows while shingles are (or may be) on the roof
  const showLayers = roofTypes.includes('Shingle') || roofTypes.includes('Not sure') || Boolean(mix?.some((x) => x.material === 'Shingle'));
  // Every price shown: the roof as marked (when it was marked in sections), then each whole-roof material being compared
  const estimatesFor = (q) => [
    ...(q.mix ? [{ material: q.mix[0]?.auto ? 'As found' : 'As marked', ...priceMix(q, q.mix) }] : []),
    ...q.materials.map((material) => ({ material, ...priceFor(q, material) })),
    ...(q.coating && q.flatSqft > 0 ? [{ material: 'Coating', ...priceCoating(q, q.flatSqft, q.coatRate || COATING.rate) }] : []),
  ];
  // The flat part of the roof, for the coating price: the flat sections as marked, else Google's flat roof sections' share of the roof,
  // else the whole roof when only Flat is picked
  const flatSqft = useMemo(() => {
    const marked = mix?.find((x) => x.material === 'Flat');
    if (marked) return marked.sqft;
    const f = (roof?.facets || []).filter((x) => x.rise <= 14);
    const total = f.reduce((t, x) => t + x.sqft, 0);
    const flatShare = total ? f.filter((x) => x.rise < 2).reduce((t, x) => t + x.sqft, 0) / total : 0;
    if (flatShare > 0.02) return Math.round(sqft.value * flatShare);
    return roofTypes.includes('Flat') || pitches.includes('Flat') ? sqft.value : 0;
  }, [mix, roof, sqft.value, roofTypes, pitches]);

  // Parapet walls' roofing area (inside face and top, where a height is known): added to the squares and the price
  // Parapet walls only count where the roof is flat: the visitor said Flat, or said "Not sure" and the roof was found flat
  const flatRoof = roofTypes.includes('Flat') || (roofTypes.includes('Not sure') && (Boolean(found?.some((x) => x.material === 'Flat')) || pitches.includes('Flat')));
  const parapetSqft = flatRoof ? Math.round(roofImagery?.report?.parapet?.wallSqft || 0) : 0;
  const squaresLine = (area) => {
    const sq = (n) => Math.max(1, Math.round(n / 100));
    return parapetSqft > 0
      ? `About ${sq(area + parapetSqft)} roofing squares with ${fmt(parapetSqft)} sq ft of parapet walls`
      : `About ${sq(area)} roofing squares`;
  };

  // ----- Step 4 → the estimate page -----
  // Prepare the estimate for the contact form submission.
  const buildQuote = () => {
    // The estimate starts with what's on the roof now. "Not sure" is priced as shingle (or flat, if every pitch picked is flat). A tile roof is
    // compared with tile lift & relay too (keeping the tiles and replacing what's under them).
    const current = roofTypes.filter((t) => PRICING[t]).flatMap((t) => (t === 'Tile' && PRICING['Lift & Relay'] ? ['Tile', 'Lift & Relay'] : [t]));
    const flatOnly = pitches.length > 0 && pitches.every((p) => p === 'Flat');
    return {
      address: roof ? roof.label : address,
      roofTypes,
      sqft: sqft.value,
      parapetSqft,
      pitches,
      stories,
      layers: showLayers ? layers : '',
      mix,
      // A roof marked in sections is priced as marked; the whole-roof materials stay to compare
      materials: mix ? [] : current.length ? current : [flatOnly ? 'Flat' : 'Shingle'],
      measured: roof ? { sqft: roof.sqft, pitch: roof.rise + '/12', sections: roof.facets.length } : null,
    };
  };
  const goToContact = () => {
    typesTouched.current = true; // the answers stand from here: a late detection can't reprice the estimate
    pitchTouched.current = true;
    setContactError('');
    setStep(5);
  };
  // On the estimate page the size slider and the roofs added on the lot change the price at once
  useEffect(() => {
    if (step !== MAP_STEP) return;
    setQuote((q) => (q ? { ...q, sqft: sqft.value, parapetSqft, mix, materials: mix ? [] : q.materials.length ? q.materials : ['Shingle'] } : q));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, sqft.value, parapetSqft, mix]);

  const onContact = async (e) => {
    e.preventDefault();
    if (sendingLead.current || step !== 5) return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const digits = String(f.get('phone')).replace(/\D/g, '').length;
    if (!String(f.get('name')).trim() || digits < 10 || digits > 15) {
      setContactError('Enter your name and a phone number with 10 to 15 digits.');
      return;
    }
    const q = { ...buildQuote(), name: f.get('name'), phone: f.get('phone'), email: f.get('email') };
    // Sent to the lead endpoint: one estimate per material, with the example monthly payment
    q.termYears = term;
    q.estimates = estimatesFor(q).map((est) => ({ material: est.material, low: est.low, high: est.high, monthly: Math.round(monthly((est.low + est.high) / 2, term)) }));
    sendingLead.current = true;
    setSubmitting(true);
    setContactError('');
    try {
      const response = await postLead({ ...q, website: f.get('website') || '', source: 'instant-quote', consent: CONSENT_VERSION, page: window.location.pathname, utm: currentAttribution() }, { keepalive: true });
      if (!response.ok || !(await response.json()).ok) {
        setContactError(response.status === 400 ? 'Check your contact details and try again.'
          : response.status === 429 ? 'Please wait a few minutes before trying again.'
          : 'We couldn’t save your request. Please try again or call us.');
        return;
      }
    } catch {
      setContactError('We couldn’t confirm your request. Check your connection and try again.');
      return;
    } finally {
      sendingLead.current = false;
      setSubmitting(false);
    }
    setQuote(q);
    setStep(6);
    trackLead('instant_quote');
    if (news && String(q.email || '').trim()) subscribeNewsletter({ email: q.email, name: q.name, source: 'instant-quote' }, { keepalive: true }).catch(() => {});
  };

  const startOver = () => {
    flushSync(() => {
      setQuote(null);
      setAddress('');
      setStories('');
      setLayers('');
      setRoofTypes(['Not sure']);
      setRoof(null);
      setStep(1);
    });
    contactRef.current?.reset();
    addrRef.current.focus();
  };

  // Focus stays inside the drawer while it's open; Escape closes it
  const onDrawerKeyDown = (e) => {
    if (inline) return;
    if (e.key === 'Escape') return closeDrawer();
    if (e.key !== 'Tab') return;
    const focusable = [...drawerRef.current.querySelectorAll('button,input,a[href],summary')].filter(
      (el) => !el.disabled && el.offsetParent && !(el.type === 'radio' && !el.checked)
    );
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const manual = !roof;
  // Step 4: one price range per material being compared, plus the overall range across them
  const ests = quote ? estimatesFor(quote) : [];
  const low = ests.length ? Math.min(...ests.map((e) => e.low)) : 0;
  const high = ests.length ? Math.max(...ests.map((e) => e.high)) : 0;
  const payments = ests.map((e) => monthly((e.low + e.high) / 2, term));
  const priceMeta = quote
    ? [fmt(quote.sqft) + ' sq ft' + (quote.parapetSqft > 0 ? ' + ' + fmt(quote.parapetSqft) + ' sq ft of parapet walls' : ''), quote.pitches.length ? quote.pitches.join(' + ').toLowerCase() + ' pitch' : '', quote.stories, quote.layers && quote.layers !== 'Not sure' ? quote.layers + ' of shingles' : ''].filter(Boolean).join(' · ')
    : '';
  const measuredNote = roof
    ? (DEMO
        ? 'Demo data: add a Google API key for real measurements. '
        : 'Estimated from Google satellite imagery' + (roof.date ? ' (' + roof.date + ')' : '') + '. ') + 'We confirm every measurement on site.'
    : '';

  return (
    <div className={'rm' + (open ? ' open' : '') + (manual ? ' rm-manual' : '') + (inline ? ' rm-inline' : '')} id="rm" data-step={step} ref={rootRef} {...(inline ? { 'data-no-reveal': '' } : {})}>
      {!inline && <>
      {/* The side tab opens the Free Online Roof Estimate page (owner, December 8 2026); other Instant Quote buttons still open the drawer.
          On the financing page it scrolls to the financing form instead (tabTo). */}
      {tabTo ? (
        <button className="rm-tab" type="button" id="rmTab" ref={tabRef} onClick={tabTo}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11 12 4l9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-5h6v5" />
        </svg>
        <span>{tabLabel}</span>
        </button>
      ) : (
        <Link className="rm-tab" href={QUOTE_PAGE_PATH} id="rmTab" ref={tabRef}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11 12 4l9 7" />
          <path d="M5 10v10h14V10" />
          <path d="M9 20v-5h6v5" />
        </svg>
        <span>{tabLabel}</span>
        </Link>
      )}
      <div className="rm-shade" id="rmShade" onClick={closeDrawer}></div>
      </>}

      <aside
        className="rm-drawer"
        id="rmDrawer"
        ref={drawerRef}
        {...(inline ? { 'aria-labelledby': 'rmTitle' } : { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'rmTitle', inert: !open, onKeyDown: onDrawerKeyDown })}
      >
        <header className="rm-head">
          <div>
            <span>{kicker}</span>
            {inline ? (titleTag === 'h1' ? <h1 id="rmTitle">{title}</h1> : <h2 id="rmTitle">{title}</h2>) : <b id="rmTitle">{title}</b>}
          </div>
          {!inline && (
            <button className="rm-x" type="button" id="rmClose" ref={closeRef} aria-label="Close instant quote" onClick={closeDrawer}>
              <CloseIcon />
            </button>
          )}
        </header>
        <ol className="rm-steps" aria-label="Progress">
          {STEPS.map((label, i) => (
            <li aria-current={i + 1 === step ? 'step' : undefined} className={i < step ? 'on' : undefined} key={label}>{label}</li>
          ))}
        </ol>

        <div className="rm-body" id="rmBody" ref={bodyRef}>
          {/* Step 1: address */}
          <section data-panel="1" hidden={step !== 1}>
            <span className="rm-demo" id="rmDemo" hidden={!DEMO}>Demo mode</span>
            <h3>Where's the roof?</h3>
            <p>{lead || 'We measure it from satellite imagery. No ladder, no visit needed yet.'}</p>
            <form id="rmAddrForm" onSubmit={onAddress}>
              <div className="field">
                <label htmlFor="rmAddr">Property address</label>
                <input id="rmAddr" name="address" ref={addrRef} autoComplete="street-address" placeholder="123 Main St, Los Angeles, CA" required value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>
              <button className="btn btn-gold" type="submit" id="rmGo" disabled={busy}>
                {busy ? <><span className="rm-spin" aria-hidden="true"></span> Measuring…</> : 'Measure my roof'}
              </button>
            </form>
            <p className="rm-err" id="rmErr" role="alert" hidden={!error}>
              {error?.msg}
              {error?.canSkip && (
                <button type="button" onClick={() => applyRoof(null)}>Enter roof details yourself →</button>
              )}
            </p>
          </section>

          {/* Steps 2-4: one question at a time (owner, December 17 2026) */}
          <section data-panel="2" hidden={step !== 2}>
            {roof && (
              <p className="rm-found rm-measured">
                <i aria-hidden="true">✓</i>
                <span>We found your roof: about <b>{fmt(sqft.value)} sq ft</b>, measured pitch <b>{roof.rise}/12</b>. A few quick questions and your estimate is ready.</span>
              </p>
            )}
            <h3>What&rsquo;s the pitch of your roof?</h3>
            <p>{roof ? 'We picked the pitch we measured. Change it if part of the roof is different.' : 'Pick all that apply. Not sure? Conventional fits most homes.'}</p>
            <fieldset className="rm-pitch">
              <legend>
                Roof pitch <small id="rmPitchNote">{roof ? `Measured ${roof.rise}/12 · pick all that apply` : 'Pick all that apply'}</small>
              </legend>
              <div>
                {PITCHES.map((p, i) => (
                  <Fragment key={p.value}>
                    <input type="checkbox" name="rmPitch" id={`rmP${i + 1}`} value={p.value} checked={pitches.includes(p.value)} onChange={() => { pitchTouched.current = true; setPitches((list) => toggle(list, p.value, PITCH_VALUES)); }} />
                    <label htmlFor={`rmP${i + 1}`}>
                      <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                        <path d={p.path} />
                      </svg>
                      {p.value}
                      <small>{p.note}</small>
                    </label>
                  </Fragment>
                ))}
              </div>
            </fieldset>
            <div className="rm-actions">
              <button className="rm-back" type="button" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-gold" type="button" onClick={() => { pitchTouched.current = true; setStep(3); }}>Next</button>
            </div>
          </section>

          <section data-panel="3" hidden={step !== 3}>
            <h3>How many stories is the building?</h3>
            <p>Taller buildings take more work to get materials up and debris down.</p>
            <fieldset className="rm-types rm-choice">
              <legend className="sr-only">Number of stories</legend>
              <div>
                {STORIES.map((st, i) => (
                  <Fragment key={st}>
                    <input type="radio" name="rmStoriesPick" id={`rmS${i + 1}`} value={st} checked={stories === st} onChange={() => { setStories(st); setStep(4); }} />
                    <label htmlFor={`rmS${i + 1}`}>{st}</label>
                  </Fragment>
                ))}
              </div>
            </fieldset>
            <div className="rm-actions">
              <button className="rm-back" type="button" onClick={() => setStep(2)}>Back</button>
              <button className="btn btn-gold" type="button" onClick={() => setStep(4)}>{stories ? 'Next' : 'Skip'}</button>
            </div>
          </section>

          <section data-panel="4" hidden={step !== 4}>
            <h3>What&rsquo;s on the roof now?</h3>
            <p>Pick all that apply. Not sure is fine: we price it as shingle and check on site.</p>
            <fieldset className="rm-types">
              <legend className="sr-only">What's on the roof now?</legend>
              <div>
                {ROOF_TYPES.map((type, i) => (
                  <Fragment key={type}>
                    <input
                      type="checkbox"
                      name="rmType"
                      id={`rmT${i + 1}`}
                      value={type}
                      checked={roofTypes.includes(type)}
                      onChange={() => (typesTouched.current = true, setRoofTypes((list) => {
                        const next = toggle(list, type, ROOF_TYPES, 'Not sure');
                        return next.length ? next : ['Not sure'];
                      }))}
                    />
                    <label htmlFor={`rmT${i + 1}`}>{type}</label>
                  </Fragment>
                ))}
              </div>
            </fieldset>
            {showLayers && (
              <div className="field rm-stories">
                <label htmlFor="rmLayers">Layers of shingles on the roof now</label>
                <select id="rmLayers" value={layers} onChange={(e) => setLayers(e.target.value)}>
                  <option value="">Choose…</option>
                  {SHINGLE_LAYERS.map((s) => <option key={s}>{s}</option>)}
                </select>
                <small>Each extra layer is one more to tear off. Not sure? We check at the edge of the roof on site.</small>
              </div>
            )}
            <div className="rm-actions">
              <button className="rm-back" type="button" onClick={() => setStep(3)}>Back</button>
              <button className="btn btn-gold" type="button" onClick={goToContact}>Next</button>
            </div>
          </section>

          {/* Step 5: contact, before the estimate (owner, December 17 2026) */}
          <section data-panel="5" hidden={step !== 5}>
            <h3>Enter your contact details</h3>
            <p>{sqft.value ? `About ${fmt(sqft.value)} sq ft of roof. ` : ''}Your price range and monthly payments show right after this, on the next screen.</p>
            <form id="rmContact" ref={contactRef} onSubmit={onContact} aria-busy={submitting}>
              <fieldset disabled={submitting} style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }} aria-label="Contact details">
              <div className="field">
                <label htmlFor="rmName">Name</label>
                <input id="rmName" name="name" autoComplete="name" required placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="rmPhone">Phone</label>
                <input id="rmPhone" name="phone" type="tel" autoComplete="tel" required placeholder="(310) 555-0123" />
              </div>
              <div className="field">
                <label htmlFor="rmEmail">
                  Email <span className="rm-optional">(optional)</span>
                </label>
                <input id="rmEmail" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </div>
              {/* Spam trap: hidden from people, but bots fill it in (the server then quietly drops the request) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="rmWebsite">Leave this field empty</label>
                <input id="rmWebsite" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="rm-actions">
                <button className="rm-back" type="button" onClick={() => setStep(4)}>Back</button>
                <button className="btn btn-gold" type="submit">{submitting ? 'Submitting…' : 'Show my estimate'}</button>
              </div>
              <p className="rm-reassure">No obligation · We never sell your data</p>
              <NewsletterCheck id="rmNews" checked={news} onChange={setNews} />
              <ContactConsent />
              </fieldset>
              {contactError && <p className="rm-err" role="alert">{contactError} <a href={TEL}>{PHONE}</a></p>}
            </form>
          </section>

          {/* Step 6: the estimate page (owner, December 17 2026): full-width map, price and report */}
          <section data-panel="6" hidden={step !== 6} className="rm-quote rm-result">
            <div className="rm-result-top">
              <div className="rm-result-map">
              <div className={'rm-mapwrap rm-measured' + (full ? ' is-full' : '')} ref={wrapEl}>
                <div className={'rm-map' + (busy ? ' is-busy' : '')} id="rmMap" ref={mapEl} role="img" aria-label={flat ? 'Satellite view of the property with the roof outlined' : '3D view of the property with the roof outlined'} aria-busy={busy}></div>
                <button type="button" className="rm-full" onClick={toggleFull} aria-pressed={full} aria-label={full ? 'Exit full screen' : 'View the map full screen'}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {full ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
                  </svg>
                </button>
                {SHOW_ADJUST && baseImagery?.picture && !editing && (
                  <button type="button" className="rm-adjust rm-adjust-full" onClick={() => setEditing(true)}>
                    {fixed ? 'Adjust the outline, edges or solar again' : 'Adjust outline, edges, sections or solar'}
                  </button>
                )}
                {full && roof && !editing && !busy && (
                  <details className="rm-data" open={dataOpen} onToggle={(e) => e.currentTarget.open !== dataOpen && setDataOpen(e.currentTarget.open)} data-lenis-prevent="">
                    <summary>
                      Roof data
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </summary>
                    <dl>
                      <div className="rm-data-big"><dt>{extrasSqft > 0 ? 'Roof area · with added roof' : 'Roof area · measured'}</dt><dd>{fmt(sqft.value)} sq ft<small>{squaresLine(sqft.value)}</small></dd></div>
                      <div><dt>Measured pitch</dt><dd>{roof.rise}/12</dd></div>
                      {sideGroups.length > 0 && <div><dt>Roof sides</dt><dd>{sideGroups.filter((g) => g.count > 0 && g.label !== 'Small pieces').length}</dd></div>}
                      {mix && mix.map((x) => <div key={x.material}><dt>{x.material}</dt><dd>{fmt(x.sqft)} sq ft</dd></div>)}
                      {roofImagery?.report && <>
                        <div><dt>Footprint, from above</dt><dd>{fmt(roofImagery.report.footprintSqft)} sq ft</dd></div>
                        <div><dt>Roof edge</dt><dd>{fmt(roofImagery.report.edgeFt)} ft</dd></div>
                        {roofImagery.report.heightFt ? <div><dt>Highest point</dt><dd>about {roofImagery.report.heightFt} ft</dd></div> : null}
                        {roofImagery.report.edges && EDGE_TYPES.filter(([k]) => k !== 'unknown' && roofImagery.report.edges[k] > 0.5).map(([k, label]) => (
                          <div key={k}><dt>{label}</dt><dd>{fmt(roofImagery.report.edges[k])} ft</dd></div>
                        ))}
                        {roofImagery.report.parapet?.avgFt ? <div><dt>Parapet height</dt><dd>about {roofImagery.report.parapet.avgFt.toFixed(1)} ft</dd></div> : null}
                        <div><dt>Solar panels</dt><dd>{roofImagery.report.solar ? `about ${fmt(roofImagery.report.solar.sqft)} sq ft, ${roofImagery.report.solar.panels} panels` : roofImagery.report.panels ? `about ${fmt(roofImagery.report.panels.sqft)} sq ft` : 'none found'}</dd></div>
                        <div><dt>Equipment, larger items</dt><dd>{roofImagery.report.items.filter((it) => it.kind === 'large').length || 'none found'}</dd></div>
                        <div><dt>Small items</dt><dd>{roofImagery.report.items.filter((it) => it.kind !== 'large').length || 'none found'}</dd></div>
                        {likelyMaterial(roofImagery.report, roof?.rise || 0) && <div><dt>Likely material</dt><dd>{likelyMaterial(roofImagery.report, roof?.rise || 0)}</dd></div>}
                        <div><dt>Trees over the roof</dt><dd>{roofImagery.report.trees ? `about ${fmt(roofImagery.report.trees.overSqft)} sq ft` : 'none found'}</dd></div>
                        {roofImagery.report.lowSpots?.length > 0 && <div><dt>Possible low spots</dt><dd>{roofImagery.report.lowSpots.length}</dd></div>}
                        {roofImagery.report.measures?.length > 0 && <div><dt>Measurements</dt><dd>{roofImagery.report.measures.length}</dd></div>}
                      </>}
                    </dl>
                    <p>{roof.date ? `Google imagery, ${roof.date}. ` : ''}Approximate. We confirm every measurement on site.</p>
                    {teamUser && <button type="button" className="rm-data-save" onClick={() => printRoofReport({ roof, imagery: roofImagery, areaSqft: sqft.value, adjusted: extrasSqft > 0, mix, sides: sideGroups })}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>
                      Save or print the roof map
                    </button>}
                  </details>
                )}
                <MapControls host={mapEl} wrap={wrapEl} active={step === MAP_STEP && flat === false && Boolean(roof) && !editing && !busy} />
                {editing && baseImagery?.picture && (
                  <OutlineEditor picture={baseImagery.picture} start={fixed || baseImagery.picture.outline} startHoles={fixedHoles} startSections={fixedSections} startExtras={fixedExtras} startSolar={fixedSolar} startEdges={fixedEdges} startMeasures={fixedMeasures} facets={roofImagery?.picture?.facets} report={baseImagery.report} edgeCtx={baseImagery.edgeCtx} rise={roof?.rise || 0} startMain={fixedMain || roofTypes.find((t) => t !== 'Not sure' && t !== 'Flat') || (roofTypes.includes('Flat') ? 'Flat' : 'Shingle')} original={baseImagery.picture.outline} edited={Boolean(fixed)} onSave={saveOutline} onCancel={() => setEditing(false)} />
                )}
              </div>
              {SHOW_ADJUST && baseImagery?.picture && !editing && (
                <button type="button" className="rm-adjust rm-measured" onClick={() => setEditing(true)}>
                  {fixed ? 'Adjust the outline, edges, sections or solar panels again' : 'Adjust the outline and edges, mark sections and solar panels, or add roof we missed'}
                </button>
              )}
              <p className="rm-maphint rm-measured">{flat ? 'Gold line: the roof we measured. Wrong building? Tap your roof on the map.' : 'Gold line: the roof we measured. Drag to look around. Wrong building? Tap your roof.'}</p>
              </div>
              <div className="rm-result-sum">
                <span className="rm-kicker">✓ Estimate ready</span>
                <h3 id="rmDoneTitle">{quote?.name ? `Thanks, ${String(quote.name).trim().split(' ')[0]}! Here's your estimate` : "Here's your estimate"}</h3>
              <p className="rm-addr rm-measured" id="rmAddrOut">{roof?.label}</p>
              {unsure && (
                <p className="rm-unsure rm-measured" role="status">
                  <b>Is the gold outline on your roof?</b> We couldn&rsquo;t pin this exact address, so we measured the building nearest to it. If it&rsquo;s a neighbor&rsquo;s, tap your roof on the map.
                </p>
              )}
              <h3 className="rm-manual-only" id="rmManualTitle" hidden={!manual}>Tell us about your roof</h3>
              <p className="rm-manual-only" hidden={!manual}>An approximation is fine. We confirm every detail on site.</p>
              <div className="rm-stats">
                <div className="rm-stat big">
                  <span id="rmAreaLabel">{manual ? 'Your estimate' : extrasSqft > 0 ? 'Total roof area · measured + added roof' : 'Total roof area · measured'}</span>
                  <b id="rmArea">{fmt(sqft.value)} sq ft</b>
                  <small id="rmSquares">{squaresLine(sqft.value)}</small>
                  {!manual && extrasSqft > 0 && <small className="rm-extras-note">Includes {fmt(extrasSqft)} sq ft of roof you added</small>}
                </div>
              </div>
              <div className="rm-price" aria-live="polite">
                <span id="rmPriceLabel">{ests.length === 1 ? ests[0].label : ests.length ? 'Roof replacement: ' + ests.map((e) => e.material).join(', ') : 'Roof replacement'}</span>
                <b id="rmPrice">{ests.length ? money(low) + ' – ' + money(high) : '—'}</b>
                {ests.length > 1 && (
                  <dl className="rm-compare">
                    {ests.map((e) => (
                      <div key={e.material}>
                        <dt>{e.material}</dt>
                        <dd>{money(e.low)} – {money(e.high)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <small id="rmPriceMeta">{priceMeta}</small>
              </div>

              <fieldset className="rm-types">
                <legend>
                  Compare materials <small>Pick one or more</small>
                </legend>
                <div id="rmMats">
                  {quote && MATERIALS.map((material, i) => (
                    <Fragment key={material}>
                      <input
                        type="checkbox"
                        name="rmMat"
                        id={`rmMat${i}`}
                        value={material}
                        checked={quote.materials.includes(material)}
                        onChange={() => setQuote((q) => {
                          const next = toggle(q.materials, material, MATERIALS);
                          return next.length || q.mix ? { ...q, materials: next } : q; // always at least one price
                        })}
                      />
                      <label htmlFor={`rmMat${i}`}>{material}</label>
                    </Fragment>
                  ))}
                  {quote && teamUser && flatSqft > 0 && (
                    <>
                      <input
                        type="checkbox"
                        name="rmMat"
                        id="rmMatCoat"
                        checked={Boolean(quote.coating)}
                        onChange={() => setQuote((q) => ({ ...q, coating: !q.coating, flatSqft, coatRate: q.coatRate || COATING.rate }))}
                      />
                      <label htmlFor="rmMatCoat">Coating (flat)</label>
                    </>
                  )}
                </div>
                {quote?.coating && teamUser && flatSqft > 0 && (
                  <div className="rm-coat">
                    <label htmlFor="rmCoatRate">
                      Coating price <b>${(quote.coatRate || COATING.rate).toFixed(2)}</b> per sq ft <small>on {fmt(flatSqft)} sq ft of flat roof</small>
                    </label>
                    <input
                      type="range"
                      id="rmCoatRate"
                      min={COATING.min}
                      max={COATING.max}
                      step={COATING.step}
                      value={quote.coatRate || COATING.rate}
                      onChange={(e) => { const v = Number(e.target.value); setQuote((q) => ({ ...q, coatRate: v, flatSqft })); }}
                    />
                  </div>
                )}
              </fieldset>

              <div className="field rm-range">
                <label htmlFor="rmSqft">
                  Roof size <output id="rmSqftOut" htmlFor="rmSqft">{fmt(sqft.value)} sq ft</output>
                </label>
                <input type="range" id="rmSqft" min="500" max={sqft.max} step={sqft.step} value={sqft.value} onChange={(e) => setSqft((s) => ({ ...s, value: Number(e.target.value) }))} />
                <small id="rmSqftHint">
                  {manual
                    ? 'Not sure? A typical LA home roof is 1,500–2,500 sq ft.'
                    : roof?.partial
                      ? 'Trees or shade cover part of this roof, so the satellite may miss some of it. Drag to adjust if you know the size; we confirm every measurement on site.'
                      : 'Drag to adjust if it looks off.'}
                </small>
              </div>
              </div>
            </div>
            <div className="rm-result-more">
              {!manual && pieces.length > 0 && (
                <div className="rm-nearby rm-measured">
                  {lotPx && pieces.some(onLot) ? (
                    <p>
                      <b>Every roof on your lot is in the total</b> We found {pieces.filter(onLot).length === 1 ? 'one more roof' : pieces.filter(onLot).length + ' more roofs'} on this property (a detached garage, an ADU, a shed), inside the county&rsquo;s lot lines, and added {pieces.filter(onLot).length === 1 ? 'it' : 'them'}. Tap to take one out.
                    </p>
                  ) : (
                    <p>
                      <b>Other roofs on your lot?</b> We found {pieces.length === 1 ? 'a roof' : pieces.length + ' roofs'} right next to the house. Add any that are yours (a detached garage, an ADU, a shed) and they&rsquo;re measured too.
                    </p>
                  )}
                  <ul>
                    {pieces.map((n, i) => {
                      const added = nearbyAdded(n);
                      return (
                        <li key={i}>
                          <span>
                            {lotPx ? (onLot(n) ? 'On your lot' : 'Next door (outside your lot)') : 'Detached roof ' + (i + 1)}
                            <small>about {fmt(Math.round((n.sqft * (roof?.factor || 1)) / 10) * 10)} sq ft · {Math.max(1, Math.round(n.gapM * 3.28084))} ft from the house</small>
                          </span>
                          {/* no Add button on a roof outside the county's lot lines (owner, December 11 2026) */}
                          {!(lotPx && !onLot(n)) && (
                            <button type="button" className={added ? 'on' : ''} aria-pressed={added} onClick={() => toggleNearby(n)}>
                              {added ? <><i className="rm-check" aria-hidden="true">✓</i> Added</> : 'Add'}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="rm-nearby-all">
                    {fixedExtras.length > 0 ? (
                      <button type="button" onClick={() => applyExtras(startEdit(baseImagery.picture), [])}>Main building only</button>
                    ) : pieces.some(onLot) ? (
                      <button type="button" onClick={() => { const cur = startEdit(baseImagery.picture); applyExtras(cur, pieces.filter(onLot).map(toExtra(cur))); }}>Every roof on the lot</button>
                    ) : null}
                    <small>Added roofs show on the map in their roof color.{lotPx ? '' : ' Not yours? Leave it off.'}</small>
                  </div>
                </div>
              )}
              {mix && (
                <p className="rm-mix rm-measured">
                  {mix[0]?.auto ? 'Found on the roof: ' : 'Marked: '}{mix.map((x, i) => <Fragment key={x.material}>{i ? ' + ' : ''}<b>{x.material}</b> {fmt(x.sqft)} sq ft</Fragment>)}
                </p>
              )}
              {roof && (
                <details className="rm-facets rm-measured">
                  <summary id="rmFacetSum">See the roof breakdown</summary>
                  <h4 className="rm-fh">Roof sides</h4>
                  <ul id="rmList">
                    {sideGroups.map((g) => (
                      <li key={g.label}>
                        <span>
                          {g.label}
                          <small>{g.pitch}{g.count > 1 ? ` · ${g.count} sections` : ''}</small>
                        </span>
                        <em>{fmt(g.sqft)} sq ft</em>
                      </li>
                    ))}
                  </ul>
                  <h4 className="rm-fh">On the roof</h4>
                  {roofImagery?.report ? (
                    <ul>
                      <li>
                        <span>Solar panels</span>
                        <em>{roofImagery.report.panels ? `about ${fmt(roofImagery.report.panels.sqft)} sq ft` : 'none found'}</em>
                      </li>
                      <li>
                        <span>
                          Equipment and larger items<small>AC units, skylights, hatches</small>
                        </span>
                        <em>{roofImagery.report.items.filter((it) => it.kind === 'large').length || 'none found'}</em>
                      </li>
                      <li>
                        <span>
                          Small items<small>Vents, pipes, chimneys</small>
                        </span>
                        <em>{roofImagery.report.items.filter((it) => it.kind !== 'large').length || 'none found'}</em>
                      </li>
                      {likelyMaterial(roofImagery.report, roof?.rise || 0) && (
                        <li>
                          <span>Likely roof material<small>From the colors on the roof and its pitch</small></span>
                          <em>{likelyMaterial(roofImagery.report, roof?.rise || 0)}</em>
                        </li>
                      )}
                      <li>
                        <span>Trees over the roof<small>Branches over it or against its edge</small></span>
                        <em>{roofImagery.report.trees ? `about ${fmt(roofImagery.report.trees.overSqft)} sq ft over, ${fmt(roofImagery.report.trees.nearSqft)} at the edge` : 'none found'}</em>
                      </li>
                      {roofImagery.report.lowSpots?.length > 0 && (
                        <li>
                          <span>Possible low spots<small>Flat parts where water may stand</small></span>
                          <em>{roofImagery.report.lowSpots.length}</em>
                        </li>
                      )}
                    </ul>
                  ) : (
                    <p className="rm-fnote">Reading the aerial photo for solar panels and equipment…</p>
                  )}
                  <p className="rm-fnote">From Google imagery, so approximate. Small pipes and vents often don&rsquo;t show; a roofer checks on site.</p>
                </details>
              )}
              <p id="rmNote">{measuredNote}</p>
              {roof && teamUser && (
                <button
                  type="button"
                  className="rm-adjust rm-print"
                  onClick={() =>
                    printRoofReport({
                      roof,
                      imagery: roofImagery,
                      areaSqft: sqft.value,
                      adjusted: extrasSqft > 0,
                      mix: quote?.mix,
                      sides: sideGroups,
                      estimates: ests.map((e) => ({ label: e.label, range: money(e.low) + ' – ' + money(e.high) })),
                      priceMeta,
                    })
                  }
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" /></svg>
                  Print or save the roof map and report
                </button>
              )}
              <RoofReport roof={roof} imagery={roofImagery} areaSqft={sqft.value} adjusted={extrasSqft > 0} mix={quote?.mix} showColors={Boolean(quote?.materials.includes('Shingle') || quote?.mix?.some((x) => x.material === 'Shingle'))} />

              <div className="rm-fin">
                <div className="rm-fin-head">
                  <b>Financing</b>
                  <span>
                    As low as <strong id="rmFinLow">{ests.length ? money(monthly(low, LONGEST_TERM)) + '/mo' : '—'}</strong>
                  </span>
                </div>
                <fieldset className="rm-types rm-terms">
                  <legend>Loan term</legend>
                  <div id="rmTerms">
                    {FINANCE.terms.map((years, i) => (
                      <Fragment key={years}>
                        <input type="radio" name="rmTermPick" id={`rmTermPick${i}`} value={String(years)} checked={term === years} onChange={() => setTerm(years)} />
                        <label htmlFor={`rmTermPick${i}`}>{years} years</label>
                      </Fragment>
                    ))}
                  </div>
                </fieldset>
                <div className="rm-fin-row">
                  <span>Est. monthly payment</span>
                  <b id="rmMonthly" className={payments.length > 1 ? 'rm-range-pay' : undefined}>
                    {ests.length ? (
                      <>
                        {money(Math.min(...payments))}
                        {payments.length > 1 && ' – ' + money(Math.max(...payments))}
                        <small>/mo</small>
                      </>
                    ) : '—'}
                  </b>
                </div>
                {FINANCE.promo && (
                  <div className="rm-fin-row rm-fin-promo">
                    <span>{FINANCE.promo.label} <small>{FINANCE.promo.note}</small></span>
                    <b>
                      {ests.length ? (
                        <>
                          {money(Math.min(...ests.map((e) => (e.low + e.high) / 2)) / FINANCE.promo.months)}
                          {ests.length > 1 && ' – ' + money(Math.max(...ests.map((e) => (e.low + e.high) / 2)) / FINANCE.promo.months)}
                          <small>/mo</small>
                        </>
                      ) : '—'}
                    </b>
                  </div>
                )}
                <p id="rmFinNote">
                  {ests.length > 0 &&
                    `Example ${ests.length > 1 ? 'payments on the middle of each material’s range' : 'payment on the middle of your range'}, ${term} years at ${FINANCE.apr}% APR${FINANCE.promo ? `, or ${FINANCE.promo.label.replace(' APR', '')} (${FINANCE.promo.months} equal payments, on approved credit)` : ''}, through Momnt Financing or Service Financing. For illustration only, not an offer of credit. Subject to credit approval.`}
                </p>
                <a className="btn btn-dark" id="rmFinBtn" href={FINANCING_URL || TEL} {...(FINANCING_URL ? { target: '_blank', rel: 'noopener' } : {})}>
                  Check my financing options
                </a>
              </div>

              <p>A ballpark from your answers, not a final quote. Your exact price comes in a written scope after a free roof evaluation on site.</p>
              <a className="btn btn-dark" href={TEL}>Or call a roofer · {PHONE}</a>
              <button className="rm-link" type="button" id="rmAgain" onClick={startOver}>Start over with another roof</button>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
