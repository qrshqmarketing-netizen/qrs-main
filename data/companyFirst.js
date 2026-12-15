// Company-first copy for the lean service and hub pages (owner, December 15 2026: "i want the writing narrative to be company first", after a
// small roofer's service pages that open with the company: "At <company>, we …"). Voice changed on December 15 2026, after redlillyplumbing.com:
// warm, earnest and reassuring, "we/our" for QRS and "you/your" for the customer (trust, straight answers, no surprises, the job done right).
// By page address: `lead` is the hero excerpt (one or two sentences, the page's keyword near its start), `about` the "About <service>"
// paragraph. Facts only from each page's own copy: no prices, lifespans or response times; no place names; the commercial survey is never
// called free; the warranty always says "(call for details)". A page without an entry keeps its own intro and story. The full page data
// (hero.intro, story, overview) is unchanged and still feeds the AI files and the chat.
const QRS = 'Quality Roofing Specialists';

export const COMPANY_FIRST = {
  // Residential
  '/residential-roofing/': {
    lead: `Residential roofing you can count on: ${QRS} repairs, replaces, inspects and maintains shingle, tile and flat roofs.`,
    about: `At ${QRS}, residential roofing starts with one of our roofers looking at your roof before anyone tries to sell you one. We work on shingle, tile and flat roofs, show you what we find in photos and give you straight answers, with a written scope and price before any work, so there are no surprises. Our roofers are local, every home job starts with a free roof evaluation, and we treat your home the way we would want ours treated.`,
  },
  '/roof-maintenance-plans/': {
    lead: `Roof maintenance plans from ${QRS}: two visits a year from our roofers, timed to the rains, with a photo report you can rely on every time.`,
  },
  // Service-first hubs
  '/roof-repair/': {
    lead: `Roof repair you can trust: ${QRS} finds where water really gets into your shingle, tile or flat roof and fixes it at the source.`,
    about: `When your roof leaks, you want a roofer, not a salesperson, and that is who we send. ${QRS} traces each leak from the stain back to where the water gets in, whether that is a lifted shingle, a cracked tile or an open seam, and fixes what failed. With our *LeakRescue* repair service you see photos of the problem and the finished repair, and you get a written scope and price before any work. Honest answers, no surprises.`,
  },
  '/roof-replacement/': {
    lead: `Roof replacement for homes, done the honest way: ${QRS} decides on your roof’s real condition and builds the new roof from the deck up.`,
    about: `We will only tell you it is time for a new roof when your roof is worn out as a whole, not in one spot. When it is, our own roofers remove the old roof down to the deck, replace damaged decking and build a complete new shingle, tile or flat roof system. You get a written scope and price first, with no surprises, and installs carry our 10-year workmanship warranty (call for details). From the first visit to the final cleanup, ${QRS} is with you.`,
  },

  // Shingle
  '/residential-roofing/shingle-roofing/': {
    lead: `Shingle roofing from a licensed contractor you can trust: ${QRS} handles replacement, new installs, repairs, inspections and tune-ups for shingle roofs on homes.`,
    about: `At ${QRS}, shingle roofing means caring for the whole roof, not just the shingles. Our roofers work on asphalt, or composition, shingle roofs and give the underlayment, flashings and attic ventilation the same attention, because they matter just as much. Our complete package is the *TotalShield* Shingle System, and every job starts with a free roof evaluation, straight answers and a written price you can count on.`,
  },
  '/residential-roofing/shingle-roofing/replacement/': {
    lead: `Shingle roof replacement from the deck up, with our *TotalShield* Shingle System: ${QRS} builds your new roof layer by layer, the right way.`,
    about: `A shingle roof replacement with ${QRS} is a full tear-off, never a shortcut. We take the old roof down to the deck, replace damaged decking and build a complete new system: underlayment, flashings, balanced attic ventilation and new shingles. You get a written scope and price first, so there are no surprises, and the work is backed by our 10-year workmanship warranty (call for details). From the first visit to the final cleanup, you will know what is happening on your roof.`,
  },
  '/residential-roofing/shingle-roofing/repair/': {
    lead: `Shingle roof repair that fixes the real source of the leak: ${QRS} shows you photos of the problem and the fix.`,
    about: `We start a shingle roof repair where the water gets in, not under the ceiling stain. A cracked pipe boot, a wind-lifted tab, a nail pop or failed flashing: one of our roofers traces the leak, shows you the cause in photos and fixes what failed. You get honest advice and no push toward a new roof, just the job done right by roofers who treat you like a neighbor.`,
  },
  '/residential-roofing/shingle-roofing/installation/': {
    lead: `Shingle roof installation for new homes, additions, ADUs and garages: ${QRS} plans every roof from the deck up.`,
    about: `At ${QRS}, a shingle roof installation is planned before the first bundle goes on. We settle the attic ventilation, the flashing and the edge details first, so the shingles go onto a deck that is ready for them and your new roof looks like it belongs on your home. It is part of our *TotalShield* Shingle System, and you can count on straight answers and reliable roofers from start to finish.`,
  },

  // Tile
  '/residential-roofing/tile-roofing/': {
    lead: `Tile roofing you can trust for clay, concrete and slate tile roofs: ${QRS} looks after the layers under the tile, too.`,
    about: `Our tile roofing work covers repairs, tune-ups, inspections, lift & relay and replacement. The tiles often outlast the layers beneath them, so ${QRS} looks after the underlayment, flashings and valleys you can’t see, and our roofers walk only where tiles are supported, treating your roof with care. Every job starts with a free roof evaluation and a written price, with honest answers about what your roof really needs.`,
  },
  '/residential-roofing/tile-roofing/replacement/': {
    lead: `Tile roof replacement when the tiles are past saving: ${QRS} builds you a complete new system from the deck up.`,
    about: `We will be honest with you: when the tiles have failed along with the underlayment, relaying them would only put worn material back on your house. A tile roof replacement with ${QRS} takes the roof down to the deck, and we build a complete new system: underlayment, flashings, clay or concrete tile and ridge details. You can rely on a written scope and price first, and installs carry our 10-year workmanship warranty (call for details).`,
  },
  '/residential-roofing/tile-roofing/repair/': {
    lead: `Tile roof repair that finds where water really gets in: ${QRS} fixes it with the closest available tile match.`,
    about: `At ${QRS}, our tile roof specialists handle everything from a single broken tile to a full tile roof leak repair. We trace the water to the real entry point, fix the tiles, flashings or underlayment responsible and match the tiles as closely as we can. You see photos of the problem and the fix, and you get a written scope and price first, so you know exactly what you are paying for.`,
  },
  '/residential-roofing/tile-roofing/lift-and-relay/': {
    lead: `Tile lift & relay, also called a tile roof re-paper: ${QRS} puts new underlayment under your own tiles.`,
    about: `A tile lift & relay keeps the look you love. Our roofers lift your tiles, replace the worn underlayment beneath them, renew worn battens and flashings and reset the same tiles in their original pattern. Only cracked or broken tiles are replaced. That is our *SecondLife* Tile Reset, and like every home job at ${QRS}, it starts with a free roof evaluation and honest advice you can count on.`,
  },
  '/residential-roofing/tile-roofing/slate/': {
    lead: `Slate tile roofing you can count on: ${QRS} plans it from the structure up, because slate is heavy.`,
    about: `Slate tile roofing gives a home the color and texture of natural stone, but it is heavy and fastened its own way. That is why ${QRS} starts with the framing: we review the framing and roof details first and put the full scope in writing before any work begins, so you get straight answers and no surprises along the way.`,
  },
  '/residential-roofing/tile-roofing/concrete/': {
    lead: `Concrete tile roofing in a range of profiles and colors: ${QRS} installs it as one complete roof system you can rely on.`,
    about: `We will help you choose the concrete tile, then plan the deck, underlayment, flashing and drainage alongside it. What keeps a concrete tile roof dry is planned underneath, so with ${QRS} you get one complete roof system, the job done right, with a written scope before any work begins and straight answers along the way.`,
  },

  // Flat
  '/residential-roofing/flat-roofing/': {
    lead: `Flat roofing from a specialist you can trust: ${QRS} handles new installs, replacements and repairs for low-slope roofs on homes, ADUs, garages and patio covers.`,
    about: `At ${QRS}, we build flat roofing so water leaves the roof. Our roofers work on modified bitumen and other low-slope roofs and detail every drain, seam and flashing with care. Our *FlatGuard* Roof System covers low-slope replacements and new installs, and every job starts with a free roof evaluation and a written price, so you get honest answers before anything is decided.`,
  },
  '/residential-roofing/flat-roofing/replacement/': {
    lead: `Flat roof replacement planned around how your roof drains: ${QRS} installs our *FlatGuard* low-slope system.`,
    about: `A flat roof replacement with ${QRS} starts at the deck. We tear off the old roof, fix damaged decking and install a new modified bitumen or other low-slope system, with the slope, drains and flashings worked out first. You get a written scope and price before any work, no surprises, and roofers you can rely on from the first visit to the final cleanup.`,
  },
  '/residential-roofing/flat-roofing/repair/': {
    lead: `Flat roof repair services that trace each leak to the source: ${QRS} shows you photos of the problem and the fix.`,
    about: `Our flat roofing experts know a leak can travel under the membrane before it drips. An open seam, a blister, a split or failed flashing: ${QRS} checks the whole area around the leak, not just the spot above the stain, finds what failed and fixes it, on homes, garages, patio covers and additions. It is the honest, careful repair work you would expect from people you can trust.`,
  },
  '/residential-roofing/flat-roofing/installation/': {
    lead: `Flat roof installation for ADUs, additions, garages and patio covers: ${QRS} plans the slope, drains and tie-ins first.`,
    about: `At ${QRS}, a flat roof installation is planned on paper before the first layer goes down. We install a new modified bitumen or other low-slope roof and settle the slope, the drains and the tie-ins to the existing house first, so the new roof works with your home. It is part of our *FlatGuard* Roof System, and you can count on straight answers from start to finish.`,
  },
  '/residential-roofing/flat-roofing/torch-down/': {
    lead: `Torch down roof installation you can rely on: ${QRS} fuses a modified bitumen base sheet and cap sheet into one waterproof surface.`,
    about: `Our trained roofers install torch-down roofs on homes, ADUs, garages and small buildings. Each sheet is warmed with a torch so it fuses to the layer below, and every overlap melts into one surface. ${QRS} starts with a sound deck and finishes with careful flashing at every wall, drain and penetration, because a roof is only as reliable as its details and the people who put them in.`,
  },

  // Commercial
  '/commercial-roofing/': {
    lead: `A commercial roofing contractor you can count on: ${QRS} handles repairs, replacement and scheduled maintenance, planned around how your building runs.`,
    about: `At ${QRS}, our commercial roofing work covers office buildings, retail stores, churches, warehouses, shopping centers and more. Most of these buildings sit under low-slope roofs, so we focus on the drains, seams, flashings and rooftop equipment. Every project starts with a roofer-led roof survey and a written scope, so our clients get straight answers and a reliable plan before any work begins.`,
  },
  '/commercial-roofing/office-buildings/': {
    lead: `Office building roofing you can rely on: ${QRS} handles everything from leak repairs to full replacement, planned around your tenants.`,
    about: `Office building roofing with ${QRS} starts with a roof survey that traces leaks to the source, from rooftop HVAC curbs to parapets and drains. Owners and property management clients get photo-documented findings and a written scope, so there are no surprises, and we plan the work around the building and the people in it. You get honest answers and a partner you can count on.`,
  },
  '/commercial-roofing/retail/': {
    lead: `Retail store roofing you can trust: ${QRS} plans repairs and replacements so your store stays open.`,
    about: `We know your store needs to keep its doors open. Our retail store roofing covers the low-slope roof over your sales floor and the mansard or façade sections out front. ${QRS} traces leaks to the source at rooftop units, skylights and sign mounts, and plans the work around your hours, entrances and deliveries, with straight answers along the way.`,
  },
  '/commercial-roofing/churches/': {
    lead: `Church roofing you can count on: ${QRS} plans the work around services, weddings and events.`,
    about: `At ${QRS}, church roofing covers the tile, shingle and low-slope roofs over sanctuaries, fellowship halls and classrooms. Every project starts with a roof survey and findings your board can review, with a written scope before any work. We treat your congregation’s buildings with care and give you honest, straight answers, so your board can decide with confidence.`,
  },
  '/commercial-roofing/industrial/': {
    lead: `Industrial roofing you can rely on: ${QRS} handles inspections, repairs, maintenance and reroofing, phased around production.`,
    about: `Our industrial roofers work on manufacturing and industrial facilities, and we take that responsibility seriously. Every stack and vent is flashed properly, safe roof access is planned with your facility team before anyone goes up, and any reroofing is phased so production keeps running. With ${QRS}, you get a reliable team and straight answers about your roof.`,
  },
  '/commercial-roofing/shops/': {
    lead: `Small business roofing, kept simple: ${QRS} shows you photos of what’s wrong and a written price first.`,
    about: `We know a small business has no time for surprises. ${QRS} handles repairs and replacements for auto and repair shops, workshops, studios and storefront businesses. A roofer shows you photos of what’s wrong, you get a written price before any work starts, and the job is planned around your work days. Honest answers from people you can trust, from the first visit to the final cleanup.`,
  },
  '/commercial-roofing/warehouses/': {
    lead: `Warehouse roofing done section by section: ${QRS} keeps the inventory below in mind.`,
    about: `Warehouse roofing means large low-slope roofs where water travels a long way to a drain. ${QRS} surveys, repairs and replaces them, fixes the urgent areas first and phases any replacement around your docks and racking, so you keep shipping. Our clients count on us for straight answers and a plan that respects how their warehouse works.`,
  },
  '/commercial-roofing/malls/': {
    lead: `Shopping center roofing, done in phases by ${QRS}, so your tenants and shoppers carry on.`,
    about: `A shopping center has many roofs over tenant spaces and common areas, and ${QRS} looks after them all. We survey, repair and replace them, coordinated with center management and planned around store hours, deliveries, entrances and parking. Our clients get honest answers and a reliable team that respects the people who shop and work below.`,
  },
  '/commercial-roofing/property-managers/': {
    lead: `Property management roofing you can rely on: ${QRS} covers every building you look after, with photos and a written scope for the owner or board.`,
    about: `We make property management roofing simple for our clients. ${QRS} covers apartment and condo buildings, retail, offices and warehouses. A roofer surveys each roof, you get photos and a written scope to send to the owner or board, and the work is planned around your tenants. Straight answers, no surprises and a team you can count on.`,
  },
  '/commercial-roofing/repair/': {
    lead: `Commercial roof repair that starts where the water gets in: ${QRS} fixes it while your building stays open.`,
    about: `At ${QRS}, commercial roof repair starts with an honest diagnosis. A drain, a parapet, a seam or the flashing at rooftop equipment: we trace the leak, fix what failed and give every repair before-and-after photos, with a written scope and price first. Our clients count on us for reliable repairs and no surprises.`,
  },
  '/commercial-roofing/replacement/': {
    lead: `Commercial roof replacement in phases, so your doors stay open: ${QRS} plans it section by section.`,
    about: `We will tell you honestly whether replacement is due now or can wait, because every commercial roof replacement at ${QRS} starts with a roofer-led survey. Section by section, the worn roof comes off and a new low-slope system chosen for your building goes on, with a written scope and price before any work. You get straight answers and a team you can rely on.`,
  },
  '/commercial-roofing/tpo-roofing/': {
    lead: `TPO roofing, a white, reflective single-ply membrane: ${QRS} installs it when it suits your building.`,
    about: `We will only recommend TPO roofing if it suits your building, and we will tell you why. A ${QRS} roofer surveys and photographs the roof first. The membrane is laid in wide rolls and its seams are joined with hot air. You get a written scope and price, and the work is planned in phases so your building stays open, with straight answers from start to finish.`,
  },
  '/commercial-roofing/maintenance/': {
    lead: `Commercial roof maintenance you can count on: ${QRS} catches early wear before it becomes interior damage.`,
    about: `At ${QRS}, commercial roof maintenance starts with a baseline roof survey. Scheduled visits from our roofers clear drains and gutters and reseal flashings where needed, and every visit ends with a photo report for owners, managers or boards. It is steady, reliable care that keeps our clients informed and small problems small.`,
  },
  '/commercial-roofing/inspection/': {
    lead: `Commercial roof inspection you can rely on: ${QRS} runs a roofer-led roof survey with a clear next step for each area.`,
    about: `A commercial roof inspection with ${QRS} means one of our roofers walks the roof section by section and photographs the drains, seams, flashings, parapets, skylights and rooftop units. We explain the findings in plain English: repair, monitor, maintain or replace, with a written scope and price for anything that needs work. Honest answers and no surprises.`,
  },
  '/commercial-roofing/industrial-roof-repair/': {
    lead: `Industrial roof repair that starts at the source: ${QRS} plans the work around production.`,
    about: `Most industrial leaks we find begin at the flashing around stacks, curbs, ducts and equipment supports, at worn walk paths or at the drains. A ${QRS} roofer traces the water back from where it shows inside, photographs the source and gives you a written scope and price. You get honest answers and a repair you can rely on, planned so production keeps moving.`,
  },
  '/commercial-roofing/orange-county/': {
    lead: `Commercial roofing for offices, retail centers, warehouses and multi-tenant properties: ${QRS} plans the work around your tenants and operations.`,
    about: `Our commercial roofers start every project with a roofer-led roof survey, photos and a written scope and price your owners can approve. Then ${QRS} plans the work around tenants and operations, so our clients get straight answers, no surprises and a team they can count on.`,
  },

  // Specialty and programs
  '/residential-roofing/hoa-multi-family/': {
    lead: `HOA & multi-family roofing you can count on: ${QRS} works with boards and property management clients, phased building by building.`,
    about: `At ${QRS}, HOA & multi-family roofing starts with a roofer-led roof survey of each building. Our *ReserveReady* program gives your board photo reports, phased proposals and long-range budget planning, with one point of contact throughout. Residents get a reliable team, and your board gets honest, straight answers it can plan around.`,
  },
  '/residential-roofing/attic-ventilation/': {
    lead: `Attic ventilation, fixed so your roof can breathe: ${QRS} sorts out blocked, missing or mismatched vents.`,
    about: `We check how air moves through your attic, fix vents that are blocked, missing or mismatched and add the right ones when your roof is replaced. A ${QRS} roofer photographs the vents, eaves and ridge, and you get a written scope and price before any work. It is honest, careful work on the part of your roof most people never see.`,
  },
  '/residential-roofing/cool-roofing/': {
    lead: `Cool roofing that keeps the sun’s heat off your home: ${QRS} installs it when your roof is replaced.`,
    about: `At ${QRS}, cool roofing means cool roof shingles on pitched roofs and white reflective cap sheets on flat roofs. A cool roof reflects more sunlight and gives off the heat it does absorb more easily, so the roof and the rooms under it stay cooler. We will give you straight answers about which option suits your home, and our roofers will get the job done right.`,
  },
  '/roof-repair/emergency/': {
    lead: `Emergency roof repair, even after hours or on a weekend: stay off the roof and call ${QRS}. We’re here when you need us.`,
    about: `When your roof lets you down, your safety comes first, and that is where our emergency roof repair starts. One of our roofers assesses and photographs the damage and puts a tarp in place when it’s needed. Then comes the permanent repair, priced in writing first, so there are no surprises. ${QRS} is the team you can count on when it matters most.`,
  },
  '/roof-repair/storm-damage/': {
    lead: `Storm damage roof repair after wind, hail or a fallen branch: ${QRS} is here when you need us.`,
    about: `After a storm, one of our roofers inspects your whole roof, photographs every damaged spot and covers it when the repair has to wait. Then comes the permanent repair, priced in writing first, with photos you can share with your insurance company. ${QRS} gives you honest answers and steady help when you need it most.`,
  },
  '/roof-inspection/': {
    lead: `A free roof inspection from ${QRS}: a roofer, not a salesperson, with one clear next step you can trust.`,
    about: `A roof inspection with ${QRS} checks the roofing, flashings, edges and gutters on shingle, tile and flat roofs. Our *RoofScan 360* evaluation uses drone footage, explains every finding in plain English and ends with one clear next step. Just honest, straight answers about your roof from people you can trust.`,
  },
  '/roof-financing/': {
    lead: `Roof financing from ${QRS} for a home roof replacement, through Momnt Financing or Service Financing, subject to credit approval.`,
    about: `We know a new roof is a big decision for your family. Roof financing lets you spread the cost of a home roof replacement into monthly payments. ${QRS} gives you a written scope and price before you apply, so you know exactly what you are financing, with no surprises and straight answers along the way.`,
  },
};

export const companyFirst = (path) => COMPANY_FIRST[path] || null;
