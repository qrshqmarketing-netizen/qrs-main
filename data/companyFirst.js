// Company-first copy for the lean service and hub pages (owner, December 15 2026: "i want the writing narrative to be company first", after a
// small roofer's service pages that open with the company: "At <company>, we …"). By page address: `lead` is the hero excerpt (one or two
// sentences, the page's keyword in it), `about` the "About <service>" paragraph. Facts only from each page's own copy: no prices, lifespans or
// response times; the commercial survey is never called free; the warranty always says "(call for details)". A page without an entry keeps its
// own intro and story. The full page data (hero.intro, story, overview) is unchanged and still feeds the AI files and the chat.
const QRS = 'Quality Roofing Specialists';

export const COMPANY_FIRST = {
  // Residential
  '/residential-roofing/': {
    lead: `${QRS} provides residential roofing for shingle, tile and flat roofs: repairs, replacements, inspections and maintenance.`,
    about: `At ${QRS}, residential roofing starts with a roofer looking at your roof before anyone tries to sell you one. We work on shingle, tile and flat roofs, explain what we find with photos and give you a written scope and price before any work. Every home job starts with a free roof evaluation.`,
  },
  '/roof-maintenance-plans/': {
    lead: `${QRS} offers roof maintenance plans: two roofer visits a year, timed to the rains, with a photo report every time.`,
  },
  // Service-first hubs
  '/roof-repair/': {
    lead: `${QRS} handles roof repair at the source: we find where water really gets into your shingle, tile or flat roof and fix it there.`,
    about: `At ${QRS}, roof repair starts with a roofer, not a salesperson. We trace each leak from the stain back to where the water gets in, whether that is a lifted shingle, a cracked tile or an open seam, and fix what failed. Our *LeakRescue* repair service shows you photos of the problem and the finished repair, with a written scope and price before any work.`,
  },
  '/roof-replacement/': {
    lead: `${QRS} handles roof replacement for homes, decided on your roof’s real condition and built from the deck up.`,
    about: `At ${QRS}, we replace a roof only when it is worn out as a whole, not in one spot. Our own roofers remove the old roof down to the deck, replace damaged decking and build a complete new shingle, tile or flat roof system. You get a written scope and price first, and installs carry our 10-year workmanship warranty (call for details).`,
  },

  // Shingle
  '/residential-roofing/shingle-roofing/': {
    lead: `${QRS} is a licensed shingle roofing contractor: replacement, new installs, repairs, inspections and tune-ups for shingle roofs on homes.`,
    about: `At ${QRS}, shingle roofing means the whole roof, not just the shingles. Our roofers work on asphalt, or composition, shingle roofs and give the underlayment, flashings and attic ventilation the same care. Our complete package is the *TotalShield* Shingle System, and every job starts with a free roof evaluation and a written price.`,
  },
  '/residential-roofing/shingle-roofing/replacement/': {
    lead: `${QRS} does shingle roof replacement from the deck up, with our *TotalShield* Shingle System.`,
    about: `At ${QRS}, a shingle roof replacement is a full tear-off. We take the old roof down to the deck, replace damaged decking and build a complete new system: underlayment, flashings, balanced attic ventilation and new shingles. You get a written scope and price first, and the work is backed by our 10-year workmanship warranty (call for details).`,
  },
  '/residential-roofing/shingle-roofing/repair/': {
    lead: `${QRS} does shingle roof repair that fixes the real source of the leak, with photos of the problem and the fix.`,
    about: `At ${QRS}, we start a shingle roof repair where the water gets in, not under the ceiling stain. A cracked pipe boot, a wind-lifted tab, a nail pop or failed flashing: our roofer traces the leak, shows you the cause in photos and fixes what failed, with no push toward a new roof.`,
  },
  '/residential-roofing/shingle-roofing/installation/': {
    lead: `${QRS} handles shingle roof installation for new homes, additions, ADUs and garages, planned from the deck up.`,
    about: `At ${QRS}, a shingle roof installation is planned before the first bundle goes on. We settle the attic ventilation, the flashing and the edge details first, so the shingles go onto a deck that is ready for them and the new roof looks like it belongs on your home. It is part of our *TotalShield* Shingle System.`,
  },

  // Tile
  '/residential-roofing/tile-roofing/': {
    lead: `${QRS} handles tile roofing for clay, concrete and slate tile roofs, with the focus on the layers under the tile.`,
    about: `At ${QRS}, our tile roofing covers repairs, tune-ups, inspections, lift & relay and replacement. The tiles often outlast the layers beneath them, so we look after the underlayment, flashings and valleys you can’t see, and we walk only where tiles are supported. Every job starts with a free roof evaluation and a written price.`,
  },
  '/residential-roofing/tile-roofing/replacement/': {
    lead: `${QRS} does tile roof replacement when the tiles are past saving, with a complete new system from the deck up.`,
    about: `At ${QRS}, a tile roof replacement takes the roof down to the deck. We build a complete new system: underlayment, flashings, clay or concrete tile and ridge details. When the tiles have failed along with the underlayment, we tell you, because relaying them would only put worn material back on your house. Installs carry our 10-year workmanship warranty (call for details).`,
  },
  '/residential-roofing/tile-roofing/repair/': {
    lead: `${QRS} does tile roof repair that finds where water really gets in, with the closest available tile match.`,
    about: `At ${QRS}, our tile roof specialists handle everything from a single broken tile to a full tile roof leak repair. We trace the water to the real entry point, fix the tiles, flashings or underlayment responsible and match the tiles as closely as we can. You see photos of the problem and the fix, with a written scope and price first.`,
  },
  '/residential-roofing/tile-roofing/lift-and-relay/': {
    lead: `${QRS} does tile lift & relay, also called a tile roof re-paper: new underlayment under your own tiles.`,
    about: `At ${QRS}, a tile lift & relay keeps your roof’s look. We lift your tiles, replace the worn underlayment beneath them, renew worn battens and flashings and reset the same tiles in their original pattern. Only cracked or broken tiles are replaced. That is our *SecondLife* Tile Reset, and it starts with a free roof evaluation.`,
  },
  '/residential-roofing/tile-roofing/slate/': {
    lead: `${QRS} installs slate tile roofing, planned from the structure up because slate is heavy.`,
    about: `At ${QRS}, slate tile roofing starts with the framing. Slate gives a home the color and texture of natural stone, but it is heavy and fastened its own way, so we review the framing and roof details first and put the full scope in writing before any work begins.`,
  },
  '/residential-roofing/tile-roofing/concrete/': {
    lead: `${QRS} installs concrete tile roofing in a range of profiles and colors, as one complete roof system.`,
    about: `At ${QRS}, we help you choose the concrete tile, then plan the deck, underlayment, flashing and drainage alongside it. What keeps a concrete tile roof dry is planned underneath, so you get one complete roof system with a written scope before any work begins.`,
  },

  // Flat
  '/residential-roofing/flat-roofing/': {
    lead: `${QRS} is a flat roofing specialist: new installs, replacements and repairs for low-slope roofs on homes, ADUs, garages and patio covers.`,
    about: `At ${QRS}, flat roofing is built so water leaves the roof. We work on modified bitumen and other low-slope roofs and detail every drain, seam and flashing. Our *FlatGuard* Roof System covers low-slope replacements and new installs, and every job starts with a free roof evaluation and a written price.`,
  },
  '/residential-roofing/flat-roofing/replacement/': {
    lead: `${QRS} does flat roof replacement planned around how your roof drains, with our *FlatGuard* low-slope system.`,
    about: `At ${QRS}, a flat roof replacement starts at the deck. We tear off the old roof, fix damaged decking and install a new modified bitumen or other low-slope system, with the slope, drains and flashings worked out first. You get a written scope and price before any work.`,
  },
  '/residential-roofing/flat-roofing/repair/': {
    lead: `${QRS} provides flat roof repair services that trace each leak to the source, with photos of the problem and the fix.`,
    about: `At ${QRS}, our flat roofing experts know a leak can travel under the membrane before it drips. An open seam, a blister, a split or failed flashing: we check the whole area around the leak, not just the spot above the stain, find what failed and fix it, on homes, garages, patio covers and additions.`,
  },
  '/residential-roofing/flat-roofing/installation/': {
    lead: `${QRS} handles flat roof installation for ADUs, additions, garages and patio covers, with the slope, drains and tie-ins planned first.`,
    about: `At ${QRS}, a flat roof installation is planned on paper before the first layer goes down. We install a new modified bitumen or other low-slope roof and settle the slope, the drains and the tie-ins to the existing house first. It is part of our *FlatGuard* Roof System.`,
  },
  '/residential-roofing/flat-roofing/torch-down/': {
    lead: `${QRS} does torch down roof installation: a modified bitumen base sheet and cap sheet, fused into one waterproof surface.`,
    about: `At ${QRS}, our trained roofers install torch-down roofs on homes, ADUs, garages and small buildings. Each sheet is warmed with a torch so it fuses to the layer below and every overlap melts into one surface. We start with a sound deck and finish with careful flashing at every wall, drain and penetration.`,
  },

  // Commercial
  '/commercial-roofing/': {
    lead: `${QRS} is a commercial roofing contractor: repairs, replacement and scheduled maintenance, planned around how your building runs.`,
    about: `At ${QRS}, commercial roofing covers office buildings, retail stores, churches, warehouses, shopping centers and more. Most of these buildings sit under low-slope roofs, so we focus on the drains, seams, flashings and rooftop equipment. Every project starts with a roofer-led roof survey and a written scope.`,
  },
  '/commercial-roofing/office-buildings/': {
    lead: `${QRS} handles office building roofing, from leak repairs to full replacement, planned around your tenants.`,
    about: `At ${QRS}, office building roofing starts with a roof survey that traces leaks to the source, from rooftop HVAC curbs to parapets and drains. Owners and property management clients get photo-documented findings and a written scope, and the work is planned around the building.`,
  },
  '/commercial-roofing/retail/': {
    lead: `${QRS} handles retail store roofing, repairs and replacements planned so the store stays open.`,
    about: `At ${QRS}, retail store roofing covers the low-slope roof over your sales floor and the mansard or façade sections out front. We trace leaks to the source at rooftop units, skylights and sign mounts, and plan the work around your hours, entrances and deliveries.`,
  },
  '/commercial-roofing/churches/': {
    lead: `${QRS} handles church roofing, planned around services, weddings and events.`,
    about: `At ${QRS}, church roofing covers the tile, shingle and low-slope roofs over sanctuaries, fellowship halls and classrooms. Every project starts with a roof survey and findings your board can review, with a written scope before any work.`,
  },
  '/commercial-roofing/industrial/': {
    lead: `${QRS} handles industrial roofing: inspections, repairs, maintenance and reroofing, phased around production.`,
    about: `At ${QRS}, our industrial roofers work on manufacturing and industrial facilities. Every stack and vent is flashed properly, safe roof access is planned with your facility team before anyone goes up, and any reroofing is phased so production keeps running.`,
  },
  '/commercial-roofing/shops/': {
    lead: `${QRS} handles small business roofing, kept simple: photos of what’s wrong and a written price first.`,
    about: `At ${QRS}, small business roofing covers repairs and replacements for auto and repair shops, workshops, studios and storefront businesses. A roofer shows you photos of what’s wrong, you get a written price before any work starts, and the job is planned around your work days.`,
  },
  '/commercial-roofing/warehouses/': {
    lead: `${QRS} handles warehouse roofing section by section, with the inventory below in mind.`,
    about: `At ${QRS}, warehouse roofing means large low-slope roofs where water travels a long way to a drain. We survey, repair and replace them, fix the urgent areas first and phase any replacement around your docks and racking, so you keep shipping.`,
  },
  '/commercial-roofing/malls/': {
    lead: `${QRS} handles shopping center roofing in phases, so tenants and shoppers carry on.`,
    about: `At ${QRS}, shopping center roofing covers the many roofs over tenant spaces and common areas. We survey, repair and replace them, coordinated with center management and planned around store hours, deliveries, entrances and parking.`,
  },
  '/commercial-roofing/property-managers/': {
    lead: `${QRS} provides property management roofing for every building you look after, with photos and a written scope for the owner or board.`,
    about: `At ${QRS}, property management roofing covers apartment and condo buildings, retail, offices and warehouses. A roofer surveys each roof, you get photos and a written scope to send to the owner or board, and the work is planned around your tenants.`,
  },
  '/commercial-roofing/repair/': {
    lead: `${QRS} does commercial roof repair that starts where the water gets in, while your building stays open.`,
    about: `At ${QRS}, commercial roof repair starts with the diagnosis. A drain, a parapet, a seam or the flashing at rooftop equipment: we trace the leak, fix what failed and give every repair before-and-after photos, with a written scope and price first.`,
  },
  '/commercial-roofing/replacement/': {
    lead: `${QRS} does commercial roof replacement in phases, so your doors stay open.`,
    about: `At ${QRS}, commercial roof replacement starts with a roofer-led survey that shows whether replacement is due now or can wait. Section by section, the worn roof comes off and a new low-slope system chosen for your building goes on, with a written scope and price before any work.`,
  },
  '/commercial-roofing/tpo-roofing/': {
    lead: `${QRS} installs TPO roofing, a white, reflective single-ply membrane, when it suits the building.`,
    about: `At ${QRS}, a roofer surveys and photographs the roof first and recommends TPO roofing only if it suits the building. The membrane is laid in wide rolls and its seams are joined with hot air. You get a written scope and price, and the work is planned in phases so your building stays open.`,
  },
  '/commercial-roofing/maintenance/': {
    lead: `${QRS} provides commercial roof maintenance that catches early wear before it becomes interior damage.`,
    about: `At ${QRS}, commercial roof maintenance starts with a baseline roof survey. Scheduled roofer visits clear drains and gutters and reseal flashings where needed, and every visit ends with a photo report for owners, managers or boards.`,
  },
  '/commercial-roofing/inspection/': {
    lead: `${QRS} does commercial roof inspection as a roofer-led roof survey, with a clear next step for each area.`,
    about: `At ${QRS}, a commercial roof inspection means a roofer walks the roof section by section and photographs the drains, seams, flashings, parapets, skylights and rooftop units. We explain the findings in plain English: repair, monitor, maintain or replace, with a written scope and price for anything that needs work.`,
  },
  '/commercial-roofing/industrial-roof-repair/': {
    lead: `${QRS} does industrial roof repair that starts at the source, planned around production.`,
    about: `At ${QRS}, most industrial leaks we find begin at the flashing around stacks, curbs, ducts and equipment supports, at worn walk paths or at the drains. A roofer traces the water back from where it shows inside, photographs the source and gives you a written scope and price.`,
  },
  '/commercial-roofing/orange-county/': {
    lead: `${QRS} handles commercial roofing in Orange County for offices, retail centers, warehouses and multi-tenant properties.`,
    about: `At ${QRS}, our commercial roofers start every Orange County project with a roofer-led roof survey, photos and a written scope and price your owners can approve. Then we plan the work around tenants and operations.`,
  },

  // Specialty and programs
  '/residential-roofing/hoa-multi-family/': {
    lead: `${QRS} provides HOA & multi-family roofing for boards and property management clients, phased building by building.`,
    about: `At ${QRS}, HOA & multi-family roofing starts with a roofer-led roof survey of each building. Our *ReserveReady* program gives your board photo reports, phased proposals and long-range budget planning, with one point of contact throughout.`,
  },
  '/residential-roofing/attic-ventilation/': {
    lead: `${QRS} fixes attic ventilation so your roof can breathe: blocked, missing or mismatched vents.`,
    about: `At ${QRS}, we check how air moves through your attic, fix vents that are blocked, missing or mismatched and add the right ones when your roof is replaced. A roofer photographs the vents, eaves and ridge, with a written scope and price before any work.`,
  },
  '/residential-roofing/cool-roofing/': {
    lead: `${QRS} installs cool roofing that keeps the sun’s heat off your home when your roof is replaced.`,
    about: `At ${QRS}, cool roofing means cool roof shingles on pitched roofs and white reflective cap sheets on flat roofs. A cool roof reflects more sunlight and gives off the heat it does absorb more easily, so the roof and the rooms under it stay cooler.`,
  },
  '/roof-repair/emergency/': {
    lead: `${QRS} handles emergency roof repair, even after hours or on a weekend. Stay off the roof and call us.`,
    about: `At ${QRS}, emergency roof repair starts with you safe. A roofer assesses and photographs the damage and puts a tarp in place when it’s needed. Then comes the permanent repair, priced in writing first.`,
  },
  '/roof-repair/storm-damage/': {
    lead: `${QRS} handles storm damage roof repair after wind, hail or a fallen branch.`,
    about: `At ${QRS}, a roofer inspects the whole roof after a storm, photographs every damaged spot and covers it when the repair has to wait. Then comes the permanent repair, priced in writing first, with photos you can share with your insurance company.`,
  },
  '/roof-inspection/': {
    lead: `${QRS} offers a free roof inspection from a roofer, not a salesperson, with one clear next step.`,
    about: `At ${QRS}, a roof inspection checks the roofing, flashings, edges and gutters on shingle, tile and flat roofs. Our *RoofScan 360* evaluation uses drone footage, explains every finding in plain English and ends with one clear next step.`,
  },
  '/roof-financing/': {
    lead: `${QRS} offers roof financing for a home roof replacement, through Momnt Financing or Service Financing, subject to credit approval.`,
    about: `At ${QRS}, roof financing lets you spread the cost of a home roof replacement into monthly payments. You get a written scope and price before you apply, so you know exactly what you’re financing.`,
  },
};

export const companyFirst = (path) => COMPANY_FIRST[path] || null;
