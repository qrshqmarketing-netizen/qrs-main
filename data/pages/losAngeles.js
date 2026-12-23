// The Los Angeles page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"): components/la/.
// The title, description, H1, intro paragraphs and FAQs stay in data/locationPages.js. Only facts the site already states; the permit rules are the ones
// LADBS prints in its express permits bulletin P/GI 2020-003 (checked for the permit guide, November 3 2026). No prices, lifespans or response times.
const P = '/images/projects/';

export const LA = {
  homes: {
    label: 'Start with the house',
    heading: 'Which one looks most like yours?',
    text: 'You can tell a lot about a Los Angeles roof from the street. Pick the closest match to see what we check first, and one we worked on.',
    top: 'What’s usually up there',
    check: 'What we check first',
    styles: [
      { id: 'spanish', name: 'Spanish style', top: 'Curved clay tile, often with a flat section tucked behind a wall.', check: 'The underlayment beneath the tile, and the line where tile meets flat. Sound tiles can often be lifted, stacked and set back over new underlayment.', link: 'Tile lift & relay', href: '/residential-roofing/tile-roofing/lift-and-relay/', image: `${P}tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-8.webp`, alt: 'A Spanish-style building in Mid-Wilshire with new curved clay tile and a white flat roof', job: 'Tile and flat roof, Mid-Wilshire', jobHref: '/projects/tile-flat-roofing-in-mid-wilshire-90019/' },
      { id: 'craftsman', name: 'Craftsman bungalow', top: 'Shingles over many low gables, hips and valleys, with a chimney in the middle of it.', check: 'The valleys, the chimney flashing and the wide eaves. The more places slopes meet, the more places water can get in.', link: 'Shingle roof replacement', href: '/residential-roofing/shingle-roofing/replacement/', image: `${P}shingle-roof-replacement-los-angeles-90057/shingle-los-angeles-90057-01.webp`, alt: 'A many-gabled Craftsman-style home in Westlake with a new gray shingle roof', job: 'Shingle roof, Westlake', jobHref: '/projects/shingle-roof-replacement-los-angeles-90057/' },
      { id: 'midcentury', name: 'Mid-century or modern', top: 'A flat or low-slope roof, sometimes the whole house.', check: 'Where the water leaves. We look at the drains and edges, the seams and every pipe that comes through.', link: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/', image: `${P}white-flat-roof-los-angeles-90049/flat-white-los-angeles-90049-11.webp`, alt: 'A home in Brentwood from above with a new white flat roof', job: 'White flat roof, Brentwood', jobHref: '/projects/white-flat-roof-los-angeles-90049/' },
      { id: 'apartment', name: 'Duplex or apartments', top: 'One roof over several homes, flat, shingle or both, with vents and equipment all over it.', check: 'Every pipe and curb, the walls around the edge, and how to do the work with people living underneath.', link: 'HOA and multi-family roofing', href: '/residential-roofing/hoa-multi-family/', image: `${P}multi-family-shingle-flat-roof-los-angeles-90020/multi-family-los-angeles-90020-04.webp`, alt: 'A multi-family building in Los Angeles 90020 with a new shingle roof around a courtyard and white flat roofing at its edges', job: 'Shingle and flat roof, 90020', jobHref: '/projects/multi-family-shingle-flat-roof-los-angeles-90020/' },
    ],
    addedLabel: 'Is there a flat section too? Tap any that fit.',
    added: [
      { id: 'addition', label: 'Over an addition' },
      { id: 'garage', label: 'Over the garage' },
      { id: 'patio', label: 'Over a patio' },
    ],
    addedNote: 'Good to know. Each roof on a house needs its own details, and one visit covers them all.',
    button: 'Book a free evaluation for this house',
  },
  overview: { image: `${P}shingle-roof-replacement-los-angeles-90048/shingle-los-angeles-90048-01.webp`, alt: 'A home in the Beverly Grove area from above with a new gray shingle roof of many hips and valleys', caption: 'A shingle roof our roofers replaced in 90048.', link: { label: 'See this project', href: '/projects/shingle-roof-replacement-los-angeles-90048/' } },
  rules: {
    label: 'City rules',
    heading: 'What will the city ask of your new roof?',
    text: 'Inside the City of Los Angeles, the permit comes from the Department of Building and Safety (LADBS). Answer two questions to see what usually applies.',
    workLabel: 'What’s being done?',
    work: [
      { id: 'more', label: 'More than half the roof', permit: 'A reroof over solid sheathing is on the city’s express list: no plan check.', cool: 'Yes. More than half of a home’s roof calls for a cool roof product rated by the Cool Roof Rating Council.' },
      { id: 'part', label: 'Less than half', permit: 'A reroof over solid sheathing is on the city’s express list: no plan check.', cool: 'Usually not. The rule is written for more than half of a home’s roof.' },
      { id: 'relay', label: 'Same tiles back on', permit: 'Tiles off, new underlayment, the same tiles back on: that’s on the express list too.', cool: 'Not required for this kind of work.', fire: 'The same tiles go back on, so the roof covering doesn’t change.' },
      { id: 'heavier', label: 'A heavier roof, like shingle to tile', permit: 'Not on the express list. A heavier roof goes through plan review first, because the framing has to carry it.', cool: 'Yes, when it covers more than half of a home’s roof.' },
    ],
    zoneLabel: 'Is it in a Very High Fire Hazard Severity Zone?',
    zones: [
      { id: 'yes', label: 'Yes', fire: 'Class A. In these zones, Class B isn’t enough.' },
      { id: 'no', label: 'No', fire: 'Class A or Class B.' },
      { id: 'unsure', label: 'Not sure', fire: 'It goes by address. We check yours before the scope names a product.' },
    ],
    results: { permit: 'Permit', cool: 'Cool roof', fire: 'Fire rating' },
    note: 'From the express permits bulletin LADBS publishes. Rules change, and your permit says what applies to your roof. We pull it for you, and the inspection is booked when the roof is done.',
    links: [
      { label: 'Cool roofing options', href: '/residential-roofing/cool-roofing/' },
      { label: 'Permits and paperwork in a roof replacement', href: '/blog/roof-replacement-guide/' },
    ],
    source: { label: 'Read the LADBS bulletin', href: 'https://dbs.lacity.gov/sites/default/files/efs/forms/pc17/ib-p-gi-2020-003-express-permits.pdf' },
  },
  jobs: {
    label: 'What’s going on',
    heading: 'Tell us what you see. We’ll name the job.',
    rows: [
      ['A stain on the ceiling after rain', 'Roof leak repair', '/roof-repair/'],
      ['A clay tile cracked or slid out of place', 'Tile roof repair', '/residential-roofing/tile-roofing/repair/'],
      ['Shingles curling, or bald patches', 'Shingle roof replacement', '/residential-roofing/shingle-roofing/replacement/'],
      ['Water still sitting on the flat part days later', 'Flat roof repair', '/residential-roofing/flat-roofing/repair/'],
      ['More than one roofer says it’s worn out', 'Roof replacement', '/roof-replacement/'],
      ['Buying, selling, or just not sure', 'Roof inspection', '/roof-inspection/'],
      ['A shop, office or warehouse', 'Commercial roofing', '/commercial-roofing/'],
    ],
    more: 'By roof type:',
    links: [
      { label: 'Tile', href: '/residential-roofing/tile-roofing/' },
      { label: 'Shingle', href: '/residential-roofing/shingle-roofing/' },
      { label: 'Flat', href: '/residential-roofing/flat-roofing/' },
      { label: 'All residential', href: '/residential-roofing/' },
    ],
  },
  offices: {
    label: 'Close by',
    heading: 'Three offices around one big city',
    text: 'Los Angeles is a long drive from end to end, so call the office nearest you. The neighborhoods below have their own pages, each built around a roof we finished there.',
    // `slug`: the office's city page; its number comes from data/site.js
    list: [
      { slug: 'west-hollywood', title: 'West Hollywood', covers: 'Hollywood, the hills, Mid-City and the Westside', places: ['hollywood-hills', 'mid-wilshire', 'westlake', 'venice'] },
      { slug: 'woodland-hills', title: 'Woodland Hills', covers: 'The San Fernando Valley', places: ['granada-hills', 'panorama-city'], also: 'Encino and Sherman Oaks too' },
      { slug: 'vernon', title: 'Vernon', covers: 'South and East Los Angeles, and the harbor', places: ['san-pedro'], also: 'South LA and East LA too' },
    ],
    page: 'Office page',
  },
  quotes: {
    label: 'Comparing roofers',
    heading: 'Same roof, two quotes. Only one tells you anything.',
    text: 'There are a lot of roofing companies in Los Angeles. Ask each one for the same things, then compare line by line, not just the total.',
    thin: { title: 'A number', lines: ['New roof', 'Labor and materials', 'Total'], after: 'You can’t tell what’s included, or what costs extra later.' },
    full: { title: 'A written scope', lines: ['Tear-off, down to the deck', 'What happens if the deck is damaged', 'Underlayment and flashings, by name', 'The roofing product and color', 'Who pulls the permit', 'Cleanup and nail sweep', 'The workmanship warranty, in writing'], after: 'Now two roofers can be compared fairly.' },
    links: [
      { label: 'Questions to ask a roofer in LA', href: '/blog/best-roofer-los-angeles/' },
      { label: 'Check our license', href: '/credentials/' },
      { label: 'Read our Google reviews', href: '/reviews/' },
    ],
  },
};
