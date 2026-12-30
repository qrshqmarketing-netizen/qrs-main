// The /start/ page: a short step-by-step request form (components/sections/StartStepper.jsx) that replaced the estimate form
// that used to sit at the bottom of every page. Every "Get Pro Advice" / "Request an Estimate" link goes here: the data files
// still say '#roof-check', and SiteLink turns that into START_PATH (components/ui/SiteLink.jsx), so change the address in one place.
//
// The steps adapt to the answers (stepsFor): the urgency question appears only for repairs, the roof screen adds a timing
// question for repairs and replacements and a role question for HOA and commercial properties, and the page picks up answers
// from the page the visitor came from (prefillForPath) and from the ?need= choice made on a page's start card.
// Everything is sent to /api/lead/ in the fields it already has (service, roofType, zip, message…), plus the optional preferred
// date and time of the visit (preferredDate, preferredTime), which have their own rows in the lead email and columns in the spreadsheet.

import { FLAT_PLACES } from './flatPlaces';
import { ROOF_COLORS } from './roofColors';
import { TILES } from './tileLooks';
export const START_PATH = '/start/';
export const ROOF_CHECK_HASH = '#roof-check'; // what the data files link to; SiteLink sends it to START_PATH

// ?need=repair on the start link pre-answers the first question (the start card on each page uses these); ?property=commercial (or
// home, hoa) pre-answers the second, e.g. for the Vernon profile's link
export const startHref = (need, property) => {
  const q = [need && `need=${need}`, property && `property=${property}`].filter(Boolean).join('&');
  return q ? `${START_PATH}?${q}` : START_PATH;
};

// Step 1. `service` is the value the lead email and spreadsheet use (data/estimateOptions.js SERVICE_OPTIONS).
export const NEEDS = [
  { id: 'repair', label: 'Roof repair', hint: 'A leak, damage or something that looks wrong', service: 'Roof repair' },
  { id: 'replacement', label: 'Roof replacement', hint: 'A new roof, or mine is near the end', service: 'Roof replacement' },
  { id: 'inspection', label: 'Roof inspection', hint: 'A free roofer-led evaluation with photos', service: 'Roof inspection / roof check' },
  { id: 'maintenance', label: 'Roof maintenance', hint: 'Scheduled care that catches small problems early', service: 'Roof maintenance plan' },
  { id: 'unsure', label: 'Not sure yet', hint: 'Help me work out what the roof needs', service: 'Not sure yet' },
];

// Step 2. HOA and commercial properties are sent as "Commercial or HOA roofing" (the need goes in the message).
export const PROPERTIES = [
  { id: 'home', label: 'My home', hint: 'House, townhome, condo or ADU' },
  { id: 'hoa', label: 'An HOA or multi-family building', hint: 'Apartments, condos and community associations' },
  { id: 'commercial', label: 'A business or commercial building', hint: 'Offices, retail, churches, warehouses' },
];

// The roofs marked on the Residential page's plan (components/residential/RoofPlanner.jsx), carried here as ?roofs=main,flat&roof=Tile. Only these ids
// are read, never free text from the address; they go into the notes, where the visitor can change them.
export const ROOF_PARTS = { main: 'main roof', flat: 'flat section', patio: 'patio cover', garage: 'garage', adu: 'ADU' };
export function roofsFromLink(params) {
  const parts = [...new Set((params.get('roofs') || '').split(','))].filter((id) => Object.hasOwn(ROOF_PARTS, id));
  if (!parts.length) return {};
  const value = ROOFS.find((r) => r.value === params.get('roof'))?.value;
  const known = parts.includes('main') && value && value !== 'Not sure';
  return {
    roof: parts.includes('main') ? value : parts.join() === 'flat' ? 'Flat' : undefined,
    note: `Roofs on the property: ${parts.map((id) => ROOF_PARTS[id] + (id === 'main' && known ? ` (${value.toLowerCase()})` : '')).join(', ')}`,
  };
}

// The building picked on the Commercial page's planner (components/commercial/BuildingPlanner.jsx), carried here as ?building=office&keep=tenants,deliveries
export const BUILDINGS = { office: 'office', retail: 'retail store', center: 'shopping center', warehouse: 'warehouse', industrial: 'industrial', church: 'church', shop: 'small shop' };
export const KEEP_RUNNING = { tenants: 'tenants or staff', customers: 'customers', deliveries: 'deliveries', production: 'production', events: 'services or events' };
export function buildingFromLink(params) {
  const id = params.get('building');
  const keep = [...new Set((params.get('keep') || '').split(','))].filter((k) => Object.hasOwn(KEEP_RUNNING, k)).map((k) => KEEP_RUNNING[k]);
  if (!Object.hasOwn(BUILDINGS, id)) return keep.length ? { note: `Has to keep running: ${keep.join(', ')}` } : {}; // the Commercial Roof Replacement page sends only this
  return { note: `Building: ${BUILDINGS[id]}${keep.length ? `. Has to keep running: ${keep.join(', ')}` : ''}` };
}

