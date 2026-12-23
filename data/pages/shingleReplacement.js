// The Shingle Roof Replacement page's own sections (owner, December 24 2026: "layout and elements and components unique to this topic"):
// components/shingle-replacement/. The title, description, H1, intro, story, `about` and FAQs stay in data/services/shingle.js. Facts are the page's own and
// those of the articles on shingle colors, 3-tab vs. architectural and what's under your shingles; no prices or lifespans; the warranty always says to call
// for details. Color ids and names: data/roofColors.js (no brand or line name).
const HILL = '/images/projects/hillside-shingle-roof-replacement-los-angeles-90063/hillside-shingle-los-angeles-90063-';
const HILL_JOB = { label: 'See this project', href: '/projects/hillside-shingle-roof-replacement-los-angeles-90063/' };

export const SHINGLE_REPLACEMENT = {
  colors: {
    label: 'Start with your house',
    heading: 'What color are your walls?',
    text: 'The new roof has to live with them for years. Pick the closest match and see three colors that tend to work.',
    wallsLabel: 'My house is',
    // `roofs`: the article's three suggestions, best first
    walls: [
      { id: 'white', label: 'White or light gray', roofs: ['mystic-gray', 'midnight', 'sierra-grey'], why: 'A gray or dark roof gives a light house a crisp outline.' },
      { id: 'cream', label: 'Beige, tan or cream', roofs: ['amber', 'golden-meadow', 'prairie-wood'], why: 'Warm shingles pick up the warm tones in the walls.' },
      { id: 'brick', label: 'Brick', roofs: ['copper-trail', 'prairie-wood', 'rolling-stone'], why: 'Browns and warm grays sit comfortably with brick.' },
      { id: 'blue', label: 'Blue, green or gray', roofs: ['cliffside-gray', 'sierra-grey', 'mystic-gray'], why: 'Cool grays keep a cool-colored house calm.' },
      { id: 'wood', label: 'Wood or earth tones', roofs: ['prairie-wood', 'copper-trail', 'rolling-stone'], why: 'Earthy colors suit natural walls, Craftsman homes above all.' },
      { id: 'modern', label: 'Modern, dark trim', roofs: ['midnight', 'shasta-white', 'oyster-shell'], why: 'Clean lines can take a very dark roof or a very light one.' },
    ],
    roofsLabel: 'Try these first',
    note: 'All of these are cool roof colors, rated SRI 20 or higher, so they shed more heat than a standard dark shingle. Screens lie a little: we can bring real samples to hold against your walls.',
    all: { label: 'See all eleven on a real home', href: '/residential-roofing/shingle-roofing/#shingle-colors' },
    button: 'Bring samples to my house',
  },
  overview: {
    image: '/images/projects/shingle-roof-replacement-placentia-92870/shingle-placentia-92870-05.webp',
    alt: 'A single-family home in Placentia from above with a new gray shingle roof',
    caption: 'A finished shingle roof in Placentia.',
    link: { label: 'See this project', href: '/projects/shingle-roof-replacement-placentia-92870/' },
    signsTitle: 'Signs the whole roof is worn',
    signs: ['Bald patches on every slope', 'Edges curling up', 'Shingles that crack when lifted', 'Leaks in more than one place'],
    links: [
      { label: 'Just one bad spot? Repair it', href: '/residential-roofing/shingle-roofing/repair/' },
      { label: 'Small things? A tune-up', href: '/roof-maintenance-plans/#tune-up' },
      { label: 'Get it inspected first', href: '/roof-inspection/#shingle-roofs' },
    ],
  },
  hidden: {
    label: 'Before the shingles go on',
    heading: 'The part you’ll never see again',
    text: 'Once the new roof is on, the wood below is hidden for good. So we photograph it while it’s open. Here’s one hillside home in Los Angeles.',
    items: [
      { title: 'The bare wood', text: 'The old shingles, nails and paper come off. We look for soft or split spots and replace them. The lighter patches are new wood.', image: `${HILL}01.webp`, alt: 'A hillside home from straight above, its roof stripped to the wood with lighter new panels set in' },
      { title: 'The backup layer', text: 'Underlayment covers all of it. If water ever gets past a shingle, this is what stops it.', image: `${HILL}07.webp`, alt: 'New underlayment covering a roof slope before the shingles go on' },
      { title: 'The finished roof', text: 'New edges, flashing and gray shingles, from the same spot in the sky.', image: `${HILL}19.webp`, alt: 'The same hillside home from straight above with its new gray shingle roof' },
    ],
    allowance: 'What if the wood is bad? Your written scope already includes some deck repair. If we find more, you see the photos and the price before we replace it.',
    link: HILL_JOB,
  },
  attic: {
    label: 'Under the roof',
    heading: 'New shingles need a cool attic',
    text: 'Heat trapped below wears shingles out from underneath. Open and close the vents to see why we check both ends.',
    low: 'Vents low, at the eaves',
    high: 'Vents high, near the ridge',
    open: 'Open',
    closed: 'Blocked',
    // [low open][high open]
    states: [
      [{ title: 'Heat has nowhere to go', text: 'With both ends shut, the attic bakes and the shingles above it dry out faster.' }, { title: 'A way out, but no way in', text: 'The top vents can’t pull much out if no fresh air comes in below. Insulation pushed over the eaves is a common cause.' }],
      [{ title: 'A way in, but no way out', text: 'Cool air can enter, but the hot air sits at the top, right under the shingles.' }, { title: 'Now it breathes', text: 'Cool air comes in low, hot air leaves high. This balance is part of every shingle roof we build.' }],
    ],
    link: { label: 'More on attic ventilation', href: '/residential-roofing/attic-ventilation/' },
  },
  quote: {
    label: 'Got a quote already?',
    heading: 'Tick what your quote spells out',
    text: 'Any roofer’s quote, not just ours. A good one names every layer. Whatever’s left unticked is worth a question.',
    items: [
      { id: 'tearoff', name: 'Tear-off, down to the wood', ask: 'How many old layers come off?' },
      { id: 'deck', name: 'Deck repair', ask: 'How is bad wood priced, and will I see photos first?' },
      { id: 'under', name: 'Underlayment', ask: 'What kind of underlayment goes over the wood?' },
      { id: 'drip', name: 'Drip edge', ask: 'Is the metal along the edges new?' },
      { id: 'flash', name: 'Flashing', ask: 'Is the flashing new, or is the old metal reused?' },
      { id: 'vents', name: 'Attic vents', ask: 'Are the low and the high attic vents both checked?' },
      { id: 'shingle', name: 'The shingle and color, by name', ask: 'Which shingle, in which color?' },
      { id: 'permit', name: 'Permit and inspection', ask: 'Who pulls the permit, and who books the inspector?' },
      { id: 'warranty', name: 'Workmanship warranty', ask: 'What does the warranty on the work cover, in writing?' },
    ],
    askTitle: 'Questions to ask',
    done: 'That’s a complete quote. Now you can compare it fairly with another one.',
    of: 'of',
    named: 'spelled out',
    ours: 'Our *TotalShield* scope names all nine, with one written price. Finished roofs carry our 10-year workmanship warranty (call for details).',
    link: { label: 'What each layer does', href: '/blog/whats-under-your-shingles/' },
  },
  kinds: {
    label: 'Two kinds of shingle',
    heading: 'Flat or layered?',
    text: 'Most homeowners choosing a new roof today pick the layered kind.',
    list: [
      { id: 'tab', title: 'Three-tab', points: ['One flat layer, in neat even rows', 'Costs a little less', 'Fewer colors still being made'] },
      { id: 'arch', title: 'Architectural', points: ['Two or more layers, with shadow lines', 'Generally rated for stronger wind', 'The widest choice of colors'], pick: 'What we usually suggest' },
    ],
    links: [
      { label: 'The two compared', href: '/blog/architectural-vs-3-tab-shingles/' },
      { label: 'Building new or adding on?', href: '/residential-roofing/shingle-roofing/installation/' },
      { label: 'Pay monthly', href: '/roof-financing/' },
    ],
  },
  areas: { label: 'Shingle roof replacement near you' },
};
