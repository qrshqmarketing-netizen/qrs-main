// City pages (/service-areas/<region>/<slug>/): the local part of each page. The rest of the page reuses the home page sections.
// keyword: the page's main search phrase; it appears in metaTitle, metaDescription, hero.heading (the H1) and the intro.
// blurb: the short line on this city’s card (Service Areas and region pages). hero.sub, the opening under the H1, answers the search.
// Text fields can link with [words](/path/) and bold with **words**. nearby: slugs from data/locations.js.

export const LOCATION_PAGES = {
  'los-angeles': {
    keyword: 'los angeles roofing',
    image: '/images/los-angeles-drone-view.webp',
    imagePosition: 'center 40%',
    // About Los Angeles only (owner, October 22 2026): West Hollywood has its own page (the one the Google listing named West Hollywood should
    // point to), so this page names it only to link there, and the two pages don't compete for "West Hollywood roofing"
    metaTitle: 'Los Angeles Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Los Angeles Roofing & Roof Repair',
    metaDescription: 'See how Quality Roofing Specialists handles Los Angeles roofing: shingle, tile and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Roofer-led inspections, written scopes and clean installs for homes across the city, from the Hollywood Hills to the Valley.',
    hero: {
      // The keyword line; the result line under it is in data/heroOutcomes.js
      heading: 'Los Angeles roofing',
      sub: 'For Los Angeles roofing, Quality Roofing Specialists repairs and replaces tile, shingle and flat roofs on homes, condos and apartment buildings from Los Feliz and the Hollywood Hills to the Valley, with offices in West Hollywood, Woodland Hills and Vernon. Every job starts with a free roof evaluation by one of our roofers.',
    },
    intro: {
      heading: 'Roofing for Every Kind of Los Angeles Home',
      paragraphs: [
        'Los Angeles roofing covers more ground than most cities: Spanish Revival homes with clay tile in Los Feliz, mid-century houses with low-slope roofs in the hills, Craftsman bungalows with shingles in Highland Park and Eagle Rock. Our offices in [West Hollywood](/service-areas/la-county/west-hollywood/) and Woodland Hills cover the city and the Valley, and our crews bring the same detail-first process to every roof across the city.',
        'Next door, [West Hollywood roofing](/service-areas/la-county/west-hollywood/) has its own page: condos, multi-family buildings and tight lots that need their own planning.',
        'It starts with a roofer-led [free roof evaluation](#roof-check), not a sales pitch. We photo-document what we find, explain it in plain English and give you a written scope and price before any work begins. Whether your roof needs a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/), a [flat roof repair](/residential-roofing/flat-roofing/repair/) or a full replacement, you’ll know exactly what you’re paying for.',
        'Need a roofer for a specific job? [Roof leak repair in Los Angeles](/roof-repair/) starts where the water gets in, not where the stain shows. [Roof replacement in Los Angeles](/roof-replacement/) is a full tear-off to the deck with the permit pulled, and a free [roof inspection](/roof-inspection/) gives you photos and one clear next step. Homes with clay tile get [tile roof repair](/residential-roofing/tile-roofing/repair/) with the closest match, shingle homes a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) built from the deck up, and businesses work with our [commercial roofers in Los Angeles](/commercial-roofing/), close by from our [Vernon office](/service-areas/la-county/vernon/).',
      ],
    },
    neighborhoods: ['Hollywood Hills', 'Los Feliz', 'Silver Lake', 'Hancock Park', 'Mid-Wilshire', 'Fairfax', 'Eagle Rock', 'Highland Park', 'Sherman Oaks', 'Encino'],
    considerations: [
      { title: 'Sun and heat on every slope', text: 'Strong sun dries out underlayment and ages shingles and sealants, especially on south- and west-facing slopes.' },
      { title: 'Hillside homes and tight streets', text: 'Steep lots and narrow roads in the hills mean planning access, deliveries and safety before the first day of work.' },
      { title: 'Mixed roofs on one house', text: 'Many LA homes pair a tile or shingle main roof with flat sections over additions, garages or patios, and each needs its own details.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roofing companies in Los Angeles CA, LA roofing contractors, roofers LA, local roofing companies
      { q: 'Are you one of the local roofing companies in Los Angeles, CA?', a: 'Yes. QRS is a family-owned roofing company based in Los Angeles, with offices in [West Hollywood](/service-areas/la-county/west-hollywood/), [Woodland Hills](/service-areas/la-county/woodland-hills/) and [Vernon](/service-areas/la-county/vernon/). When you look for LA roofing contractors, you deal with our own team from the first call, not a lead service that passes your request along. Our roofers in LA handle roof repair, [roof replacement](/roof-replacement/) and [commercial roofing](/commercial-roofing/) across the city, and every job starts with a roofer on your roof and a written scope and price before any work.' },
      { q: 'How do I choose the best roofing contractor in Los Angeles?', a: 'Check the CSLB license, ask for a roofer-led inspection with photos, get a written scope and price before any work starts, read the workmanship warranty and look at reviews from homeowners near you. Our [license and credentials](/credentials/) and our [Google reviews](/reviews/) are a click away.' },
      { q: 'Are you local roofers in LA, or a referral service?', a: 'We are a local, licensed roofing company with offices in [West Hollywood](/service-areas/la-county/west-hollywood/), [Woodland Hills](/service-areas/la-county/woodland-hills/) and [Vernon](/service-areas/la-county/vernon/), not a lead service that sends your request to several roofing companies in Los Angeles. A roofer from our team looks at your roof, and you get the photos and the written scope and price from us. Our CSLB license is on our [credentials](/credentials/) page.' },
      { q: 'How do I compare Los Angeles roofing contractors?', a: 'Ask each roofing company for the same things: a license you can check on the CSLB website, a roofer-led inspection with photos, a written scope that names the tear-off, underlayment, flashings and permit, and the workmanship warranty in writing. Then compare the quotes line by line, not just by the total. Our [guide to finding the best roofer in LA](/blog/best-roofer-los-angeles/) has the questions to ask.' },
      { q: 'Do you serve my Los Angeles neighborhood?', a: 'We work across the city, from the Hollywood Hills and Silver Lake to Sherman Oaks and Encino, with offices in West Hollywood, Woodland Hills and Vernon. Check your ZIP code on our [service area map](/service-areas/), or give us a call.' },
      { q: 'Do you work in West Hollywood?', a: 'Yes. West Hollywood has its own [West Hollywood roofing](/service-areas/la-county/west-hollywood/) page, with the work we do there on homes, condos and [multi-family buildings](/residential-roofing/hoa-multi-family/). Our West Hollywood office and its address are on that page too.' },
      { q: 'Do you work in Mid-Wilshire and Westlake?', a: 'Yes. [Mid-Wilshire roofing](/service-areas/la-county/mid-wilshire/), with Hancock Park and Miracle Mile, and [Westlake roofing](/service-areas/la-county/westlake/), with Koreatown, each have their own page with a project we finished there.' },
      { q: 'What roof types do you work on in Los Angeles?', a: 'All of the common ones: [tile](/residential-roofing/tile-roofing/), [shingle](/residential-roofing/shingle-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs. Plenty of homes here have more than one type, and one roof evaluation covers them all.' },
      { q: 'Can you work on hillside homes?', a: 'Yes. Steep lots and narrow streets take extra planning for access, material deliveries and safety, and we build that into the written scope before work starts.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof, photo-documents its condition and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['woodland-hills', 'burbank', 'santa-monica'],
    final: { heading: 'Let’s Take a Look at Your Los Angeles Roof', text: 'No pressure, no mystery scope and no surprises. Start with a free roof evaluation for your Los Angeles home.' },
  },

  'santa-monica': {
    keyword: 'santa monica roofing',
    image: '/images/santa-monica-drone-view.webp',
    imagePosition: 'center 35%',
    // Meta for picked searches (owner, October 30 2026): santa monica roofing contractor, roof repair(s) santa monica, roof replacement and
    // installation santa monica, roofing santa monica ca, roofing company santa monica, santa monica roofer. The H1 stays plain (`h1`).
    metaTitle: 'Santa Monica Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Santa Monica Roofing & Roof Repair',
    metaDescription: 'See how we handle Santa Monica roofing near the ocean: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Clear inspections, written scopes and clean workmanship for homes from Ocean Park to North of Montana.',
    hero: {
      heading: 'Santa Monica roofing',
      sub: 'Santa Monica roofing from Quality Roofing Specialists means repairing and replacing clay tile, shingle and flat roofs on homes from Ocean Park to North of Montana, including modern homes with roof decks. Photos from a free roof evaluation show how your roof is holding up.',
    },
    intro: {
      heading: 'Built for Santa Monica’s Coastal Homes',
      paragraphs: [
        'Santa Monica roofing has to hold up to what the ocean sends inland every day: marine layer mornings, salt in the air and winter storms that come straight off the water. Homes here range from Spanish-style bungalows in Ocean Park to modern houses with flat roofs and roof decks, and many have been added onto over the decades.',
        'We start every project with a roofer-led [free roof evaluation](#roof-check) and photos of what we find, so you can see how your roof is holding up. From a [flat roof replacement](/residential-roofing/flat-roofing/replacement/) on a modern home to a [tile roof repair](/residential-roofing/tile-roofing/repair/) on an older bungalow, you get a written scope and price before any work begins.',
      ],
    },
    neighborhoods: ['Ocean Park', 'Sunset Park', 'North of Montana', 'Wilshire Montana', 'Mid-City', 'Pico', 'Downtown Santa Monica'],
    considerations: [
      { title: 'Salt air and marine layer', text: 'Moist, salty air is hard on metal flashings, fasteners and gutters, so we look closely at them during every roof evaluation.' },
      { title: 'Flat roofs and roof decks', text: 'Modern homes and additions often rely on low-slope roofs, where drainage and clean flashing details matter most. See our [flat roofing](/residential-roofing/flat-roofing/) work.' },
      { title: 'Older homes, newer additions', text: 'Where an addition meets the original house, roof lines and materials change, and those transitions are a common place for leaks to start.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roof repair Santa Monica
      { q: 'Do you do roof repair in Santa Monica?', a: 'Yes. Roof repair in Santa Monica often comes down to coastal wear: flashings, fasteners and roof edges that salt air and wind work loose, and flat roofs that hold water. A roofer traces the leak to its source, photographs it and puts the repair and the price in writing before any work, and we’ll tell you plainly when a repair is no longer enough.' },
      { q: 'Do you work in every Santa Monica neighborhood?', a: 'Yes. We serve homes across Santa Monica, including Ocean Park, Sunset Park, Pico, Mid-City, Wilshire Montana and North of Montana. If you’re just outside the city, check your ZIP code on the map on this page.' },
      { q: 'How does coastal air affect my roof?', a: 'Salt and moisture speed up corrosion on metal flashings, vents and fasteners, and shaded slopes can hold onto dampness. A roofer-led inspection shows you where your roof is wearing, with photos.' },
      { q: 'Can you repair a flat roof with a roof deck on it?', a: 'In many cases, yes. We look at how the deck, drains and wall flashings tie into the roof, then give you a written scope that explains the repair or replacement options.' },
      { q: 'Do you also work on Spanish-style tile roofs?', a: 'Yes. Clay tile is common on older Santa Monica homes, and a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) can replace worn underlayment while keeping the original tiles.' },
      { q: 'Do you install composition shingle roofs in Santa Monica?', a: 'Yes. Composition (asphalt) shingles are common on Santa Monica homes. We do full tear-offs, check and repair the deck, and install new underlayment, flashings and architectural shingles, in cool roof colors if you like. See [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/).' },
    ],
    nearby: ['los-angeles'],
    final: { heading: 'Coastal-Ready Roofing for Santa Monica', text: 'Start with a free roof evaluation and get photos, plain-English answers and a written scope for your Santa Monica home.' },
  },

  pasadena: {
    keyword: 'pasadena roofing',
    image: '/images/pasadena-drone-view.webp',
    imagePosition: 'center 40%',
    metaTitle: 'Pasadena Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Pasadena Roofing: Repair & Replacement',
    metaDescription: 'See how we handle Pasadena roofing on Craftsman, Spanish Revival and mid-century homes, from repair to replacement. Book a free roof evaluation.',
    blurb: 'Detail-first roof repair and replacement for homes across Pasadena, from Bungalow Heaven to Linda Vista.',
    hero: {
      heading: 'Pasadena roofing',
      sub: 'Quality Roofing Specialists handles Pasadena roofing for Craftsman, Spanish Revival and mid-century homes from Bungalow Heaven to Linda Vista, repairing and replacing tile, shingle and flat roofs without losing a home’s character. Every project starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Roofing for Pasadena’s Historic and Modern Homes',
      paragraphs: [
        'Pasadena roofing often means working on homes with real architectural character: Craftsman bungalows in Bungalow Heaven, Spanish Revival houses with clay tile, and mid-century homes tucked into the hills. The right roof protects the house without changing what makes it special, which is why details like trim, eaves and tile profiles matter to us as much as the waterproofing underneath.',
        'Every project starts with a roofer-led [free roof evaluation](#roof-check), photo documentation and a plain-English explanation. If your clay tiles are sound but the underlayment is worn, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) may keep the original roof in place. If a shingle roof has reached the end of its life, a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) comes with a written scope before any work starts.',
      ],
    },
    neighborhoods: ['Old Pasadena', 'Bungalow Heaven', 'Madison Heights', 'Oak Knoll', 'San Rafael', 'Linda Vista', 'Hastings Ranch', 'Playhouse Village'],
    considerations: [
      { title: 'Protecting historic character', text: 'Craftsman and Spanish Revival homes deserve materials and details that fit, from tile profiles to eave and trim work.' },
      { title: 'Summer heat in the San Gabriel Valley', text: 'Hot, dry summers bake roof coverings and underlayment, and attic ventilation plays a big part in how long shingles last.' },
      { title: 'Mature trees and falling debris', text: 'Pasadena’s tall trees shade roofs and fill valleys and gutters with leaves that hold water against the roof.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roof repair Pasadena (CA), roofers Pasadena, roofing Pasadena, roof replacement Pasadena
      { q: 'Do you do roof repair in Pasadena?', a: 'Yes. Our roofers in Pasadena repair tile, shingle and flat roofs on Craftsman, Spanish Revival and mid-century homes, tracing each leak to where the water gets in, photographing it and putting the repair and the price in writing first. When a roof is worn out as a whole, we’ll say so and show you why, and a roof replacement in Pasadena starts with the same [free roof evaluation](#roof-check).' },
      { q: 'Do you work on Craftsman homes in Pasadena?', a: 'Yes. We work on Craftsman bungalows across Pasadena and pay close attention to the exposed rafter tails, trim and eave details that give these homes their look.' },
      { q: 'Can you match the clay tile on an older Spanish Revival home?', a: 'We reuse sound tiles wherever we can and find the closest available match for broken ones. A roof evaluation tells you how much of your original tile can stay.' },
      { q: 'Which Pasadena neighborhoods do you serve?', a: 'All of them, including Old Pasadena, Bungalow Heaven, Madison Heights, Oak Knoll, San Rafael, Linda Vista and Hastings Ranch.' },
      { q: 'Do you handle flat roofs on mid-century homes?', a: 'Yes. Mid-century homes often have low-slope sections, and we plan [flat roofing](/residential-roofing/flat-roofing/) around drainage and how water actually moves across the roof.' },
      { q: 'Do you replace roofs on warehouses and commercial buildings in Pasadena?', a: 'Yes. Commercial and warehouse roofs in Pasadena start with a roofer-led roof survey and a written scope and price; large roofs are replaced in phases so the building stays open. See [warehouse roofing](/commercial-roofing/warehouses/) and [commercial roof replacement](/commercial-roofing/replacement/).' },
    ],
    nearby: ['los-angeles', 'burbank'],
    final: { heading: 'Protect Your Pasadena Home’s Character', text: 'From Craftsman bungalows to mid-century homes, start with a free roof evaluation and a written scope for your Pasadena roof.' },
  },


  burbank: {
    keyword: 'burbank roofing',
    image: '/images/burbank-drone-view.webp',
    imagePosition: 'center 45%',
    metaTitle: 'Burbank Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Burbank Roofing & Roof Repairs',
    metaDescription: 'See how we handle Burbank roofing in the Valley heat: shingle, tile and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Detail-first roof repair and replacement for Burbank homes, from Magnolia Park to the Burbank Hills.',
    hero: {
      heading: 'Burbank roofing',
      sub: 'Burbank roofing from Quality Roofing Specialists serves post-war and mid-century homes from Magnolia Park to the Burbank Hills, with repairs and replacements for shingle, tile and flat roofs. It starts with a free roof evaluation, often with a close look at attic ventilation.',
    },
    intro: {
      heading: 'Roofing for Burbank’s Mid-Century Homes',
      paragraphs: [
        'Burbank roofing has to stand up to long, hot Valley summers. Many homes here are post-war and mid-century houses in neighborhoods like Magnolia Park and the Media District, often with shingle roofs, low-slope additions and attics that run hot. Up in the Burbank Hills and the Rancho, homes also face dry winds coming off the mountains.',
        'Our process starts with a roofer-led [free roof evaluation](#roof-check): photos, plain-English answers and a clear next step. For many Burbank homes that means looking closely at attic ventilation, which affects how long shingles last. When it’s time for a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) or a [flat roof repair](/residential-roofing/flat-roofing/repair/), you get a written scope and price first.',
      ],
    },
    neighborhoods: ['Magnolia Park', 'Media District', 'Downtown Burbank', 'Rancho Equestrian District', 'Burbank Hills'],
    considerations: [
      { title: 'Valley heat and UV', text: 'Hot summers age shingles and underlayment faster, and poorly ventilated attics make the problem worse.' },
      { title: 'Mid-century roof lines', text: 'Low-slope additions, patio covers and garage roofs are common, and they need proper drainage and flashing where they meet the house.' },
      { title: 'Wind near the hills', text: 'Homes near the Verdugo Mountains can see strong, dry winds that lift loose shingles and push debris into valleys.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roof repair Burbank, roofing Burbank CA, roofing company Burbank, roof repair specialist Burbank
      { q: 'Do you do roof repair in Burbank?', a: 'Yes. As a roofing company working across Burbank, CA, we repair and replace shingle, tile and flat roofs. A roof repair specialist traces the leak to where the water gets in, photographs it and puts the repair and the price in writing before any work. You can see a recent Burbank job on our [Burbank roof replacement project](/projects/shingle-roof-replacement-burbank-91501/) page.' },
      { q: 'Why does attic ventilation matter for my Burbank roof?', a: 'Heat that builds up in the attic cooks shingles from below. Balanced intake and exhaust ventilation helps shingles last, and it’s one of the things we look at during a [shingle roof inspection](/roof-inspection/#shingle-roofs).' },
      { q: 'Do you work on mid-century homes with flat sections?', a: 'Yes. We handle the low-slope additions and patio covers common on Burbank homes, and we plan them around drainage so water actually leaves the roof.' },
      { q: 'Which parts of Burbank do you serve?', a: 'All of Burbank, including Magnolia Park, the Media District, Downtown Burbank, the Rancho Equestrian District and the Burbank Hills.' },
      { q: 'Do you pull the roofing permit in Burbank?', a: 'Yes. When your roofing project needs a building permit, we pull it for you, and the permit is listed in your written scope.' },
      { q: 'Do you do roof repairs in Burbank, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Which office serves Burbank?', a: 'Our West Hollywood office, at (310) 340-1643.' },
    ],
    nearby: ['los-angeles', 'pasadena', 'woodland-hills'],
    final: { heading: 'Clear, Careful Roofing for Burbank', text: 'Get photos, plain-English answers and a written scope for your Burbank roof, starting with a free roof evaluation.' },
  },

  'woodland-hills': {
    keyword: 'woodland hills roofing',
    image: '/images/woodland-hills-office.webp', // hero photo: our Valley office building
    imagePosition: 'center 60%',
    metaTitle: 'Woodland Hills Roofing | Roof Repair & Replacement',
    h1: 'Woodland Hills Roofing & Roof Repair',
    metaDescription: 'See how our Valley office on Ventura Blvd handles Woodland Hills roofing: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Roofer-led inspections, written scopes and clean installs for homes across Woodland Hills and the West Valley.',
    hero: {
      heading: 'Woodland Hills roofing',
      sub: 'Quality Roofing Specialists provides Woodland Hills roofing from its Valley office on Ventura Boulevard, repairing and replacing tile, shingle and flat roofs on homes from Corbin Palms to the hills south of the Boulevard. Crews are close by for a free roof evaluation.',
    },
    intro: {
      heading: 'Local Roofing From Our Woodland Hills Office',
      paragraphs: [
        'Woodland Hills roofing has to stand up to some of the hottest summers in Los Angeles. Homes here sit at the west end of the San Fernando Valley, from mid-century tracts like Corbin Palms to hillside houses south of Ventura Boulevard near the Santa Monica Mountains. Our Valley office is right on Ventura Boulevard, so our crews are close by for a [free roof evaluation](#roof-check), whether you live near Warner Center or up in the hills.',
        'Every visit ends with photos of what we found, a plain-English explanation, and a written scope and price before any work begins. Many Valley homes need attention where heat does the most damage: aging [shingle roofs](/residential-roofing/shingle-roofing/), dried-out underlayment under [tile](/residential-roofing/tile-roofing/) and low-slope sections that call for a [flat roof repair](/residential-roofing/flat-roofing/repair/). From the same office we also serve Tarzana, Encino, Canoga Park, West Hills and Calabasas.',
        // Calabasas area (owner, December 1 2026): Calabasas, Hidden Hills and Agoura Hills have no page of their own, so this page covers them
        'Our Woodland Hills office is also the closest to Calabasas, Hidden Hills and Agoura Hills, just west along the 101. Roofing there means hillside lots, strong sun, Santa Ana winds and homes near the open hills, many of them [tile](/residential-roofing/tile-roofing/) or [shingle](/residential-roofing/shingle-roofing/) roofs in gated communities with HOA rules. We plan for steep access and HOA approval in the written scope, and [HOA boards and managers](/residential-roofing/hoa-multi-family/) get photos and a written proposal they can review. Calabasas is its own city, so the roofing permit comes from the City of Calabasas, not Los Angeles; we pull it for you.',
        'From the Valley office we also handle a free [roof inspection](/roof-inspection/) with drone footage, [roof leak repair](/roof-repair/), [tile roof repair](/residential-roofing/tile-roofing/repair/) with the closest match and [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) from the deck up, with a written scope and price before any work.',
      ],
    },
    neighborhoods: ['Warner Center', 'Walnut Acres', 'Corbin Palms', 'Forest Hills', 'Serrania', 'South of the Boulevard', 'West Hills', 'Calabasas', 'Hidden Hills', 'Agoura Hills'],
    considerations: [
      { title: 'Valley heat and sun', text: 'Long, hot summers dry out underlayment and sealants and age shingles faster, especially on south- and west-facing slopes.' },
      { title: 'Attic heat and ventilation', text: 'A hot attic cooks shingles from below, so balanced intake and exhaust ventilation is one of the first things we check.' },
      { title: 'Fire season near the hills', text: 'Homes near the Santa Monica Mountains benefit from ember-resistant details like closed eaves, bird stops and well-sealed vents.' },
      { title: 'HOA rules in gated communities', text: 'Many homes in Calabasas, Hidden Hills and the hills nearby sit in HOA communities, where a new roof color or material usually needs the association’s approval first.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roof repair Sherman Oaks (Sherman Oaks has no page of its own; served from the Valley office)
      { q: 'Do you do roof repair in Sherman Oaks?', a: 'Yes. Sherman Oaks is served from our Valley office in Woodland Hills. We repair and replace shingle, tile and flat roofs there, from a single leak to a full tear-off, and every job starts with a roofer on your roof, photos of what we find and a written scope and price before any work. Call (818) 918-3184 to book a free roof evaluation.' },
      { q: 'Where is your Woodland Hills office?', a: 'Our Valley office is at 22900 Ventura Blvd, Suite 124, Woodland Hills, CA 91364. Call (818) 918-3184 to book a free roof evaluation or ask a question.' },
      { q: 'Which parts of the Valley do you serve from Woodland Hills?', a: 'All of Woodland Hills, including Warner Center, Walnut Acres and the hills south of Ventura Boulevard, plus nearby Tarzana, Encino, Canoga Park, West Hills and Calabasas. Check your ZIP code on our [service area map](/service-areas/).' },
      { q: 'How does Valley heat affect my roof?', a: 'Heat breaks down underlayment, sealants and shingles faster, and a hot attic makes it worse. A [shingle roof inspection](/roof-inspection/#shingle-roofs) shows how your roof is holding up, with photos.' },
      { q: 'Do you work in Calabasas?', a: 'Yes. Calabasas is served from our Woodland Hills office, the closest one, along with Hidden Hills and Agoura Hills. We repair and replace [tile](/residential-roofing/tile-roofing/), [shingle](/residential-roofing/shingle-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs there, starting with a [free roof evaluation](#roof-check). Call (818) 918-3184.' },
      { q: 'Do you work in gated HOA communities in Calabasas and Hidden Hills?', a: 'Yes. We work with the homeowner and, where needed, the HOA: the written scope names the roof material and color so you can send it for approval, and we plan gate access, deliveries and work hours with the community. See our [HOA roofing](/residential-roofing/hoa-multi-family/) page for association projects.' },
      { q: 'Do you work on hillside homes near the Santa Monica Mountains?', a: 'Yes. Steep lots and narrow roads take extra planning for access, deliveries and safety, and we build that into the written scope before work starts.' },
      { q: 'Do you do asphalt shingle roof replacement in Woodland Hills?', a: 'Yes. Shingle roof replacement is some of our most common work in the Valley. We tear off to the deck, replace damaged sections, and install new underlayment, flashings, ventilation and architectural shingles, usually in 3 to 5 days. See [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/).' },
    ],
    nearby: ['los-angeles', 'burbank', 'santa-monica'],
    final: { heading: 'Roofing Help From Our Valley Office', text: 'Start with a free roof evaluation, photos of what we find and a written scope for your Woodland Hills home.' },
  },


  'long-beach': {
    keyword: 'long beach roofing',
    // Meta for picked searches (owner, October 30 2026): long beach roofing contractor(s), roof repair (in) long beach, roof inspection long beach,
    // roof repair specialist long beach, long beach roofers. The H1 stays plain (`h1`).
    metaTitle: 'Long Beach Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Long Beach Roofing & Roof Repair',
    metaDescription: 'See how we handle Long Beach roofing on coastal and historic homes: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Clear inspections and clean workmanship for Long Beach homes near the water and farther inland.',
    hero: {
      heading: 'Long Beach roofing',
      sub: 'Quality Roofing Specialists delivers Long Beach roofing for beach cottages in Naples and historic homes in California Heights, repairing and replacing tile, shingle and flat roofs. A free roof evaluation shows whether older clay tile needs a lift & relay or just a repair.',
    },
    intro: {
      heading: 'Roofing for Long Beach’s Coastal and Historic Homes',
      paragraphs: [
        'Long Beach roofing ranges from beach cottages in Belmont Shore and Naples to the Spanish Revival and Craftsman homes of California Heights and Bixby Knolls. Near the water, salt air and the marine layer are part of daily life for a roof; inland, older homes often have original details and roof lines that call for a careful, experienced hand.',
        'We begin with a roofer-led [free roof evaluation](#roof-check) and share photos of what we find. For many older Long Beach homes, the key question is whether a clay tile roof needs a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) or just a [tile roof repair](/residential-roofing/tile-roofing/repair/). Whatever the answer, the written scope and price come first.',
      ],
    },
    neighborhoods: ['Belmont Shore', 'Naples', 'Belmont Heights', 'Alamitos Beach', 'Bixby Knolls', 'California Heights', 'Wrigley', 'Los Altos', 'Park Estates'],
    considerations: [
      { title: 'Salt air near the water', text: 'Coastal neighborhoods see faster corrosion on metal flashings and fasteners, and damp mornings can keep shaded slopes wet.' },
      { title: 'Historic homes and original details', text: 'California Heights and Bixby Knolls are known for homes from the 1920s and 1930s, where tile profiles and trim details are worth preserving.' },
      { title: 'Tight lots and close neighbors', text: 'Narrow lots in neighborhoods like Belmont Heights and Naples mean careful staging so debris stays out of neighbors’ yards.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roofing companies Long Beach, Long Beach roofing company, roofing contractors Long Beach
      { q: 'Are you a roofing company in Long Beach?', a: 'Yes. We’re a licensed roofing company working across Long Beach on roof repair, roof inspections and roof replacement for homes, HOAs and commercial buildings. Like all of our work, it starts with a roofer on your roof, photos of what we find and a written scope and price before any work, so you can compare roofing contractors in Long Beach on the details.' },
      { q: 'Which Long Beach neighborhoods do you serve?', a: 'All of Long Beach, including Belmont Shore, Naples, Belmont Heights, Alamitos Beach, Bixby Knolls, California Heights, Wrigley, Los Altos and Park Estates.' },
      { q: 'Do you work on older and historic homes?', a: 'Yes. On older homes we plan around original details like decorative tile, trim and eaves, and we photo-document the roof before and during the work so nothing is a surprise.' },
      { q: 'Can you replace a flat roof on a beach cottage?', a: 'Yes. Many coastal cottages and additions have low-slope roofs, and a [flat roof replacement](/residential-roofing/flat-roofing/replacement/) starts with a close look at drainage and at the edges, where salt air does the most damage.' },
      { q: 'How do I book a free roof evaluation in Long Beach?', a: '[Send a request](#roof-check) or call us. A roofer will inspect your roof, photograph what they find and walk you through a clear next step.' },
      { q: 'Can I get a roof health check in Long Beach?', a: 'Yes. Our free roof evaluation is the roof health check: a roofer looks at the whole roof with drone footage and photos and tells you what condition it’s in and what, if anything, it needs next. For a check every year, see our [roof maintenance plans](/roof-maintenance-plans/).' },
    ],
    nearby: ['huntington-beach'],
    final: { heading: 'From the Shore to the Knolls', text: 'Start with a free roof evaluation and a written scope for your Long Beach home, wherever it sits in the city.' },
  },



  'huntington-beach': {
    keyword: 'huntington beach roofing',
    image: '/images/huntington-beach-drone-view.webp',
    imagePosition: 'center 55%',
    metaTitle: 'Huntington Beach Roofing | Roof Repair & Replacement',
    h1: 'Huntington Beach Roofing & Repairs',
    metaDescription: 'See how we handle Huntington Beach roofing in salt air and wind: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Roofer-led inspections and clean installs for homes from Huntington Harbour to Seacliff.',
    hero: {
      heading: 'Huntington Beach roofing',
      sub: 'For Huntington Beach roofing, Quality Roofing Specialists repairs and replaces concrete tile, shingle and low-slope roofs on homes from Huntington Harbour to Seacliff. Every free roof evaluation includes photos of the flashings, vents and fasteners that coastal air affects most.',
    },
    intro: {
      heading: 'Roofing for Huntington Beach’s Coastal Homes',
      paragraphs: [
        'Huntington Beach roofing lives with the ocean. Fog, salt and onshore wind reach well inland, and homes in Huntington Harbour, Sunset Beach and Seacliff take the brunt of it. Across the city you’ll find concrete tile, shingle and low-slope roofs, and each one handles coastal conditions differently, especially at metal flashings, vents and fasteners.',
        'We start every project with a roofer-led [free roof evaluation](#roof-check) and photos of the areas coastal air affects most. Depending on what we find, the next step could be a [shingle roof tune-up](/roof-maintenance-plans/#tune-up), a [tile roof replacement](/residential-roofing/tile-roofing/replacement/) or simply keeping an eye on things, and you get a written scope and price before any work.',
      ],
    },
    neighborhoods: ['Huntington Harbour', 'Sunset Beach', 'Seacliff', 'Edwards Hill', 'Downtown Huntington Beach'],
    considerations: [
      { title: 'Fog and salt air', text: 'Coastal moisture and salt speed up corrosion on flashings, vents and gutters, so those details get extra attention.' },
      { title: 'Onshore wind', text: 'Steady ocean breezes and winter storms test loose shingles, tiles and ridge caps along the coast.' },
      { title: 'Waterfront exposure', text: 'Homes near the harbour and the beach face the most moisture, which makes ongoing [roof care](/roof-maintenance-plans/#roof-types) worth considering.' },
    ],
    faqs: [
      { q: 'Which Huntington Beach neighborhoods do you serve?', a: 'All of Huntington Beach, including Huntington Harbour, Sunset Beach, Seacliff, Edwards Hill and the downtown area.' },
      { q: 'How often should a coastal roof be checked?', a: 'A look once a year and after major storms is a sensible rhythm, since salt air works on metal parts steadily. Ongoing roof care keeps a photo record, so you can see changes over time.' },
      { q: 'Do you work on concrete tile roofs?', a: 'Yes. Concrete tile is common across Huntington Beach, and we repair it, re-lay it over new underlayment and replace it when the time comes.' },
      { q: 'Can you replace rusted flashings?', a: 'Yes. We replace worn flashings as part of roof work, since salt air near the water is hard on metal flashings.' },
    ],
    nearby: ['newport-beach', 'long-beach'],
    final: { heading: 'Salt-Air-Ready Roofing for Huntington Beach', text: 'Start with a free roof evaluation and see exactly how the coast is treating your Huntington Beach roof.' },
  },


  'newport-beach': {
    keyword: 'newport beach roofing',
    image: '/images/newport-beach-drone-view.webp',
    imagePosition: 'center 55%',
    // Search Console wording (owner, October 23 2026; always "Newport Beach", never "Newport" alone): roofers, roof repairs, "roof inspections newport
    // beach", "roof leak repair newport beach", "newport beach roofing contractor", "newport coast roofing". Soffit and fascia repair is not a
    // confirmed service, so it is not mentioned. `h1` keeps the H1 plain.
    metaTitle: 'Newport Beach Roofing | Roof Repair & Replacement',
    h1: 'Newport Beach Roofing & Roof Repair',
    metaDescription: 'See how we handle Newport Beach roofing on coastal homes: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Roofer-led inspections and detail-first installs for homes from Corona del Mar to Newport Coast.',
    hero: {
      heading: 'Newport Beach roofing',
      sub: 'Quality Roofing Specialists provides Newport Beach roofing from Balboa Island and Lido Isle to Corona del Mar and Newport Coast, repairing and replacing tile, shingle and flat roofs. A free roof evaluation shows how salt air and ocean wind are treating your roof.',
    },
    intro: {
      heading: 'Roofing for Newport Beach, From the Islands to the Bluffs',
      paragraphs: [
        'Newport Beach roofing has to handle constant coastal exposure. As roofers in Newport Beach and Newport Coast, we handle roof repairs, roof leak repair, roof inspections and full roof replacement for homes of every style. Homes on Balboa Island, Lido Isle and the Balboa Peninsula sit right in the salt air, while Corona del Mar, Newport Heights and Newport Coast see ocean wind and marine layer from the bluffs above. Roof styles range from tile and shingle to flat roofs on homes of every age and style.',
        'We start with a roofer-led [free roof evaluation](#roof-check), photograph the areas coastal conditions affect most and explain what we find in plain English. That could lead to a [flat roof repair](/residential-roofing/flat-roofing/repair/) or a tile or shingle roof replacement, always with a written scope and price first.',
      ],
    },
    neighborhoods: ['Corona del Mar', 'Balboa Island', 'Balboa Peninsula', 'Lido Isle', 'Newport Heights', 'Eastbluff', 'Dover Shores', 'Newport Coast'],
    considerations: [
      { title: 'Constant salt exposure', text: 'On the islands and the peninsula, salt air never lets up, so flashings, fasteners and gutters need corrosion-resistant choices and regular checks.' },
      { title: 'Ocean wind on the bluffs', text: 'Homes on the bluffs and hillsides see steady wind that can loosen tiles and ridge details over time.' },
      { title: 'Modern designs with flat roofs', text: 'Contemporary homes often combine flat roofs, roof decks and metal accents, where every transition has to be detailed carefully.' },
    ],
    faqs: [
      { q: 'Which Newport Beach neighborhoods do you serve?', a: 'All of Newport Beach, including Corona del Mar, Balboa Island, the Balboa Peninsula, Lido Isle, Newport Heights, Eastbluff, Dover Shores and Newport Coast.' },
      { q: 'Do you do roof repair and replacement in Newport Beach and Newport Coast?', a: 'Yes. Our Newport Beach roof repairs range from a single roof leak repair to cracked tiles and worn flashings, and we replace tile, shingle and flat roofs when repairs no longer make sense. In Newport Coast we also handle [commercial roof repair](/commercial-roofing/repair/) for offices and shops. Every job starts with a roof inspection and a written scope and price.' },
      { q: 'Do you work on homes on Balboa Island and the peninsula?', a: 'Yes. Tight lots and close neighbors there take careful planning for staging and cleanup, and we build that into the written scope.' },
      { q: 'Do you do roof inspections in Newport Beach?', a: 'Yes, and for homes they’re free. A roofer checks the roof with drone footage and photos, looks closely at the flashings and fasteners salt air wears first, and gives you one clear next step. See what a [free roof inspection](/roof-inspection/) covers.' },
      { q: 'Do you offer ongoing roof care for coastal homes?', a: 'Yes. Scheduled [roof care](/roof-maintenance-plans/#roof-types) helps catch salt-air wear early, with photo records from each visit.' },
      { q: 'Can you repair a tile roof on a hillside home in Newport Coast or Corona del Mar?', a: 'Yes. Hillside homes there often have steep clay tile roofs with many hips and steady ocean wind on them. We stage the work carefully on a slope, walk only where tiles are supported, match broken tiles as closely as we can and check the underlayment and flashings around chimneys and walls, where most tile leaks start. See [tile roof repair](/residential-roofing/tile-roofing/repair/).' },
    ],
    nearby: ['huntington-beach'],
    final: { heading: 'Coastal Roofing for Newport Beach Homes', text: 'See exactly how salt air and wind are treating your roof with a free roof evaluation for your Newport Beach home.' },
  },

  vernon: {
    keyword: 'vernon roofing',
    image: '/images/vernon-industrial.webp',
    imagePosition: 'center 55%',
    offer: 'commercial',
    metaTitle: 'Vernon Roofing | Commercial Roof Repair & Replacement',
    h1: 'Vernon Roofing & Commercial Roof Repair',
    metaDescription: 'See how our Vernon office handles Vernon roofing for warehouses, plants and commercial buildings: repair, replacement and inspection. Request a roof survey.',
    blurb: 'Roofer-led inspections and clean installs for the warehouses, manufacturing plants and commercial buildings across Vernon.',
    hero: {
      heading: 'Vernon roofing',
      sub: 'Quality Roofing Specialists offers Vernon roofing from its local office, repairing, replacing and maintaining the large low-slope roofs on the city’s warehouses, manufacturing plants and food-processing facilities. It starts with a roofer-led roof survey, and we plan the work to keep the building operating.',
    },
    intro: {
      heading: 'Roofing Built for Vernon’s Industrial Buildings',
      paragraphs: [
        'Vernon calls itself “exclusively industrial,” and the roofs here show it: wide, low-slope roofs over warehouses, manufacturing plants and food-processing facilities, built to cover large open floor plans rather than a typical house roof. Our Vernon office keeps us close to these buildings and to the surrounding industrial areas near Downtown Los Angeles.',
        'It starts with a roofer-led [roof survey](#roof-check), not a sales pitch. We photo-document the roof, explain what we find in plain English and give you a written scope and price before any work begins — the same process whether the job is a [flat roof repair](/residential-roofing/flat-roofing/repair/), a full [commercial roof replacement](/commercial-roofing/replacement/) or ongoing [commercial roof maintenance](/commercial-roofing/maintenance/). See how we handle [industrial roofing](/commercial-roofing/industrial/), [industrial roof repair](/commercial-roofing/industrial-roof-repair/), [commercial roof inspection](/commercial-roofing/inspection/), [warehouse roofing](/commercial-roofing/warehouses/), [commercial roof repair](/commercial-roofing/repair/) and [property management roofing](/commercial-roofing/property-managers/).',
        // Homes near the office (owner, November 3 2026: the Vernon listing's residential side; facts the site already states)
        'Our Vernon office also serves the homes and apartment buildings around it, in Huntington Park, Maywood, Bell, Bell Gardens, South Gate, Commerce, Boyle Heights and Downtown Los Angeles. For a house there, it starts with a [free roof evaluation](#roof-check) and a written price before any work, whether the roof needs a [roof repair](/roof-repair/), a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) or a [flat roof repair](/residential-roofing/flat-roofing/repair/). Our office team and roofers speak English and Spanish.',
      ],
    },
    neighborhoods: ['Huntington Park', 'Maywood', 'Bell', 'Bell Gardens', 'South Gate', 'Commerce', 'Boyle Heights', 'Downtown Los Angeles'],
    considerations: [
      { title: 'Large, low-slope roofs', text: 'Warehouses and plants rely on wide flat and low-slope roof systems, where drainage and seam detail matter more than they do on a typical house roof.' },
      { title: 'Heavy rooftop equipment', text: 'HVAC units, exhaust systems and other rooftop equipment need flashing and curbs that are sealed and maintained, especially around food-processing and manufacturing exhaust.' },
      { title: 'Roofs that can’t shut down', text: 'Plants and warehouses often run around the clock, so we plan the work to keep the building operating while the roof gets done.' },
    ],
    faqs: [
      { q: 'Do you work on warehouse and plant roofs in Vernon?', a: 'Yes. Vernon is almost entirely industrial and commercial buildings, and that’s exactly the kind of large, low-slope roof we work on — [commercial roofing](/commercial-roofing/) repair, replacement and maintenance.' },
      { q: 'Can you work on a roof without shutting down the building?', a: 'In most cases, yes. Vernon’s plants and warehouses often run continuously, so we plan the work, staging and access around keeping the building open.' },
      { q: 'Do you handle food-processing and manufacturing facilities?', a: 'Yes. We work with the rooftop equipment, exhaust systems and drainage details common on manufacturing and food-processing buildings, and document everything with photos.' },
      { q: 'Do you work on homes near Vernon?', a: 'Yes. From our Vernon office we repair and replace roofs on homes and apartment buildings in Huntington Park, Maywood, Bell, Bell Gardens, South Gate, Commerce, Boyle Heights and Downtown Los Angeles, starting with a [free roof evaluation](#roof-check). Our team speaks English and Spanish.' },
      { q: 'Do you pull the roofing permit in Vernon and Huntington Park?', a: 'Yes. Vernon and Huntington Park each have their own building department, and we pull the permit and handle the inspections. Our [roofing permit guide](/blog/roof-replacement-guide/) shows what each one asks for.' },
      { q: 'Where is your Vernon office?', a: 'Our Vernon office is at 2850 E 46th St, Unit B, Vernon, CA 90058. Call (213) 263-5976 to book a roof survey or ask a question.' },
    ],
    nearby: ['los-angeles'],
    final: { heading: 'A Clear Scope for Your Vernon Building', text: 'Start with a roofer-led roof survey and get a written scope and price for your Vernon warehouse, plant or commercial building.' },
  },

  // ----- Pages for places with something real behind them (owner, October 15 2026: option A, after "about 50 of the 65 cities share county
  // pages"): West Hollywood (our West Hollywood office and its Google listing and reviews) and seven places where we finished a project.
  // Each is built around that work; the local details (neighborhood names, building types) still need the owner's check.

  'west-hollywood': {
    keyword: 'west hollywood roofing',
    metaTitle: 'West Hollywood Roofing | Roof Repair & Replacement',
    h1: 'West Hollywood Roofing & Roof Repair',
    metaDescription: 'See how our local office handles West Hollywood roofing on homes, condos and apartments: flat, tile and shingle roofs. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for West Hollywood homes, condos and apartment buildings, from our West Hollywood office.',
    hero: {
      heading: 'West Hollywood roofing',
      sub: 'For West Hollywood roofing, Quality Roofing Specialists repairs and replaces flat, tile and shingle roofs on homes, condos and multi-family buildings, from our West Hollywood office at 1444 N Poinsettia Pl. Every job starts with a free roof evaluation.',
    },
    // The photo beside the intro (owner, November 4 2026: a real QRS roof): the round flat roof we replaced in Hollywood Hills West, next door
    // our own West Hollywood job (it was the Hollywood Hills West round house until December 28 2026, also the Hollywood Hills page's photo)
    storyImage: '/images/projects/townhome-flat-roof-replacement-west-hollywood-90046/flat-west-hollywood-90046-37.webp',
    storyImageAlt: 'Aerial view of a row of townhomes in West Hollywood with the new white flat roofs we installed',
    intro: {
      heading: 'Roofing for a Compact, Busy City',
      paragraphs: [
        'West Hollywood roofing is a mix of building types packed into a small city: bungalows and cottages, condos and multi-family buildings, many with flat or low-slope roofs. Tight lots, shared walls and neighbors close on every side make planning important, so we work out access, staging and protection for the buildings next door before work starts.',
        'Our West Hollywood office is at 1444 N Poinsettia Pl, Unit 308, and its Google listing is where many of our reviews come from. Every job begins with a roofer-led [free roof evaluation](#roof-check), with photos of drains, flashings and seams, and owners of larger buildings get the same process through our [HOA and multi-family roofing](/residential-roofing/hoa-multi-family/) work.',
        'From the West Hollywood office our roofers handle the whole range of roof work in and around the city: a free [roof inspection](/roof-inspection/) with drone footage and photos, [roof leak repair](/roof-repair/) that starts where the water gets in, [tile roof repair](/residential-roofing/tile-roofing/repair/) with the closest match on Spanish-style homes, [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) from the deck up and complete [roof replacement](/roof-replacement/) with the permit pulled. For local businesses and larger buildings, see our [commercial roofing](/commercial-roofing/) and [commercial roof repair](/commercial-roofing/repair/). After a storm, start with [storm damage roof repair](/roof-repair/storm-damage/).',
      ],
    },
    neighborhoods: ['West Hollywood West', 'Norma Triangle', 'West Hollywood East', 'Sunset Strip', 'Melrose District'],
    considerations: [
      { title: 'Flat roofs on multi-family buildings', text: 'Low-slope roofs depend on drainage and clean flashing details, so drains, seams and wall tie-ins get a close look.' },
      { title: 'Tight lots and close neighbors', text: 'Shared walls and small lots mean careful staging, debris control and protecting the property next door throughout the job.' },
      { title: 'Rooftop equipment', text: 'Roofs that carry AC units, vents or a deck wear faster around the equipment, and those spots need regular checks.' },
    ],
    faqs: [
      { q: 'Where is your West Hollywood office?', a: 'At 1444 N Poinsettia Pl, Unit 308, Los Angeles, CA 90046. It answers at (310) 340-1643.' },
      { q: 'Do you pull the roofing permit in West Hollywood?', a: 'Yes. West Hollywood has its own Building & Safety division, separate from the City of Los Angeles, and we pull the permit and schedule the inspections. Our [roofing permit guide](/blog/roof-replacement-guide/) explains how it differs from LADBS and Beverly Hills.' },
      { q: 'Do you work in Hancock Park and Mid-Wilshire?', a: 'Yes. Our West Hollywood office is close by, and [Mid-Wilshire roofing](/service-areas/la-county/mid-wilshire/) has its own page, with the clay tile and flat roof work we did on a building there.' },
      { q: 'Do you roof condos and apartment buildings?', a: 'Yes. We handle [HOA and multi-family roofing](/residential-roofing/hoa-multi-family/) as well as single-family homes, and for larger buildings we give the property manager or board a clear written scope.' },
      { q: 'Can you repair a flat roof that holds water?', a: 'In many cases, yes. We look at slope, drains and flashings to find why water is standing, then give you a written scope for a [flat roof repair](/residential-roofing/flat-roofing/repair/) or replacement.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace. See what our [roof inspection](/roof-inspection/) covers, or get a ballpark for a new roof first with our [free online roof estimate](/free-roof-estimate/).' },
      { q: 'Do you replace shingle roofs in West Hollywood?', a: 'Yes. Bungalows and cottages here often have shingle roofs, and a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) is a full tear-off with new underlayment, flashings and shingles, usually in 3 to 5 days, with the permit pulled through West Hollywood’s Building & Safety division.' },
    ],
    nearby: ['los-angeles', 'hollywood-hills', 'santa-monica'],
    final: { heading: 'A Closer Look at Your West Hollywood Roof', text: 'Whether it’s a single home or a whole building, start with a free roof evaluation and a written scope.' },
  },

  venice: {
    keyword: 'venice roofing',
    image: '/images/projects/shingle-roof-replacement-venice-90291/shingle-venice-90291-44.webp',
    metaTitle: 'Venice Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Venice Roofing & Roof Replacement',
    metaDescription: 'See how we handle Venice roofing, including a canal-side home we re-roofed: shingle, flat and tile roofs. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for Venice homes, from the canals to Oakwood, by the team that re-roofed a canal-side home here.',
    hero: {
      heading: 'Venice roofing',
      sub: 'For Venice roofing, Quality Roofing Specialists repairs and replaces shingle, flat and tile roofs on homes near the beach, including a full shingle roof replacement on a canal-side home in 90291. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Roofs Close to the Beach',
      paragraphs: [
        'Venice roofing has its own mix: older homes with many-sided roofs, flat upper roofs carrying HVAC units and skylights, and terraces and decks tied into the roof. On a [canal-side home in Venice](/projects/shingle-roof-replacement-venice-90291/), our roofers took the whole roof off down to the deck and built it back around a river-stone chimney, the skylights and every plumbing vent, covering each section with underlayment as it came off.',
        'Every job starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins. Our West Hollywood office covers Venice, with crews for [shingle](/residential-roofing/shingle-roofing/), [flat](/residential-roofing/flat-roofing/) and [tile](/residential-roofing/tile-roofing/) roofs.',
      ],
    },
    neighborhoods: ['Venice Canals', 'Oakwood', 'Abbot Kinney', 'Marina Peninsula'],
    considerations: [
      { title: 'Salt air and sun', text: 'Homes near the ocean see salt air on metal flashings and fasteners and strong sun on every slope, so those details get a close look.' },
      { title: 'Roofs with a lot going on', text: 'Chimneys, skylights, rooftop HVAC and decks all pass through or sit on the roof, and each needs its own flashing.' },
      { title: 'Tight streets and close neighbors', text: 'Small lots and narrow streets mean planning deliveries, debris and protection for the homes next door before the first day.' },
    ],
    faqs: [
      { q: 'Have you worked in Venice?', a: 'Yes. We replaced the shingle roof on a [canal-side home in Venice 90291](/projects/shingle-roof-replacement-venice-90291/), working around its stone chimney, skylights, rear terrace and a flat upper roof crowded with HVAC units.' },
      { q: 'Can you replace a roof that has skylights and rooftop equipment?', a: 'Yes. Each skylight, vent and equipment curb is flashed as part of the new roof, since those are the points where leaks usually start.' },
      { q: 'Do you pull the roofing permit in Venice?', a: 'Yes. When your roofing project needs a building permit, we pull it for you. Venice is in the City of Los Angeles, so permits go through its Department of Building and Safety; our [roofing permit guide](/blog/roof-replacement-guide/) explains what it asks for.' },
      { q: 'Do you do roof repairs in Venice, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Do you work on tile roofs and roof maintenance in Venice?', a: 'Yes. Venice has Spanish-style homes with clay tile next to flat-roofed modern ones, and salt air is hard on both. We repair and relay tile roofs, and our [roof maintenance plans](/roof-maintenance-plans/) bring a roofer back on a schedule to catch coastal wear early.' },
      { q: 'Which office serves Venice?', a: 'Our West Hollywood office, at (310) 340-1643.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['santa-monica', 'los-angeles', 'west-hollywood'],
    final: { heading: 'Let’s Take a Look at Your Venice Roof', text: 'Start with a free roof evaluation, drone footage and a written scope for your Venice home.' },
  },

  'hollywood-hills': {
    keyword: 'hollywood hills roofing',
    image: '/images/projects/flat-roof-replacement-hollywood-hills-west-90046/hollywood-hills-west-round-flat-roof-finished.webp',
    metaTitle: 'Hollywood Hills Roofing | Roof Repair & Replacement',
    h1: 'Hollywood Hills Roofing & Flat Roof Replacement',
    metaDescription: 'See how we handle Hollywood Hills roofing, including a 12-sided round house we re-roofed: flat, tile and shingle roofs. Book a free roof evaluation.',
    blurb: 'Roofing for hillside homes in the Hollywood Hills, including a new flat roof on a 12-sided round house in 90046.',
    hero: {
      heading: 'Hollywood Hills roofing',
      sub: 'For Hollywood Hills roofing, Quality Roofing Specialists repairs and replaces flat, tile and shingle roofs on hillside homes, including a new flat roof on a one-of-a-kind round house with 12 sides in Hollywood Hills West. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Roofs for Homes That Aren’t Ordinary',
      paragraphs: [
        'Hollywood Hills roofing means steep lots, narrow streets and homes with unusual shapes. On a [round home with 12 sides](/projects/flat-roof-replacement-hollywood-hills-west-90046/) in Hollywood Hills West, we installed a new torch-down flat roof, cutting each section to its own angle, finishing it with a white reflective cap sheet and sealing around every post of the rooftop deck.',
        'Our [West Hollywood](/service-areas/la-county/west-hollywood/) office sits at the foot of the hills. Every job starts with a roofer-led [free roof evaluation](#roof-check), and access, deliveries and safety on a hillside lot are planned in the written scope before work begins.',
      ],
    },
    neighborhoods: ['Hollywood Hills West', 'Laurel Canyon', 'Nichols Canyon', 'Beachwood Canyon', 'Outpost Estates'],
    considerations: [
      { title: 'Hillside access', text: 'Steep driveways and narrow roads mean planning material deliveries, debris removal and safety before the first day.' },
      { title: 'Flat roofs and roof decks', text: 'Many hillside homes have flat sections or decks on the roof, where railing posts and equipment need careful sealing.' },
      { title: 'Sun on every side', text: 'Homes high on a slope take sun all day, so a reflective cap sheet or cool roofing material can help keep them cooler.' },
    ],
    faqs: [
      { q: 'Have you worked in the Hollywood Hills?', a: 'Yes. We replaced the flat roof on a [12-sided round home in Hollywood Hills West 90046](/projects/flat-roof-replacement-hollywood-hills-west-90046/), with a white reflective cap sheet and every deck post sealed.' },
      { q: 'Can you work on a steep hillside lot?', a: 'Yes. Access, deliveries and safety are planned for each property and written into the scope before work starts.' },
      { q: 'Do you pull the roofing permit in the Hollywood Hills?', a: 'Yes. When your roofing project needs a building permit, we pull it for you. The Hollywood Hills area is in the City of Los Angeles, so permits go through its Department of Building and Safety; our [roofing permit guide](/blog/roof-replacement-guide/) explains what it asks for.' },
      { q: 'Do you do roof repairs in the Hollywood Hills, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Our flat roof deck leaks into the house when it rains. Can you fix it?', a: 'Usually. On hillside homes, water from a flat roof or roof deck most often gets in at the drains, the wall flashings or the door thresholds rather than in the middle of the roof. We trace it, photograph it and give you a written scope to repair or replace the roofing under the deck. Walking-deck coatings and tile laid over a deck are work for a deck waterproofing specialist, and we’ll tell you if that’s what it needs.' },
      { q: 'Do you work in Hollywood too?', a: 'Yes. We do roof repairs, replacements and [roof maintenance plans](/roof-maintenance-plans/) for homes and commercial buildings across Hollywood, from our [West Hollywood office](/service-areas/la-county/west-hollywood/) nearby. Homes start with a free roof evaluation, commercial buildings with a roofer-led roof survey.' },
      { q: 'Which office serves the Hollywood Hills?', a: 'Our West Hollywood office, at (310) 340-1643.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['west-hollywood', 'los-angeles', 'burbank'],
    final: { heading: 'Let’s Take a Look at Your Hillside Roof', text: 'Start with a free roof evaluation and a written scope for your Hollywood Hills home.' },
  },

  'san-pedro': {
    keyword: 'san pedro roofing',
    image: '/images/projects/full-roof-replacement-san-pedro-90732/san-pedro-full-roof-replacement-0.webp',
    metaTitle: 'San Pedro Roofing | Roof Repair, Replacement & Inspection',
    h1: 'San Pedro Roofing & Roof Replacement',
    metaDescription: 'See how we handle San Pedro roofing, including two re-roofs here: shingle and flat roofs on homes and multi-family buildings. Free roof evaluation.',
    blurb: 'Roof repair and replacement for San Pedro homes and multi-family buildings, with two finished projects in 90731 and 90732.',
    hero: {
      heading: 'San Pedro roofing',
      sub: 'For San Pedro roofing, Quality Roofing Specialists repairs and replaces shingle and flat roofs on homes and multi-family buildings, with two finished roof replacements here, in 90731 and 90732. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Two Roofs Finished in San Pedro',
      paragraphs: [
        'For San Pedro roofing, Quality Roofing Specialists repairs and replaces shingle and flat roofs on homes and multi-family buildings. In San Pedro 90732, a homeowner first called us about a repair. After looking at the intersecting slopes and the patio cover, we recommended a [full roof replacement](/projects/full-roof-replacement-san-pedro-90732/): new architectural shingles on the main roof and garage wing, and a torch-down roof with a white reflective cap sheet over the back patio. In 90731, we put a new charcoal shingle roof on a [two-story multi-family building](/projects/shingle-roof-replacements-90731/), covering every hip, ridge and gable.',
        'Every job starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price. When a repair will do, that’s what we recommend; when the whole roof is worn, we show you why.',
      ],
    },
    neighborhoods: ['Point Fermin', 'Vinegar Hill', 'South Shores'],
    considerations: [
      { title: 'Ocean air', text: 'Homes near the harbor and the coast see salt air and morning damp, which wear flashings and fasteners first.' },
      { title: 'Pitched and flat roofs on one house', text: 'Many homes pair a shingle main roof with a flat patio cover or addition, and each needs its own system and a clean tie-in.' },
      { title: 'Multi-family buildings', text: 'Apartment buildings need a plan for residents, parking and access, written into the scope before work starts.' },
    ],
    faqs: [
      { q: 'Have you worked in San Pedro?', a: 'Yes, twice: a [full roof replacement in 90732](/projects/full-roof-replacement-san-pedro-90732/), shingles plus a flat patio roof, and a [multi-family shingle roof in 90731](/projects/shingle-roof-replacements-90731/).' },
      { q: 'Can you replace a shingle roof and a flat patio roof at the same time?', a: 'Yes. Handling both together means one scope, one crew schedule and a clean tie-in where the two roofs meet.' },
      { q: 'Do you pull the roofing permit in San Pedro?', a: 'Yes. When your roofing project needs a building permit, we pull it for you. San Pedro is in the City of Los Angeles, so permits go through its Department of Building and Safety; our [roofing permit guide](/blog/roof-replacement-guide/) explains what it asks for.' },
      { q: 'Do you do roof repairs in San Pedro, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Which office serves San Pedro?', a: 'Our Vernon office, at (213) 263-5976.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['long-beach', 'los-angeles'],
    final: { heading: 'Let’s Take a Look at Your San Pedro Roof', text: 'Start with a free roof evaluation and a written scope for your San Pedro home or building.' },
  },

  'panorama-city': {
    keyword: 'panorama city roofing',
    image: '/images/projects/shingle-roof-replacement-panorama-city-91402/shingle-panorama-city-91402-01.webp',
    metaTitle: 'Panorama City Roofing | Roof Repair & Replacement',
    h1: 'Panorama City Roofing & Roof Replacement',
    metaDescription: 'See how we handle Panorama City roofing on homes and apartment buildings, including our shingle re-roof in 91402. Book a free roof evaluation.',
    blurb: 'Roofing for Panorama City homes and apartment buildings from our Valley office, with a finished apartment re-roof in 91402.',
    hero: {
      heading: 'Panorama City roofing',
      sub: 'For Panorama City roofing, Quality Roofing Specialists repairs and replaces roofs on homes and apartment buildings from our Valley office in Woodland Hills, including a full shingle roof on a two-story apartment building in 91402. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Roofs Built for the Valley Sun',
      paragraphs: [
        'For Panorama City roofing, Quality Roofing Specialists repairs and replaces roofs on homes and apartment buildings from our Valley office in Woodland Hills. On a [two-story apartment building in Panorama City 91402](/projects/shingle-roof-replacement-panorama-city-91402/), our crew installed a new light gray shingle roof around three pairs of AC condensers on equipment platforms and dozens of plumbing stacks and vents, giving every one its own flashing, with new box vents for the attic.',
        'Our Valley office in Woodland Hills covers Panorama City. Every job starts with a roofer-led [free roof evaluation](#roof-check), and apartment owners get the same written scope through our [HOA and multi-family roofing](/residential-roofing/hoa-multi-family/) work.',
      ],
    },
    neighborhoods: ['Panorama City', 'Van Nuys', 'North Hills', 'Arleta'],
    considerations: [
      { title: 'Long, hot summers', text: 'Valley heat dries out shingles and sealants and bakes attics, so ventilation matters as much as the roofing itself.' },
      { title: 'Rooftop AC on apartment buildings', text: 'Condensers and equipment platforms on the roof need their own flashing, since that’s where water usually finds a way in.' },
      { title: 'Many penetrations', text: 'Plumbing stacks and vents on multi-unit buildings add up, and each one gets a new pipe jack or flashing.' },
    ],
    faqs: [
      { q: 'Have you worked in Panorama City?', a: 'Yes. We replaced the shingle roof on a [two-story apartment building in 91402](/projects/shingle-roof-replacement-panorama-city-91402/), flashing every AC platform and vent and adding new box vents.' },
      { q: 'Which office serves Panorama City?', a: 'Our Valley office in Woodland Hills, at (818) 918-3184.' },
      { q: 'Do you pull the roofing permit in Panorama City?', a: 'Yes. When your roofing project needs a building permit, we pull it for you. Panorama City is in the City of Los Angeles, so permits go through its Department of Building and Safety; our [roofing permit guide](/blog/roof-replacement-guide/) explains what it asks for.' },
      { q: 'Do you do roof repairs in Panorama City, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'What kinds of roofs do you work on in Panorama City?', a: 'Shingle, tile and flat roofs: see [shingle roofing](/residential-roofing/shingle-roofing/), [tile roofing](/residential-roofing/tile-roofing/) and [flat roofing](/residential-roofing/flat-roofing/). Many homes here have more than one, and we handle them under one written scope.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['granada-hills', 'woodland-hills', 'burbank'],
    final: { heading: 'Let’s Take a Look at Your Panorama City Roof', text: 'Start with a free roof evaluation and a written scope for your home or apartment building.' },
  },

  'granada-hills': {
    keyword: 'granada hills roofing',
    image: '/images/projects/shingle-roof-replacement-granada-hills-91344/shingle-granada-hills-91344-01.webp',
    metaTitle: 'Granada Hills Roofing | Roof Repair & Replacement',
    h1: 'Granada Hills Roofing & Roof Replacement',
    metaDescription: 'See how we handle Granada Hills roofing, including our shingle re-roof in 91344: clean hips, valleys and flashing. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for Granada Hills homes from our Valley office, with a finished shingle re-roof in 91344.',
    hero: {
      heading: 'Granada Hills roofing',
      sub: 'For Granada Hills roofing, Quality Roofing Specialists repairs and replaces roofs on Valley homes from our office in Woodland Hills, including a new shingle roof on a large single-story home in 91344. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Big Single-Story Homes, Lots of Roof Lines',
      paragraphs: [
        'For Granada Hills roofing, Quality Roofing Specialists repairs and replaces roofs on Valley homes from our office in Woodland Hills. On a [large single-story home in Granada Hills 91344](/projects/shingle-roof-replacement-granada-hills-91344/) that wraps around a garden, our roofers laid new gray shingles over hips, ridges and valleys running around the courtyard and the garage, and built the brick chimney, skylights and vents into the new roof with their own flashing.',
        'Our Valley office in Woodland Hills covers Granada Hills. Every job starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins.',
      ],
    },
    neighborhoods: ['Granada Hills North', 'Granada Hills South', 'Knollwood', 'Balboa Highlands'],
    considerations: [
      { title: 'Valley heat', text: 'Long, hot summers age shingles and sealants faster on south- and west-facing slopes.' },
      { title: 'Ranch homes with many lines', text: 'Wide single-story homes have long runs of hips and valleys, and each needs to be finished straight and sealed.' },
      { title: 'Chimneys and skylights', text: 'Brick chimneys and skylights are where older roofs leak most, so they get new flashing with the new roof.' },
    ],
    faqs: [
      { q: 'Have you worked in Granada Hills?', a: 'Yes. We replaced the shingle roof on a [large single-story home in 91344](/projects/shingle-roof-replacement-granada-hills-91344/), with its chimney, skylights and vents built into the new roof.' },
      { q: 'Which office serves Granada Hills?', a: 'Our Valley office in Woodland Hills, at (818) 918-3184.' },
      { q: 'Do you pull the roofing permit in Granada Hills?', a: 'Yes. When your roofing project needs a building permit, we pull it for you. Granada Hills is in the City of Los Angeles, so permits go through its Department of Building and Safety; our [roofing permit guide](/blog/roof-replacement-guide/) explains what it asks for.' },
      { q: 'Do you do roof repairs in Granada Hills, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'What kinds of roofs do you work on in Granada Hills?', a: 'Shingle, tile and flat roofs: see [shingle roofing](/residential-roofing/shingle-roofing/), [tile roofing](/residential-roofing/tile-roofing/) and [flat roofing](/residential-roofing/flat-roofing/). Many homes here have more than one, and we handle them under one written scope.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['woodland-hills', 'panorama-city', 'burbank'],
    final: { heading: 'Let’s Take a Look at Your Granada Hills Roof', text: 'Start with a free roof evaluation and a written scope for your Granada Hills home.' },
  },

  'pico-rivera': {
    keyword: 'pico rivera roofing',
    image: '/images/projects/shingle-roof-replacement-solar-pico-rivera-90660/solar-shingle-pico-rivera-90660-33.webp',
    metaTitle: 'Pico Rivera Roofing | Roof Repair, Replacement & Inspection',
    h1: 'Pico Rivera Roofing & Roof Replacement',
    metaDescription: 'See how we handle Pico Rivera roofing, including a roof we replaced under solar panels: shingle repair and replacement. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for Pico Rivera homes, including a new roof under a solar array in 90660.',
    hero: {
      heading: 'Pico Rivera roofing',
      sub: 'For Pico Rivera roofing, Quality Roofing Specialists repairs and replaces roofs on homes across the city, including a full roof replacement under a solar array in 90660. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'A New Roof Under the Solar Panels',
      paragraphs: [
        'For Pico Rivera roofing, Quality Roofing Specialists repairs and replaces roofs on homes across the city. On a [home in Pico Rivera 90660](/projects/shingle-roof-replacement-solar-pico-rivera-90660/), the roof needed replacing under a solar array. The array’s position was measured and marked before anything came off, the old plank deck with gaps between the boards was covered with new OSB sheathing, and the new shingle roof went on with every mounting point flashed before the panels went back in place.',
        'Every job starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins, from our offices across Los Angeles County.',
      ],
    },
    neighborhoods: ['Pico Rivera', 'Whittier', 'Montebello', 'Downey'],
    considerations: [
      { title: 'Solar on the roof', text: 'A roof under solar has to last as long as the array, and every mounting point needs flashing in the new roof.' },
      { title: 'Older plank decks', text: 'Many older homes have plank decking with gaps, which may need new sheathing before a new roof goes on.' },
      { title: 'Inland heat', text: 'Hot summers age shingles and underlayment, so ventilation and underlayment choices matter.' },
    ],
    faqs: [
      { q: 'Have you worked in Pico Rivera?', a: 'Yes. We replaced the roof under a solar array on a [home in 90660](/projects/shingle-roof-replacement-solar-pico-rivera-90660/), with new OSB over the old plank deck and every mounting point flashed.' },
      { q: 'What if my old roof has gaps in the decking?', a: 'If the deck under the old roof is plank decking with gaps, new sheathing goes over it so the new roof has a solid base. It’s listed in the written scope.' },
      { q: 'Do you pull the roofing permit in Pico Rivera?', a: 'Yes. When your roofing project needs a building permit, we pull it for you, and the permit is listed in your written scope.' },
      { q: 'Do you do roof repairs in Pico Rivera, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Which office serves Pico Rivera?', a: 'Our Vernon office, at (213) 263-5976.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['hacienda-heights', 'vernon', 'los-angeles'],
    final: { heading: 'Let’s Take a Look at Your Pico Rivera Roof', text: 'Start with a free roof evaluation and a written scope for your Pico Rivera home.' },
  },

  'hacienda-heights': {
    keyword: 'hacienda heights roofing',
    image: '/images/projects/shingle-roof-replacement-hacienda-heights-91745/shingle-hacienda-heights-91745-01.webp',
    metaTitle: 'Hacienda Heights Roofing | Roof Repair & Replacement',
    h1: 'Hacienda Heights Roofing & Roof Replacement',
    metaDescription: 'See how we handle Hacienda Heights roofing, including our shingle re-roof in 91745: repair and replacement. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for Hacienda Heights homes, with a finished shingle re-roof in 91745.',
    hero: {
      heading: 'Hacienda Heights roofing',
      sub: 'For Hacienda Heights roofing, Quality Roofing Specialists repairs and replaces roofs on homes in the hills and along the valley floor, including a new shingle roof on a large single-story home in 91745. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Wide Roofs, Clean Lines',
      paragraphs: [
        'For Hacienda Heights roofing, Quality Roofing Specialists repairs and replaces roofs on homes in the hills and along the valley floor. On a [large single-story home in Hacienda Heights 91745](/projects/shingle-roof-replacement-hacienda-heights-91745/) with many hips and valleys, our roofers laid new light gray shingles in even courses across every slope, capped the ridges and hips in straight runs and flashed every box vent and pipe vent into the new roof.',
        'Every job starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins.',
      ],
    },
    neighborhoods: ['Hacienda Heights', 'Rowland Heights', 'Whittier', 'La Puente'],
    considerations: [
      { title: 'Hillside and valley homes', text: 'Homes up the hills deal with access and wind, and homes on the valley floor with heat, and the plan for each reflects that.' },
      { title: 'Wide roofs with many valleys', text: 'Large single-story homes have long valleys that carry a lot of water, so they need to be formed cleanly.' },
      { title: 'Vents and attic heat', text: 'Box vents and pipe vents are where leaks often start, and good ventilation keeps the attic cooler in summer.' },
    ],
    faqs: [
      { q: 'Have you worked in Hacienda Heights?', a: 'Yes. We replaced the shingle roof on a [large single-story home in 91745](/projects/shingle-roof-replacement-hacienda-heights-91745/), with every vent flashed into the new roof.' },
      { q: 'Do you replace roofs on large single-story homes?', a: 'Yes. Wide roofs with many hips and valleys are common for us, and each line is finished and sealed on its own.' },
      { q: 'Do you pull the roofing permit in Hacienda Heights?', a: 'Yes. When your roofing project needs a building permit, we pull it for you, and the permit is listed in your written scope.' },
      { q: 'Do you do roof repairs in Hacienda Heights, or only replacements?', a: 'Both. Many roofs need a [roof repair](/roof-repair/), not a [roof replacement](/roof-replacement/). A roofer looks at the roof first and tells you which one yours needs, with photos and a written price before any work.' },
      { q: 'Which office serves Hacienda Heights?', a: 'Our Vernon office, at (213) 263-5976.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['pico-rivera', 'los-angeles'],
    final: { heading: 'Let’s Take a Look at Your Hacienda Heights Roof', text: 'Start with a free roof evaluation and a written scope for your Hacienda Heights home.' },
  },

  // ----- Neighborhood pages from the map plan (owner, November 3 2026), each built around a finished project and linked from the Los Angeles
  // and West Hollywood pages. The neighborhood names and local building types still need the owner's check.

  'mid-wilshire': {
    keyword: 'mid-wilshire roofing',
    image: '/images/projects/tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-8.webp',
    metaTitle: 'Mid-Wilshire Roofing | Hancock Park & Miracle Mile',
    h1: 'Mid-Wilshire Roofing & Roof Repair',
    metaDescription: 'See how we handle Mid-Wilshire roofing in Hancock Park and Miracle Mile: clay tile and flat roof repair and replacement. Book a free roof evaluation.',
    blurb: 'Clay tile and flat roofs for Spanish-style homes and multi-family buildings in Mid-Wilshire, Hancock Park and Miracle Mile.',
    hero: {
      heading: 'Mid-Wilshire roofing',
      sub: 'For Mid-Wilshire roofing, Quality Roofing Specialists repairs and replaces clay tile and flat roofs on Spanish-style homes and multi-family buildings in Mid-Wilshire, Hancock Park and Miracle Mile, including new clay tile and a reflective terrace roof on a building in 90019. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Clay Tile Slopes and Flat Terraces',
      paragraphs: [
        'For Mid-Wilshire roofing, Quality Roofing Specialists works on the Spanish-style homes and buildings this part of Los Angeles is known for, from Hancock Park and Windsor Square to Miracle Mile. On a [Spanish Revival multi-family building in Mid-Wilshire 90019](/projects/tile-flat-roofing-in-mid-wilshire-90019/), we replaced both roof areas in one scope: the pitched sections with tile-rated underlayment and new curved clay tile, and the upper terrace with a reflective flat roof.',
        'Many older buildings here pair clay tile slopes with flat roofs and terraces behind parapet walls, so one roof often needs both. We handle [tile roof replacement](/residential-roofing/tile-roofing/replacement/), a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) when the tile can be reused, [tile roof repair](/residential-roofing/tile-roofing/repair/) and [flat roof replacement](/residential-roofing/flat-roofing/replacement/), for single homes and [multi-family buildings](/residential-roofing/hoa-multi-family/).',
        'It starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins, from our nearby [West Hollywood office](/service-areas/la-county/west-hollywood/).',
      ],
    },
    neighborhoods: ['Hancock Park', 'Miracle Mile', 'Windsor Square', 'Larchmont', 'Mid-City'],
    considerations: [
      { title: 'Clay tile on Spanish-style roofs', text: 'The clay tile usually outlasts the underlayment under it, so a leaking tile roof often needs new underlayment more than new tile.' },
      { title: 'Flat terraces behind parapets', text: 'Flat roofs and terraces next to tile slopes need their own drainage, flashing and parapet details.' },
      { title: 'Matching older tile', text: 'Older clay tile can be hard to match, so we look at reusing the tile you have before replacing it.' },
    ],
    faqs: [
      { q: 'Have you worked in Mid-Wilshire?', a: 'Yes. On a [Spanish Revival multi-family building in 90019](/projects/tile-flat-roofing-in-mid-wilshire-90019/) we replaced the pitched roof with tile-rated underlayment and new curved clay tile, and the upper terrace with a reflective flat roof, in one scope.' },
      { q: 'Do you work in Hancock Park and Miracle Mile?', a: 'Yes. We work across Hancock Park, Windsor Square, Larchmont, Miracle Mile and the rest of Mid-Wilshire, from our [West Hollywood office](/service-areas/la-county/west-hollywood/).' },
      { q: 'Can you repair a clay tile roof without replacing the tile?', a: 'Often, yes. When the tile is still sound, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) takes it up, replaces the underlayment and puts the same tile back. The roof evaluation tells you which one your roof needs.' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['west-hollywood', 'los-angeles', 'hollywood-hills'],
    final: { heading: 'Let’s Take a Look at Your Mid-Wilshire Roof', text: 'Start with a free roof evaluation and a written scope for your Mid-Wilshire, Hancock Park or Miracle Mile home or building.' },
  },

  westlake: {
    keyword: 'westlake roofing',
    image: '/images/projects/shingle-roof-replacement-los-angeles-90057/shingle-los-angeles-90057-01.webp',
    metaTitle: 'Westlake Roofing | Roof Repair & Replacement Near Koreatown',
    h1: 'Westlake Roofing & Roof Repair',
    metaDescription: 'See how we handle Westlake roofing near Koreatown on older homes and apartment buildings: shingle, tile and flat roofs. Book a free roof evaluation.',
    blurb: 'Roof repair and replacement for older homes and apartment buildings in Westlake and Koreatown, including a Craftsman re-roof in 90057.',
    hero: {
      heading: 'Westlake roofing',
      sub: 'For Westlake roofing, Quality Roofing Specialists repairs and replaces roofs on older homes and apartment buildings in Westlake and Koreatown, including a new shingle roof on a many-gabled Craftsman home in 90057. Every job starts with a free roof evaluation.',
    },
    intro: {
      heading: 'Older Homes and Apartment Roofs',
      paragraphs: [
        'For Westlake roofing, Quality Roofing Specialists works on the older homes and apartment buildings of Westlake, Koreatown, MacArthur Park and Echo Park. On a [Craftsman home in Westlake 90057](/projects/shingle-roof-replacement-los-angeles-90057/), our roofers replaced a roof of many gables, hips and valleys in new gray asphalt shingles, with the chimney and every vent flashed.',
        'Around it, many apartment and commercial buildings have flat roofs behind parapet walls, where drainage and seams matter most. We handle [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/), [flat roof repair](/residential-roofing/flat-roofing/repair/), [flat roof replacement](/residential-roofing/flat-roofing/replacement/) and [multi-family roofing](/residential-roofing/hoa-multi-family/).',
        'It starts with a roofer-led [free roof evaluation](#roof-check): photos of what we find, a plain-English explanation and a written scope and price before any work begins. Our team speaks English and Spanish.',
      ],
    },
    neighborhoods: ['Koreatown', 'MacArthur Park', 'Echo Park', 'Pico-Union'],
    considerations: [
      { title: 'Rooflines with many gables', text: 'Craftsman and older homes often have gables, hips and valleys that each need to be worked and finished on their own.' },
      { title: 'Flat roofs on apartment buildings', text: 'Flat roofs behind parapets need clear drains, sealed seams and flashed equipment so water doesn’t sit.' },
      { title: 'Chimneys and vents', text: 'The places where something comes up through the roof are where leaks most often start, so each one is flashed.' },
    ],
    faqs: [
      { q: 'Have you worked in Westlake?', a: 'Yes. We replaced the roof on a [Craftsman home in Westlake 90057](/projects/shingle-roof-replacement-los-angeles-90057/): new gray shingles over every gable, hip and valley, with the chimney and vents flashed.' },
      { q: 'Do you work in Koreatown?', a: 'Yes. We repair and replace roofs on homes and apartment buildings in Koreatown, including [flat roof repair](/residential-roofing/flat-roofing/repair/) and [multi-family roofing](/residential-roofing/hoa-multi-family/).' },
      { q: 'Do you do roof repair and roof replacement in Westlake?', a: 'Yes, both. A [roof repair](/roof-repair/) starts at the spot where the water gets in, and a [roof replacement](/roof-replacement/) takes the old roof off down to the deck. A roofer looks first, shows you photos and tells you which one your roof needs, with a written scope and price before any work.' },
      { q: 'Is this Westlake Village?', a: 'No. This page is about Westlake in Los Angeles, around MacArthur Park. Westlake Village is served from our [Woodland Hills office](/service-areas/la-county/woodland-hills/).' },
      { q: 'How do I get started?', a: 'Book a free roof evaluation. A roofer inspects your roof with drone footage and photos, explains what they find and gives you a clear next step: repair, monitor, maintain or replace.' },
    ],
    nearby: ['mid-wilshire', 'los-angeles', 'vernon'],
    final: { heading: 'Let’s Take a Look at Your Westlake Roof', text: 'Start with a free roof evaluation and a written scope for your Westlake or Koreatown home or building.' },
  },
  // ----- San Jose (owner, November 5 2026): our Bay Area office at 1423 Forrestal Ave. Only facts the site already states; the local details
  // (weather, roof types) are general Bay Area conditions, not claims about jobs we did here. Add a project and photos when the first job is done.
  'san-jose': {
    keyword: 'san jose roofing',
    // A real QRS job photo (owner, November 5 2026: not the AI palm-tree stand-in) until we have one from San Jose
    image: '/images/shingle-roof-care-multi-family.webp',
    imagePosition: 'center 45%',
    metaTitle: 'San Jose Roofing | Roof Repair, Replacement & Inspection',
    h1: 'San Jose Roofing & Roof Repair',
    metaDescription: 'See how our local office handles San Jose roofing: shingle, tile and flat roof repair, replacement and inspection. Book a free roof evaluation.',
    blurb: 'Roof repair, replacement and roofer-led evaluations for homes and businesses in San Jose, from our North San Jose office.',
    hero: {
      heading: 'San Jose roofing',
      sub: 'Quality Roofing Specialists offers San Jose roofing from our office on Forrestal Avenue in North San Jose: roof repair, roof replacement and inspections for shingle, tile and flat roofs on homes, HOA communities and commercial buildings. It starts with a free roof evaluation and a written scope and price before any work.',
    },
    intro: {
      heading: 'A Roofing Team With an Office in San Jose',
      paragraphs: [
        'San Jose roofing from Quality Roofing Specialists works the way it does at our Los Angeles offices: a roofer looks at your roof before anyone tries to sell you one. Our San Jose office, at 1423 Forrestal Ave near the airport, keeps that team close to homes and businesses across the city and the rest of Santa Clara County.',
        'It starts with a [free roof evaluation](#roof-check). We photo-document the roof, explain what we find in plain English and give you one clear next step and a written scope and price before any work begins, whether the roof needs a [roof repair](/roof-repair/), a [roof replacement](/roof-replacement/) or a plan for an [HOA or multi-family](/residential-roofing/hoa-multi-family/) building. For [commercial roofing](/commercial-roofing/), it starts with a roofer-led roof survey.',
        'We work on [shingle](/residential-roofing/shingle-roofing/), [tile](/residential-roofing/tile-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs, pull the permits, tarp the landscaping and sweep for nails every day. Installs carry our 10-year workmanship warranty (call for details).',
      ],
    },
    neighborhoods: ['North San Jose', 'Downtown San Jose', 'Willow Glen', 'Rose Garden', 'Japantown', 'Berryessa'],
    considerations: [
      { title: 'A real rainy season', text: 'Most of the year’s rain falls between fall and spring, so worn flashing, cracked tiles and tired underlayment are worth finding before the first storms.' },
      { title: 'Shingle, tile and flat roofs', text: 'Neighborhoods mix shingle and tile roofs on homes with flat and low-slope roofs on additions, apartment buildings and commercial buildings, and each needs its own approach.' },
      { title: 'Sun on south-facing slopes', text: 'Long, dry summers wear on shingles, sealants and flat roof surfaces, especially on slopes that face the sun all day.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roof repair San Jose (CA), roofers in San Jose CA
      { q: 'Do you do roof repair in San Jose?', a: 'Yes. Our roofers in San Jose, CA work from our office on Forrestal Ave and repair shingle, tile and flat roofs across the city and the rest of Santa Clara County. A roofer traces the leak to where the water gets in, photographs it and puts the repair and the price in writing before any work.' },
      { q: 'Where is your San Jose office?', a: 'Our San Jose office is at 1423 Forrestal Ave, San Jose, CA 95110. Call (408) 317-2095 to book a free roof evaluation or ask a question.' },
      { q: 'What are your San Jose office hours?', a: 'Monday to Thursday 8:00 AM to 6:00 PM, Friday 8:00 AM to 5:00 PM and Sunday 10:00 AM to 3:00 PM. The office is closed on Saturday.' },
      { q: 'What roofing work do you do in San Jose?', a: 'Roof repair, roof replacement and inspections for [shingle](/residential-roofing/shingle-roofing/), [tile](/residential-roofing/tile-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs, plus [HOA and multi-family](/residential-roofing/hoa-multi-family/) and [commercial](/commercial-roofing/) buildings.' },
      { q: 'How does a roofing project in San Jose start?', a: 'With a free roof evaluation. A roofer on our team looks at the roof, you get photos and a plain-English explanation of what we found, and a written scope and price before any work. For commercial buildings it starts with a roofer-led roof survey.' },
      { q: 'Do you do commercial roof inspections and maintenance in San Jose?', a: 'Yes. Commercial and industrial buildings start with a roofer-led roof survey, with photos of the drains, seams and flashings. From there we schedule repairs, set up [commercial roof maintenance](/commercial-roofing/maintenance/) visits or plan a phased replacement, all from our San Jose office.' },
      { q: 'Do you pull the roofing permit in San Jose?', a: 'Yes. We pull the permit and handle the inspections for the work we do.' },
    ],
    nearby: [],
    final: { heading: 'A Clear Next Step for Your San Jose Roof', text: 'Start with a free roof evaluation from our San Jose office and get a written scope and price before any work.' },
  },
};

// A city page's hero photo: its own `image`, else one of these in turn (by its place in LOCATIONS) until the city has its own. Shared by the
// city page (LocationPage.jsx) and the home page's "Roofers near you" cards, so both show the same photo.
const CITY_PHOTOS = [
  { src: '/images/home-hero-drone-view.webp', position: 'center 40%' },
  { src: '/images/roof-drone-palms.webp', position: 'center 45%' },
];
export const cityPhoto = (page, index = 0) => (page?.image ? { src: page.image, position: page.imagePosition } : CITY_PHOTOS[index % CITY_PHOTOS.length]);
