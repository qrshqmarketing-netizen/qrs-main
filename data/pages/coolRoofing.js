// The Cool Roofing page's own sections (owner, December 29 2026: 3D scenes in place of the pictures): components/cool/. The title, description, H1, intro, story
// (AI files) and FAQs stay in COOL_ROOFING (data/services/specialty.js); every fact here is theirs, the cool roof article's or data/roofColors.js. No savings
// figures, no prices, no lifespans, and no coatings (QRS doesn't apply them).
export const COOL_PAGE = {
  // In the order of the scene, components/roof3d/coolhow.js
  how: {
    label: 'How it works',
    heading: 'Less heat in, __more heat out__',
    text: 'On a sunny day a dark roof can run far hotter than the air. A cool roof stays much closer to it.',
    parts: [
      { title: 'Sunlight bounces off', against: 'Reflects', text: 'More of the sun’s energy leaves the surface again instead of soaking into the roof. This is called solar reflectance.' },
      { title: 'Heat is given back', against: 'Releases', text: 'The roof lets go of the heat it did take in more easily. This is called thermal emittance.' },
      { title: 'The attic breathes', against: 'Vents', text: 'Heat that still gets in needs a way out: air comes in low at the eaves and leaves at the ridge. We plan the vents with the roof.', href: '/residential-roofing/attic-ventilation/', link: 'Attic ventilation' },
    ],
  },
  // components/roof3d/coolgrain.js; the colors are data/roofColors.js
  colors: {
    label: 'Cool roof shingles',
    heading: 'A cool roof doesn’t have to be __white__',
    text: 'The cooling comes from reflective granules, not only from the color. That’s why a warm brown or a dark gray can be a cool roof too.',
    sri: 'All eleven are rated SRI 20 or higher. The Solar Reflectance Index measures how well a roof sheds the sun’s heat.',
    more: 'See each one [on a whole home](/residential-roofing/shingle-roofing/#shingle-colors), or read how a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) works.',
    note: 'Colors on screen are approximate. Check a physical sample before you decide.',
  },
  // In the order of coolpermit.js
  permit: {
    label: 'The rules',
    heading: 'Will your permit __ask for one?__',
    text: 'California’s energy code (Title 24) and the City of Los Angeles call for a cool roof on some jobs. We pull the permit and write the product into your scope.',
    items: [
      { title: 'New shingle roof', tag: 'Often, in the City of LA', text: 'When more than half of a home’s roof is replaced, the city asks for a product rated by the Cool Roof Rating Council.' },
      { title: 'New flat roof', tag: 'Often, in the City of LA', text: 'The same rule applies. A white cap sheet on a [torch-down roof](/residential-roofing/flat-roofing/torch-down/) is the usual answer, as on our [Brentwood](/projects/white-flat-roof-los-angeles-90049/) and [Hollywood Hills West](/projects/flat-roof-replacement-hollywood-hills-west-90046/) jobs.' },
      { title: 'Same tiles, set back', tag: 'No, in the City of LA', off: true, text: 'A [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) puts your own tiles back over new underlayment, and the city lists it with no cool roof requirement.' },
    ],
    after: 'Other cities follow Title 24, which depends on the building, the roof slope and the climate zone.',
    drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
  },
};
