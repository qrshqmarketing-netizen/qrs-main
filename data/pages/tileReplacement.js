// The Tile Roof Replacement page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"):
// components/tile-replacement/. The title, description, H1, intro, story and FAQs stay in data/services/tile.js. Facts are the page's own, those of the tile
// articles (weights per 100 sq ft: "Clay vs. Concrete" and "Shingle vs. Tile") and the Mid-Wilshire project page; no prices or lifespans; the warranty always
// says to call for details. The tile looks are general, not product names.
const MW = '/images/projects/tile-flat-roofing-in-mid-wilshire-90019/mid-wilshire-tile-flat-roof-';
const RELAY = '/residential-roofing/tile-roofing/lift-and-relay/';
const FRAME = 'We check the framing first. It may need reinforcing before any tile goes up.';

export const TILE_REPLACEMENT = {
  scale: {
    label: 'The heavy question',
    heading: 'Can your house carry a new tile roof?',
    text: 'Tile weighs far more than shingles, and not all tile weighs the same. Pick what’s up there now and what you want.',
    nowLabel: 'On my house now',
    nextLabel: 'What I’d like',
    now: 'Now',
    next: 'New',
    per: 'per 100 sq ft',
    // `lbs` per 100 sq ft; `mid` tips the scale; `tons` is the same range on a 2,000 sq ft roof
    roofs: [
      { id: 'shingle', label: 'Shingles', lbs: '200 to 350 lbs', mid: 275, tons: '2 to 3.5 tons' },
      { id: 'clay', label: 'Clay tile', lbs: '600 to 950 lbs', mid: 775, tons: '6 to 9.5 tons' },
      { id: 'concrete', label: 'Concrete tile', lbs: '820 to 1,100 lbs', mid: 960, tons: '8 to 11 tons' },
    ],
    whole: ['On a 2,000-square-foot roof, that’s about', 'of new roofing.'],
    // [now][next]
    verdicts: {
      shingle: { shingle: ['No change in load', 'Staying with shingles? That’s its own job, and a simpler one.'], clay: ['A big step up', `Your house was likely built for a lighter roof. ${FRAME}`], concrete: ['The biggest step up', `Your house was likely built for a lighter roof. ${FRAME}`] },
      clay: { shingle: ['A lighter roof', 'This takes weight off the house. You’d lose the tile look, so see both before you choose.'], clay: ['About the same', 'Your framing already carries clay tile. We still check the wood while the roof is open.'], concrete: ['Usually heavier', `Concrete tile generally weighs more than clay. ${FRAME}`] },
      concrete: { shingle: ['A lighter roof', 'This takes weight off the house. You’d lose the tile look, so see both before you choose.'], clay: ['Usually lighter', 'Clay generally weighs less than concrete, so this change is easier on the framing.'], concrete: ['About the same', 'Your framing already carries concrete tile. We still check the wood while the roof is open.'] },
    },
    toShingle: { label: 'Shingle roof replacement', href: '/residential-roofing/shingle-roofing/replacement/' },
    note: 'These are typical ranges. The exact weight depends on the tile you choose.',
    button: 'Have a roofer check my house',
  },
  overview: {
    image: '/images/tile-roof-replacement.webp',
    alt: 'A finished clay barrel tile roof on a home, seen from above',
    caption: 'A finished clay barrel tile roof.',
    signsTitle: 'Signs the tiles are past saving',
    signs: ['Cracks across the whole roof', 'Concrete tile gone soft or sandy', 'A patchwork of mismatched repairs', 'Worn underneath as well'],
    links: [
      { label: 'Only a few broken? Repair them', href: '/residential-roofing/tile-roofing/repair/' },
      { label: 'Get it inspected first', href: '/roof-inspection/#tile-roofs' },
    ],
  },
  keep: {
    label: 'Before you buy new tile',
    heading: 'Could your old tiles go back on?',
    text: 'If most of them are sound, they might. We’ll tell you, even though it’s the smaller job.',
    head: ['', 'Relay your tiles', 'Buy new tile'],
    rows: [
      ['The tiles', 'Yours come off, then go back on', 'All new, in the shape and color you pick'],
      ['What’s underneath', 'All new', 'All new'],
      ['How it looks', 'Same as today', 'Your choice'],
      ['Cost', 'Usually less', 'Usually more'],
      ['Best when', 'Most tiles are still sound', 'Most are cracked, brittle or patched'],
    ],
    links: [
      { label: 'Tile lift & relay', href: RELAY },
      { label: 'The two compared', href: '/blog/tile-lift-and-relay-vs-new-tile-roof/' },
    ],
  },
  studio: {
    label: 'The fun part',
    heading: 'Try on a new tile',
    text: 'Pick a material, a shape and a color, and see how it changes the roof.',
    materialLabel: 'Material',
    shapeLabel: 'Shape',
    colorLabel: 'Color',
    materials: [
      { id: 'clay', label: 'Clay', text: 'Fired in a kiln, so the color goes all the way through and holds. The traditional choice for Spanish-style homes. Usually costs more.' },
      { id: 'concrete', label: 'Concrete', text: 'Comes in many shapes and colors, and usually costs less. Heavier than clay, and the color can fade over time.' },
    ],
    shapes: [{ id: 'barrel', label: 'Barrel', only: 'clay' }, { id: 's', label: 'S tile' }, { id: 'flat', label: 'Flat' }],
    colors: [
      { id: 'terracotta', label: 'Terracotta', hex: '#c26a43' },
      { id: 'sand', label: 'Desert tan', hex: '#c9a579' },
      { id: 'brown', label: 'Weathered brown', hex: '#8a6049' },
      { id: 'charcoal', label: 'Charcoal', hex: '#565759', only: 'concrete' },
    ],
    note: 'These are general looks, not product names. We go over real options with you before anything goes into your written scope.',
    links: [
      { label: 'Clay vs. concrete', href: '/blog/clay-vs-concrete-tile-roof/' },
      { label: 'Concrete tile', href: '/residential-roofing/tile-roofing/concrete/' },
      { label: 'Slate tile', href: '/residential-roofing/tile-roofing/slate/' },
    ],
  },
  job: {
    label: 'On a real building',
    heading: 'New clay tile in Mid-Wilshire',
    text: 'This Spanish-style building needed new tile on its slopes. New underlayment went down before any tile did.',
    during: { image: `${MW}4.webp`, alt: 'Clay tiles stacked on a stripped lower roof in Mid-Wilshire while roofers work on the roof above', caption: 'During: tiles staged, slopes stripped' },
    after: { image: `${MW}10.webp`, alt: 'The finished clay tile roof in Mid-Wilshire from above, meeting a white flat roof', caption: 'After: new curved clay tile' },
    partsTitle: 'What goes on, from the wood up',
    parts: ['New underlayment over the whole deck', 'Wood strips to hold the tile, where the system needs them', 'New metal at walls, valleys and edges', 'The tile, then the ridges and hips'],
    link: { label: 'See the whole project', href: '/projects/tile-flat-roofing-in-mid-wilshire-90019/' },
  },
  ask: {
    label: 'Choosing a tile roofer',
    heading: 'Four questions to ask anyone, including us',
    items: [
      { q: 'Could my tiles be reused?', a: 'A good tile roofer brings this up before you do.' },
      { q: 'What goes on the wood before the tile?', a: 'New tile still lets some water past. The layer below is what stops it.' },
      { q: 'Who checks the framing?', a: 'It matters any time the new roof weighs more than the old one.' },
      { q: 'Is every layer named in writing?', a: 'The tile, the underlayment and the metal, not just “new tile roof.”' },
    ],
    warranty: 'Our finished roofs carry a 10-year workmanship warranty (call for details).',
    links: [
      { label: 'More questions for a tile roofer', href: '/blog/tile-roofing-specialist-los-angeles/' },
      { label: 'Check our license', href: '/credentials/' },
      { label: 'Get an online estimate', href: '/free-roof-estimate/' },
      { label: 'Pay monthly', href: '/roof-financing/' },
    ],
  },
  areas: { label: 'Where we work', heading: 'Tile roof replacement near you' },
};
