// The home page's service cards (components/home/ServiceShowroom.jsx): name, page, photo (real QRS jobs; the emergency and commercial maintenance
// ones are the pages' own pictures), two short facts and the filters it shows under. Every fact is one its own page already states: no prices,
// response times or lifespans; the commercial survey is never called free.
const RES = '/residential-roofing';
const COM = '/commercial-roofing';
const P = 'projects/';

export const HOME_CARDS = [
  ['Roof Replacement', '/roof-replacement/', 'shingle-roof-replacement-tear-off-crew-drone-view', ['Torn off to the deck', 'Written price first'], 'replace'],
  ['Roof Repair', '/roof-repair/', 'shingle-roof-repair-ridge-finish', ['Leak traced to its source', 'Photos of every finding'], 'repair'],
  ['Roof Inspection', '/roof-inspection/', 'roofscan-360-roofer-tablet-chimney-flashing-v2', ['Free for homes', 'Drone photos'], 'care'],
  ['Emergency Repair', '/roof-repair/emergency/', 'emergency-roof-repair-hero', ['After-hours calls', 'Tarps when needed'], 'repair'],
  ['Shingle Roofing', `${RES}/shingle-roofing/`, `${P}shingle-roof-replacement-placentia-92870/shingle-placentia-92870-01`, ['11 cool roof colors', 'All rated SRI 20+'], 'types'],
  ['Tile Roofing', `${RES}/tile-roofing/`, 'recent-work-spanish-tile-flat-roof-street-view', ['Clay, concrete, slate', 'Closest tile match'], 'types'],
  ['Flat Roofing', `${RES}/flat-roofing/`, `${P}flat-roof-replacement-south-pasadena-91030/flat-south-pasadena-91030-04`, ['Built to drain', 'White cap sheet'], 'types'],
  ['Tile Lift & Relay', `${RES}/tile-roofing/lift-and-relay/`, 'tile-lift-and-relay-crew-stacking-tiles-drone-view', ['Your own tiles back', 'New underlayment'], 'replace'],
  ['Torch-Down Roofing', `${RES}/flat-roofing/torch-down/`, 'flat-roof-torch-down-drone-view-services', ['Base and cap sheet', 'Seams fused with heat'], 'types'],
  ['Cool Roofing', `${RES}/cool-roofing/`, 'cta-white-flat-roof-tile-coping-drone-view', ['Shingles and cap sheets', 'Reflects sunlight'], 'types'],
  ['HOA & Multi-Family', `${RES}/hoa-multi-family/`, `${P}townhome-flat-roof-replacement-west-hollywood-90046/flat-west-hollywood-90046-38`, ['Phased by building', 'Reports for the board'], 'care'],
  ['Roof Maintenance', '/roof-maintenance-plans/', 'recent-work-shingle-row-drone-view', ['Two visits a year', 'Month to month'], 'care'],
  ['Shingle Repair', `${RES}/shingle-roofing/repair/`, `${P}shingle-roof-replacement-placentia-92870/shingle-placentia-92870-11`, ['Closest color match', 'Flashing reset'], 'repair'],
  ['Tile Repair', `${RES}/tile-roofing/repair/`, 'tile-lift-off-and-reset-drone-view', ['Broken tiles replaced', 'Underlayment checked'], 'repair'],
  ['Flat Roof Repair', `${RES}/flat-roofing/repair/`, `${P}flat-roof-replacement-south-pasadena-91030/flat-south-pasadena-91030-10`, ['Seams and flashing', 'Drains and scuppers'], 'repair'],
  ['Shingle Replacement', `${RES}/shingle-roofing/replacement/`, `${P}shingle-roof-replacement-burbank-91501/shingle-burbank-91501-05`, ['Most homes: 3 to 5 days', 'Daily cleanup'], 'replace'],
  ['Tile Replacement', `${RES}/tile-roofing/replacement/`, 'tile-roof-replacement', ['Clay or concrete', 'New underlayment'], 'replace'],
  ['Flat Roof Replacement', `${RES}/flat-roofing/replacement/`, `${P}tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-6`, ['Old roof removed', 'Slope corrected'], 'replace'],
];

export const COMMERCIAL_CARDS = [
  ['Commercial Repair', `${COM}/repair/`, `${P}flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-09`, ['Leak traced to its source', 'Photos for owners'], 'service'],
  ['Commercial Replacement', `${COM}/replacement/`, `${P}commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-07`, ['Phased by section', 'Building stays open'], 'service'],
  ['Commercial Maintenance', `${COM}/maintenance/`, 'how-we-work-local-crews-commercial-roof', ['Scheduled visits', 'Photo reports'], 'service'],
  ['Industrial Roofing', `${COM}/industrial/`, 'commercial-low-slope-roof-install-crew-drone-view', ['Every penetration checked', 'Phased reroofing'], 'building'],
  ['Warehouse Roofing', `${COM}/warehouses/`, 'recent-work-commercial-flat-roof-drone-view', ['Drainage first', 'Work by section'], 'building'],
  ['Property Managers', `${COM}/property-managers/`, `${P}flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-01`, ['Scope owners can approve', 'Tenants planned for'], 'building'],
  ['Office Buildings', `${COM}/office-buildings/`, `${P}commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-16`, ['Curbs and flashings', 'Quiet hours planned'], 'building'],
  ['Retail Stores', `${COM}/retail/`, 'commercial-retail-flat-roof-tear-off-drone-view', ['Entrances kept clear', 'Daily cleanup'], 'building'],
];
