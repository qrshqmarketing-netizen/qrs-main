// The Residential Roofing page's own sections (/residential-roofing/, components/residential/; owner, December 23 2026: "layout and elements and
// components unique to this topic", after a competitor's inspection page and the GCR whole-home remodel page; patterns only, no text from them).
// Every fact is one our service pages or articles already state: no prices, lifespans or response times. The title, description, H1, intro,
// overview, service list and FAQs stay in data/pages/residential.js (the Spanish page uses them too).
const RES = '/residential-roofing';

export const RESIDENTIAL_SECTIONS = {
  // The roof plan the visitor marks up; the choices go into the /start/ steps (ROOF_PARTS in data/start.js holds the same ids)
  planner: {
    label: 'Roof planner',
    heading: 'Which roofs does your home have?',
    text: 'Many homes here have more than one. Tap each one you have and we’ll add the list to your free estimate request.',
    hint: 'Tap a roof on the plan to see what we check first.',
    materialLabel: 'What’s on the main roof?',
    materials: [
      { id: 'Shingle', label: 'Shingle', text: 'We check the granules and the seals on the shingles, then the flashing at every wall, vent and chimney.' },
      { id: 'Tile', label: 'Tile', text: 'We look for cracked and slipped tiles, then at the underlayment and valleys beneath them, which usually wear out first.' },
      { id: 'Not sure', label: 'Not sure', text: 'That’s fine. We’ll identify it when we look, then check the surface, the flashing and the vents.' },
    ],
    parts: {
      main: { label: 'Main roof' },
      flat: { label: 'Flat section', text: 'We look for low spots and standing water first, then the laps, the drain and the parapet walls around it.' },
      patio: { label: 'Patio cover', text: 'We start where the cover meets the house wall. That joint needs flashing of its own.' },
      garage: { label: 'Garage', text: 'A garage can have a different roof than the house, so we check it on its own instead of assuming it matches.' },
      adu: { label: 'ADU', text: 'An ADU has a roof system of its own, so we check its edges, vents and flashing separately.' },
    },
    button: 'Plan my free roof evaluation',
  },
  overview: {
    image: '/images/projects/shingle-flat-roof-replacement-encino/shingle-flat-encino-02.webp',
    alt: 'A home we re-roofed in Encino: shingles on the main house, white flat roofs on the rear addition and the patio cover',
    caption: 'One home, two kinds of roof.',
    link: { label: 'See this Encino project', href: '/projects/shingle-flat-roof-replacement-encino/' },
  },
  types: {
    label: 'Roofing by roof type',
    heading: 'Shingle, tile and flat roofs wear out differently',
    text: 'So we check each one differently. The gold line marks the part that usually wears first.',
    pick: 'Pick a line to see it on all three roofs.',
    columns: [
      { id: 'shingle', title: 'Shingle', href: `${RES}/shingle-roofing/`, link: 'Shingle roofing' },
      { id: 'tile', title: 'Tile', href: `${RES}/tile-roofing/`, link: 'Tile roofing' },
      { id: 'flat', title: 'Flat', href: `${RES}/flat-roofing/`, link: 'Flat roofing' },
    ],
    rows: [
      { name: 'What it is', cells: ['Overlapping asphalt shingles with a granule surface.', 'Clay, concrete or slate tiles over a hidden underlayment.', 'A sealed membrane with a gentle slope to a drain, scupper or gutter.'] },
      { name: 'What wears first', cells: ['The granules and seals. Sun bakes the asphalt and wind pries at loose tabs.', 'The underlayment. It usually wears out well before the tiles do.', 'The laps and flashing, and any low spot where water sits.'] },
      { name: 'A common repair', cells: ['[Damaged shingles replaced and flashing rebuilt](/residential-roofing/shingle-roofing/repair/)', '[Broken tiles swapped for the closest match](/residential-roofing/tile-roofing/repair/)', '[Open laps and failed flashing repaired at the source](/residential-roofing/flat-roofing/repair/)'] },
      { name: 'The bigger job', cells: ['A [full tear-off and replacement](/residential-roofing/shingle-roofing/replacement/), built from the deck up.', 'A [lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) if the tiles are sound, a [new tile roof](/residential-roofing/tile-roofing/replacement/) if they aren’t.', 'A [tear-off and replacement](/residential-roofing/flat-roofing/replacement/) with the drainage corrected.'] },
    ],
    more: 'Also for homes:',
    links: [
      { label: 'Cool roofing', href: `${RES}/cool-roofing/` },
      { label: 'Attic ventilation', href: `${RES}/attic-ventilation/` },
      { label: 'HOA & multi-family', href: `${RES}/hoa-multi-family/` },
    ],
  },
  // General guidance from our own articles, each linked
  signs: {
    label: 'Check it yourself',
    heading: 'Four places to look before you call',
    text: 'You can learn a lot without a ladder. Please stay off the roof.',
    items: [
      { title: 'From the street', text: 'A ridge that sags, or shingles and tiles that are lifted, slipped or missing.', link: 'The 60-second ground check', href: '/blog/how-to-check-your-roof-from-the-ground/' },
      { title: 'At the downspouts', text: 'Dark, sandy granules or chips of tile washed down from the roof.', link: 'What granules in the gutter mean', href: '/blog/shingle-granules-in-gutter/' },
      { title: 'On your ceilings', text: 'A new stain, or an old one that grows after it rains.', link: 'How to read a ceiling stain', href: '/blog/how-to-read-a-ceiling-stain/' },
      { title: 'In the attic', text: 'Damp wood, wet insulation or daylight where there shouldn’t be any. Look from the hatch.', link: 'How to trace a leak in the attic', href: '/blog/how-to-trace-a-roof-leak-in-the-attic/' },
    ],
  },
  answers: {
    label: 'Your free roof evaluation',
    heading: 'It ends with one of four answers',
    text: 'A roofer looks at every roof on the property, takes photos and tells you in plain English which of these you need. If it’s work, you get a written scope and price before anything starts.',
    sheet: 'Roof evaluation',
    drawn: 'The 3D scenes on this page are illustrations, not photos of our jobs. The project photos are.',
    items: [
      { title: 'Repair', text: 'One area has failed and the rest is sound. We fix it at the source.', link: 'Roof repair', href: '/roof-repair/' },
      { title: 'Monitor', text: 'There’s some wear, but nothing to fix yet. Keep the photos to compare next time.', link: 'Roof inspection', href: '/roof-inspection/' },
      { title: 'Maintain', text: 'Debris, tired sealant or a few loose pieces. A tune-up or a care plan handles it.', link: 'Maintenance plans', href: '/roof-maintenance-plans/' },
      { title: 'Replace', text: 'The wear is spread across the roof, or the wood deck has gone soft.', link: 'Roof replacement', href: '/roof-replacement/' },
    ],
  },
  services: {
    label: 'Every service, by roof',
    columns: ['Shingle', 'Tile', 'Flat'],
  },
  choose: {
    label: 'Before you hire',
    heading: 'How to compare residential roofing companies',
    text: 'Ask every company these five questions. Here’s how we answer them.',
    rows: [
      { q: 'Are you licensed?', a: 'Yes. Look us up with the California contractors board: CSLB #{license}. We’ve been licensed since {since}, and we’re bonded and insured. See our [credentials](/credentials/).' },
      { q: 'Who looks at my roof?', a: 'A roofer, not a salesperson. You see the photos and hear what they mean.' },
      { q: 'When do I get a price?', a: 'After we’ve looked at the roof and before any work starts, in writing, with what’s included.' },
      { q: 'Who pulls the permit?', a: 'We do, when the job needs one, and we book the inspection.' },
      { q: 'What happens when you finish?', a: 'We clean up, sweep for nails with a magnet and walk the job with you. New roofs carry our 10-year workmanship warranty (call for details).' },
    ],
  },
  areas: { label: 'Where we work', heading: 'Residential roofers near you' },
};
