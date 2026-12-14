// Commercial service pages: /commercial-roofing/repair/, /commercial-roofing/replacement/ and /commercial-roofing/maintenance/.
import { BUSINESS, GOOGLE_REVIEWS } from '../site';

export const COMMERCIAL_SERVICES = [
  {
    slug: 'repair',
    keyword: 'commercial roof repair',
    title: 'Commercial Roof Repair',
    h1: 'Commercial Roof Repair in Los Angeles & Orange County',
    navLabel: 'Roof Repair',
    card: 'Leaks traced to where the water gets in, then repaired at drains, parapets, seams and rooftop equipment, with before-and-after photos.',
    // Meta for the searches the owner picked (October 30 2026: commercial roof repair (services, experts), commercial roof repair los angeles,
    // commercial roofing repair(s) orange county, commercial roof leak repair los angeles, commercial roofing replacement orange county).
    // 58 / 160 characters; the survey is never called free.
    metaTitle: 'Commercial Roof Repair Near Me in Los Angeles', // owner, November 3 2026 (keyword list)
    metaDescription: 'Commercial roof repair in LA & Orange County: leaks traced at drains, parapets and rooftop units, fixed and photo-documented. Request an estimate.',
    image: '/images/projects/commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-16.webp', // commercial roofs on every commercial page (owner, November 12 2026): a rooftop unit and its flashed curb
    imageAlt: 'Roofers working around a rooftop unit and its flashed curb on a white low-slope commercial roof',
    // Supporting section from the Search Console export of December 4 2026 (3 months; ServicePage `about`): the page shows at 20-37 for
    // commercial roof leak repair (286 impressions), commercial roof repair (Los Angeles / services), commercial property roof repairs and
    // commercial roofing repairs. Facts only as the site states them; the survey is never called free.
    about: {
      heading: 'Commercial Roof Leak Repair in Los Angeles',
      paragraphs: [
        'Commercial roof leak repair is most of the repair work we do on low-slope roofs. Our commercial roof repair services cover commercial property of every size across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties: [office buildings](/commercial-roofing/office-buildings/), [retail stores](/commercial-roofing/retail/), [warehouses](/commercial-roofing/warehouses/), [industrial facilities](/commercial-roofing/industrial/) and the buildings [property managers](/commercial-roofing/property-managers/) look after. Most commercial leaks start at a few places: clogged [roof drains and scuppers](/blog/commercial-roof-drains-and-scuppers/), [seams opening up](/blog/flat-roof-seams-opening-up/), [ponding water](/blog/ponding-water-commercial-flat-roof/) and the flashing at rooftop units and parapet walls. Our guide to [finding a leak on a commercial flat roof](/blog/find-a-leak-on-a-commercial-flat-roof/) shows how we trace one.',
        'Our commercial roofers work from our [Vernon office](/service-areas/la-county/vernon/), in the industrial district near Downtown Los Angeles, and from our offices in West Hollywood, Woodland Hills and San Jose. Recent commercial work includes a [commercial flat roof in Los Angeles 90029](/projects/flat-roof-replacement-los-angeles-90029/) and a [commercial flat roof replacement in Westminster](/projects/commercial-flat-roof-replacement-westminster-92683/). When a roof is worn across the whole surface and another repair won’t hold, we’ll say so and help plan a phased [commercial roof replacement](/commercial-roofing/replacement/), and scheduled [commercial roof maintenance](/commercial-roofing/maintenance/) keeps the next leak from starting. Every repair starts with a roofer-led roof survey and a written scope and price before any work.',
      ],
    },
    hero: {
      intro: 'Commercial roof repair starts where the water gets in. A drain, a parapet, a seam or the flashing at rooftop equipment: we trace the leak and fix what failed. Your building stays open, and every repair gets before-and-after photos, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['Leaks traced to where water enters', 'Drains, parapets and penetrations', 'Photo records for owners and tenants'],
    },
    // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
    story: {
      label: 'Commercial roof repair',
      lead: 'On a low-slope roof, water rarely drips where it gets __in__.',
      text: 'It slips under a lap, travels along the deck and shows up over a different office, aisle or bay, which is why a patch above the stain so often fails. A repair is only as good as the diagnosis behind it.',
      heading: 'How we repair a commercial roof',
      principles: [
        { title: 'Start with what you know.', text: 'Where water shows up inside, when it happens and what has been patched before tell the roofer where to start looking.', bullets: ['Interior stains and drip locations', 'Leaks tied to heavy rain or wind', 'Past repairs and patches'] },
        { title: 'Trace it on the roof.', text: 'A roofer works back from the leak area, checking every detail that could feed it, from seams and laps to the flashing at rooftop units, drain bowls, scuppers and the base of parapet walls, and photographs what they find.' },
        { title: 'Fixed to match the roof, with the building open.', text: 'You get a written scope and price, plus a note on anything else worth watching. The repair ties into the existing modified bitumen or other low-slope system, and timing, access and noise are agreed with your building contact so the building stays open while we work.' },
        { title: 'One record for owners, managers and tenants.', text: 'Photos of the problem and the finished repair give everyone the same picture. If the roof is worn across the whole surface, we’ll say so plainly, and those photos become the starting point for planning a [commercial roof replacement](/commercial-roofing/replacement/).' },
      ],
    },
    faqs: [
      { q: 'Do your commercial roofers repair roofs across Los Angeles?', a: 'Yes. Commercial roof repair in Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties is everyday work for our commercial roofers: leaks at drains, parapets, seams and rooftop equipment on offices, retail, warehouses and [industrial buildings](/commercial-roofing/industrial/). A roofer traces the leak, shows you photos and gives you a written scope and price before the repair.' },
      { q: 'Can you repair storm damage on a commercial roof?', a: 'Yes. When Santa Ana winds or a winter storm damage the roof or start a leak, call us: a roofer assesses and photo-documents the damage and adds temporary protection if it’s needed to limit further water damage. The permanent repair follows with a written scope and price, and our photos and scope can be shared with your insurance company. Learn more about [emergency and storm-damage roof repair](/roof-repair/emergency/).' },
      { q: 'Our roof drain keeps backing up. Is that a roofing problem?', a: 'Often, yes. Debris can clog the strainer, the flashing around the drain bowl can fail, or low spots can keep water from reaching the drain at all. We check all three and repair the roofing side, and if the blockage is deeper in the drain line, we’ll tell you so a plumber can clear it.' },
      { q: 'Will you need access inside the building?', a: 'Sometimes. Seeing where water shows up inside helps us trace a leak, so we may ask to look at a ceiling or the area under a drain. Most repair work happens on the roof, and we’ll arrange any interior visit with you ahead of time.' },
      { q: 'Can you send the repair details to our owner or tenants?', a: 'Yes. Along with the written scope, you get before-and-after photos and a plain-English note on what failed and what we did. It’s easy to forward to ownership, file with your building records or share with the tenant who reported the leak.' },
      { q: 'How can we keep the next leak from happening?', a: 'Most commercial leaks start at details that wear gradually, like a drain that collects debris or sealant that dries out in the sun. Scheduled [commercial roof maintenance](/commercial-roofing/maintenance/) catches those early and ends each visit with a photo report. If a repair is due, you’ll see a written price first.' },
      { q: 'Our roof was patched before and still leaks. What will you do differently?', a: 'Start where the water gets in, not where it shows up. On a commercial roof that is often a drain, a curb flashing, a seam or a penetration some distance from the wet ceiling tile. You get photos of the source and of any earlier patch that didn’t hold, and a written scope and price before any repair.' },
      { q: 'Do you repair sagging trusses, cracked beams or a panelized wood roof?', a: 'We handle the roof deck and the roofing on top of it, and we replace damaged decking as part of a repair or reroof. Sagging trusses, cracked beams and failing panelized roof framing are structural: they need a structural engineer and a framing contractor first. We photograph what we see from the roof, tell you plainly when it’s a structural problem, and roof over the repaired framing once it’s done. If the roof is sagging badly, keep people out from under it and call us.' },
    ],
    related: ['/commercial-roofing/replacement/', '/commercial-roofing/maintenance/', '/roof-repair/emergency/'],
  },

  {
    slug: 'replacement',
    keyword: 'commercial roof replacement',
    title: 'Commercial Roof Replacement',
    h1: 'Commercial Roof Replacement in Los Angeles & Orange County',
    navLabel: 'Roof Replacement',
    card: 'When repairs stop adding up: a roofer-led survey, the right low-slope system for your building and phased work that keeps you open.',
    // Broader title for the general "commercial roofing Los Angeles" searches (owner, October 22 2026; the keyword stays in it, the H1 is unchanged)
    metaTitle: 'Commercial Roof Replacement & Installation in Los Angeles', // owner, November 3 2026 (keyword list)
    metaDescription: 'Commercial roof replacement in LA & Orange County: a roofer-led survey, the right low-slope system and phased work that keeps you open. Request an estimate.',
    image: '/images/projects/commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-02.webp',
    cardImage: '/images/commercial-roof-replacement-tear-off-overhead-drone-view.webp', // owner, November 10 2026: the card's photo on /roof-replacement/ (and the commercial hub); the page keeps its own hero
    imageAlt: 'Commercial roof replacement in Los Angeles: aerial view of a warehouse-style roof with the old roofing stripped back',
    heroNotes: [`Los Angeles commercial roofing contractor · CSLB #${BUSINESS.license}`, 'Serving LA, Orange County & Southern California', 'Roofer-led roof survey', 'Written scope and price before any work'],
    // A short section after "How we replace a commercial roof" (ServicePage `about`)
    about: {
      heading: 'Commercial roofing company in Los __Angeles__',
      paragraphs: [
        `QRS is a Los Angeles commercial roofing company with ${GOOGLE_REVIEWS.count} Google reviews from the people we roof for. Our commercial roofing contractors handle replacement, installation and [commercial roofing repair](/commercial-roofing/repair/) in Los Angeles, CA, from small retail buildings to [warehouses](/commercial-roofing/warehouses/) and other large flat roofs, with [roof maintenance](/commercial-roofing/maintenance/) once the work is done. If you’re comparing commercial roofers in Los Angeles, start with a roofer-led roof survey and a written price.`,
      ],
    },
    reviewsHeading: 'What people in Los Angeles say after the __job__',
    hero: {
      intro: 'Commercial roof replacement in phases, so your doors stay open. Section by section, the worn roof comes off and a new low-slope system chosen for your building goes on. It starts with a roofer-led survey that shows whether replacement is due now or can wait, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['Survey before any recommendation', 'System chosen for drainage and use', 'Phased so your building stays open'],
    },
    // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
    story: {
      label: 'Commercial roof replacement',
      lead: 'A new roof should rest on photos and facts, not a __pitch__.',
      text: 'Leaks in new places every rainy season, seams opening across the field, surfacing worn thin by the sun and soft spots underfoot are signs that [commercial roof repair](/commercial-roofing/repair/) in Los Angeles has run its course. As commercial roofers serving Los Angeles and Orange County, we start with a roofer-led survey that shows whether replacement is due now, belongs in next year’s budget or can wait.',
      heading: 'How we replace a commercial roof',
      principles: [
        { title: 'Survey the whole roof first.', text: 'A roofer walks the entire roof, photographs it area by area and notes how water drains, where equipment sits and how the roof has held up.', bullets: ['Seams, surfacing and past patches', 'Soft or wet areas underfoot', 'Drains, curbs and parapet details'] },
        { title: 'A system matched to the building.', text: 'Drainage, rooftop equipment and foot traffic shape what we recommend, from [modified bitumen and other low-slope systems](/residential-roofing/flat-roofing/) to [TPO roofing](/commercial-roofing/tpo-roofing/), for commercial roof installation in Los Angeles, CA. The scope, price and phasing plan are in writing before work starts.' },
        { title: 'Section by section, so your doors stay open.', text: 'Whether your commercial roof is replaced in Los Angeles or elsewhere in Southern California, our crews, from a local Los Angeles roofing company, take one section at a time down to the deck, photograph the deck while it’s exposed and install the new system with new flashings at curbs, drains and edges before moving on. Staging, hoisting and debris removal are planned around your hours, deliveries, entrances and customer paths.' },
        { title: 'A clean site and closeout photos.', text: 'Tarps protect landscaping and nail sweeps keep walkways and parking clear. When the last section is done, we walk the roof with your team, hand over closeout photos and go over our 10-year workmanship warranty (call for details).' },
      ],
    },
    faqs: [
      { q: 'Do you do commercial roof repair in Los Angeles?', a: 'Yes. [Commercial roof repair](/commercial-roofing/repair/) in Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties makes sense when the problems are local: a leak at a curb or drain, an open seam, storm damage to one area, on a roof that is otherwise sound. When leaks keep moving, large areas are worn or soft, or repair bills keep adding up, replacement is usually the better use of the budget. The roof survey photos show which one your building needs.' },
      { q: 'How do I choose a commercial roofing contractor in Los Angeles?', a: 'Check the contractor’s California license, ask who will survey the roof (a roofer or a salesperson), expect a written scope and price that names the roof system, and ask how the work will be phased around your tenants and customers. Our [credentials](/credentials/) page shows our license.' },
      { q: 'Do you pull the permits?', a: 'Yes. When the project needs a building permit, we pull it for you.' },
      { q: 'How do we know it’s time to replace and not repair again?', a: 'Look at the pattern rather than the latest leak. If repair bills keep adding up, leaks appear in new places each season, or large areas of the roof are worn, soft or holding water, replacement is usually the sounder investment. Our survey photos show which situation you’re in.' },
      { q: 'Which roof system will you recommend?', a: 'That depends on your building. We install modified bitumen and other low-slope systems, and we weigh drainage, rooftop equipment, foot traffic and the structure underneath before recommending one. Your written scope names the system and explains why it fits.' },
      { q: 'Will tenants and customers be affected during the replacement?', a: 'Your building stays open during the work. We phase the replacement by roof section and settle noise, access, staging and delivery times with you in advance, so you can give tenants and staff dates for each phase.' },
      { q: 'Can a large roof be replaced in stages?', a: 'Yes. Big roofs are divided into sections and replaced in a planned order, and phases can be spread across budget cycles when that fits your plans. Our [warehouse roofing](/commercial-roofing/warehouses/) page shows how we approach long, flat spans.' },
      { q: 'How do we look after the new roof?', a: 'Keep drains clear and have the roof checked on a schedule, especially ahead of the rainy season and after other trades work up there. Our [commercial roof maintenance](/commercial-roofing/maintenance/) service handles both, with a photo report after each visit.' },
      { q: 'What happens if rain comes in the middle of a commercial reroof?', a: 'We replace a commercial roof in sections, so only part of it is open at a time, and when rain is forecast that section is protected with temporary cover when needed. Work continues once it is dry, and the schedule shifts with it; you or your site contact hear about any change.' },
      { q: 'Does a commercial roof replacement come with a long-term warranty?', a: 'Yes. A new commercial roof we install carries our 10-year workmanship warranty (call for details), and the roofing system carries its manufacturer’s warranty. Both are named in the written scope, and at closeout you get photos of the finished roof. Scheduled [maintenance](/commercial-roofing/maintenance/), and making sure other trades’ rooftop work is flashed properly, helps keep the manufacturer’s warranty valid.' },
    ],
    related: ['/commercial-roofing/repair/', '/commercial-roofing/maintenance/', '/residential-roofing/flat-roofing/replacement/'],
  },

  {
    slug: 'tpo-roofing',
    keyword: 'tpo roofing',
    title: 'TPO Roofing',
    h1: 'TPO Roofing in Los Angeles & Orange County',
    navLabel: 'TPO Roofing',
    card: 'A white, heat-welded single-ply membrane for flat and low-slope commercial roofs, installed over a roof surface prepared for it.',
    metaTitle: 'TPO Roofing in Los Angeles & Orange County',
    metaDescription: 'TPO roofing in Los Angeles & Orange County: a reflective single-ply membrane for commercial flat roofs, seams welded, work phased so you stay open. Roof survey.',
    image: '/images/home-services-commercial-flat-roof-drone-view.webp',
    cardImage: '/images/commercial-low-slope-roof-install-crew-drone-view.webp', // owner, November 10 2026: the card's photo on /roof-replacement/ (and the commercial hub); the page keeps its own hero
    imageAlt: 'Aerial view of a white low-slope commercial roof',
    // Supporting section from the Search Console export of November 30 2026 (ServicePage `about`): the searches this page shows for, answered in one place
    about: {
      heading: 'Choosing a TPO Roofing Contractor',
      paragraphs: [
        'A TPO roof is only as good as the TPO roofing contractor who installs it. Before you hire one, ask whether TPO actually fits your building or whether modified bitumen would serve it better, how the seams are welded, how the walls, curbs and drains are detailed, and which product and cool roof rating are named in the written scope.',
        'As TPO roofers for Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, we install and repair TPO on offices, retail, [industrial facilities](/commercial-roofing/industrial/) and [warehouses](/commercial-roofing/warehouses/), phased so the building stays open. Our guides cover [TPO vs. EPDM vs. modified bitumen](/blog/tpo-vs-epdm-vs-modified-bitumen/), [commercial cool roofs](/blog/commercial-cool-roof-cooling-costs/) and why [flat roof seams open up](/blog/flat-roof-seams-opening-up/). Every job starts with a roofer-led roof survey and a written scope and price before any work.',
      ],
    },
    hero: {
      intro:
        'TPO roofing: a white, reflective single-ply membrane for flat and low-slope commercial roofs. A roofer surveys and photographs the roof first and recommends TPO only if it suits the building. A written scope and price before any work. Planned in phases, so your building stays open, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['White membrane that reflects sunlight', 'Seams welded with hot air', 'Planned in phases so the building stays open'],
    },
    // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
    story: {
      label: 'TPO roofing',
      lead: 'A TPO roof is only as good as its __seams__ and its details.',
      text: 'TPO (thermoplastic polyolefin) is a white single-ply membrane laid in wide rolls and joined with hot air, so the seams fuse into one continuous surface. In Southern California the appeal is the sun: a white membrane reflects much of its energy instead of absorbing it, which can keep the roof surface cooler.',
      heading: 'How we install a TPO roof',
      image: '/images/recent-work-commercial-flat-roof-drone-view.webp',
      imageAlt: 'Aerial view of a large white commercial flat roof with its rooftop units, above a parking lot',
      principles: [
        { title: 'Recommended only when it fits.', text: 'A roofer surveys and photographs the roof section by section and checks the deck, insulation, drainage and what sits on the roof now. TPO is recommended when it suits the building, and we tell you plainly when another system would serve it better.', bullets: ['Slope, drains and scuppers', 'Rooftop units, curbs and penetrations', 'Parapets and wall flashing', 'Deck and insulation where they can be seen'] },
        { title: 'Title 24, checked in your scope.', text: 'California’s Title 24 energy code includes cool roof requirements for many low-slope commercial roofs, and a reflective membrane is one way to meet them. The exact requirement depends on the building and the product, so the written scope covers it, along with the membrane, how it’s attached, any insulation or cover board, the flashings, phasing, schedule and price.' },
        { title: 'Opened and dried in the same day.', text: 'Where the scope calls for it, the old roofing comes off section by section, the deck is repaired as needed and the surface prepared, so each section is dried in the day it’s opened and your building stays open. We photograph it before the membrane goes on.' },
        { title: 'Welded seams, detailed edges.', text: 'The membrane is attached as specified and every seam is welded with hot air. Walls, curbs, penetrations and drains are flashed and detailed, because that’s where most flat roof leaks begin. Closeout photos and our 10-year workmanship warranty (call for details) finish the job; the membrane carries the manufacturer’s warranty, which depends on the product.' },
      ],
    },
    faqs: [
      {
        q: 'What is TPO roofing?',
        a: 'TPO is a single-ply roofing membrane made of thermoplastic polyolefin. It is usually white, comes in wide rolls and is joined at the seams with hot air. It is widely used on flat and low-slope commercial roofs.',
      },
      {
        q: 'Is TPO a good choice for Southern California?',
        a: 'It often is, because a white membrane reflects sunlight and can keep the roof surface cooler, and California’s Title 24 energy code has cool roof requirements for many low-slope commercial roofs. Whether it fits your building depends on the roof, so a roofer should survey it first.',
      },
      {
        q: 'How long does a TPO roof last?',
        a: 'We won’t promise a number of years. How long a TPO roof lasts depends on the membrane, the installation, the details at walls and penetrations, and how the roof is maintained. We focus on the part we control: the installation, backed by our 10-year workmanship warranty (call for details).',
      },
      {
        q: 'How is TPO different from modified bitumen?',
        a: 'TPO is a single-ply membrane with welded seams. Modified bitumen is a layered, asphalt-based system. The right choice depends on your roof, so we compare them with you from the survey.',
      },
      {
        q: 'Can TPO go over my existing roof?',
        a: 'Sometimes, if the existing roof is dry and sound and the code allows it. Often a tear-off is the better route, so you start from a clean, solid deck. The survey tells us which applies to your building.',
      },
      {
        q: 'Do you repair TPO roofs?',
        a: 'Yes. A leak on a TPO roof usually traces to a seam, a flashing or a penetration. See our [commercial roof repair](/commercial-roofing/repair/) page for how we find and fix the source.',
      },
    ],
    related: ['/commercial-roofing/replacement/', '/commercial-roofing/repair/', '/commercial-roofing/maintenance/', '/commercial-roofing/warehouses/'],
  },

  {
    slug: 'maintenance',
    keyword: 'commercial roof maintenance',
    title: 'Commercial Roof Maintenance & Inspections',
    navLabel: 'Inspection & Maintenance',
    card: 'Scheduled inspections and upkeep for commercial roofs, with photo reports for owners, managers and boards, and drain and flashing issues caught early.',
    metaTitle: 'Commercial Roof Maintenance in Los Angeles',
    metaDescription: 'Commercial roof maintenance in LA & Orange County: scheduled inspections, photo reports and drains and flashings kept in check. Ask about a maintenance plan.',
    image: '/images/projects/commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-12.webp',
    imageAlt: 'A white commercial roof surface with a rooftop unit, seams and flashings, as checked during commercial roof maintenance',
    // Supporting section from the Search Console export of November 30 2026 (ServicePage `about`): the searches this page shows for, answered in one place
    about: {
      heading: 'Commercial Roof Maintenance Services Near You',
      paragraphs: [
        'Our commercial roof maintenance services cover offices, retail, [industrial facilities](/commercial-roofing/industrial/), [warehouses](/commercial-roofing/warehouses/) and multi-family buildings across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, from our offices in West Hollywood, Woodland Hills, Vernon and San Jose. For [property managers](/commercial-roofing/property-managers/) with several buildings, each roof keeps its own schedule and its own photo report.',
        'Between visits, these are the problems we watch for, and our guides explain each one: clogged [roof drains and scuppers](/blog/commercial-roof-drains-and-scuppers/), [ponding water](/blog/ponding-water-commercial-flat-roof/), [seams opening up](/blog/flat-roof-seams-opening-up/), and the kind of work that can [void a commercial roof warranty](/blog/what-voids-a-commercial-roof-warranty/).',
        'A commercial roof maintenance company that also repairs and replaces roofs can act on what it finds. When a visit turns up damage, you get photos and a written scope for a [commercial roof repair](/commercial-roofing/repair/), and when the reports show a roof nearing the end, they help you plan a phased [commercial roof replacement](/commercial-roofing/replacement/) ahead of time. Our guide to [commercial roof lifespan](/blog/commercial-roof-lifespan/) explains how to read the signs.',
      ],
    },
    hero: {
      intro: 'Commercial roof maintenance catches early wear before it becomes interior damage. Scheduled roofer visits clear drains and gutters and reseal flashings where needed. It starts with a baseline roof survey, and every visit ends with a photo report for owners, managers or boards, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['Scheduled visits with photo reports', 'Drains and flashings checked early', 'Reports owners and boards can follow'],
    },
    // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
    story: {
      label: 'Commercial roof maintenance',
      lead: 'A low-slope roof wears gradually, then seems to fail all at __once__.',
      text: 'Leaves and grit build up at drains and scuppers, sealant around penetrations dries out in the sun, and near the coast, from Santa Monica to Huntington Beach, salt air works on metal flashing and fasteners. A small split at a parapet can let water in for months before anyone sees a stain.',
      heading: 'How we maintain a commercial roof',
      principles: [
        { title: 'A baseline to compare against.', text: 'A roofer inspects the whole roof and photo-documents its condition, the starting point every later visit is compared with.', bullets: ['Drains, scuppers and gutters', 'Flashings, seams and penetrations', 'Parapets, coping and roof hatches'] },
        { title: 'A plan that fits the roof.', text: 'If ongoing care makes sense, a [roof maintenance plan](/roof-maintenance-plans/) is set up around the roof’s type, age and condition, with the visit schedule agreed with you.' },
        { title: 'Visits that catch it small.', text: 'Each visit is coordinated with your building contact for roof access. We clear debris from drains and gutters, check and reseal flashings and penetrations as needed and look for early wear, because a clogged drain or a loose flashing is simpler to deal with before water reaches the insulation.' },
        { title: 'A photo report, every visit.', text: 'Photos and plain-English notes go to owners, managers and boards, building a record of how the roof is aging, so a [commercial roof replacement](/commercial-roofing/replacement/) can be budgeted ahead of time. Anything beyond the plan is priced in writing first, and nothing happens until you approve it.' },
      ],
    },
    faqs: [
      { q: 'How often should a commercial roof be inspected?', a: 'It depends on the roof’s age, its condition and how much equipment and foot traffic it sees. Good times for a check include before the rainy season, after a major storm and after other trades have worked on the roof. With a maintenance plan, the visit schedule is set around your roof rather than a fixed formula.' },
      { q: 'Who gets the photo reports?', a: 'You decide. Reports can go to the owner, the property manager, a facilities lead or a board contact, and the photos are easy to forward to tenants or keep with your building records.' },
      { q: 'Can other contractors’ rooftop work cause leaks?', a: 'It can. HVAC service, sign installs and new equipment can leave behind damaged flashing, open penetrations or dropped screws that end up in the drains. A check after that work catches the damage before the next rain finds it.' },
      { q: 'Can you inspect a commercial roof before we buy or lease the building?', a: 'Yes. A roofer-led survey shows the roof’s condition in photos, so any repair or replacement needs are part of your decision instead of a surprise later. See [commercial roof inspection](/commercial-roofing/inspection/).' },
      { q: 'What happens if an inspection finds a leak or damage?', a: 'We show you the photos, explain what we found and give you a written scope and price for the fix. You decide whether and when to go ahead, and the work gets the same before-and-after photos as any [commercial roof repair](/commercial-roofing/repair/).' },
      { q: 'Can one maintenance plan cover several buildings?', a: 'Yes. Each building keeps its own visit schedule and its own photo report, so you can compare the condition of every roof and plan repairs and budgets across all of them.' },
    ],
    related: ['/roof-maintenance-plans/', '/commercial-roofing/repair/', '/commercial-roofing/replacement/'],
  },

  // Split from broader pages (owner, December 14 2026, Search Console September 13 to December 12): the industrial page carried about 2,050
  // impressions for "industrial roof repair(s)" at position 20, the home roof inspection page and four others about 665 for "commercial roof
  // inspection", and the commercial hub about 600 for Orange County commercial searches at position 49. Facts only as the site already states them;
  // the commercial survey is never called free.
  {
    slug: 'inspection',
    keyword: 'commercial roof inspection',
    title: 'Commercial Roof Inspection',
    h1: 'Commercial Roof Inspection in Los Angeles & Orange County',
    navLabel: 'Roof Inspection',
    card: 'A roofer-led roof survey of your building: every section photographed, findings in plain English and a written scope for anything that needs work.',
    metaTitle: 'Commercial Roof Inspection in Los Angeles & Orange County',
    metaDescription: 'Commercial roof inspection in LA & Orange County: a roofer-led roof survey with photos of every section and a written scope and price. Request a survey.',
    image: '/images/projects/flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-04.webp',
    imageAlt: 'A commercial flat roof with skylights and vents, the details a commercial roof inspection photographs',
    hero: {
      intro: 'Commercial roof inspection, done as a roofer-led roof survey. A roofer walks the roof section by section and photographs the drains, seams, flashings, parapets, skylights and rooftop units, then explains the findings in plain English with a clear next step for each area: repair, monitor, maintain or replace. Anything that needs work gets a written scope and price, for buildings across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['Every section photographed', 'One next step for each area', 'Written scope before any work'],
    },
    story: {
      label: 'Commercial roof inspection',
      lead: 'Most commercial roof problems show on the roof long before they show __inside__.',
      text: 'A clogged drain, a split at the parapet, a curb another trade left unsealed or a seam starting to open can let water in for months before anyone sees a stained ceiling tile. A commercial roof inspection is how owners, property managers and building engineers find those spots while they are still small, and how they budget for the roof before it fails.',
      heading: 'How we inspect a commercial roof',
      principles: [
        { title: 'Section by section, with photos.', text: 'A roofer works across the roof and photographs what matters, so you can see where problems cluster.', bullets: ['Drains, scuppers and crickets', 'Seams, flashings and penetrations', 'Parapets, coping and roof hatches', 'Rooftop units, curbs and skylights', 'Ponding and wet areas'] },
        { title: 'Plain English, one next step per area.', text: 'Each finding comes with a clear next step: repair, monitor, maintain or replace, so the report reads like a plan rather than a list of problems.' },
        { title: 'A report you can forward.', text: 'The photos and notes go to whoever needs them: the owner, the property manager, a facilities lead or a board. Anything that needs work gets a written scope and price, and nothing happens until you approve it.' },
        { title: 'A baseline for what comes next.', text: 'Findings by section let you fix urgent areas first and budget for the rest. If ongoing care makes sense, [commercial roof maintenance](/commercial-roofing/maintenance/) compares every visit against this survey, and a worn-out roof can be planned as a phased [commercial roof replacement](/commercial-roofing/replacement/).' },
      ],
    },
    faqs: [
      { q: 'When should a commercial roof be inspected?', a: 'Good times for a check include before the rainy season, after a major storm, after other trades have worked on the roof and before you buy or lease the building. How often after that depends on the roof’s age, its condition and how much equipment and foot traffic it sees.' },
      { q: 'Can you inspect a commercial roof before we buy or lease the building?', a: 'Yes. A roofer-led survey shows the roof’s condition in photos, so any repair or replacement needs are part of your decision instead of a surprise later.' },
      { q: 'Who gets the inspection report?', a: 'You decide. The photos and notes can go to the owner, the property manager, a facilities lead or a board contact, and they are easy to forward to tenants or keep with your building records.' },
      { q: 'Do you issue roof certifications?', a: 'No. We don’t issue roof certifications. After the survey you get photos of the whole roof, a plain-English explanation of its condition and, if work is needed, a written scope and price. Buyers, lenders and insurers can read that, but whether a roof is accepted is their call.' },
      { q: 'What do you need from us before the inspection?', a: 'Safe roof access, a contact who knows the building, and any history of leaks or past repairs. If some areas are restricted or call for extra safety gear, let us know so we can plan the visit around it.' },
      { q: 'What happens if the inspection finds a leak or damage?', a: 'We show you the photos, explain what we found and give you a written scope and price for the fix. You decide whether and when to go ahead, and the work gets the same before-and-after photos as any [commercial roof repair](/commercial-roofing/repair/).' },
      { q: 'Do you inspect commercial roofs in Los Angeles and Orange County?', a: 'Yes. We inspect commercial roofs across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties from our offices in West Hollywood, Woodland Hills, Vernon and San Jose. In Orange County, see [commercial roofing in Orange County](/commercial-roofing/orange-county/). Homes start with our free [roof evaluation](/roof-inspection/) instead.' },
    ],
    related: ['/commercial-roofing/maintenance/', '/commercial-roofing/repair/', '/commercial-roofing/property-managers/'],
  },

  {
    slug: 'industrial-roof-repair',
    keyword: 'industrial roof repair',
    title: 'Industrial Roof Repair',
    h1: 'Industrial Roof Repair in Los Angeles & Orange County',
    navLabel: 'Industrial Roof Repair',
    card: 'Leaks at stacks, curbs, ducts and equipment supports traced to the source and repaired, with the work planned around production and your safety rules.',
    metaTitle: 'Industrial Roof Repair in Los Angeles & Orange County',
    metaDescription: 'Industrial roof repair in LA & Orange County: leaks at stacks, curbs and equipment supports traced and fixed around production. Request a roof survey.',
    image: '/images/home-services-commercial-flat-roof-drone-view.webp',
    imageAlt: 'Aerial view of a large commercial flat roof, the kind of low-slope roof we repair on industrial buildings',
    hero: {
      intro: 'Industrial roof repair that starts at the source. On a crowded industrial roof, most leaks begin at the flashing around stacks, curbs, ducts and equipment supports, at worn walk paths or at the drains. A roofer traces the water back from where it shows inside, photographs the source and gives you a written scope and price, with the work planned around production, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
      highlights: ['Leaks traced to the source', 'Flashing rebuilt, not just sealed over', 'Work planned around production'],
    },
    story: {
      label: 'Industrial roof repair',
      lead: 'On an industrial roof, water rarely comes in where it __drips__.',
      text: 'It gets in at a stack, a curb or a support, runs along the deck and insulation and shows up over a production line or a rack far from the opening. Penetrations heat up, cool down and sometimes vibrate, maintenance crews wear paths walking to equipment, and residue from some processes breaks down the roofing around stacks. Flashing that was sealed over rather than properly built tends to fail first.',
      heading: 'How we repair an industrial roof',
      principles: [
        { title: 'Traced from the inside out.', text: 'We start where the water shows, with your facility team, then work upslope on the roof to the opening. Every stack, curb and support near the leak is photographed, so you see the source, not a guess. Our guide to [finding a leak on a commercial flat roof](/blog/find-a-leak-on-a-commercial-flat-roof/) explains the method.', bullets: ['Stacks, vents and ductwork', 'Equipment supports and curbs', 'Walk paths, drains and ponding areas'] },
        { title: 'Flashing rebuilt, not smeared with sealant.', text: 'Stacks, curbs and supports get flashing built to suit the roof system, whether that is modified bitumen or [TPO](/commercial-roofing/tpo-roofing/). Near air intakes or occupied space, where a flame is wrong, a self-adhered system that needs no torch is often the better choice.' },
        { title: 'Planned around production and safety.', text: 'Before anyone goes up, we go over shift schedules, restricted or hazardous areas, what sits beneath the work area and where crews can safely get on and off the roof. Crews stay within the agreed areas.' },
        { title: 'Repair or replace, shown in photos.', text: 'When the damage is contained, a repair fixes it. When wear runs across the roof, the photos show it, and you can plan a phased reroof on our [industrial roofing](/commercial-roofing/industrial/) page instead of paying for repairs that won’t last. Every repair ends with closeout photos for your facility files.' },
      ],
    },
    faqs: [
      { q: 'Do you do industrial roof repair in Los Angeles and Orange County?', a: 'Yes. Our [Vernon office](/service-areas/la-county/vernon/) sits in the industrial district near Downtown Los Angeles, and we repair industrial roofs across Los Angeles County, Orange County, the Inland Empire and around our San Jose office. Every repair starts with a roofer-led roof survey and a written scope and price.' },
      { q: 'Why does our roof keep leaking around stacks and vents?', a: 'Penetrations heat up, cool down and sometimes vibrate, and residue from some processes breaks down roofing around them. Flashing that was sealed over rather than properly built tends to fail first. We rebuild those details to suit the conditions on your roof.' },
      { q: 'Can you repair the roof without stopping production?', a: 'In most facilities, yes. The work area is agreed with your facility team ahead of time, scheduled around shifts and the equipment below, and if an area needs to be cleared or covered you’ll hear about it before the work reaches it.' },
      { q: 'How do we know whether to repair or replace?', a: 'The survey photos show it. Leaks at a few penetrations or one ponding area are a repair. Wet insulation, failing seams and worn surface across large parts of the roof point to a phased [commercial roof replacement](/commercial-roofing/replacement/), planned around production.' },
      { q: 'What if water is coming in right now?', a: 'Call [(310) 340-1643](tel:+13103401643). We’ll cover the damaged area when the permanent repair has to wait, then follow with the photos and a written scope. See [emergency roof repair](/roof-repair/emergency/).' },
      { q: 'Do you coat industrial roofs?', a: 'No. QRS doesn’t apply roof coatings. We repair the details that fail and, when a roof is worn out across its surface, replace it with a new roof system. The survey photos show which one your roof needs.' },
    ],
    related: ['/commercial-roofing/industrial/', '/commercial-roofing/repair/', '/commercial-roofing/warehouses/'],
  },

  {
    slug: 'orange-county',
    keyword: 'commercial roofing in orange county',
    title: 'Commercial Roofing in Orange County',
    h1: 'Commercial Roofing in Orange County',
    navLabel: 'Orange County',
    card: 'Commercial roofers for Orange County offices, retail centers, warehouses and industrial buildings: roofer-led surveys, written scopes and work planned around tenants.',
    metaTitle: 'Commercial Roofing in Orange County | Commercial Roofers',
    metaDescription: 'Commercial roofing in Orange County: commercial roofers for offices, retail, warehouses and industrial buildings, from repairs to phased replacement.',
    image: '/images/projects/commercial-flat-roof-replacement-westminster-92683/commercial-flat-roof-westminster-92683-02.webp',
    imageAlt: 'Our commercial roof replacement in Westminster, Orange County, seen from above',
    hero: {
      intro: 'Commercial roofing in Orange County for offices, retail centers, warehouses, industrial buildings and multi-tenant properties, from Huntington Beach and Westminster to Anaheim, Santa Ana and Irvine. Our commercial roofers start with a roofer-led roof survey, photos and a written scope and price your owners can approve, then plan the work around tenants and operations.',
      highlights: ['Roofer-led roof surveys', 'Work planned around tenants', 'Closeout photos for your records'],
    },
    story: {
      label: 'Orange County commercial roofing',
      lead: 'Orange County’s commercial roofs face strong sun inland and salt air on the __coast__.',
      text: 'Most commercial buildings across the county sit under low-slope roofs with rooftop units, drains and parapet walls. Inland, in cities like Anaheim and Santa Ana, long hot summers bake the roof surface and the sealant around penetrations. Along the coast in Huntington Beach and Newport Beach, salt air and ocean wind work on metal flashing, fasteners and roof edges. In Westminster we replaced a commercial building’s roof section by section; see the [Westminster project](/projects/commercial-flat-roof-replacement-westminster-92683/).',
      heading: 'How we roof commercial buildings in Orange County',
      principles: [
        { title: 'A roofer-led survey first.', text: 'A roofer walks the roof and photographs the drains, seams, flashings, parapets and rooftop units, and gives each area a next step: repair, monitor, maintain or replace. See [commercial roof inspection](/commercial-roofing/inspection/).' },
        { title: 'Repairs where a repair fixes it.', text: 'Many commercial leaks trace back to one failed flashing, a clogged drain or a worn seam, and a targeted [commercial roof repair](/commercial-roofing/repair/) is the right fix.' },
        { title: 'Phased replacement when the roof is done.', text: 'A [commercial roof replacement](/commercial-roofing/replacement/) is torn off to the deck and done one section at a time, with temporary cover when needed. In Westminster, that was a Polyglass base sheet and a white granulated cap sheet; [TPO](/commercial-roofing/tpo-roofing/) is the other common choice.', bullets: ['Access, noise and staging agreed with you', 'Entrances and walkways kept clear', 'Daily cleanup and magnetic nail sweeps'] },
        { title: 'Maintenance with photo reports.', text: 'Scheduled [commercial roof maintenance](/commercial-roofing/maintenance/) keeps drains clear and flashings sealed, with a photo report after every visit for owners, [property managers](/commercial-roofing/property-managers/) and boards.' },
      ],
    },
    faqs: [
      { q: 'Are you commercial roofers in Orange County?', a: 'Yes. Our commercial roofers work across Orange County on repairs, phased replacements and scheduled maintenance, with a recent [commercial flat roof replacement in Westminster](/projects/commercial-flat-roof-replacement-westminster-92683/). Every job starts with a roofer-led roof survey and a written scope and price before any work.' },
      { q: 'Which Orange County cities do you serve?', a: 'We work across the county, including Anaheim, Santa Ana, Irvine, Garden Grove, Westminster, Placentia, [Huntington Beach](/service-areas/orange-county/huntington-beach/) and [Newport Beach](/service-areas/orange-county/newport-beach/). See [Orange County roofing](/service-areas/orange-county/) for every place we serve, or check your ZIP code on the [service area](/service-areas/) map.' },
      { q: 'Do you roof HOA communities and apartment buildings in Orange County?', a: 'Yes. Condo communities, townhomes and apartment buildings are covered by our [HOA & multi-family roofing](/residential-roofing/hoa-multi-family/) service, with photo reports for board meetings and written proposals the board can approve.' },
      { q: 'Can our building stay open while you work on the roof?', a: 'Usually, yes. Most commercial roofing happens while the building is in use, so we plan access, noise, staging and deliveries with you before work begins. If any step needs an area cleared, you’ll know ahead of time.' },
      { q: 'Do you repair sagging trusses or a cracked beam?', a: 'We handle the roof deck and the roofing on top of it. Sagging trusses and cracked beams are structural: they need a structural engineer and a framing contractor first. We photograph what we see from the roof, tell you plainly when it’s a structural problem and roof over the repaired framing once it’s done.' },
      { q: 'Do you coat commercial roofs?', a: 'No. QRS doesn’t apply roof coatings. We repair the details that fail and, when a roof is worn out across its surface, replace it with a new roof system. The survey photos show which one your roof needs.' },
    ],
    related: ['/service-areas/orange-county/', '/commercial-roofing/repair/', '/commercial-roofing/replacement/'],
  },
];
