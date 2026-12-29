// The Tile Lift & Relay page's own sections (owner, December 29 2026: 3D scenes in place of the pictures): components/tile-relay/. The title, description, H1,
// intro, story (AI files) and FAQs stay in data/services/tile.js, and every fact here is theirs; no prices or lifespans; the warranty says to call for details.
export const TILE_RELAY = {
  // The order is the scene's: components/roof3d/relaychoice.js
  choice: {
    label: 'Which one do you need?',
    text: 'Years of heat dry out the underlayment and crack it, and then rain reaches the wood. What you need depends on which layer has worn out.',
    parts: [
      { title: 'A few tiles are cracked', against: 'Repair', text: 'The layer underneath is still in good shape. We swap the broken tiles for the closest match and leave the rest alone.', href: '/residential-roofing/tile-roofing/repair/', link: 'Tile roof repair' },
      { title: 'Tiles are sound, but it leaks', against: 'Lift & relay', text: 'You can’t see a broken tile, yet stains show up after heavy rain. The tiles are fine. The underlayment is what needs replacing.', href: '#run-the-job', link: 'See how it’s done' },
      { title: 'The tiles are failing too', against: 'New roof', text: 'Relaying worn tiles only puts worn material back on your house. New tile over new layers makes more sense.', href: '/residential-roofing/tile-roofing/replacement/', link: 'Tile roof replacement' },
    ],
  },
  // `at` is where each step ends on the slider, 0 to 1; the scene (relayjob.js) is timed to these four
  job: {
    label: 'The whole job',
    heading: 'Run a lift & relay __yourself__',
    text: 'Drag the slider, or pick a step, and watch one home go from the first look to the last ridge tile.',
    slider: 'Move through the job',
    steps: [
      { title: 'We look first', at: 0.13, text: 'A roofer photographs the tiles, valleys and flashing, and the underlayment wherever it shows. You get a written scope and price before any work.' },
      { title: 'Tiles off by hand', at: 0.42, text: 'Tile is heavy and cracks if it’s mishandled. Sound tiles are stacked to go back. Broken ones are set aside, and matches are planned from the start.' },
      { title: 'New layer underneath', at: 0.71, text: 'With the wood deck open, we check it. Then new underlayment goes on, and worn wood strips, valleys and flashing are renewed.' },
      { title: 'The same tiles go back', at: 1, text: 'Back in their original pattern, with ridge tiles and bird stops in place. We finish with a walkthrough, photos and our 10-year workmanship warranty (call for details).' },
    ],
    button: 'Have my tiles checked',
  },
  match: {
    label: 'If a few tiles break',
    heading: 'The street side keeps your __originals__',
    text: 'Some older tiles break, even with careful hands. Where a new match isn’t exact, it can go on a slope fewer people see, so your original tiles stay out front.',
    sides: [
      { id: 'street', label: 'From the street', text: 'Sound original tiles move here to fill the gaps.' },
      { id: 'back', label: 'From the back yard', text: 'The closest matches we can find go here instead.' },
    ],
    drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
  },
};
