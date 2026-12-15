// Page titles and descriptions in gemini.google's voice (owner, December 15 2026: "meta data voice like gemini.google.com/about and sub pages").
// Their pattern: the title is "<Name> — <what it does for you>" (the home page uses an en dash, "Gemini – Your AI assistant from Google");
// the description opens with a verb ("Save hours…", "Explore…", "Get access to…") and names the brand. Here every title keeps the page's
// keyword and stays within 60 characters; every description keeps the keyword and stays within 155. pageMetadata (lib/pages.js) uses these in
// place of a page's own metaTitle and metaDescription, with no company suffix. The page data keeps its own meta (AI files, structured data).
export const META_VOICE = {
  '/services/': {
    title: 'Roofing Services — repair, replacement and roof care',
    description: 'Explore roofing services from Quality Roofing Specialists: roof repair, replacement, inspections and maintenance for homes and commercial buildings.',
  },
  '/residential-roofing/': {
    title: 'Residential Roofing — a roofer looks first, then the price',
    description: 'Protect your home with residential roofing from Quality Roofing Specialists. Shingle, tile and flat roofs, starting with a free roof evaluation.',
  },
  '/roof-repair/': {
    title: 'Roof Repair — fixed where the water really gets in',
    description: 'Stop the leak at its source with roof repair from Quality Roofing Specialists. Photos of the problem and the fix, and a written price first.',
  },
  '/roof-replacement/': {
    title: 'Roof Replacement — a new roof built from the deck up',
    description: 'Get a roof replacement from Quality Roofing Specialists, built from the deck up by our own roofers. Start with a free roof evaluation.',
  },
  '/residential-roofing/shingle-roofing/': {
    title: 'Shingle Roofing — your shingle roof, done right',
    description: 'Explore shingle roofing from Quality Roofing Specialists: replacement, installs, repairs and tune-ups, with the TotalShield Shingle System.',
  },
  '/residential-roofing/shingle-roofing/replacement/': {
    title: 'Shingle Roof Replacement — from the deck up',
    description: 'Replace a worn roof with a shingle roof replacement from Quality Roofing Specialists: full tear-off, new underlayment, flashings and shingles.',
  },
  '/residential-roofing/shingle-roofing/repair/': {
    title: 'Shingle Roof Repair — the real source, fixed',
    description: 'Fix lifted tabs, cracked pipe boots and nail pops with shingle roof repair from Quality Roofing Specialists, with photos of the fix.',
  },
  '/residential-roofing/shingle-roofing/installation/': {
    title: 'Shingle Roof Installation — planned before the first bundle',
    description: 'Plan a new roof with shingle roof installation from Quality Roofing Specialists, for new homes, additions, ADUs and garages.',
  },
  '/residential-roofing/tile-roofing/': {
    title: 'Tile Roofing — care for what’s under the tile',
    description: 'Explore tile roofing from Quality Roofing Specialists: repairs, lift & relay and replacement for clay, concrete and slate tile roofs.',
  },
  '/residential-roofing/tile-roofing/replacement/': {
    title: 'Tile Roof Replacement — a complete new tile roof',
    description: 'Start over with a tile roof replacement from Quality Roofing Specialists: new underlayment, flashings and clay or concrete tile.',
  },
  '/residential-roofing/tile-roofing/repair/': {
    title: 'Tile Roof Repair — the leak traced, the tiles matched',
    description: 'Fix broken tiles and hidden leaks with tile roof repair from Quality Roofing Specialists, with the closest available tile match.',
  },
  '/residential-roofing/tile-roofing/lift-and-relay/': {
    title: 'Tile Lift & Relay — new underlayment, your own tiles',
    description: 'Keep your roof’s look with a tile lift & relay from Quality Roofing Specialists: new underlayment under the same tiles, also called a re-paper.',
  },
  '/residential-roofing/tile-roofing/slate/': {
    title: 'Slate Tile Roofing — natural stone, planned from the frame',
    description: 'Choose slate tile roofing from Quality Roofing Specialists, with the framing reviewed first and the full scope in writing.',
  },
  '/residential-roofing/tile-roofing/concrete/': {
    title: 'Concrete Tile Roofing — one complete roof system',
    description: 'Explore concrete tile roofing from Quality Roofing Specialists, with the deck, underlayment, flashing and drainage planned together.',
  },
  '/residential-roofing/flat-roofing/': {
    title: 'Flat Roofing — built so water leaves the roof',
    description: 'Explore flat roofing from Quality Roofing Specialists: new installs, replacements and repairs for low-slope roofs on homes, ADUs and garages.',
  },
  '/residential-roofing/flat-roofing/replacement/': {
    title: 'Flat Roof Replacement — planned around how it drains',
    description: 'Replace a ponding, patched roof with a flat roof replacement from Quality Roofing Specialists, built on our FlatGuard low-slope system.',
  },
  '/residential-roofing/flat-roofing/repair/': {
    title: 'Flat Roof Repair — every leak traced to its source',
    description: 'Fix open seams, blisters and failed flashing with flat roof repair from Quality Roofing Specialists, with photos of the problem and the fix.',
  },
  '/residential-roofing/flat-roofing/installation/': {
    title: 'Flat Roof Installation — slope and drains planned first',
    description: 'Plan flat roof installation for an ADU, addition, garage or patio cover with Quality Roofing Specialists and our FlatGuard Roof System.',
  },
  '/residential-roofing/flat-roofing/torch-down/': {
    title: 'Torch Down Roof Installation — fused into one surface',
    description: 'Get torch down roof installation from Quality Roofing Specialists: a modified bitumen base sheet and cap sheet, fused into one waterproof surface.',
  },
  '/residential-roofing/hoa-multi-family/': {
    title: 'HOA & Multi-Family Roofing — planned building by building',
    description: 'Give your board a clear plan with HOA & multi-family roofing from Quality Roofing Specialists: photo reports, phased proposals, one contact.',
  },
  '/residential-roofing/attic-ventilation/': {
    title: 'Attic Ventilation — let your roof breathe',
    description: 'Fix blocked, missing or mismatched vents with attic ventilation work from Quality Roofing Specialists, with photos and a written price.',
  },
  '/residential-roofing/cool-roofing/': {
    title: 'Cool Roofing — keep the sun’s heat off your home',
    description: 'Explore cool roofing from Quality Roofing Specialists: cool roof shingles and white reflective cap sheets, installed when your roof is replaced.',
  },
  '/roof-repair/emergency/': {
    title: 'Emergency Roof Repair — call now, even after hours',
    description: 'Get emergency roof repair from Quality Roofing Specialists, after hours and on weekends: damage photographed and tarped when it’s needed.',
  },
  '/roof-repair/storm-damage/': {
    title: 'Storm Damage Roof Repair — after wind, hail or branches',
    description: 'Get storm damage roof repair from Quality Roofing Specialists, with every damaged spot photographed for your insurance company.',
  },
  '/roof-inspection/': {
    title: 'Roof Inspection — from a roofer, not a salesperson',
    description: 'Book a free roof inspection from Quality Roofing Specialists: drone footage, every finding in plain English and one clear next step.',
  },
  '/roof-maintenance-plans/': {
    title: 'Roof Maintenance Plans — two visits a year, before the rains',
    description: 'Keep your roof ahead of the rains with roof maintenance plans from Quality Roofing Specialists: two visits a year and a photo report every time.',
  },
  '/roof-financing/': {
    title: 'Roof Financing — monthly payments for a new roof',
    description: 'Spread the cost of a new roof with roof financing from Quality Roofing Specialists, through Momnt Financing or Service Financing.',
  },
  '/commercial-roofing/': {
    title: 'Commercial Roofing — planned around how your building runs',
    description: 'Explore commercial roofing from Quality Roofing Specialists: repairs, replacement and maintenance, starting with a roofer-led roof survey.',
  },
  '/commercial-roofing/repair/': {
    title: 'Commercial Roof Repair — your building stays open',
    description: 'Fix leaks at drains, seams and rooftop units with commercial roof repair from Quality Roofing Specialists, with before-and-after photos.',
  },
  '/commercial-roofing/replacement/': {
    title: 'Commercial Roof Replacement — in phases, doors open',
    description: 'Plan a commercial roof replacement with Quality Roofing Specialists, section by section, starting with a roofer-led roof survey.',
  },
  '/commercial-roofing/maintenance/': {
    title: 'Commercial Roof Maintenance — small problems, caught early',
    description: 'Catch wear before it becomes damage with commercial roof maintenance from Quality Roofing Specialists, with a photo report after every visit.',
  },
  '/commercial-roofing/inspection/': {
    title: 'Commercial Roof Inspection — a roofer-led roof survey',
    description: 'Get a commercial roof inspection from Quality Roofing Specialists: every section photographed and a clear next step for each area.',
  },
  '/commercial-roofing/tpo-roofing/': {
    title: 'TPO Roofing — a white, reflective single-ply roof',
    description: 'Explore TPO roofing from Quality Roofing Specialists, recommended only when it suits the building and installed in phases.',
  },
  '/commercial-roofing/office-buildings/': {
    title: 'Office Building Roofing — your tenants keep working',
    description: 'Keep your tenants dry with office building roofing from Quality Roofing Specialists, from leak repairs to full replacement.',
  },
  '/commercial-roofing/retail/': {
    title: 'Retail Store Roofing — the store stays open',
    description: 'Protect your sales floor with retail store roofing from Quality Roofing Specialists, planned around your hours and deliveries.',
  },
  '/commercial-roofing/churches/': {
    title: 'Church Roofing — planned around services and events',
    description: 'Care for your sanctuary with church roofing from Quality Roofing Specialists, with survey findings your board can review.',
  },
  '/commercial-roofing/industrial/': {
    title: 'Industrial Roofing — phased around production',
    description: 'Keep production running with industrial roofing from Quality Roofing Specialists: inspections, repairs, maintenance and reroofing.',
  },
  '/commercial-roofing/industrial-roof-repair/': {
    title: 'Industrial Roof Repair — fixed at the source',
    description: 'Fix leaks at stacks, curbs and equipment supports with industrial roof repair from Quality Roofing Specialists, planned around production.',
  },
  '/commercial-roofing/shops/': {
    title: 'Small Business Roofing — simple, written, done',
    description: 'Get small business roofing from Quality Roofing Specialists for shops, studios and storefronts, with a written price before any work.',
  },
  '/commercial-roofing/warehouses/': {
    title: 'Warehouse Roofing — section by section, you keep shipping',
    description: 'Protect your inventory with warehouse roofing from Quality Roofing Specialists: urgent areas first, replacements phased around your docks.',
  },
  '/commercial-roofing/malls/': {
    title: 'Shopping Center Roofing — in phases, tenants carry on',
    description: 'Keep tenants open with shopping center roofing from Quality Roofing Specialists, coordinated with center management.',
  },
  '/commercial-roofing/property-managers/': {
    title: 'Property Management Roofing — every building you manage',
    description: 'Get property management roofing from Quality Roofing Specialists: a roofer surveys each roof, with photos and a scope for the owner or board.',
  },
  '/commercial-roofing/orange-county/': {
    title: 'Commercial Roofing in Orange County — surveyed first',
    description: 'Get commercial roofing in Orange County from Quality Roofing Specialists, starting with a roofer-led roof survey and a written scope.',
  },
  // Company pages
  '/about-us/': {
    title: 'About Quality Roofing Specialists — a roofer looks first',
    description: 'Meet Quality Roofing Specialists, a family-owned roofing contractor where a roofer looks at your roof before anyone tries to sell you one.',
  },
  '/contact-us/': {
    title: 'Contact Quality Roofing Specialists — talk to a roofer',
    description: 'Contact Quality Roofing Specialists by phone, email or estimate request. Each office has its own number, and you reach roofers, not a call center.',
  },
  '/projects/': {
    title: 'Roofing Projects — real roofs, real photos',
    description: 'Explore roofing projects by Quality Roofing Specialists: shingle, tile, flat and commercial roofs, each with photos from the job.',
  },
  '/credentials/': {
    title: 'Roofing Contractor Credentials — check them yourself',
    description: 'Check the roofing contractor credentials of Quality Roofing Specialists: CSLB license, BBB A+ rating and manufacturer certifications.',
  },
  '/careers/': {
    title: 'Roofing Jobs — build roofs the right way with us',
    description: 'Explore roofing jobs at Quality Roofing Specialists: roofers, crew leads and office roles on a team that does the work right.',
  },
  '/reviews/': {
    title: 'Customer Reviews — what people say after the job',
    description: 'Read customer reviews of Quality Roofing Specialists on Google, or leave your own for the office that did your roof.',
  },
  '/contractors/': {
    title: 'Roofing Crews for Contractors — the roof, handled',
    description: 'Partner with Quality Roofing Specialists for roofing crews for contractors: white-label roofing, on schedule, with a written scope.',
  },
};
