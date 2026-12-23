// The Flat Roof Repair page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"): components/flat-repair/.
// The title, description, H1, intro, story and FAQs stay in data/services/flat.js. Facts are the page's own and those of the flat roof articles (ponding,
// seams, the flat roof guide); no prices, lifespans or response times; QRS doesn't apply coatings.
const P = '/images/projects/';
const NEW_ROOF = '/residential-roofing/flat-roofing/replacement/';

export const FLAT_REPAIR = {
  puddle: {
    label: 'The puddle test',
    heading: 'How long does the water stay?',
    text: 'Every flat roof holds a little water after rain. What matters is how long, and where. Slide to the day your puddle was finally gone.',
    timeLabel: 'How long until the puddle was gone?',
    times: [
      { id: 'same', label: 'Same day', title: 'That’s normal', text: 'Your roof drains. Keep the drains clear and it should stay that way.' },
      { id: 'next', label: 'Next day', title: 'Still normal', text: 'Small puddles often need a day to dry. Nothing to fix, unless there’s a stain inside.' },
      { id: 'two', label: 'Two days', title: 'Worth watching', text: 'This is about where normal ends. Take a photo after each rain and see if the puddle grows.' },
      { id: 'longer', label: 'Longer', title: 'The roof isn’t draining', text: 'Roofers call this ponding. Water that sits for days wears the surface and works on every weak spot. Time to have it looked at.' },
    ],
    placeLabel: 'Where does it sit?',
    places: [
      { id: 'middle', label: 'Out in the middle', cause: 'Usually a low spot, or a roof built with too little slope.', fix: 'We repair the surface where the water has worn it. Changing the slope itself is usually part of a new roof, and we’ll tell you if you’re there yet.' },
      { id: 'drain', label: 'Around a drain', cause: 'Usually leaves and grit blocking the way out.', fix: 'We clear it, then check the seal around the drain. If the clog is deep in the pipe, that’s a job for a plumber.' },
      { id: 'wall', label: 'Against a wall', cause: 'The roof turns up the wall here, so water finds any gap in the metal and seals.', fix: 'We check the wall from cap to base and rebuild the part that failed.' },
      { id: 'unit', label: 'Behind an AC or skylight', cause: 'It acts like a small dam. Water collects on its uphill side.', fix: 'We repair the seal around its base. A small raised section, called a cricket, can steer water around it.' },
    ],
    why: 'Why it collects there',
    how: 'What we do about it',
    button: 'Have a roofer check the drainage',
  },
  overview: { image: `${P}white-flat-roof-los-angeles-90049/flat-white-los-angeles-90049-05.webp`, alt: 'A new white flat roof in Brentwood with overlapping seams, vent pipes, a skylight and a brick chimney', caption: 'Seams, pipes, a skylight and a chimney: every one is a place to check. Brentwood.', link: { label: 'See this project', href: '/projects/white-flat-roof-los-angeles-90049/' }, check: 'What a roofer checks around the leak:' },
  flaws: {
    label: 'On the surface',
    heading: 'Bubble, gap, split or loose edge?',
    text: 'Four things go wrong on most flat roofs. Not all of them need fixing today.',
    wait: 'Can wait',
    fix: 'Needs fixing',
    list: [
      { id: 'blister', title: 'A bubble', text: 'Roofers call it a blister.', wait: 'Small, closed and not growing. We often leave these alone and keep an eye on them.', fix: 'Cracked or getting bigger. We cut it out and patch it.' },
      { id: 'seam', title: 'An open seam', text: 'Two sheets have come apart where they overlap.', fix: 'Always. Water runs straight in. We reseal the open part and check the rest of that seam.' },
      { id: 'split', title: 'A split', text: 'The surface has cracked or torn.', fix: 'Always. The damaged piece comes out and a matching material goes in.' },
      { id: 'edge', title: 'A loose edge', text: 'The metal or sheet at a wall, pipe or skylight has pulled away.', fix: 'Always. We rebuild it. A bead of sealant alone won’t hold for long.' },
    ],
  },
  wall: {
    label: 'A leak near a wall',
    heading: 'Is it the roof or the wall?',
    text: 'It can be either. When a flat roof has a low wall around it, water often gets in through the wall, not the roof. We check it from top to bottom:',
    points: [
      { title: 'The cap', text: 'Cracks along the top let rain into the wall from above.' },
      { title: 'The stucco', text: 'Small gaps in the face let water run down behind it.' },
      { title: 'The base', text: 'Where the roof turns up the wall, the flashing can crack or pull loose.' },
    ],
    image: `${P}flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-07.webp`,
    alt: 'A corner of a flat roof in Los Angeles where the white roofing runs up and over the low wall around it',
    caption: 'Roofing carried up and over the wall, so the corner is covered. Los Angeles 90029.',
    link: { label: 'See this project', href: '/projects/flat-roof-replacement-los-angeles-90029/' },
  },
  backfire: {
    label: 'Before you try it yourself',
    heading: 'Quick fixes that make it worse',
    list: [
      { no: 'Smearing roof cement on a seam', why: 'It rarely sticks for long, and it makes the real repair harder.', yes: 'We clean the seam and reseal it with material made for your roof.' },
      { no: 'Coating over the problem', why: 'Paint-on coatings don’t change where water goes, and can hide the wear underneath.', yes: 'We don’t sell coatings. We fix the seam, the edge or the drain.' },
      { no: 'Poking a hole to drain it', why: 'Now there’s a leak where there wasn’t one.', yes: 'We open the drain that’s already there.' },
      { no: 'Climbing up to sweep it off', why: 'A wet flat roof is slippery, and you can’t see a soft spot under water.', yes: 'Take a photo from a window or the ground. That’s enough to start.' },
    ],
    not: 'Don’t',
    instead: 'Instead',
  },
  small: {
    label: 'Garages, patios and additions',
    heading: 'The small flat roof counts too',
    text: 'You don’t need a flat-roofed house to have a flat roof leak. Many homes have one over the garage, the patio or a room added later. They leak for the same reasons, plus one more: the joint where they meet the house.',
    image: '/images/flat-roof-torch-down-drone-view-services.webp',
    alt: 'A home from above with a new white flat roof and smaller flat patio covers attached to it',
    caption: 'One home, several flat roofs. Each joint is a place to check.',
    more: { label: 'The other side of the joint is tile?', href: '/residential-roofing/tile-roofing/repair/#tile-meets-flat' },
  },
  choose: {
    label: 'Patch or replace?',
    heading: 'How much of the roof is worn?',
    head: ['What we find', 'What we’d suggest'],
    rows: [
      ['One bad spot on a sound roof', 'Repair it.', { label: 'Free roof evaluation', href: '#roof-check' }],
      ['A handful of small things, no leak yet', 'One tune-up visit for all of them.', { label: 'Flat roof tune-up', href: '/roof-maintenance-plans/#tune-up' }],
      ['Leaks in different places every winter', 'Look at the whole roof before paying for another patch.', { label: 'Flat roof inspection', href: '/roof-inspection/#flat-roofs' }],
      ['Worn all over, or wet underneath', 'Replace it. More patches only put it off.', { label: 'Flat roof replacement', href: NEW_ROOF }],
    ],
    more: 'Read more:',
    links: [
      { label: 'Flat roofs in Los Angeles', href: '/blog/flat-roofs-los-angeles-guide/' },
      { label: 'What is torch-down roofing?', href: '/blog/torch-down-roofing-app-vs-sbs/' },
    ],
  },
  areas: { label: 'Where we work', heading: 'Flat roof repair near you' },
};
