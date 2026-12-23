// The Flat Roof Replacement page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"):
// components/flat-replacement/. The title, description, H1, intro, story and FAQs stay in data/services/flat.js. Facts are the page's own, those of the flat
// roof articles and the Huntington Beach project page (data/pages/huntington-beach-flat-project.js); no prices, lifespans or response times; the warranty
// always says to call for details.
const P = '/images/projects/';
const HB = `${P}flat-roof-replacement-huntington-beach-92649/flat-huntington-beach-92649-`;
const HB_JOB = '/projects/flat-roof-replacement-huntington-beach-92649/';
const SP = `${P}flat-roof-replacement-south-pasadena-91030/flat-south-pasadena-91030-`;
const SP_JOB = '/projects/flat-roof-replacement-south-pasadena-91030/';

export const FLAT_REPLACEMENT = {
  plan: {
    label: 'Plan the water first',
    heading: 'Where will the rain go?',
    text: 'A new flat roof is designed around its way out. Show us yours, and add what’s up there. The lines show how the water should run.',
    outLabel: 'Where does the water leave now?',
    outs: [
      { id: 'gutter', label: 'Over an edge, into a gutter', scope: 'Check the gutter and downspouts, so they keep up with the new roof' },
      { id: 'scupper', label: 'Through an opening in a wall', scope: 'Check the wall opening and seal the new roof into it' },
      { id: 'drain', label: 'Down a drain in the roof', scope: 'Check the drain and seal the new roof into it' },
    ],
    hasLabel: 'What’s on the roof? Tap any that fit.',
    has: [
      { id: 'ac', label: 'An AC unit', scope: 'New flashing around the AC base, and a small raised section behind it if water collects there' },
      { id: 'skylight', label: 'A skylight', scope: 'New flashing around the skylight, and a small raised section behind it if water collects there' },
      { id: 'low', label: 'A spot that holds water', scope: 'Build up the low spot, or steer the water around it' },
    ],
    scopeTitle: 'Your plan would cover',
    always: 'Take the old layers off, down to the wood',
    note: 'How much the slope can change depends on how the roof is built. Your written scope spells it out before any work.',
    button: 'Have a roofer plan it with me',
  },
  overview: {
    image: `${HB}04.webp`,
    alt: 'A flat roof in Huntington Beach from straight above, torn off around a clay tile roof in the middle',
    caption: 'A worn-out flat roof coming off in Huntington Beach.',
    link: { label: 'See this project', href: HB_JOB },
    signsTitle: 'Signs it’s past repairing',
    signs: ['Leaks in more than one place', 'Bubbles and splits across the roof', 'Soft areas underfoot', 'Patches that keep failing'],
    links: [
      { label: 'Still worth a repair?', href: '/residential-roofing/flat-roofing/repair/' },
      { label: 'Get it inspected first', href: '/roof-inspection/#flat-roofs' },
    ],
  },
  job: {
    label: 'One real roof, start to finish',
    heading: 'From active leak to new roof, in Huntington Beach',
    text: 'A single-story home, 3,164 square feet of flat roof and five working days in November 2026. Step through it.',
    // `layers`: how many of the drawing's layers are down after this step
    days: [
      { when: 'Nov 6', layers: 1, title: 'Old roof off, bad wood out', text: 'The crew tore the old roof off down to the wood, found two damaged areas and replaced them. Then they tarped the roof so the house stayed dry over the weekend.' },
      { when: 'Nov 9', layers: 1, title: 'The city checks the new wood', text: 'The inspector approved the new wood before anything covered it. Nothing was hidden.' },
      { when: 'Nov 10', layers: 2, title: 'First layer: making it watertight', text: 'The base sheet went down. It sticks to the wood on its own, with no flame.' },
      { when: 'Nov 11', layers: 3, title: 'Second layer, photographed', text: 'The smooth middle layer went on. We took photos before it was covered, so even the hidden layers are on record.' },
      { when: 'Nov 12–13', layers: 4, title: 'Third layer: the white top', text: 'The white cap sheet was sealed down with a torch, row by row, around the tile roof in the middle.' },
    ],
    key: ['Wood deck', 'Base sheet', 'Middle layer', 'White cap sheet'],
    next: 'Next day',
    before: { image: `${HB}03.webp`, alt: 'The back edge of the roof during the tear-off, where water had damaged the wood', caption: 'During: the damaged back edge' },
    after: { image: `${HB}14.webp`, alt: 'The finished white flat roof from straight above, around the clay tile roof', caption: 'After: white on every flat section' },
    link: { label: 'See the whole project', href: HB_JOB },
  },
  over: {
    label: 'A question worth asking',
    heading: 'Why not just roof over it?',
    text: 'It sounds faster. But a new layer hides whatever is wrong with the old one.',
    bad: { title: 'New roof over the old one', points: ['Damp stays trapped underneath', 'Soft wood stays hidden', 'The same low spots still hold water'] },
    good: { title: 'Old roof off first', points: ['The damp material leaves with the old roof', 'Bad wood is found, photographed and replaced', 'The slope can be improved while it’s open'] },
    note: 'We take home flat roofs down to the wood. That’s our *FlatGuard* roof.',
  },
  details: {
    label: 'Where flat roofs are won or lost',
    heading: 'The edges get the most care',
    text: 'The open middle of the roof is the easy part. Leaks start where the roof meets something else, so each of these gets its own metal and seal.',
    items: [
      { title: 'Around the AC', text: 'The roof turns up the sides of the base, to keep water from slipping under the unit.', image: `${SP}11.webp`, alt: 'A rooftop air conditioning unit on a flashed base on a new white flat roof in South Pasadena', href: SP_JOB },
      { title: 'Around a chimney', text: 'Flashed on every side, with extra care where two roofs meet it.', image: `${SP}13.webp`, alt: 'A brick chimney flashed where a white flat roof meets a gray shingle roof in South Pasadena', href: SP_JOB },
      { title: 'Against a tile roof', text: 'The new flat roof is finished up against the tile, so rain running off the tile lands on it safely.', image: `${HB}09.webp`, alt: 'A new white flat roof finished against the base of a clay tile roof in Huntington Beach', href: HB_JOB },
    ],
    link: 'See the project',
  },
  surface: {
    label: 'The top layer',
    heading: 'White on top, for a cooler house',
    text: 'A white or light surface bounces back more of the sun’s heat than a dark one. That matters on a flat roof, which sits in full sun most of the day.',
    rule: 'It may also be the rule. The City of Los Angeles asks for a rated cool roof when more than half of a home’s roof is replaced. We name the product in your scope and pull the permit.',
    image: `${P}white-flat-roof-los-angeles-90049/flat-white-los-angeles-90049-11.webp`,
    alt: 'A mid-century home in Brentwood from above with a new white flat roof',
    caption: 'A white flat roof in Brentwood.',
    link: { label: 'See this project', href: '/projects/white-flat-roof-los-angeles-90049/' },
    more: [
      { label: 'When a cool roof is required', href: '/residential-roofing/cool-roofing/' },
      { label: 'How torch-down roofing works', href: '/residential-roofing/flat-roofing/torch-down/' },
    ],
  },
  price: {
    label: 'What it costs',
    heading: 'Four things set the price',
    text: 'Every flat roof is different, so we don’t guess. A roofer looks at yours first, and you get one written price before work begins.',
    items: [
      { title: 'Size', text: 'How much flat roof there is.' },
      { title: 'Old layers', text: 'One comes off faster than three.' },
      { title: 'The wood below', text: 'Sound, or in need of new sections.' },
      { title: 'The details', text: 'Drains, walls, skylights and units that each need flashing.' },
    ],
    links: [
      { label: 'Get an online estimate', href: '/free-roof-estimate/' },
      { label: 'Pay monthly', href: '/roof-financing/' },
      { label: 'Adding a flat roof where there isn’t one?', href: '/residential-roofing/flat-roofing/installation/' },
    ],
    warranty: 'Finished roofs carry our 10-year workmanship warranty (call for details).',
  },
  areas: { label: 'Where we work', heading: 'Flat roof replacement near you' },
};