// The leak traced on the Roof Repair page (components/repair/LeakTracer.jsx), carried here as ?leak=chimney&when=storm
export const LEAK_SPOTS = { middle: 'middle of a ceiling', chimney: 'beside the chimney', skylight: 'by a skylight', light: 'at a light or fan', wall: 'down a wall', flat: 'under a flat section' };
export const LEAK_TIMES = { rain: 'in any rain', storm: 'only in hard or windy rain', dry: 'on dry days too' };
export function leakFromLink(params) {
  const [spot, when] = [params.get('leak'), params.get('when')];
  const parts = [Object.hasOwn(LEAK_SPOTS, spot) && LEAK_SPOTS[spot], Object.hasOwn(LEAK_TIMES, when) && `noticed ${LEAK_TIMES[when]}`].filter(Boolean);
  return parts.length ? { note: `Where the water shows up: ${parts.join(', ')}` } : {};
}

// The shingle described on the Shingle Roof Repair page (components/shingle-repair/ShingleSpotter.jsx), carried here as ?shingle=creased&spread=few
export const SHINGLE_TROUBLE = { missing: 'missing', creased: 'lifted or creased', cracked: 'cracked', curled: 'curled', nail: 'a small bump (possible nail pop)', bald: 'bald patches' };
export const SHINGLE_SPREAD = { one: 'one spot', few: 'a few spots', all: 'every slope' };
export function shingleFromLink(params) {
  const [kind, spread] = [params.get('shingle'), params.get('spread')];
  if (!Object.hasOwn(SHINGLE_TROUBLE, kind)) return {};
  return { roof: 'Shingle', note: `Shingles: ${SHINGLE_TROUBLE[kind]}${Object.hasOwn(SHINGLE_SPREAD, spread) ? `, ${SHINGLE_SPREAD[spread]}` : ''}` };
}

// The tile roof described on the Tile Roof Repair page (components/tile-repair/TileLifter.jsx), carried here as ?tile=few&inside=leak
export const TILE_LOOKS = { fine: 'look fine', few: 'a few cracked or slipped', many: 'broken in many places' };
export const TILE_INSIDE = { dry: 'dry inside', leak: 'a new leak or stain inside', back: 'a leak that keeps coming back' };
export function tileFromLink(params) {
  const [look, inside] = [params.get('tile'), params.get('inside')];
  if (!Object.hasOwn(TILE_LOOKS, look)) return {};
  return { roof: 'Tile', note: `Tiles: ${TILE_LOOKS[look]}${Object.hasOwn(TILE_INSIDE, inside) ? `, ${TILE_INSIDE[inside]}` : ''}` };
}

// The puddle described on the Flat Roof Repair page (components/flat-repair/PuddleTest.jsx), carried here as ?puddle=drain&stays=longer
export const PUDDLE_SPOTS = { middle: 'in the middle', drain: 'around a drain', wall: 'against a wall', unit: 'behind an AC unit or skylight' };
export const PUDDLE_STAYS = { same: 'gone the same day', next: 'gone the next day', two: 'gone after two days', longer: 'there longer than two days' };
export function puddleFromLink(params) {
  const [spot, stays] = [params.get('puddle'), params.get('stays')];
  if (!Object.hasOwn(PUDDLE_SPOTS, spot)) return {};
  return { roof: 'Flat', note: `Water on the flat roof: ${PUDDLE_SPOTS[spot]}${Object.hasOwn(PUDDLE_STAYS, stays) ? `, ${PUDDLE_STAYS[stays]}` : ''}` };
}

// The flat roof planned on the Flat Roof Replacement page (components/flat-replacement/WaterPlan.jsx), carried here as ?out=drain&on=ac,low
export const WATER_OUT = { gutter: 'over an edge into a gutter', scupper: 'through an opening in a wall', drain: 'down a drain in the roof' };
export const ON_FLAT = { ac: 'an AC unit', skylight: 'a skylight', low: 'a spot that holds water' };
export function drainFromLink(params) {
  const out = params.get('out');
  if (!Object.hasOwn(WATER_OUT, out)) return {};
  const on = [...new Set((params.get('on') || '').split(','))].filter((k) => Object.hasOwn(ON_FLAT, k)).map((k) => ON_FLAT[k]);
  return { roof: 'Flat', note: `Flat roof drains ${WATER_OUT[out]}${on.length ? `. On the roof: ${on.join(', ')}` : ''}` };
}

