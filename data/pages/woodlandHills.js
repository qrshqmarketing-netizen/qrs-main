// The Woodland Hills page's own sections (owner, December 23 2026: "layout and elements and components unique to this topic"): components/woodland/.
// The title, description, H1, intro paragraphs, neighborhoods and FAQs stay in data/locationPages.js. Only facts the site already states; no prices,
// lifespans or response times.
const CITY_LA = 'City of Los Angeles, Department of Building and Safety (LADBS)';

export const WH = {
  valley: {
    label: 'Start with your street',
    heading: 'Where in the West Valley is your roof?',
    text: 'A house up in the hills and a house on the Valley floor need different things from a roofer. Pick yours to see what we look for.',
    here: 'What the roof deals with',
    plan: 'What we plan for',
    office: 'Our office',
    spots: [
      { id: 'hills', label: 'South of the Boulevard', here: 'A steep lot, a narrow road and open hillside close by. In fire season, embers can get in at open eaves and vents.', plan: 'Where the truck parks, how material gets up and how debris comes down all go into the written scope. On the roof we look at the eaves, bird stops and vents.', link: 'What a roof inspection covers', href: '/roof-inspection/' },
      { id: 'floor', label: 'On the Valley floor', here: 'Long, hot summers, hardest on the slopes that face south and west. Some homes also have a low-slope section over a patio or an addition.', plan: 'Shingle wear on the sunny slopes, attic vents that move enough air, and the joint where a flat section meets the main roof.', link: 'Shingle roofing', href: '/residential-roofing/shingle-roofing/' },
      { id: 'shared', label: 'A townhome or condo', here: 'One roof over several homes, and an association that usually has the say on it.', plan: 'Photos and a written proposal your board can review, and work planned around the people who live there.', link: 'HOA and multi-family roofing', href: '/residential-roofing/hoa-multi-family/' },
      { id: 'west', label: 'Calabasas or a gated street', here: 'Strong sun, Santa Ana winds and homes near the open hills, often with HOA rules on roof color and material.', plan: 'The written scope names the material and color, so you can send it for approval. Gate access, deliveries and work hours are settled with the community first.', link: 'Tile roofing', href: '/residential-roofing/tile-roofing/' },
    ],
    roofLabel: 'What kind of roof is it?',
    roofs: ['Tile', 'Shingle', 'Flat', 'Not sure'],
    button: 'Book a free evaluation for this roof',
  },
  overview: { image: '/images/projects/shingle-flat-roof-replacement-encino/shingle-flat-encino-01.webp', alt: 'A home in Encino from above, with a new brown shingle roof and white flat roofs over the rear addition and patio', caption: 'Our roofers replaced this roof in Encino, east of the office.', link: { label: 'See the Encino project', href: '/projects/shingle-flat-roof-replacement-encino/' }, areas: 'We work across' },
  sun: {
    label: 'Valley heat',
    heading: 'Follow the sun across a Valley roof',
    text: 'Heat is what wears most roofs out here, and it doesn’t wear them evenly. Step through a summer day.',
    steps: [
      { id: 'am', name: 'Morning', roof: 'The east slope warms first. The west side is still in shade.', wear: 'This is the gentle end of the day. An east or north slope is often the best-looking part of an older roof.' },
      { id: 'noon', name: 'Midday', roof: 'The sun is overhead and to the south, so the south side and any flat section take it straight on.', wear: 'Sealant at vents and flashings dries out and cracks. Flat roof seams move as they heat up and cool down.' },
      { id: 'pm', name: 'Afternoon', roof: 'The west slope gets the late sun on a roof that has been warming since morning.', wear: 'Shingles age faster here, and the underlayment beneath tile dries out. The attic is at its hottest.' },
    ],
    roofLabel: 'On the roof',
    wearLabel: 'What it wears',
    attic: 'Attic',
    east: 'East',
    west: 'West',
    vent: { heading: 'The attic matters as much as the shingles', text: 'A hot attic cooks shingles from below. We check that cool air can get in at the eaves and hot air can get out at the top, because a new roof over a stuffy attic ages early too.', link: { label: 'Attic ventilation', href: '/residential-roofing/attic-ventilation/' } },
  },
  roofs: {
    label: 'Roof types',
    heading: 'What the heat does to each kind of roof',
    columns: [
      { title: 'Shingle', href: '/residential-roofing/shingle-roofing/', label: 'Shingle roofing' },
      { title: 'Tile', href: '/residential-roofing/tile-roofing/', label: 'Tile roofing' },
      { title: 'Flat', href: '/residential-roofing/flat-roofing/', label: 'Flat roofing' },
    ],
    rows: [
      { name: 'What wears first', cells: ['Granules, on the south and west slopes', 'The underlayment, which you can’t see from the street', 'Seams, edges and the sealant around pipes'] },
      { name: 'What you may notice', cells: ['Granules in the gutter, curled or bare shingles', 'Cracked or slipped tiles, or a stain with no broken tile above it', 'Water that stays after rain, or a stain near an inside wall'] },
      { name: 'Often the fix', cells: ['[Repair one area](/residential-roofing/shingle-roofing/repair/), or [replace it from the deck up](/residential-roofing/shingle-roofing/replacement/)', '[A repair with the closest match](/residential-roofing/tile-roofing/repair/), or a [lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) that keeps your tiles', '[Fix the seam or edge](/residential-roofing/flat-roofing/repair/), or [replace the flat section](/residential-roofing/flat-roofing/replacement/)'] },
    ],
    more: 'Everything we do from this office:',
    links: [
      { label: 'Roof repair', href: '/roof-repair/' },
      { label: 'Roof replacement', href: '/roof-replacement/' },
      { label: 'Roof inspection', href: '/roof-inspection/' },
      { label: 'Residential roofing', href: '/residential-roofing/' },
      { label: 'Commercial roofing', href: '/commercial-roofing/' },
    ],
  },
  permits: {
    label: 'Permits and approvals',
    heading: 'Next door can mean a different city hall',
    text: 'A new roof needs a permit, and in the West Valley who issues it depends on which side of a city line you live on. We pull it for you either way.',
    head: ['Where you live', 'From our office', 'Who issues the permit', 'Good to know'],
    // `slug`: the distance is worked out from its pin in data/locations.js
    rows: [
      { place: 'Woodland Hills', here: 'Our office is here', permit: CITY_LA, note: 'Includes Warner Center, Walnut Acres and the hills south of the Boulevard.' },
      { place: 'West Hills', slug: 'west-hills', permit: CITY_LA, note: 'Same department as Woodland Hills.' },
      { place: 'Encino', slug: 'encino', permit: CITY_LA, note: 'Tarzana and Canoga Park, closer in, use the same department.' },
      { place: 'Sherman Oaks', slug: 'sherman-oaks', permit: CITY_LA, note: 'Served from this office too.' },
      { place: 'Calabasas', slug: 'calabasas', permit: 'City of Calabasas', note: 'Its own city, with its own permit. If you have an HOA, its approval usually comes first.' },
      { place: 'Hidden Hills', slug: 'hidden-hills', permit: 'City of Hidden Hills', note: 'Its own city, behind gates. We arrange access before the first visit.' },
      { place: 'Agoura Hills', slug: 'agoura-hills', permit: 'City of Agoura Hills', note: 'Its own city, west along the 101.' },
    ],
    miles: 'Distances are straight-line and rounded.',
    link: { label: 'Permits and paperwork in a roof replacement', href: '/blog/roof-replacement-guide/' },
  },
  ready: {
    label: 'Before we come out',
    heading: 'What to have ready for the visit',
    text: 'None of this is required. It just means the roofer arrives knowing your house.',
    lists: [
      { title: 'For any home', items: ['Roughly how old the roof is, if you know', 'Photos of any stain, and when it showed up', 'Old roofing paperwork or a home inspection report', 'Which rooms sit under a flat section'] },
      { title: 'For a hill or a gated street', items: ['The gate code, or who has to call you in', 'Where a truck can park and turn around', 'Your HOA’s roofing rules or approval form', 'Hours when the community allows work'] },
    ],
    image: '/images/about-office-phone-headset.webp',
    alt: 'A member of the QRS team on the phone at the office',
    after: 'You get photos of what we find, a plain-English explanation, and a written scope and price before any work.',
  },
};
