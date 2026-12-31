// "Keep reading": for an article (by slug), the articles and service pages it should link to at its end (owner, November 10 2026, from the
// blog search review: ten newer articles had no link from any other article, the guides didn't list the newer articles in their topic, and
// the commercial articles didn't link to each other or to the industrial, warehouse and property manager pages).
// It lives here, not in the article text, so the live copy in Supabase needs no sync and dashboard edits are never overwritten.
// A blog address shows only while that article is live (a scheduled or hidden one is skipped), with its current title; a service page shows
// its menu name (relatedLinks in data/content.js). A link the article's own text already has is left out (BlogPost.jsx).
const B = (slug) => `/blog/${slug}/`;
const INDUSTRIAL = '/commercial-roofing/industrial/';
const WAREHOUSES = '/commercial-roofing/warehouses/';
const MANAGERS = '/commercial-roofing/property-managers/';
const C_MAINT = '/commercial-roofing/maintenance/';
const C_REPAIR = '/commercial-roofing/repair/';
const TILE_REPAIR = '/residential-roofing/tile-roofing/repair/';
const TILE_REPLACE = '/residential-roofing/tile-roofing/replacement/';

export const KEEP_READING = {
  // Roof leaks
  'roof-leak-source': [B('leaking-skylight-reseal-or-replace'), B('small-roof-leak-big-problem'), B('failing-chimney-flashing'), B('how-to-trace-a-roof-leak-in-the-attic'), B('how-to-read-a-ceiling-stain'), B('how-to-find-a-roof-leak'), B('how-to-stop-a-leaking-roof-now'), B('roof-repair-cost')],
  'temporary-roof-repair-options': [B('how-to-stop-a-leaking-roof-now'), B('stop-a-roof-leak'), B('roof-repair-cost')],
  'stop-a-roof-leak': [B('first-hour-active-roof-leak'), B('how-to-stop-a-leaking-roof-now'), B('how-to-find-a-roof-leak'), B('roof-repair-cost')],
  'how-to-stop-a-leaking-roof-now': [B('protect-your-home-during-a-roof-leak'), B('first-hour-active-roof-leak'), B('how-to-read-a-ceiling-stain'), B('roof-leak-source'), B('roof-insurance-claims-california')],
  'how-to-find-a-roof-leak': [B('how-to-trace-a-roof-leak-in-the-attic'), B('how-to-read-a-ceiling-stain'), B('how-to-stop-a-leaking-roof-now'), B('roof-repair-cost')],
  'roof-repair-cost': [B('will-a-roof-patch-match'), B('cheapest-roofing-quote'), B('small-roof-leak-big-problem'), B('how-to-find-a-roof-leak'), B('how-to-stop-a-leaking-roof-now'), B('roof-restoration-vs-replacement')],
  // Storms and upkeep
  'roof-storm-damage-signs': [B('tree-branches-over-your-roof'), B('hail-damage-vs-normal-wear'), B('sagging-roofline-urgent'), B('curling-cracked-missing-shingles'), B('how-to-check-your-roof-from-the-ground'), B('prepare-your-roof-for-el-nino'), B('how-to-stop-a-leaking-roof-now'), B('roof-insurance-claims-california')],
  'attic-condensation-before-mold': [B('keep-critters-out-of-your-roofline'), B('sagging-roofline-urgent'), B('yearly-roof-tune-up'), B('how-old-is-my-roof'), B('small-roof-leak-big-problem')],
  'how-to-trace-a-roof-leak-in-the-attic': [B('attic-condensation-before-mold'), B('sagging-roofline-urgent'), B('roof-leak-source'), B('how-to-stop-a-leaking-roof-now'), B('roof-repair-cost')],
  'how-to-read-a-ceiling-stain': [B('attic-condensation-before-mold'), B('leaking-skylight-reseal-or-replace'), B('how-to-trace-a-roof-leak-in-the-attic'), B('roof-leak-source'), B('stop-a-roof-leak'), B('roof-repair-cost')],
  'how-to-check-your-roof-from-the-ground': [B('tree-branches-over-your-roof'), B('how-old-is-my-roof'), B('hail-damage-vs-normal-wear'), B('shingle-granule-loss'), B('how-to-read-a-ceiling-stain'), B('roof-storm-damage-signs'), B('roof-leak-source'), B('roof-drip-edge-flashing')],
  'yearly-roof-tune-up': [B('keep-critters-out-of-your-roofline'), B('how-to-check-your-roof-from-the-ground'), B('never-pressure-wash-shingles'), B('prepare-your-roof-for-el-nino'), B('how-old-is-my-roof'), B('repair-or-replace-roof-3-question-test')],
  'roof-maintenance-checklist': [B('yearly-roof-tune-up'), B('moss-on-roof-myth-vs-fact'), B('how-to-check-your-roof-from-the-ground'), B('prepare-your-roof-for-el-nino'), B('roof-drip-edge-flashing'), B('what-does-a-roof-inspection-include')],
  'prepare-your-roof-for-el-nino': [B('roof-maintenance-checklist'), B('roof-storm-damage-signs'), B('stop-a-roof-leak'), B('prepare-a-commercial-roof-for-el-nino')],
  'what-does-a-roof-inspection-include': [B('how-to-check-your-roof-from-the-ground'), B('roof-maintenance-checklist'), B('commercial-roof-inspection-checklist')],
  // Commercial and industrial
  'prepare-a-commercial-roof-for-el-nino': [B('commercial-roof-drains-and-scuppers'), B('commercial-roof-inspection-checklist'), B('commercial-roof-leak-repair'), C_MAINT, WAREHOUSES, INDUSTRIAL],
  'commercial-roof-inspection-checklist': [B('commercial-roof-lifespan'), B('prepare-a-commercial-roof-for-el-nino'), B('how-to-vet-commercial-roofing-near-me'), C_MAINT, MANAGERS],
  'commercial-roof-leak-repair': [B('find-a-leak-on-a-commercial-flat-roof'), B('ponding-water-commercial-flat-roof'), B('commercial-roof-repair-company'), B('prepare-a-commercial-roof-for-el-nino'), C_REPAIR, INDUSTRIAL, WAREHOUSES],
  'how-to-choose-a-commercial-roofing-contractor': [B('how-to-choose-a-commercial-roofing-company-los-angeles'), B('how-to-vet-commercial-roofing-near-me'), B('commercial-roof-repair-company'), MANAGERS, INDUSTRIAL],
  'how-to-choose-a-commercial-roofing-company-los-angeles': [B('how-to-vet-commercial-roofing-near-me'), B('commercial-roof-repair-company'), B('most-in-demand-commercial-roofing'), MANAGERS],
  'how-to-vet-commercial-roofing-near-me': [B('most-in-demand-commercial-roofing'), B('commercial-roof-inspection-checklist'), INDUSTRIAL, WAREHOUSES],
  'commercial-roof-repair-company': [B('commercial-roof-repair-restore-or-replace'), B('roof-coating-worth-it'), B('ponding-water-commercial-flat-roof'), B('how-to-vet-commercial-roofing-near-me'), B('commercial-roof-leak-repair'), C_REPAIR, INDUSTRIAL, WAREHOUSES],
  'stay-open-during-a-roof-replacement': [B('tpo-vs-epdm-vs-modified-bitumen'), B('what-voids-a-commercial-roof-warranty'), B('commercial-roof-lifespan'), B('commercial-cool-roof-cooling-costs'), MANAGERS],
  'commercial-roof-replacement-planning': [B('stay-open-during-a-roof-replacement'), B('commercial-roof-lifespan'), B('most-in-demand-commercial-roofing'), B('how-to-choose-a-commercial-roofing-company-los-angeles'), INDUSTRIAL, WAREHOUSES, MANAGERS],
  'tpo-roofing-pros-and-cons': [B('commercial-cool-roof-cooling-costs'), B('tpo-vs-epdm-vs-modified-bitumen'), B('most-in-demand-commercial-roofing'), B('commercial-roof-replacement-planning'), WAREHOUSES, INDUSTRIAL],
  'most-in-demand-commercial-roofing': [B('tpo-vs-epdm-vs-modified-bitumen'), B('tpo-roofing-pros-and-cons'), B('torch-down-roofing-app-vs-sbs'), B('commercial-roof-replacement-planning'), INDUSTRIAL, WAREHOUSES],
  // Tile
  'how-to-choose-a-roofing-firm-near-me': [B('how-to-choose-a-roofer-los-angeles-ca'), B('roof-warranty-explained'), B('how-to-choose-a-shingle-roofer-los-angeles'), B('tile-roofing-specialist-los-angeles')],
  'tile-roof-guide-southern-california': [B('spanish-tile-roof-los-angeles'), B('tile-roof-reset-vs-repair'), B('tile-roofing-specialist-los-angeles'), B('roof-warranty-explained')],
  'spanish-tile-roof-los-angeles': [B('keep-critters-out-of-your-roofline'), B('tile-roof-guide-southern-california'), B('clay-vs-concrete-tile-roof'), B('tile-roof-underlayment'), B('tile-roof-reset-vs-repair'), B('tile-lift-and-relay-vs-new-tile-roof')],
  'tile-lift-and-relay-vs-new-tile-roof': [B('tile-roof-reset-vs-repair'), B('tile-roofing-specialist-los-angeles')],
  'tile-roof-underlayment': [B('spanish-tile-roof-los-angeles'), B('tile-roof-reset-vs-repair'), B('tile-roofing-specialist-los-angeles')],
  'asphalt-shingle-vs-tile-roof': [B('clay-vs-concrete-tile-roof'), B('spanish-tile-roof-los-angeles'), TILE_REPAIR, TILE_REPLACE, B('types-of-asphalt-shingles')],
  'clay-vs-concrete-tile-roof': [B('spanish-tile-roof-los-angeles'), B('tile-roof-reset-vs-repair'), TILE_REPAIR, TILE_REPLACE],
  'tile-roof-reset-vs-repair': [B('spanish-tile-roof-los-angeles'), B('tile-roof-underlayment'), B('tile-lift-and-relay-vs-new-tile-roof'), B('best-roof-for-solar-panels')],
  'best-roof-for-solar-panels': [B('roof-replacement-guide'), B('tile-roof-guide-southern-california'), B('asphalt-shingle-roof-guide'), B('flat-roofs-los-angeles-guide'), B('tile-roof-underlayment'), B('roof-warranty-explained')],
  // Shingle
  'asphalt-shingle-roof-guide': [B('how-to-pick-a-shingle-color'), B('never-pressure-wash-shingles'), B('types-of-asphalt-shingles'), B('new-shingles-over-old-shingles'), B('roof-drip-edge-flashing'), B('how-to-choose-a-shingle-roofer-los-angeles'), B('top-qualities-shingle-roofers-los-angeles-orange-county')],
  'how-to-choose-a-shingle-roofer-los-angeles': [B('top-qualities-shingle-roofers-los-angeles-orange-county'), B('roof-drip-edge-flashing'), B('how-to-choose-a-roofer-los-angeles-ca')],
  'top-qualities-shingle-roofers-los-angeles-orange-county': [B('how-to-choose-a-roofer-los-angeles-ca'), B('roof-drip-edge-flashing')],
  'torch-down-roofing-app-vs-sbs': [B('tpo-vs-epdm-vs-modified-bitumen'), B('flat-roofs-los-angeles-guide'), B('tpo-roofing-pros-and-cons')],
  'cool-roof-southern-california': [B('commercial-cool-roof-cooling-costs'), B('flat-roofs-los-angeles-guide'), B('tpo-vs-epdm-vs-modified-bitumen')],
  'commercial-cool-roof-cooling-costs': [B('cool-roof-southern-california'), B('commercial-roof-lifespan'), B('ponding-water-commercial-flat-roof'), B('commercial-roof-drains-and-scuppers'), MANAGERS],
  'what-voids-a-commercial-roof-warranty': [B('stay-open-during-a-roof-replacement'), B('commercial-roof-lifespan'), B('roof-coating-worth-it'), B('flat-roof-seams-opening-up'), B('tpo-vs-epdm-vs-modified-bitumen'), B('commercial-roof-repair-company')],
  'commercial-roof-lifespan': [B('commercial-roof-repair-restore-or-replace'), B('stay-open-during-a-roof-replacement'), B('what-voids-a-commercial-roof-warranty'), B('flat-roof-seams-opening-up'), B('commercial-cool-roof-cooling-costs'), B('commercial-roof-replacement-planning'), B('tpo-vs-epdm-vs-modified-bitumen'), B('commercial-roof-inspection-checklist'), B('ponding-water-commercial-flat-roof'), B('roof-coating-worth-it')],
  'tpo-vs-epdm-vs-modified-bitumen': [B('flat-roof-seams-opening-up'), B('commercial-cool-roof-cooling-costs'), B('commercial-roof-lifespan'), B('tpo-roofing-pros-and-cons'), B('most-in-demand-commercial-roofing'), B('torch-down-roofing-app-vs-sbs'), B('commercial-roof-repair-company'), B('roof-coating-worth-it')],
  'roof-coating-worth-it': [B('commercial-roof-repair-restore-or-replace'), B('what-voids-a-commercial-roof-warranty'), B('commercial-cool-roof-cooling-costs'), B('commercial-roof-lifespan'), B('tpo-vs-epdm-vs-modified-bitumen'), B('ponding-water-commercial-flat-roof'), B('find-a-leak-on-a-commercial-flat-roof'), B('commercial-roof-repair-company'), B('how-to-vet-commercial-roofing-near-me'), B('roof-restoration-vs-replacement')],
  'commercial-roof-drains-and-scuppers': [B('ponding-water-commercial-flat-roof'), B('find-a-leak-on-a-commercial-flat-roof'), B('commercial-roof-leak-repair'), B('prepare-a-commercial-roof-for-el-nino'), B('commercial-roof-repair-company')],
  'flat-roof-seams-opening-up': [B('commercial-roof-lifespan'), B('commercial-roof-drains-and-scuppers'), B('commercial-roof-repair-company'), B('torch-down-roofing-app-vs-sbs'), MANAGERS],
  'find-a-leak-on-a-commercial-flat-roof': [B('flat-roof-seams-opening-up'), B('commercial-roof-drains-and-scuppers'), B('commercial-roof-leak-repair'), B('ponding-water-commercial-flat-roof'), B('commercial-roof-repair-company'), B('how-to-vet-commercial-roofing-near-me'), B('prepare-a-commercial-roof-for-el-nino')],
  'ponding-water-commercial-flat-roof': [B('flat-roof-seams-opening-up'), B('roof-coating-worth-it'), B('commercial-roof-drains-and-scuppers'), B('find-a-leak-on-a-commercial-flat-roof'), B('commercial-roof-repair-company'), B('how-to-vet-commercial-roofing-near-me'), B('commercial-roof-leak-repair'), B('flat-roofs-los-angeles-guide'), B('clean-gutters-without-damaging-roof-edge')],
  'clean-gutters-without-damaging-roof-edge': [B('never-pressure-wash-shingles'), B('ponding-water-commercial-flat-roof'), B('roof-drip-edge-flashing'), B('shingle-granules-in-gutter'), B('roof-maintenance-checklist'), B('how-to-check-your-roof-from-the-ground'), B('moss-on-roof-myth-vs-fact')],
  'roof-replacement-day-hour-by-hour': [B('whats-under-your-shingles'), B('how-to-pick-a-shingle-color'), B('cheapest-roofing-quote'), B('new-shingles-over-old-shingles'), B('roof-warranty-explained'), B('how-old-is-my-roof')],
  'prepare-for-a-roof-replacement': [B('roof-replacement-day-hour-by-hour'), B('how-to-pick-a-shingle-color'), B('roof-replacement-guide'), B('cheapest-roofing-quote'), B('new-shingles-over-old-shingles'), B('roofing-permits-los-angeles'), B('how-to-pay-for-a-new-roof')],
  'how-to-pick-a-shingle-color': ['/residential-roofing/shingle-roofing/', B('architectural-vs-3-tab-shingles'), B('cool-roof-southern-california'), B('prepare-for-a-roof-replacement'), B('new-shingles-over-old-shingles'), B('roof-replacement-guide')],
  'whats-under-your-shingles': [B('roof-replacement-day-hour-by-hour'), B('how-to-pick-a-shingle-color'), B('attic-condensation-before-mold'), B('prepare-for-a-roof-replacement'), B('roof-warranty-explained')],
  'types-of-asphalt-shingles': [B('whats-under-your-shingles'), B('how-to-pick-a-shingle-color'), B('architectural-vs-3-tab-shingles'), B('asphalt-shingle-roof-guide'), B('new-shingles-over-old-shingles'), B('shingle-granule-loss'), B('curling-cracked-missing-shingles')],
  'architectural-vs-3-tab-shingles': [B('types-of-asphalt-shingles'), B('new-shingles-over-old-shingles'), B('roof-drip-edge-flashing'), B('top-qualities-shingle-roofers-los-angeles-orange-county')],
  'roof-restoration-vs-replacement': [B('roof-coating-worth-it'), B('repair-or-replace-roof-3-question-test'), B('how-old-is-my-roof')],
  'roof-replacement-cost-los-angeles': [B('cheapest-roofing-quote'), B('repair-or-replace-roof-3-question-test')],
  'cheapest-roofing-quote': [B('whats-under-your-shingles'), B('prepare-for-a-roof-replacement'), B('how-to-choose-a-roofer-los-angeles-ca'), B('roof-warranty-explained'), B('repair-or-replace-roof-3-question-test'), B('roofing-permits-los-angeles')],
  'new-shingles-over-old-shingles': [B('cheapest-roofing-quote'), B('asphalt-shingle-roof-guide'), B('repair-or-replace-roof-3-question-test'), B('architectural-vs-3-tab-shingles'), B('roof-replacement-guide')],
  'repair-or-replace-roof-3-question-test': [B('will-a-roof-patch-match'), B('new-shingles-over-old-shingles'), B('roof-restoration-vs-replacement'), B('roof-replacement-guide'), B('roof-repair-cost'), B('small-roof-leak-big-problem')],
  'how-old-is-my-roof': [B('new-shingles-over-old-shingles'), B('repair-or-replace-roof-3-question-test'), B('roof-replacement-guide'), B('curling-cracked-missing-shingles'), B('how-to-check-your-roof-from-the-ground'), B('what-does-a-roof-inspection-include')],
  'hail-damage-vs-normal-wear': [B('roof-storm-damage-signs'), B('curling-cracked-missing-shingles'), B('roof-insurance-claims-california'), B('what-does-a-roof-inspection-include')],
  'small-roof-leak-big-problem': [B('hoa-roof-repair-who-pays'), B('roof-leak-source'), B('how-to-find-a-roof-leak'), B('stop-a-roof-leak')],
  'hoa-roof-repair-who-pays': [B('protect-your-home-during-a-roof-leak'), B('roof-insurance-claims-california'), B('how-to-find-a-roof-leak'), B('small-roof-leak-big-problem'), B('yearly-roof-tune-up'), MANAGERS],
  'commercial-roof-repair-restore-or-replace': [B('roof-coating-worth-it'), B('commercial-roof-lifespan'), B('ponding-water-commercial-flat-roof'), B('stay-open-during-a-roof-replacement'), B('commercial-roof-repair-company'), C_REPAIR, C_MAINT, INDUSTRIAL],
  'will-a-roof-patch-match': [B('repair-or-replace-roof-3-question-test'), B('curling-cracked-missing-shingles'), B('types-of-asphalt-shingles'), B('roof-repair-cost'), B('spanish-tile-roof-los-angeles'), B('small-roof-leak-big-problem')],
  'protect-your-home-during-a-roof-leak': [B('how-to-stop-a-leaking-roof-now'), B('how-to-read-a-ceiling-stain'), B('small-roof-leak-big-problem'), B('hoa-roof-repair-who-pays'), B('how-to-find-a-roof-leak')],
  'first-hour-active-roof-leak': [B('protect-your-home-during-a-roof-leak'), B('hoa-roof-repair-who-pays'), B('small-roof-leak-big-problem'), B('how-to-read-a-ceiling-stain'), B('roof-leak-source'), B('roof-repair-cost')],
  'sagging-roofline-urgent': [B('first-hour-active-roof-leak'), B('how-to-stop-a-leaking-roof-now'), B('roof-storm-damage-signs'), B('roof-replacement-guide')],
  'never-pressure-wash-shingles': [B('moss-on-roof-myth-vs-fact'), B('shingle-granules-in-gutter'), B('curling-cracked-missing-shingles'), B('roof-maintenance-checklist'), B('how-to-check-your-roof-from-the-ground')],
  'keep-critters-out-of-your-roofline': [B('attic-condensation-before-mold'), B('wildfire-resistant-roof-los-angeles'), B('yearly-roof-tune-up'), B('spanish-tile-roof-los-angeles'), B('how-to-check-your-roof-from-the-ground'), B('roof-drip-edge-flashing')],
  'tree-branches-over-your-roof': [B('keep-critters-out-of-your-roofline'), B('yearly-roof-tune-up'), B('how-to-check-your-roof-from-the-ground'), B('roof-storm-damage-signs'), B('roof-maintenance-checklist'), B('first-hour-active-roof-leak'), B('never-pressure-wash-shingles')],
  'moss-on-roof-myth-vs-fact': [B('tree-branches-over-your-roof'), B('never-pressure-wash-shingles'), B('shingle-granules-in-gutter'), B('roof-drip-edge-flashing'), B('prepare-your-roof-for-el-nino')],
  'leaking-skylight-reseal-or-replace': [B('roof-leak-source'), B('failing-chimney-flashing'), B('how-to-trace-a-roof-leak-in-the-attic'), B('small-roof-leak-big-problem'), B('roof-repair-cost')],
  'failing-chimney-flashing': [B('leaking-skylight-reseal-or-replace'), B('roof-leak-source'), B('how-to-find-a-roof-leak'), B('roof-repair-cost'), B('roof-drip-edge-flashing')],
  'curling-cracked-missing-shingles': [B('will-a-roof-patch-match'), B('repair-or-replace-roof-3-question-test'), B('hail-damage-vs-normal-wear'), B('roof-storm-damage-signs'), B('roof-repair-cost'), B('how-to-check-your-roof-from-the-ground')],
  'shingle-granule-loss': [B('never-pressure-wash-shingles'), B('curling-cracked-missing-shingles'), B('shingle-granules-in-gutter'), B('how-to-check-your-roof-from-the-ground'), B('architectural-vs-3-tab-shingles')],
  'shingle-granules-in-gutter': [B('never-pressure-wash-shingles'), B('clean-gutters-without-damaging-roof-edge'), B('shingle-granule-loss'), B('roof-drip-edge-flashing'), B('how-to-check-your-roof-from-the-ground')],
  'roof-drip-edge-flashing': [B('whats-under-your-shingles'), B('clean-gutters-without-damaging-roof-edge'), B('failing-chimney-flashing'), B('shingle-granules-in-gutter'), B('roof-maintenance-checklist')],
  // Replacement and choosing a roofer
  'roof-replacement-guide': [B('roof-replacement-day-hour-by-hour'), B('prepare-for-a-roof-replacement'), B('new-shingles-over-old-shingles'), B('repair-or-replace-roof-3-question-test'), B('how-old-is-my-roof'), B('how-to-choose-a-roofer-los-angeles-ca'), B('roof-warranty-explained'), B('roofing-permits-los-angeles'), B('roof-replacement-cost-los-angeles'), B('how-to-pay-for-a-new-roof'), B('best-roof-for-solar-panels')],
  'best-roofer-los-angeles': [B('how-to-choose-a-roofer-los-angeles-ca'), B('top-qualities-shingle-roofers-los-angeles-orange-county')],
  'how-to-choose-a-roofer-los-angeles-ca': [B('cheapest-roofing-quote'), B('how-to-choose-a-roofing-firm-near-me'), B('best-roofer-los-angeles'), B('how-to-choose-a-shingle-roofer-los-angeles'), B('how-to-vet-commercial-roofing-near-me')],
  'roof-warranty-explained': [B('what-voids-a-commercial-roof-warranty'), B('how-to-choose-a-roofing-firm-near-me'), B('how-to-choose-a-roofer-los-angeles-ca')],
  // Flat
  'flat-roofs-los-angeles-guide': [B('ponding-water-commercial-flat-roof'), B('torch-down-roofing-app-vs-sbs'), B('cool-roof-southern-california'), B('most-in-demand-commercial-roofing'), '/residential-roofing/flat-roofing/torch-down/'],
};