// The colors tried on the Shingle Roof Replacement page (components/shingle-replacement/HouseColors.jsx), carried here as ?walls=cream&color=amber
export const WALLS = { white: 'white or light gray', cream: 'beige, tan or cream', brick: 'brick', blue: 'blue, green or gray', wood: 'wood or earth tones', modern: 'modern with dark trim' };
export function houseColorFromLink(params) {
  const [walls, color] = [params.get('walls'), ROOF_COLORS.find((c) => c.id === params.get('color'))];
  if (!Object.hasOwn(WALLS, walls)) return color ? { roof: 'Shingle', note: `Shingle color to see: ${color.name}` } : {}; // the color studio of the shingle hub sends the color alone
  return { roof: 'Shingle', note: `Walls: ${WALLS[walls]}${color ? `. Shingle color to see: ${color.name}` : ''}` };
}

// The flat roof picked on the Flat Roofing page (components/flat/Flat.jsx), carried here as ?need=inspection&flat=garage
export function flatPlaceFromLink(params) {
  const place = FLAT_PLACES.find((p) => p.id === params.get('flat'));
  return place ? { roof: 'Flat', note: `Flat roof on: ${place.label}` } : {};
}

// The tile picked on the Tile Roofing page's villa (components/tile/Tile.jsx), carried here as ?look=barrel&shade=tan
export function tileLookFromLink(params) {
  const tile = TILES.find((t) => t.id === params.get('look')), color = tile?.colors.find((c) => c.id === params.get('shade'));
  return tile ? { note: `Tile to see: ${tile.label}${color ? `, ${color.name}` : ''}` } : {};
}

// The two roofs weighed on the Tile Roof Replacement page (components/tile-replacement/RoofScale.jsx), carried here as ?carries=shingle&next=clay
export const ROOF_LOADS = { shingle: 'shingles', clay: 'clay tile', concrete: 'concrete tile' };
export function weightFromLink(params) {
  const [now, next] = [params.get('carries'), params.get('next')];
  if (!Object.hasOwn(ROOF_LOADS, now)) return {};
  return { roof: now === 'shingle' ? 'Shingle' : 'Tile', note: `On the house now: ${ROOF_LOADS[now]}${Object.hasOwn(ROOF_LOADS, next) ? `. Would like: ${ROOF_LOADS[next]}` : ''}` };
}

// The roof picked in the Roof Replacement page's builder (components/replacement/RoofBuilder.jsx), carried here as ?want=tile&now=Shingle: the roof up
// there now answers the roof question, the one they want goes into the notes
export const NEW_ROOFS = { shingle: 'shingle', tile: 'new tile', relay: 'tile lift & relay, keeping their tiles', flat: 'flat' };
export function newRoofFromLink(params) {
  const want = params.get('want');
  return { roof: ROOFS.find((r) => r.value === params.get('now'))?.value, note: Object.hasOwn(NEW_ROOFS, want) ? `New roof wanted: ${NEW_ROOFS[want]}` : '' };
}

// The spot picked on the Woodland Hills page (components/woodland/ValleyFinder.jsx), carried here as ?valley=hills&roof=Tile
export const VALLEY_SPOTS = { hills: 'in the hills south of the Boulevard', floor: 'on the Valley floor', shared: 'a townhome or condo', west: 'Calabasas or a gated street' };
export function valleyFromLink(params) {
  const spot = params.get('valley');
  return { roof: params.has('roofs') ? undefined : ROOFS.find((r) => r.value === params.get('roof'))?.value, note: Object.hasOwn(VALLEY_SPOTS, spot) ? `Home in the West Valley: ${VALLEY_SPOTS[spot]}` : '' };
}

// The house picked on the Los Angeles page (components/la/HouseMatch.jsx), carried here as ?house=spanish&added=garage,patio
export const HOUSE_STYLES = { spanish: ['Spanish style', 'Tile'], craftsman: ['Craftsman bungalow', 'Shingle'], midcentury: ['mid-century or modern', 'Flat'], apartment: ['duplex or apartment building'] };
export const FLAT_PARTS = { addition: 'an addition', garage: 'the garage', patio: 'a patio' };
export function houseFromLink(params) {
  const id = params.get('house');
  const [name, roof] = Object.hasOwn(HOUSE_STYLES, id) ? HOUSE_STYLES[id] : [];
  const flat = [...new Set((params.get('added') || '').split(','))].filter((k) => Object.hasOwn(FLAT_PARTS, k)).map((k) => FLAT_PARTS[k]);
  return { roof, note: [name && `House: ${name}`, flat.length && `Flat roof over ${flat.join(', ')}`].filter(Boolean).join('. ') };
}

// The financing page's button, carried here as ?about=financing
export const financingFromLink = (params) => (params.get('about') === 'financing' ? { note: 'Financing request: wants monthly payment options through Momnt Financing or Service Financing' } : {});

