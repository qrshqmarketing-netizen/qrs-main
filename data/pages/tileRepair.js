// The Tile Roof Repair page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"): components/tile-repair/.
// The title, description, H1, intro, story, `about` and FAQs stay in data/services/tile.js. Facts are the page's own and those of the tile articles; no
// prices, lifespans or response times. Links go only to live articles (the tile guide, underlayment and reset articles are retired).
const GG = '/images/projects/tile-lift-and-relay-garden-grove-92841/tile-garden-grove-92841-';
const GG_JOB = { label: 'See this project', href: '/projects/tile-lift-and-relay-garden-grove-92841/' };
const RELAY = '/residential-roofing/tile-roofing/lift-and-relay/';
const NEW_TILE = '/residential-roofing/tile-roofing/replacement/';

export const TILE_REPAIR = {
  lifter: {
    label: 'Lift a few tiles',
    heading: 'Is it the tile, or what’s under it?',
    text: 'Tiles shed most of the rain. The dark layer below stops the rest. Tell us what you see outside and inside, and we’ll show you where to look.',
    seeLabel: 'From the ground, the tiles look:',
    see: [
      { id: 'fine', label: 'Fine' },
      { id: 'few', label: 'A few cracked or slipped' },
      { id: 'many', label: 'Broken in many places' },
    ],
    insideLabel: 'And inside the house?',
    inside: [
      { id: 'dry', label: 'All dry' },
      { id: 'leak', label: 'A new leak or stain' },
      { id: 'back', label: 'A leak that keeps coming back' },
    ],
    // `see` then `inside`
    results: {
      fine: { dry: 'check', leak: 'source', back: 'relay' },
      few: { dry: 'repair', leak: 'repairLeak', back: 'relay' },
      many: { dry: 'compare', leak: 'compare', back: 'compare' },
    },
    answers: {
      check: { title: 'Nothing to fix yet', text: 'Good news. The layer underneath can still wear out while the tiles look perfect, so have it checked before the rainy season.', link: { label: 'How we inspect tile roofs', href: '/roof-inspection/#tile-roofs' } },
      source: { title: 'Look under the tile, not at it', text: 'With no broken tile in sight, water is usually getting in at a flashing, or through a worn spot in the layer below. We lift the tiles there and find out which.' },
      repair: { title: 'A small repair, worth doing soon', text: 'We swap the broken tiles and set the slipped ones back. Until then, sun and rain reach the layer below and wear it out faster.' },
      repairLeak: { title: 'A repair, starting underneath', text: 'We replace the broken tiles, but first we check what’s below them. New tiles over a torn layer look fixed and still leak.' },
      relay: { title: 'The layer below may be worn out', text: 'When leaks keep returning, more patches rarely end it. If your tiles are still sound, they can come off and go back over a new layer.', link: { label: 'Tile lift & relay', href: RELAY } },
      compare: { title: 'Time to compare two bigger jobs', text: 'If enough tiles are still sound, they can go back over a new layer. If most are brittle or broken, a new tile roof makes more sense. The photos decide it.', link: { label: 'Lift and relay vs. a new tile roof', href: '/blog/tile-lift-and-relay-vs-new-tile-roof/' } },
    },
    button: 'Have a roofer look under the tile',
  },
  overview: { image: `${GG}09.webp`, alt: 'Clay tiles lifted and stacked on a townhome roof in Garden Grove, new white underlayment going down and roofers at work', caption: 'Tiles lifted and stacked, with the new layer going down. Garden Grove.', link: GG_JOB, check: 'What we look at first:' },
  step: {
    label: 'Why it takes a tile roofer',
    heading: 'One wrong step makes a second repair',
    text: 'Tile is strong where it’s held up and brittle where it isn’t. Tap a spot to see what a footstep does.',
    spots: [
      { id: 'middle', label: 'Middle of a tile', title: 'It can crack', text: 'There’s nothing under the middle but air. The crack may not show until the next rain.' },
      { id: 'overlap', label: 'Where two tiles overlap', title: 'It holds', text: 'Here one tile rests on the next. We step only where tiles are supported, and lift the rows by hand.' },
    ],
    who: { title: 'Has anyone been up there lately?', text: 'Painters, solar installers, satellite and air conditioning technicians break tiles without knowing it. Have the tiles checked after they leave. And please stay off the roof yourself: tile is slippery, especially wet.' },
  },
  match: {
    label: 'Finding the match',
    heading: 'Which tile is on your house?',
    text: 'A new tile has to match in shape as well as color. Most homes here have one of these three.',
    shapes: [
      { id: 'barrel', title: 'Barrel', text: 'Half-rounds in two layers, one curving up and the next curving over it. The classic Spanish look.' },
      { id: 's', title: 'S tile', text: 'Both curves in a single wavy piece. A similar look with fewer pieces.' },
      { id: 'flat', title: 'Flat', text: 'Low and square-edged, with no curves at all.' },
    ],
    clay: { title: 'Clay or concrete? Check a broken edge.', text: 'Clay is one fired color all the way through. Concrete shows gray cement inside.', link: { label: 'Clay vs. concrete tile', href: '/blog/clay-vs-concrete-tile-roof/' } },
    waysTitle: 'If your tile isn’t made anymore',
    ways: ['We look for the closest match, and tell you up front how close it is.', 'Salvaged tiles of the same shape can fill the gap.', 'Your own tiles can move to the front, with the new ones going where nobody looks.'],
  },
  steps: {
    label: 'How it goes',
    heading: 'What happens during a tile repair',
    list: [
      { title: 'Trace the water', text: 'We start above the problem and follow the water back to where it gets in. You get photos, and approve a written scope and price.' },
      { title: 'Lift the tiles', text: 'The rows around the spot come up by hand and get set aside in order.' },
      { title: 'Fix what’s underneath', text: 'We repair the worn layer or the flashing. This is the part that stops the leak.' },
      { title: 'Set the tiles back', text: 'Your tiles go back in their pattern, with matches for the broken ones. Then you get the after photos.' },
    ],
  },
  join: {
    label: 'A common trouble spot',
    heading: 'Where the tile meets a flat roof',
    text: 'Many Spanish-style homes hide a flat section behind a low wall. Two kinds of roof meet there, and it’s a common place for leaks. We check both sides, because fixing only the tile side can leave the leak in place.',
    image: '/images/projects/tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-11.webp',
    alt: 'New clay tile meeting a white flat roof behind a low tile-capped wall on a building in Mid-Wilshire',
    caption: 'Clay tile and a new flat roof meeting in Mid-Wilshire.',
    link: { label: 'See this project', href: '/projects/tile-flat-roofing-in-mid-wilshire-90019/' },
    more: { label: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/' },
  },
  choose: {
    label: 'The right size of job',
    heading: 'Four jobs, smallest to biggest',
    options: [
      { title: 'Tune-up', when: 'A handful of small things, no active leak.', keep: 'Every tile stays', link: { label: 'Tile roof tune-up', href: '/roof-maintenance-plans/#tune-up' } },
      { title: 'Repair', when: 'A few broken tiles, or one leak.', keep: 'Broken tiles are matched', link: { label: 'Free roof evaluation', href: '#roof-check' }, here: true },
      { title: 'Lift & relay', when: 'Sound tiles over a worn-out layer.', keep: 'Your tiles go back on', link: { label: 'Tile lift & relay', href: RELAY } },
      { title: 'New tile roof', when: 'Most of the tiles are brittle or broken.', keep: 'All new, from the deck up', link: { label: 'Tile roof replacement', href: NEW_TILE } },
    ],
  },
  areas: { label: 'Tile roof repair near you' },
};
