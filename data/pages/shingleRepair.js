// The Shingle Roof Repair page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"): components/shingle-repair/.
// The title, description, H1, intro, story and FAQs stay in data/services/shingle.js. Facts are the page's own and those of the articles "Curling vs.
// Cracked vs. Missing Shingles" and "Will a Roof Patch Match"; no prices, lifespans or response times.
const P = '/images/projects/partial-shingle-roof-replacement-los-angeles-90065/partial-shingle-los-angeles-90065-';
const JOB = '/projects/partial-shingle-roof-replacement-los-angeles-90065/';
const NEW_ROOF = '/residential-roofing/shingle-roofing/replacement/';

export const SHINGLE_REPAIR = {
  spotter: {
    label: 'Look up from the driveway',
    heading: 'What does the shingle look like?',
    text: 'Pick what you can see from the ground, then how much of the roof has it. Not sure? Zoom in with your phone. No ladder needed.',
    means: 'What it means',
    fix: 'How we fix it',
    kinds: [
      { id: 'missing', label: 'Missing', means: 'There’s a gap, and the layer underneath is out in the sun and rain. It isn’t built for that on its own. This is the most urgent one.', fix: 'New shingles go into the gap, soon, before the next rain.' },
      { id: 'creased', label: 'Lifted or creased', means: 'Wind got under it and folded it back. It may lie flat again, but a creased shingle is likely to tear off in the next strong gust.', fix: 'We replace the creased ones and seal down the ones that only came loose.' },
      { id: 'cracked', label: 'Cracked', means: 'A split lets water reach the nails and the layer below. One or two cracks are often from wind or a footstep.', fix: 'We swap out the split shingles. First we check that the ones around them can still be lifted without breaking.' },
      { id: 'curled', label: 'Curled', means: 'The edges turn up because the asphalt has dried out. Sun does it, and so does a hot attic below.', fix: 'On one slope, we look for the cause, including the attic vents, before we replace anything.' },
      { id: 'nail', label: 'A small bump', means: 'It may be a nail backing out of the wood. It pushes the shingle up and leaves water a path to follow.', fix: 'We remove or reset the nail, seal it, and replace the shingle if the nail came through.' },
      { id: 'bald', label: 'Bald patches', means: 'The colored grit has worn off, and the black asphalt under it is in direct sun.', fix: 'A small patch can be replaced. We look at the other slopes to see if it’s one spot or the whole roof.' },
    ],
    spreadLabel: 'How much of the roof?',
    spread: [
      { id: 'one', label: 'One spot', title: 'This leans toward a repair', text: 'One bad spot on a sound roof is a repair, not a reason to sell you a new roof.' },
      { id: 'few', label: 'A few spots', title: 'Often still a repair', text: 'It depends on the shingles in between. We check whether they’re sound enough to work around.' },
      { id: 'all', label: 'Every slope', title: 'Time to compare both', text: 'Wear on every slope usually means the shingles are near the end, and repairs won’t stay ahead of it for long.', link: { label: 'Shingle roof replacement', href: NEW_ROOF } },
    ],
    button: 'Have a roofer look at it',
  },
  overview: { image: `${P}08.webp`, alt: 'A low-profile vent, a valley and plumbing vents on new flashings on a brown shingle roof', caption: 'Pipes, vents and valleys: the usual ways in. Northeast Los Angeles.', link: { label: 'See this project', href: JOB }, check: 'What a roofer checks, working up from the leak:' },
  swap: {
    label: 'The repair itself',
    heading: 'How one shingle gets replaced',
    text: 'Each shingle is nailed down under the one above it. So a good repair starts one row higher than the damage.',
    steps: [
      { name: 'Lift', title: 'Lift the row above', text: 'We break the seal and raise the shingle above, carefully, so it doesn’t crack. That uncovers the nails holding the damaged one.' },
      { name: 'Remove', title: 'Take out the damaged one', text: 'The nails come out and the old shingle slides free. Now we can see the layer underneath, and we photograph anything wrong with it.' },
      { name: 'Nail', title: 'Slide the new one in', text: 'It lines up with its row and is nailed where the manufacturer says to nail it. Nails too high or too low are how shingles come loose.' },
      { name: 'Seal', title: 'Press down and seal by hand', text: 'The row above goes back down, and we seal the tabs by hand. Then you get the photo of the finished repair.' },
    ],
    note: 'Flashing gets the same care. If it failed, we reset or replace it. We don’t cover it with another layer of sealant.',
  },
  match: {
    label: 'The color question',
    heading: 'Will the new shingles match?',
    text: 'Rarely perfectly, at least at first. Your roof has faded in the sun and new shingles haven’t. Better to hear that from us now than notice it from the driveway.',
    ways: [
      { id: 'spare', title: 'Check the garage first', text: 'A leftover bundle from the original job is the best match you can get.' },
      { id: 'close', title: 'Get the closest color made today', text: 'We match the brand, style and color as closely as we can. Some colors have been discontinued.' },
      { id: 'slope', title: 'Redo the whole slope', text: 'On the front of the house, stopping at a ridge, hip or valley puts the color change where the eye expects a line. It costs more than a small patch.' },
    ],
    image: `${P}06.webp`,
    alt: 'A home from above: the new brown roof beside the older wing that carries the solar panels',
    caption: 'New shingles beside the older solar wing, in the closest match to its brown.',
    link: { label: 'See this project', href: JOB },
    more: { label: 'Will a roof patch match? The honest answer', href: '/blog/will-a-roof-patch-match/' },
  },
  wind: {
    label: 'After a windy night',
    heading: 'Five minutes, both feet on the ground',
    items: [
      { title: 'Walk the yard', text: 'Look for whole shingles, broken pieces or grit by the downspouts. Keep one: it shows us what’s on your roof.' },
      { title: 'Scan each slope', text: 'Look for gaps, tabs folded back and patches of a different color. Use your phone’s zoom.' },
      { title: 'Check the ceilings', text: 'Look upstairs and around the chimney for new stains, even small ones.' },
    ],
    stop: { title: 'Please don’t climb up', text: 'Loose shingles slide underfoot, and stepping on them breaks more. If water is coming in now, call us.', link: { label: 'Emergency roof repair', href: '/roof-repair/emergency/' } },
  },
  choose: {
    label: 'Which visit do you need?',
    heading: 'Tune-up, repair or new roof',
    options: [
      { title: 'Tune-up', when: 'Nothing leaks yet, but small things are starting: loose tabs, dried-out sealant.', what: 'One visit takes care of the whole list.', link: { label: 'Shingle roof tune-up', href: '/roof-maintenance-plans/#tune-up' } },
      { title: 'Repair', when: 'Something is leaking, broken or gone, and the rest of the roof is sound.', what: 'We fix what failed. You get a written price first and photos after.', link: { label: 'Free roof evaluation', href: '#roof-check' }, here: true },
      { title: 'New roof', when: 'Curling, cracks or bald patches on every slope.', what: 'We show you the photos, and you decide.', link: { label: 'Shingle roof replacement', href: NEW_ROOF } },
    ],
    more: 'Can’t tell which?',
    links: [
      { label: 'How we inspect shingle roofs', href: '/roof-inspection/#shingle-roofs' },
      { label: 'Curling, cracked and missing shingles compared', href: '/blog/curling-cracked-missing-shingles/' },
    ],
  },
  areas: { label: 'Where we work', heading: 'Shingle roof repair near you' },
};
