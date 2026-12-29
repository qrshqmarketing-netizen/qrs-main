// The Torch Down page's own sections (owner, December 29 2026: 3D scenes in place of the pictures): components/torch/. The title, description, H1, intro, story
// (AI files) and FAQs stay in data/services/flat.js, and every fact here is theirs or the torch-down article's; no prices or lifespans.
export const TORCH_DOWN = {
  // In the order of the scene, components/roof3d/torchjob.js
  job: {
    label: 'How we install it',
    text: 'A torch-down roof is only as good as the wood under it and the edges around it. That’s where most of our work goes.',
    parts: [
      { title: 'Down to the deck', against: 'Tear-off', text: 'The old roof comes off so we can check the wood. Soft or damaged boards are photographed and replaced. We don’t torch a new roof over an old one.', href: '/residential-roofing/flat-roofing/replacement/', link: 'Flat roof replacement' },
      { title: 'Base sheet first', against: 'Layer 1', text: 'It’s fastened or bonded to the deck, and it gives the cap sheet something sound to fuse to.' },
      { title: 'Cap sheet, fused with heat', against: 'Layer 2', text: 'Each roll is warmed until its underside softens, then laid over the last one. The overlaps melt together into one waterproof surface.' },
      { title: 'Every edge sealed', against: 'Details', text: 'Walls, curbs, pipes and drains are flashed with matching membrane. Then we check that water runs to the drains and scuppers.' },
    ],
  },
  // In the order of torchspots.js
  spots: {
    label: 'Fire safety',
    heading: 'Flame, or __no flame?__',
    text: 'Torch-down uses an open flame, so our roofers choose the method spot by spot. Your written scope names the system before work starts.',
    items: [
      { id: 'open', title: 'Open roof', how: 'Torch', text: 'Away from anything that can burn, heat fuses each roll to the layer below and melts the overlaps together.' },
      { id: 'wood', title: 'Beside wood siding', how: 'No flame', text: 'Next to anything that can burn, we use a self-adhered SBS sheet. The film peels off the back and the sheet is pressed down.' },
      { id: 'tight', title: 'Tight corners', how: 'No flame', text: 'Around pipes and in small details, self-adhered pieces go where a flame shouldn’t.' },
    ],
    button: 'Have my flat roof checked',
  },
  // In the order of torchcap.js
  cap: {
    label: 'The top layer',
    heading: 'White, or __darker?__',
    text: 'Mineral granules on the cap sheet shield the asphalt from the sun. The color decides how much heat stays on the roof.',
    sides: [
      { title: 'White cap sheet', text: 'Reflects more of the sun’s heat, so less of it reaches the rooms below.' },
      { title: 'Darker cap sheet', text: 'Takes in more of the sun, and the roof runs hotter.' },
    ],
    more: 'Some roofs need a reflective surface under the energy code. See [cool roofing](/residential-roofing/cool-roofing/) for when that applies.',
    drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
  },
};
