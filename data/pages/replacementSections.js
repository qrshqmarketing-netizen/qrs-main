// The Roof Replacement page's own sections (owner, December 23 2026): components/replacement/. Title, description, H1, intro, overview, the Southern
// California points and FAQs stay in ROOF_REPLACEMENT_HUB (data/services/serviceHubs.js). Every line restates the replacement pages or the replacement
// articles: no prices, no lifespans; 3 to 5 days is the only time given; the warranty always says to call for details.
const LAYER = {
  deck: { id: 'deck', name: 'Roof deck', text: 'The wood everything else is nailed to. Soft or damaged sections are photographed, then replaced as your scope says.' },
  under: { id: 'under', name: 'Underlayment', text: 'A water-resistant layer over the whole deck. It’s the backup if water gets past the surface.' },
  metal: { id: 'metal', name: 'Flashing and metal edges', text: 'New metal at the edges, walls, chimneys, vents and valleys. Most leaks start where these fail.' },
};
const tileMetal = { ...LAYER.metal, text: 'New flashings at walls, chimneys and vents, plus valley metal and eave closures.' };
const battens = { id: 'battens', name: 'Battens', text: 'Wood strips that hold the tiles, where the tile system calls for them.' };

export const REPLACEMENT_SECTIONS = {
  // The roof builder. Ids and lead wording: NEW_ROOFS in data/start.js. Layers run from the top down.
  builder: {
    label: 'Roof builder',
    heading: 'What goes into your new roof?',
    text: 'Pick a roof, then tap a layer. A new roof is built from the deck up.',
    wantLabel: 'The roof you want',
    nowLabel: 'What’s up there now?',
    now: [{ id: 'Shingle', label: 'Shingle' }, { id: 'Tile', label: 'Tile' }, { id: 'Flat', label: 'Flat' }, { id: 'Not sure', label: 'Not sure' }],
    roofs: [
      { id: 'shingle', label: 'Shingle', href: '/residential-roofing/shingle-roofing/replacement/', link: 'Shingle roof replacement', layers: [
        { id: 'shingle', name: 'Shingles and ridge caps', text: 'Laid course by course from the eaves up, each one lapping over the one below. You choose the color.' },
        LAYER.metal, LAYER.under, LAYER.deck,
      ] },
      { id: 'tile', label: 'New tile', href: '/residential-roofing/tile-roofing/replacement/', link: 'Tile roof replacement', layers: [
        { id: 'tile', name: 'Clay or concrete tile', text: 'Barrel, S or flat tile, in a color that suits your home.' },
        battens, tileMetal, LAYER.under, LAYER.deck,
      ] },
      { id: 'relay', label: 'Keep my tiles', href: '/residential-roofing/tile-roofing/lift-and-relay/', link: 'Tile lift & relay', layers: [
        { id: 'tile', name: 'Your own tiles', text: 'Lifted by hand, stacked, then set back in the same pattern. Broken ones get the closest match.' },
        { ...battens, text: 'Worn battens are replaced.' }, tileMetal,
        { ...LAYER.under, text: 'The layer that usually wears out first on a tile roof. It’s the reason for the job.' }, LAYER.deck,
      ] },
      { id: 'flat', label: 'Flat', href: '/residential-roofing/flat-roofing/replacement/', link: 'Flat roof replacement', layers: [
        { ...LAYER.metal, text: 'New flashing at parapet walls, curbs, vents and skylights.' },
        { id: 'cap', name: 'Cap sheet', text: 'The surface you see. Every lap is sealed.' },
        { id: 'base', name: 'Base sheet', text: 'The waterproof layer under the cap sheet.' },
        LAYER.deck,
      ] },
    ],
    // What a change of roof means, by [now][new]; anything else gets `same`
    notes: {
      same: 'The old roof comes off down to the deck first.',
      Shingle: { tile: 'Tile is far heavier than shingles. We check that the framing can carry it first.', relay: 'This one is for a roof that already has tile.', flat: 'Flat roofing is for low-slope sections, not a pitched roof.' },
      Tile: { shingle: 'Shingles are lighter than tile, so this change is usually simpler for the framing.', tile: 'If your tiles are still sound, keeping them usually costs less.', flat: 'Flat roofing is for low-slope sections, not a pitched roof.', relay: 'A good fit when the tiles are sound and the layer under them has worn out.' },
      Flat: { shingle: 'A low-slope roof needs a system built to drain, not shingles.', tile: 'A low-slope roof needs a system built to drain, not tile.', relay: 'This one is for a roof that already has tile.' },
    },
    button: 'Price my new roof',
  },

  overview: { image: '/images/shingle-roof-replacement-tear-off-crew-drone-view.webp', alt: 'A roofing crew tearing an old shingle roof off down to the deck, seen from above', caption: 'Tear-off day: the old roof comes off so the deck can be checked.', link: { label: 'What happens that day', href: '/blog/roof-replacement-day-hour-by-hour/' } },

  // Real jobs photographed from about the same spot (each project's `reveal`)
  compare: {
    label: 'Our own jobs',
    heading: 'The same roof, during and after',
    text: 'Drag the line across the photo.',
    during: 'During the job',
    after: 'Finished',
    // start: where the line sits at first, in %. before/after: [scale, right, down] that lines the roofs up (4:3 photos, measured in % of the photo's width); the drone wasn't at the same height both times
    projects: [
      { href: '/projects/hillside-shingle-roof-replacement-los-angeles-90063/', label: 'Shingle, Los Angeles', before: [1.06, -1.5, -2.8], after: [1, 0, 0] },
      { href: '/projects/flat-roof-replacement-huntington-beach-92649/', label: 'Flat, Huntington Beach', before: [1, 0, 0], after: [1.11, 2.3, 4.7] },
      { href: '/projects/shingle-roof-replacement-garden-grove-92840/', label: 'Shingle, Garden Grove', start: 82, before: [1.14, 6.3, -0.2], after: [1.11, 0, 5] },
    ],
  },

  options: {
    label: 'Your options',
    heading: 'Which roof fits your house?',
    items: [
      { title: 'Shingle', image: '/images/shingle-roof-grey-roofing-services-card.webp', fits: 'Craftsman and ranch homes', know: 'The lightest of the three on your framing.', href: '/residential-roofing/shingle-roofing/replacement/', link: 'Shingle roof replacement' },
      { title: 'New tile', image: '/images/tile-roof-replacement-drone-view.webp', fits: 'Spanish and Mediterranean homes', know: 'Heavy, so the framing has to be able to carry it.', href: '/residential-roofing/tile-roofing/replacement/', link: 'Tile roof replacement' },
      { title: 'Your tiles, relaid', image: '/images/tile-lift-and-relay-crew-stacking-tiles-drone-view.webp', fits: 'Sound tiles over worn underlayment', know: 'Keeps the look and usually costs less than new tile.', href: '/residential-roofing/tile-roofing/lift-and-relay/', link: 'Tile lift & relay' },
      { title: 'Flat', image: '/images/flat-roof-replacement-white-cap-sheet-tile-coping-drone-view.webp', fits: 'Low slopes, additions, patio covers', know: 'Planned around where the water drains.', href: '/residential-roofing/flat-roofing/replacement/', link: 'Flat roof replacement' },
    ],
    fits: 'Fits',
    know: 'Good to know',
    more: 'Also:',
    links: [{ label: 'Cool roofs', href: '/residential-roofing/cool-roofing/' }, { label: 'Shingle colors', href: '/residential-roofing/shingle-roofing/#shingle-colors' }, { label: 'Commercial buildings', href: '/commercial-roofing/replacement/' }, { label: 'A tile and flat roof we replaced', href: '/projects/tile-flat-roofing-in-mid-wilshire-90019/' }],
  },

  days: {
    label: 'The job',
    heading: 'Most home roofs take 3 to 5 days',
    text: 'Size, material, deck repairs and rain can change that. Here’s how it usually goes.',
    roof: 'On the roof',
    house: 'At your house',
    noise: 'Noise',
    steps: [
      { when: 'Before', noise: 0, noiseText: 'Quiet', roof: 'We pull the permit. Your scope names the material, the color and the price.', house: 'Move cars off the driveway. Take pictures off the walls and unlock the gates.' },
      { when: 'First day', noise: 3, noiseText: 'Loudest', roof: 'Tarps go down, the old roof comes off and the deck is checked. New underlayment covers it.', house: 'Keep pets and children away from the work. Plan calls around the noise.' },
      { when: 'Middle days', noise: 2, noiseText: 'Steady', roof: 'New flashing and vents, then the new roof, from the eaves up.', house: 'We clean up and sweep for nails every day.' },
      { when: 'Last day', noise: 1, noiseText: 'Quieter', roof: 'Ridges and details are finished and the inspection is booked.', house: 'We walk the roof with you, with photos, and go over the 10-year workmanship warranty (call for details).' },
    ],
    links: [{ label: 'Get your home ready', href: '/blog/prepare-for-a-roof-replacement/' }, { label: 'The first day, hour by hour', href: '/blog/roof-replacement-day-hour-by-hour/' }],
  },

  price: {
    label: 'What sets the price',
    heading: 'Six things move the number',
    text: 'You get one written price after a roofer has seen the roof, before any work.',
    less: 'Costs less',
    more: 'Costs more',
    rows: [
      ['Size', 'Smaller roof', 'Larger roof'],
      ['Slope', 'Gentle', 'Steep'],
      ['Height', 'One story', 'Two or more'],
      ['Material', 'Shingle', 'New tile'],
      ['Old layers', 'One to remove', 'Several to remove'],
      ['Deck', 'Sound wood', 'Sections to replace'],
    ],
    estimate: { label: 'Get an online estimate', href: '/free-roof-estimate/' },
    links: [{ label: 'Pay monthly', href: '/roof-financing/' }, { label: 'What a replacement includes', href: '/blog/roof-replacement-cost-los-angeles/' }],
  },

  near: { label: 'Finished roofs', heading: 'Roof replacement near you' },
  areas: { label: 'Where we work', heading: 'Your nearest QRS office' },
};