// Step 3 (repairs only)
export const URGENCY = [
  { id: 'yes', label: 'Yes, water is coming in now' },
  { id: 'no', label: 'No, it can be scheduled' },
];

// Roof screen. `value` is what /api/lead/ accepts (data/estimateOptions.js ROOF_TYPES).
export const ROOFS = [
  { value: 'Tile', label: 'Tile' },
  { value: 'Shingle', label: 'Shingle' },
  { value: 'Flat', label: 'Flat or low-slope' },
  // Metal hidden for now (owner, November 2 2026)
  { value: 'Not sure', label: 'Not sure' },
];
export const TIMINGS = ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just exploring'];
export const ROLES = ['Owner', 'Property manager', 'HOA board member or manager', 'Other'];

// The steps to show for these answers, in order. A step that doesn't apply is simply left out (and its answer isn't sent).
export function stepsFor(a) {
  return ['need', 'property', ...(a.need === 'repair' ? ['urgency'] : []), 'details', 'contact'];
}
export const STEP_LABELS = { need: 'Service', property: 'Property', urgency: 'Urgency', details: 'Roof', contact: 'Contact' };

// Extra questions on the roof screen
export const askTiming = (a) => a.need === 'replacement' || (a.need === 'repair' && a.urgency === 'no');
export const askRole = (a) => a.property === 'hoa' || a.property === 'commercial';

// Is this step answered? (the contact step is finished by sending it)
export function stepDone(step, a) {
  if (step === 'need') return Boolean(a.need);
  if (step === 'property') return Boolean(a.property);
  if (step === 'urgency') return Boolean(a.urgency);
  if (step === 'details') return Boolean(a.roof);
  return false;
}

// Answers the page the visitor came from already implies, so they don't have to give them again. Only what's certain.
export function prefillForPath(path = '') {
  const a = {};
  const has = (s) => path.includes(s);
  path = path.replace(/^\/es(?=\/)/, ''); // the Spanish pages have the same addresses under /es/
  if (path.startsWith('/commercial-roofing') || path.startsWith('/contractors') || has('/vernon/')) a.property = 'commercial';
  if (has('/hoa-multi-family')) a.property = 'hoa';
  if (has('/roof-repair') || has('/repair/')) a.need = 'repair';
  if (has('/roof-replacement') || has('/replacement/') || has('/installation/')) a.need = 'replacement';
  if (has('/roof-inspection')) a.need = 'inspection';
  if (has('/roof-maintenance-plans') || has('/maintenance/')) a.need = 'maintenance';
  if (has('/tile-roofing')) a.roof = 'Tile';
  if (has('/shingle-roofing')) a.roof = 'Shingle';
  if (has('/flat-roofing')) a.roof = 'Flat';
  // if (has('/metal-roofing')) a.roof = 'Metal'; (metal hidden for now, owner, November 2 2026)
  return a;
}

// ZIP prefixes where we usually work: Los Angeles and Orange counties plus the Inland Empire on the service area map.
// Only used for a friendly heads-up under the ZIP field; it never blocks a request.
export function zipLikelyServed(zip, zipPrefixServed) {
  const prefix = +String(zip).slice(0, 3);
  return zipPrefixServed(zip) || prefix === 923 || prefix === 924 || prefix === 925;
}

// The request as the lead endpoint takes it: the existing fields, plus the details written into the message
export function leadFields(a, contact) {
  const need = NEEDS.find((n) => n.id === a.need);
  const property = PROPERTIES.find((p) => p.id === a.property);
  const urgent = a.need === 'repair' && a.urgency === 'yes';
  const lines = [
    urgent && 'URGENT: water is coming in right now.',
    property && `Property: ${property.label}`,
    need && `Looking for: ${need.label}`,
    a.roof && `Roof: ${ROOFS.find((r) => r.value === a.roof)?.label || a.roof}`,
    askTiming(a) && a.timing && `Timing: ${a.timing}`,
    askRole(a) && a.role && `Their role: ${a.role}`,
    askRole(a) && contact.company && `Property or company: ${contact.company}`,
    contact.message && `Notes: ${contact.message}`,
  ].filter(Boolean);
  return {
    name: contact.name,
    phone: contact.phone,
    email: contact.email,
    zip: contact.zip,
    foundUs: contact.foundUs,
    service: askRole(a) ? 'Commercial or HOA roofing' : need?.service || '',
    roofType: a.roof || '',
    // Not asked when water is coming in now: that's a call, not a visit to book
    preferredDate: urgent ? '' : contact.date || '',
    preferredTime: urgent ? '' : contact.time || '',
    message: lines.join('\n'),
  };
}
