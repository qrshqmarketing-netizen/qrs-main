// The short home page (owner, December 28 2026, after sherritt.com and angeluspavingstones.com; components/home/HomeBrief.jsx): its pages and photos.
// Every photo is a real QRS job (the emergency one is from the December 2026 storm call). Every line is a fact its page already states: no prices,
// response times or lifespans; the commercial survey is never called free. Spanish words: data/i18n/esHome.js, keyed by the English text.
const P = 'projects/';

// The four main pages: [title, page, photo, line, where the photo is held]
export const MAIN_PAGES = [
  ['Roof Replacement', '/roof-replacement/', 'shingle-roof-replacement-tear-off-crew-drone-view', 'Torn off to the wood deck and rebuilt from there. You approve a written scope and price before any work.'],
  ['Roof Repair', '/roof-repair/', `${P}shingle-roof-replacement-ladera-heights-90056/shingle-ladera-heights-90056-08`, 'We trace the leak to where the water gets in, show you photos of what we find and fix the source.'],
  ['Residential Roofing', '/residential-roofing/', `${P}shingle-roof-replacement-los-angeles-90048/shingle-los-angeles-90048-01`, 'Shingle, tile and flat roofs for homes, starting with a free roof evaluation.'],
  ['Commercial Roofing', '/commercial-roofing/', `${P}flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-01`, 'Offices, warehouses, retail and HOAs. A roofer-led survey, then work planned around your tenants.'],
];

// The eight photo tiles: [name, page, photo, tag]
export const ROOF_PAGES = [
  ['Shingle Roofing', '/residential-roofing/shingle-roofing/', `${P}shingle-roof-replacement-burbank-91501/shingle-burbank-91501-05`],
  ['Tile Roofing', '/residential-roofing/tile-roofing/', 'tile-roof-replacement'],
  ['Flat Roofing', '/residential-roofing/flat-roofing/', `${P}flat-roof-replacement-huntington-beach-92649/flat-huntington-beach-92649-14`],
  ['Tile Lift & Relay', '/residential-roofing/tile-roofing/lift-and-relay/', 'tile-lift-and-relay-crew-stacking-tiles-drone-view'],
  ['Roof Inspection', '/roof-inspection/', `${P}partial-shingle-roof-replacement-los-angeles-90065/partial-shingle-los-angeles-90065-01`, 'Free for homes'],
  ['Emergency Roof Repair', '/roof-repair/emergency/', 'el-nino-storm-response-v2-poster', 'After-hours calls'],
  ['HOA & Multi-Family Roofing', '/residential-roofing/hoa-multi-family/', `${P}multi-family-shingle-flat-roof-los-angeles-90020/multi-family-los-angeles-90020-11`],
  ['Roof Maintenance Plans', '/roof-maintenance-plans/', `${P}shingle-roof-replacement-hacienda-heights-91745/shingle-hacienda-heights-91745-01`],
];

// The pages the home page leads to, for its structured data (hasPart)
export const HOME_PARTS = [...MAIN_PAGES, ...ROOF_PAGES].map(([label, href]) => ({ label, href }));
