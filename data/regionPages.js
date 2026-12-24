// Region pages (/service-areas/<region>/): the county-level page above each region's city pages.
// keyword: the page's main search phrase; it appears in metaTitle, metaDescription, hero.heading (the H1) and the intro.
// Text fields can link with [words](/path/) and bold with **words**. Add an entry here when you add a region in data/locations.js.


export const REGION_PAGES = {
  'la-county': {
    keyword: 'los angeles county roofing',
    image: '/images/los-angeles-drone-view.webp', // the county card on /service-areas/ and the county page's photo (owner, November 12 2026)
    imageAlt: 'Aerial view of Los Angeles neighborhoods and rooftops',
    // Meta for the searches the owner picked (October 30 2026: roofing specialists, roof repair specialist Los Angeles, roof replacement services
    // Los Angeles County, local roofing experts Los Angeles); the keyword stays first, the free evaluation is the call to action. 60 / 160 characters.
    metaTitle: 'Los Angeles County Roofing', // rolled back to the October 28 wording (owner, November 2 2026)
    metaDescription: 'Los Angeles County roofing from our Los Angeles, Valley and Vernon offices: tile, shingle and flat roof repair and replacement. Book a free roof evaluation.',
    hero: {
      heading: 'Los Angeles County Roofing Services',
      intro: 'Quality Roofing Specialists provides Los Angeles County roofing from its Los Angeles, Valley and Vernon offices, repairing and replacing tile, shingle and flat roofs on homes and businesses. Homes start with a free roof evaluation; commercial buildings start with a roof survey.',
    },
    intro: {
      heading: 'One County, Many Roofing Climates',
      paragraphs: [
        'Quality Roofing Specialists provides Los Angeles County roofing from its Los Angeles, Valley and Vernon offices. Los Angeles County covers a lot of ground, and roofs age differently across it. Near the coast in [Santa Monica](/service-areas/la-county/santa-monica/) and Long Beach, salt air and the marine layer work on flashings and fasteners. In the Valley and foothill cities like Burbank, Glendale and Pasadena, long hot summers bake underlayment and shingles, and dry Santa Ana winds test every loose tile and edge. Older neighborhoods mix clay tile, shingle and flat roofs, often on the same house, while an exclusively industrial city like [Vernon](/service-areas/la-county/vernon/) is almost entirely warehouses and plants with large, low-slope roofs.',
        'Glendale and Torrance show the range. In Glendale, homes in Verdugo Woodlands, Chevy Chase Canyon and Glenoaks Canyon sit close to open hillsides, where Santa Ana winds lift shingles and shift tiles and ember-resistant details like closed eaves, bird stops and well-sealed vents are worth a close look, while Adams Hill and Rossmoyne are full of Spanish Revival and traditional homes with tile and shingle roofs. In Torrance, homes near the Hollywood Riviera and Seaside get cool, damp ocean air while North Torrance runs warmer, and much of the post-war housing has roofs that have been redone before, sometimes with details worth a careful look.',
        'Our [West Hollywood](/service-areas/la-county/west-hollywood/) office, our Valley office in [Woodland Hills](/service-areas/la-county/woodland-hills/) and our [Vernon](/service-areas/la-county/vernon/) office keep roofers close to every city we serve here. Whether your roof needs a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) or a full replacement, the process stays the same: photos of what we find, a written scope and price before work starts, and a final walkthrough when the job is done.',
      ],
    },
    considerations: [
      { title: 'Coastal salt air', text: 'From Santa Monica to Long Beach, moist, salty air speeds up corrosion on flashings, vents and gutters.' },
      { title: 'Valley and foothill heat', text: 'Hot summers inland dry out underlayment and sealants, and poorly vented attics age shingles from below.' },
      { title: 'Wind and fire season', text: 'Santa Ana winds loosen tiles and lift shingle edges, and homes near the hills benefit from ember-resistant details.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roofers Torrance, roofing Torrance CA, roof repair Glendale (CA), roofing Beverly Hills, roofing Culver City
      { q: 'Do you work in Glendale, Torrance, Beverly Hills and Culver City?', a: 'Yes. These cities don’t have pages of their own, but our roofers work in all of them: roof repair in Glendale, roof replacement in Torrance, and roofing in Beverly Hills and Culver City, on shingle, tile and flat roofs. Every job starts with a roofer on your roof and a written scope and price before any work. Enter your ZIP code in the map on our [service areas](/service-areas/) page to check your address.' },
      { q: 'Which Los Angeles County cities do you serve?', a: 'Our city pages cover Los Angeles, West Hollywood, Santa Monica, Pasadena, Burbank, Woodland Hills, Long Beach and Vernon, and we also work in Glendale, Torrance and many nearby communities. Enter your ZIP code on the map to check your address.' },
      { q: 'Where are your Los Angeles County offices?', a: 'We have three: our West Hollywood office at 1444 N Poinsettia Pl, Unit 308, our Valley office at 22900 Ventura Blvd, Suite 124, in Woodland Hills, and our Vernon office at 2850 E 46th St, Unit B. All answer at (310) 340-1643.' },
      { q: 'Do you work on commercial buildings in LA County?', a: 'Yes. We roof offices, retail, warehouses, churches and other buildings across the county, and we plan the work so the building stays open. See our [commercial roofing](/commercial-roofing/) services.' },
      { q: 'What should I do if a storm damages my roof?', a: 'Stay safe, move belongings away from any leak and take photos if you can. Then call us or see our [emergency roof repair](/roof-repair/emergency/) page for what happens next.' },
    ],
  },

  'orange-county': {
    keyword: 'orange county roofing',
    image: '/images/orange-county-drone-view.webp',
    imageAlt: 'Aerial view of Orange County suburban neighborhoods with hills in the background',
    // Meta for picked searches (owner, October 30 2026: commercial roofing specialists orange county california, orange county commercial
    // roofing, commercial roofer orange county, best roofing company in orange county ca). The review count answers "best" without claiming it;
    // "free" is only the home evaluation (the commercial survey is never called free). 58 / 152 characters. The H1 (hero.heading) is unchanged.
    metaTitle: 'Orange County Roofing Services', // rolled back to the October 28 wording (owner, November 2 2026)
    metaDescription: 'Orange County roofing for homes, HOAs and businesses from Anaheim to Newport Beach: tile, shingle and flat roofs. Book a free roof evaluation today.',
    hero: {
      heading: 'Orange County Roofing Services',
      intro: 'Orange County roofing from Quality Roofing Specialists covers homes, HOAs and businesses from Anaheim to Newport Beach, with tile, shingle and flat roof repair and replacement. Homes start with a free roof evaluation; commercial and larger HOA properties start with a roof survey.',
    },
    intro: {
      heading: 'Roofing Across Orange County',
      paragraphs: [
        'Many Orange County neighborhoods were built with concrete tile roofs, and plenty of those roofs are now old enough that the underlayment beneath the tiles has worn out. In master-planned communities like those in Irvine, similar homes tend to reach that point around the same time. Along the coast in Huntington Beach and Newport Beach, salt air and ocean wind add wear to flashings, vents and ridge details, while inland cities like Anaheim and Santa Ana see more heat.',
        'Irvine, Anaheim and Santa Ana each have their own pattern. Across Irvine villages like Woodbridge, Northwood, Turtle Rock and University Park, many homes have concrete tile roofs that have been in place for decades; the tiles usually hold up, and the underlayment beneath them is where leaks begin. Anaheim runs from historic homes in the Anaheim Colony to newer hillside houses in Anaheim Hills, with inland heat across the city and dry Santa Ana winds near the hills. In Santa Ana, Floral Park, French Park and Washington Square are full of early twentieth-century homes with Spanish Revival tile or Craftsman details, next to ranch homes with shingle and low-slope roofs.',
        'We start with photos and a plain-English explanation of what we find, then give you a written scope and price before any work begins. That might mean a [tile roof repair](/residential-roofing/tile-roofing/repair/), a [tile roof replacement](/residential-roofing/tile-roofing/replacement/) or a [roof maintenance plan](/roof-maintenance-plans/) for a whole community. Boards and property management clients get one point of contact through our [HOA & multi-family roofing](/residential-roofing/hoa-multi-family/) work.',
      ],
    },
    considerations: [
      { title: 'Aging concrete tile', text: 'Tiles often outlast the underlayment beneath them, so older tile roofs can leak even when they look fine from the street.' },
      { title: 'Coastal exposure', text: 'Near the harbor and the beaches, salt air and steady wind wear on metal flashings, fasteners and ridge details.' },
      { title: 'HOA communities', text: 'Shared roofs and similar homes call for board-ready reports, phased schedules and clear communication with residents.' },
    ],
    faqs: [
      // DataForSEO keywords for site (owner, December 18 2026): roofing companies (in) Orange County CA, roofing contractors Orange County CA, roofing Anaheim
      { q: 'Are you one of the roofing companies in Orange County, CA?', a: 'Yes. We’re licensed roofing contractors working across Orange County, CA, on homes, HOAs and commercial buildings, from roofing in Anaheim, Irvine and Santa Ana to [Huntington Beach](/service-areas/orange-county/huntington-beach/) and [Newport Beach](/service-areas/orange-county/newport-beach/). Homes start with a free roof evaluation and commercial buildings with a roofer-led roof survey, and the written scope and price come before any work.' },
      { q: 'Which Orange County cities do you serve?', a: 'Our city pages cover Huntington Beach and Newport Beach, and we also work in Irvine, Anaheim, Santa Ana and many nearby communities. Check your address with the ZIP code map on this page.' },
      { q: 'Do you work with Orange County HOAs?', a: 'Yes. Boards get photo-documented findings, written scopes they can review together and one point of contact from the first survey to the final walkthrough.' },
      { q: 'Do you roof commercial buildings in Orange County?', a: 'Yes. From retail centers to offices and warehouses, we plan commercial projects around the people who use the building, so it stays open while we work.' },
      { q: 'How does a project start?', a: 'With a free roof evaluation. You get photos of your roof’s condition, a plain-English explanation and a written scope and price for anything it needs.' },
    ],
  },

  'riverside-county': {
    keyword: 'riverside county roofing',
    image: '/images/riverside-county-drone-view.webp', // the county card on /service-areas/ (owner, November 12 2026)
    imageAlt: 'Aerial view of downtown Riverside with its courthouse and office buildings and snow-capped mountains behind',
    metaTitle: 'Riverside County Roofing Services',
    metaDescription: 'Riverside County roofing for homes, HOAs and businesses from Riverside and Corona to Temecula: tile, shingle and flat roofs. Book a free roof evaluation today.',
    hero: {
      heading: 'Riverside County Roofing Services',
      intro: 'Riverside County roofing from Quality Roofing Specialists covers homes, HOAs and businesses from Riverside and Corona to Murrieta and Temecula, with tile, shingle and flat roof repair and replacement. Every project starts with a free roof evaluation, photos of what we find and a written scope and price before any work begins.',
    },
    intro: {
      heading: 'Roofing Across the Inland Empire',
      paragraphs: [
        'Western Riverside County is hot and sunny for much of the year, and that heat is hard on a roof. It dries out underlayment, bakes sealants and ages shingles from above and from below, especially on south- and west-facing slopes. In Riverside, Corona, Menifee and Temecula, a roof that still looks fine from the street can be wearing out where you can’t see it.',
        'We start with photos and a plain-English explanation of what we find, then give you a written scope and price before any work begins. That might mean a [roof repair](/roof-repair/), a [tile](/residential-roofing/tile-roofing/) or [shingle](/residential-roofing/shingle-roofing/) replacement, or a plan for an [HOA](/residential-roofing/hoa-multi-family/) community. Our Southern California offices are in West Hollywood, Woodland Hills and Vernon, and our main line is (310) 340-1643.',
        'Recent work in the county includes a [tile to shingle roof conversion in Riverside](/projects/tile-to-shingle-flat-roof-conversion-riverside-92505/), where a Spanish tile roof became shingles with a white flat roof at the back.',
      ],
    },
    considerations: [
      { title: 'Heat and sun', text: 'Long, hot summers dry out underlayment and sealants, and poorly vented attics age roofing from below.' },
      { title: 'Santa Ana winds', text: 'Dry, gusty winds loosen tiles, lift shingle edges and put wear on flashings and ridge details.' },
      { title: 'Planned communities and HOAs', text: 'Neighborhoods of similar homes call for board-ready reports, phased schedules and clear communication with residents.' },
    ],
    faqs: [
      { q: 'Which Riverside County cities do you serve?', a: 'We serve Riverside, Corona, Norco, Eastvale, Jurupa Valley, Moreno Valley, Perris, Menifee, Lake Elsinore, Murrieta and Temecula, all listed on this page and marked on our [service areas](/service-areas/) map. Check your ZIP code there, or call us if you’re nearby.' },
      { q: 'What roof types do you work on in Riverside County?', a: 'The common ones: [tile](/residential-roofing/tile-roofing/), [shingle](/residential-roofing/shingle-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs, plus [HOA and multi-family](/residential-roofing/hoa-multi-family/) and [commercial](/commercial-roofing/) buildings.' },
      { q: 'Does the summer heat shorten a roof’s life?', a: 'Sun and heat are hard on every roofing material. A free roof evaluation shows how your roof is holding up, with photos, so you know whether to repair, monitor, maintain or replace.' },
      { q: 'How does a project start?', a: 'With a free roof evaluation. You get photos of your roof’s condition, a plain-English explanation and a written scope and price for anything it needs.' },
    ],
  },

  'san-bernardino-county': {
    keyword: 'san bernardino county roofing',
    image: '/images/san-bernardino-county-drone-view.webp', // the county card on /service-areas/ (owner, November 12 2026)
    imageAlt: 'Aerial view of a San Bernardino County neighborhood of homes beside a golf course, with a snow-capped mountain behind',
    metaTitle: 'San Bernardino County Roofing Services',
    metaDescription: 'San Bernardino County roofing for homes, HOAs and businesses in Chino, Ontario and Rancho Cucamonga: tile, shingle and flat roofs. Book a free roof evaluation.',
    hero: {
      heading: 'San Bernardino County Roofing Services',
      intro: 'San Bernardino County roofing from Quality Roofing Specialists covers homes, HOAs and businesses in the southwest corner of the county, from Chino Hills and Ontario to Rancho Cucamonga, Fontana and Colton, with tile, shingle and flat roof repair and replacement. Every project starts with a free roof evaluation and a written scope and price.',
    },
    intro: {
      heading: 'Roofing in the Southwest Corner of the County',
      paragraphs: [
        'The part of San Bernardino County we serve sits between Pomona and Riverside: Chino, Ontario, Upland, Rancho Cucamonga, Fontana and the cities around them. Summers are hot and dry, and the Santa Ana winds can be strong, so roofs here deal with a lot of sun and wear.',
        'We start with photos and a plain-English explanation of what we find, then give you a written scope and price before any work begins. Whether you need a [roof repair](/roof-repair/), a [roof replacement](/roof-replacement/) or a plan for an [HOA](/residential-roofing/hoa-multi-family/) community, you get one clear next step. Our Southern California offices are in West Hollywood, Woodland Hills and Vernon, and our main line is (310) 340-1643.',
      ],
    },
    considerations: [
      { title: 'Heat and sun', text: 'Hot, dry summers age shingles, dry out underlayment and wear on sealants, flashings and vents.' },
      { title: 'Santa Ana winds', text: 'Strong, dry winds loosen tiles and lift shingle edges, so loose or missing pieces are worth checking after a windy stretch.' },
      { title: 'Newer and older homes side by side', text: 'Neighborhoods here mix older homes with newer planned communities, and each calls for its own approach to repair, replacement and HOA planning.' },
    ],
    faqs: [
      { q: 'Which San Bernardino County cities do you serve?', a: 'We serve Chino, Chino Hills, Ontario, Montclair, Upland, Rancho Cucamonga, Fontana, Rialto, Colton and Grand Terrace, in the southwest corner of the county. If you’re elsewhere in the county, call us and we’ll tell you if we can help.' },
      { q: 'Do you serve all of San Bernardino County?', a: 'We serve the southwest corner of the county shown on our [service areas](/service-areas/) map. For an address outside it, call us and tell us where the property is.' },
      { q: 'What roof types do you work on?', a: 'The common ones: [tile](/residential-roofing/tile-roofing/), [shingle](/residential-roofing/shingle-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs, plus [HOA and multi-family](/residential-roofing/hoa-multi-family/) and [commercial](/commercial-roofing/) buildings.' },
      { q: 'How does a project start?', a: 'With a free roof evaluation. You get photos of your roof’s condition, a plain-English explanation and a written scope and price for anything it needs.' },
    ],
  },
  // Santa Clara County (owner, November 5 2026): the county around our San Jose office. Only San Jose has a page; the rest of the county is named in
  // general terms until there is work behind it.
  'santa-clara-county': {
    keyword: 'santa clara county roofing',
    image: '/images/santa-clara-county-san-jose-drone-view.webp', // an aerial of San Jose (owner, November 12 2026; it replaced a QRS shingle job photo)
    imageAlt: 'Aerial view of a San Jose street with homes and shops and green hills behind',
    metaTitle: 'Santa Clara County Roofing Services',
    metaDescription: 'Santa Clara County roofing from our San Jose office: roof repair, replacement and inspections for shingle, tile and flat roofs. Book a free roof evaluation.',
    hero: {
      heading: 'Santa Clara County Roofing Services',
      intro: 'Santa Clara County roofing from Quality Roofing Specialists is run from our office in San Jose, with roof repair, roof replacement and inspections for shingle, tile and flat roofs on homes, HOA communities and commercial buildings. Every project starts with a free roof evaluation and a written scope and price.',
    },
    intro: {
      heading: 'Roofing From Our San Jose Office',
      paragraphs: [
        'Santa Clara County roofing from QRS starts at our [San Jose office](/service-areas/santa-clara-county/san-jose/) on Forrestal Avenue in North San Jose, the newest of our offices and the first outside Southern California. Call (408) 317-2095 to reach it.',
        'We start with photos and a plain-English explanation of what we find, then give you a written scope and price before any work begins. Whether you need a [roof repair](/roof-repair/), a [roof replacement](/roof-replacement/) or a plan for an [HOA](/residential-roofing/hoa-multi-family/) community, you get one clear next step. For [commercial roofing](/commercial-roofing/), it starts with a roofer-led roof survey.',
      ],
    },
    considerations: [
      { title: 'A real rainy season', text: 'Most of the year’s rain falls between fall and spring, so it pays to find worn flashing and tired underlayment before the first storms.' },
      { title: 'Shingle, tile and flat roofs', text: 'Homes here carry shingle and tile roofs, while apartment buildings, additions and commercial buildings often have flat or low-slope roofs.' },
      { title: 'Dry summers', text: 'Long, dry summers wear on shingles, sealants and flat roof surfaces, especially on slopes facing the sun.' },
    ],
    faqs: [
      { q: 'Where is your Santa Clara County office?', a: 'In San Jose, at 1423 Forrestal Ave, San Jose, CA 95110. Call (408) 317-2095.' },
      { q: 'Which cities in Santa Clara County do you serve?', a: 'Our office is in [San Jose](/service-areas/santa-clara-county/san-jose/). For an address elsewhere in the county, call us and tell us where the property is, and we’ll tell you if we can help.' },
      { q: 'What roof types do you work on?', a: 'The common ones: [tile](/residential-roofing/tile-roofing/), [shingle](/residential-roofing/shingle-roofing/) and [flat](/residential-roofing/flat-roofing/) roofs, plus [HOA and multi-family](/residential-roofing/hoa-multi-family/) and [commercial](/commercial-roofing/) buildings.' },
      { q: 'How does a project start?', a: 'With a free roof evaluation. You get photos of your roof’s condition, a plain-English explanation and a written scope and price for anything it needs.' },
    ],
  },
};