// Service pages linked from the articles Google already sends traffic to (December 4 2026, from Search Console, 3 months by page): the service
// pages that sit past position 12 for their main searches (roof inspection 10.5k impressions at 32, industrial 6k at 29, commercial repair 3.1k
// at 31, tile roof repair 3k at 21, roof repair 2.7k at 19, roof replacement 2.4k at 26, shingle roof replacement 2.4k at 41) get a link from
// the articles that rank on page 1 and earn clicks (temporary roof repair 41 clicks at 10, clay vs. concrete 11 at 15, torch-down 10 at 10,
// stop a leaking roof 8 at 9, wooden roofs 7 at 8, shingle granules 7 at 10, best roofer 5 at 12.5, chimney flashing 6 at 8, attic leak 7 at 7).
// Listed first so they lead the "Keep reading" box; a link the article's own text already has is skipped (BlogPost.jsx).
const ROOF_REPAIR = '/roof-repair/';
const ROOF_REPLACEMENT = '/roof-replacement/';
const INSPECTION = '/roof-inspection/';
const EMERGENCY = '/roof-repair/emergency/';
const STORM = '/roof-repair/storm-damage/'; // split from the emergency page, December 14 2026
const FLASHING = '/roof-repair/flashing/'; // flashing and fire damage pages, December 21 2026
const FIRE = '/roof-repair/fire-damage/';
const SHINGLE_REPLACE = '/residential-roofing/shingle-roofing/replacement/';
const FLAT_REPAIR = '/residential-roofing/flat-roofing/repair/';
const COMMERCIAL = '/commercial-roofing/';
const SERVICE_LINKS = {
  'temporary-roof-repair-options': [ROOF_REPAIR, TILE_REPAIR, FLAT_REPAIR, INSPECTION],
  'how-to-stop-a-leaking-roof-now': [ROOF_REPAIR, EMERGENCY, INSPECTION],
  'clay-vs-concrete-tile-roof': ['/residential-roofing/tile-roofing/', INSPECTION],
  'torch-down-roofing-app-vs-sbs': [C_REPAIR, INDUSTRIAL, COMMERCIAL, FLAT_REPAIR],
  'wooden-roof-pros-and-cons': [ROOF_REPLACEMENT, SHINGLE_REPLACE, INSPECTION],
  'shingle-granules-in-gutter': [SHINGLE_REPLACE, INSPECTION],
  'shingle-granule-loss': [SHINGLE_REPLACE],
  'curling-cracked-missing-shingles': [SHINGLE_REPLACE, ROOF_REPAIR],
  'types-of-asphalt-shingles': [SHINGLE_REPLACE],
  'architectural-vs-3-tab-shingles': [SHINGLE_REPLACE],
  'best-roofer-los-angeles': [INSPECTION, ROOF_REPAIR, ROOF_REPLACEMENT, COMMERCIAL],
  'failing-chimney-flashing': [FLASHING, ROOF_REPAIR, INSPECTION],
  'leaking-skylight-reseal-or-replace': [FLASHING],
  'roof-drip-edge-flashing': [FLASHING],
  'wildfire-resistant-roof-los-angeles': [FIRE],
  'how-to-trace-a-roof-leak-in-the-attic': [ROOF_REPAIR, TILE_REPAIR],
  'roof-insurance-claims-california': [STORM, FIRE, INSPECTION, EMERGENCY, ROOF_REPAIR],
  'hail-damage-vs-normal-wear': [STORM, INSPECTION],
  'tree-branches-over-your-roof': [STORM, ROOF_REPAIR],
  'how-to-check-your-roof-from-the-ground': [STORM, INSPECTION],
  'commercial-roof-leak-repair': [C_REPAIR, INDUSTRIAL],
  'find-a-leak-on-a-commercial-flat-roof': ['/commercial-roofing/industrial-roof-repair/', C_REPAIR, '/commercial-roofing/inspection/'],
  'commercial-roof-drains-and-scuppers': ['/commercial-roofing/inspection/', C_REPAIR],
  'ponding-water-commercial-flat-roof': ['/commercial-roofing/inspection/', C_REPAIR],
  'commercial-roof-lifespan': ['/commercial-roofing/inspection/'],
  'spanish-tile-roof-los-angeles': [TILE_REPAIR],
};
// Popular pages to weaker ones (owner, December 31 2026: "interlink popular pages to lower volume pages"; Search Console, December 2 to 29 2026). The
// articles that earn the clicks (temporary repair 31, clay vs. concrete 19, critters 17, Spanish tile 12, inside protection 9, stop a leak 8, granules 7)
// pass readers to pages with many impressions past position 12 or few links of their own. [address, link words] says what the page is about in the
// link itself; a plain address uses the page's own name. Added after the rows above; an address already listed takes the words given here.
const ESTIMATE = ['/free-roof-estimate/', 'Free online roof estimate for your address'];
const FREE_INSPECTION = ['/roof-inspection/', 'Free roof inspection in Los Angeles & Orange County'];
const CLAIM = [B('roof-insurance-claims-california'), 'How to file a roof insurance claim in California'];
const HOA = ['/residential-roofing/hoa-multi-family/', 'HOA roof repair and replacement'];
const TILE_VS = [B('asphalt-shingle-vs-tile-roof'), 'Tile roof cost vs. shingles, side by side'];
const I_REPAIR = ['/commercial-roofing/industrial-roof-repair/', 'Industrial roof repair'];
const PLANS = ['/roof-maintenance-plans/', 'Residential roof maintenance plans'];
const POPULAR_LINKS = {
  'temporary-roof-repair-options': [['/roof-repair/storm-damage/', 'Storm damage roof repair in Los Angeles'], FREE_INSPECTION, CLAIM, [B('will-a-roof-patch-match'), 'Will a roof patch match the rest of the roof?'], [C_REPAIR, 'Commercial roof leak repair']],
  'clay-vs-concrete-tile-roof': [ESTIMATE, FREE_INSPECTION, [TILE_REPLACE, 'Tile roof replacement in Los Angeles'], '/residential-roofing/tile-roofing/concrete/', '/residential-roofing/tile-roofing/slate/', TILE_VS],
  'keep-critters-out-of-your-roofline': [FREE_INSPECTION, PLANS, [TILE_REPAIR, 'Tile roof repair in Los Angeles'], '/residential-roofing/attic-ventilation/', '/roof-repair/flashing/'],
  'spanish-tile-roof-los-angeles': [[TILE_REPLACE, 'Spanish tile roof replacement'], '/residential-roofing/tile-roofing/lift-and-relay/', TILE_VS, FREE_INSPECTION, '/residential-roofing/tile-roofing/concrete/'],
  'protect-your-home-during-a-roof-leak': [['/roof-repair/', 'Roof leak repair in Los Angeles & Orange County'], ['/roof-repair/storm-damage/', 'Storm damage roof repair'], FREE_INSPECTION, CLAIM],
  'how-to-stop-a-leaking-roof-now': [['/roof-repair/storm-damage/', 'Storm damage roof repair'], [FLAT_REPAIR, 'Flat roof leak repair in Los Angeles'], FREE_INSPECTION],
  'shingle-granules-in-gutter': [ESTIMATE, FREE_INSPECTION, [SHINGLE_REPLACE, 'Shingle roof replacement in Los Angeles'], PLANS],
  'how-to-find-a-roof-leak': [FREE_INSPECTION, ['/roof-repair/flashing/', 'Roof flashing repair'], [FLAT_REPAIR, 'Flat roof leak repair'], [C_REPAIR, 'Commercial roof leak repair']],
  'torch-down-roofing-app-vs-sbs': ['/residential-roofing/flat-roofing/torch-down/', ['/residential-roofing/flat-roofing/replacement/', 'Flat roof replacement in Los Angeles'], I_REPAIR, ['/commercial-roofing/orange-county/', 'Commercial roofing in Orange County'], ESTIMATE],
  'wooden-roof-pros-and-cons': [ESTIMATE, '/residential-roofing/shingle-roofing/installation/', ['/roof-repair/fire-damage/', 'Fire damage roof repair'], TILE_VS],
  'asphalt-shingle-vs-tile-roof': [ESTIMATE, FREE_INSPECTION, ['/residential-roofing/shingle-roofing/', 'Shingle roofing in Los Angeles'], '/residential-roofing/tile-roofing/'],
  'roof-insurance-claims-california': [FREE_INSPECTION, ['/roof-repair/storm-damage/', 'Storm damage roof repair with photos for your insurer'], ['/roof-repair/fire-damage/', 'Fire damage roof repair']],
  'roof-restoration-vs-replacement': [ESTIMATE, FREE_INSPECTION, PLANS],
  'asphalt-shingle-roof-guide': [ESTIMATE, FREE_INSPECTION, TILE_VS],
  'roof-replacement-cost-los-angeles': [ESTIMATE, TILE_VS],
  'cheapest-roofing-quote': [ESTIMATE],
  'architectural-vs-3-tab-shingles': [ESTIMATE],
  'hoa-roof-repair-who-pays': [HOA, ['/commercial-roofing/property-managers/', 'Roofing for property managers']],
  'what-does-a-roof-inspection-include': [FREE_INSPECTION, ['/commercial-roofing/inspection/', 'Commercial roof inspection']],
  'best-roofer-los-angeles': [ESTIMATE, FREE_INSPECTION],
  'roof-coating-worth-it': [[C_REPAIR, 'Commercial roof leak repair'], [C_MAINT, 'Commercial roof maintenance services'], I_REPAIR],
  'flat-roof-seams-opening-up': [[C_REPAIR, 'Commercial roof leak repair'], I_REPAIR, ['/commercial-roofing/shops/', 'Shop and small business roofing']],
  'how-to-choose-a-commercial-roofing-contractor': [[INDUSTRIAL, 'Industrial roofing contractor'], '/commercial-roofing/churches/', '/commercial-roofing/office-buildings/', '/commercial-roofing/malls/'],
};
const at = (l) => (Array.isArray(l) ? l[0] : l); // a link's address, with or without its own words
for (const [slug, links] of Object.entries(SERVICE_LINKS)) {
  KEEP_READING[slug] = [...links, ...(KEEP_READING[slug] || []).filter((href) => !links.includes(href))];
}
for (const [slug, links] of Object.entries(POPULAR_LINKS)) {
  const named = new Map(links.map((l) => [at(l), l]));
  const before = (KEEP_READING[slug] || []).map((l) => { const mine = named.get(at(l)); named.delete(at(l)); return mine || l; });
  const services = before.filter((l) => !at(l).startsWith('/blog/'));
  KEEP_READING[slug] = [...services, ...named.values(), ...before.filter((l) => at(l).startsWith('/blog/'))];
}
