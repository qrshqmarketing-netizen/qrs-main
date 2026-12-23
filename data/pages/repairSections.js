// The Roof Repair page's own sections (owner, December 23 2026): components/repair/. Title, description, H1, intro, overview and FAQs stay in
// ROOF_REPAIR_HUB (data/services/serviceHubs.js). Every line restates the repair pages, the emergency page or the leak articles: no prices,
// response times or lifespans, and no ceiling, mold, plumbing or air conditioning work (those go to another trade).
const BLOG = '/images/blog/';

export const REPAIR_SECTIONS = {
  // The leak tracer. Ids and lead wording: LEAK_SPOTS and LEAK_TIMES in data/start.js
  tracer: {
    label: 'Leak tracer',
    heading: 'Where is the water showing up?',
    text: 'Pick the spot you see inside. We’ll show you where on the roof a leak like that often starts.',
    from: 'Where it often starts',
    check: 'What a roofer checks',
    spots: [
      { id: 'middle', label: 'Middle of a ceiling', from: 'Higher up the slope, at a vent pipe, a lifted shingle or a cracked tile. The water runs down before it drips.', check: 'Everything that comes through the roof above the stain.', link: 'How to read a ceiling stain', href: '/blog/how-to-read-a-ceiling-stain/' },
      { id: 'chimney', label: 'Beside the chimney', from: 'The flashing around the chimney, often on the uphill side you can’t see from the street.', check: 'Base, step and counter-flashing, and any old sealant.', link: 'Roof flashing repair', href: '/roof-repair/flashing/' },
      { id: 'skylight', label: 'By a skylight', from: 'The flashing around the frame. Water beads on the inside of the glass can be condensation instead.', check: 'The flashing on all four sides, then the skylight itself.', link: 'Leaking skylight: reseal or replace?', href: '/blog/leaking-skylight-reseal-or-replace/' },
      { id: 'light', label: 'At a light or fan', from: 'Somewhere else. Water follows the wiring to the opening. Switch off that circuit if you can reach the panel safely.', check: 'The roof upslope of the fixture, never just above it.', link: 'What to do in the first hour', href: '/blog/first-hour-active-roof-leak/' },
      { id: 'wall', label: 'Down a wall', from: 'The joint where a lower roof meets the wall. Step flashing there can slip, rust or be missing.', check: 'The wall flashing, piece by piece, and the roof edge.', link: 'Roof flashing repair', href: '/roof-repair/flashing/' },
      { id: 'flat', label: 'Under a flat section', from: 'An open seam, a parapet wall or a clogged drain. Water can travel under the membrane first.', check: 'The whole area around the leak: seams, walls and drains.', link: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/' },
    ],
    whenLabel: 'When do you notice it?',
    times: [
      { id: 'rain', label: 'Any rain', text: 'That points to the roof, a window or the stucco.' },
      { id: 'storm', label: 'Only hard or windy rain', text: 'That often points to a flashing, a valley or a pipe boot.' },
      { id: 'dry', label: 'Dry days too', text: 'That points to plumbing or an air conditioner. Check those first.' },
    ],
    button: 'Have a roofer trace it',
  },

  overview: { image: '/images/roofscan-360-roofer-tablet-chimney-flashing-v2.webp', alt: 'A roofer in a hard hat with a tablet pointing at worn flashing beside a chimney', caption: 'Most leaks start at a joint like this one.', link: { label: 'How to find a roof leak', href: '/blog/how-to-find-a-roof-leak/' } },

  urgency: {
    label: 'How urgent is it?',
    heading: 'Call now, book a visit or check something else',
    now: {
      title: 'Call now',
      signs: ['Water is coming in', 'A ceiling is sagging or bulging', 'Shingles, tiles or flashing are loose enough to blow off'],
      todo: 'Stay off the roof and out from under the sag. Put a bucket under the drip and take photos. If a tree came through or a power line is down, call 911 first.',
      note: 'We take emergency calls after hours and on weekends.',
      link: { label: 'Emergency roof repair', href: '/roof-repair/emergency/' },
    },
    others: [
      { title: 'Book a visit', signs: ['A stain that grows when it rains', 'A few cracked tiles or missing shingles', 'Water that stays on a flat roof', 'A repair that didn’t hold'], text: 'Small openings tend to grow with each storm. Fixing it early usually keeps the repair small.', link: { label: 'Free Estimate', href: '#roof-check' } },
      { title: 'It may not be the roof', signs: ['A stain that grows on dry days', 'Damp spots under a bathroom', 'Water near the air conditioner'], text: 'Have a plumber or an HVAC technician look first. If they rule it out, call us.', link: { label: 'Roof leak, condensation or plumbing?', href: '/blog/how-to-read-a-ceiling-stain/' } },
    ],
  },

  menu: {
    label: 'What we repair',
    heading: 'What broke, and how we fix it',
    text: 'Find your roof. New pieces are the closest match we can get.',
    problem: 'What broke',
    fix: 'How we fix it',
    roofs: [
      { title: 'Shingle', href: '/residential-roofing/shingle-roofing/repair/', link: 'Shingle roof repair', rows: [
        ['Cracked pipe boot', 'A new boot, sealed under the shingles above'],
        ['Lifted or missing shingles', 'New shingles, nailed and hand-sealed'],
        ['Nail pops', 'Fasteners reset and the shingle sealed'],
        ['Failed flashing', 'Reset or replaced, not covered with sealant'],
      ] },
      { title: 'Tile', href: '/residential-roofing/tile-roofing/repair/', link: 'Tile roof repair', rows: [
        ['Cracked or broken tiles', 'Swapped for the closest color and profile'],
        ['Slipped tiles', 'Set back in the original pattern'],
        ['Loose ridge mortar', 'Renewed where it’s needed'],
        ['Worn underlayment', 'Roof-wide wear calls for a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/)'],
      ] },
      { title: 'Flat', href: '/residential-roofing/flat-roofing/repair/', link: 'Flat roof repair', rows: [
        ['Open seams', 'Resealed with material that suits your roof'],
        ['Cracked blisters', 'Cut out and patched'],
        ['Failed wall flashing', 'Rebuilt at the parapet or curb'],
        ['Clogged drains', 'Cleared, so water isn’t left on the repair'],
      ] },
    ],
    more: 'Something else?',
    links: [
      { label: 'Storm damage', href: '/roof-repair/storm-damage/' },
      { label: 'Fire damage', href: '/roof-repair/fire-damage/' },
      { label: 'Flashing', href: '/roof-repair/flashing/' },
      { label: 'Commercial roofs', href: '/commercial-roofing/repair/' },
    ],
  },

  lasts: {
    label: 'Patch or repair',
    heading: 'Sealant hides a leak. Flashing stops it.',
    text: 'Both of these are the side of a chimney. Ask any roofer which one you’re paying for.',
    items: [
      { tag: 'Covered over', image: `${BLOG}failing-chimney-flashing-cracked-sealant.webp`, alt: 'Dried, cracked sealant pulling away along old chimney flashing', points: ['Goes on top of the problem', 'Dries out and cracks in the sun', 'The water finds the gap again'] },
      { tag: 'Rebuilt', good: true, image: `${BLOG}failing-chimney-flashing-new-step-flashing.webp`, alt: 'New step flashing woven in with the shingles up the side of a chimney', points: ['The old, bent or rusted metal comes out', 'New pieces overlap, so water runs over them', 'You see photos before and after'] },
    ],
    link: { label: 'Roof flashing repair', href: '/roof-repair/flashing/' },
  },

  test: {
    label: 'Repair or replace?',
    heading: 'Three questions settle most roofs',
    text: 'Answer what you can. A roofer checks the rest from the roof.',
    questions: [
      { q: 'Where is the damage?', a: ['In one spot', 'All over the roof'] },
      { q: 'What’s underneath?', a: ['Sound, or I don’t know', 'Soft or stained in many places'] },
      { q: 'How many repairs so far?', a: ['None, or one', 'Again and again'] },
    ],
    waiting: { title: 'Pick your answers', text: 'We’ll tell you which way it leans.' },
    results: [
      { title: 'This leans toward a repair', text: 'When a repair will fix it, that’s what we recommend, even on an older roof.', link: { label: 'Free Estimate', href: '#roof-check' } },
      { title: 'This is a close call', text: 'Ask us for both in writing: what the repair fixes, what it leaves and what a new roof covers. We’ll say which one we’d choose.', link: { label: 'The 3-question test, explained', href: '/blog/repair-or-replace-roof-3-question-test/' } },
      { title: 'This leans toward a new roof', text: 'More patching may only put off the bigger job. We’ll show you the photos, so you decide on what’s there.', link: { label: 'Roof replacement', href: '/roof-replacement/' } },
    ],
  },

  areas: { label: 'Where we work', heading: 'Roof repair near you' },
};
