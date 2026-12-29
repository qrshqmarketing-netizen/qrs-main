// The Commercial Roof Replacement page's own sections (owner, December 29 2026: 3D scenes in place of the pictures): components/creplace/. The title, description,
// H1, intro, story and about (AI files) and FAQs stay in data/services/commercialServices.js, and every fact here is theirs. The survey is never called free; no
// prices, lifespans or schedules in days.
export const COMMERCIAL_REPLACEMENT = {
  // In the order of the scene, components/roof3d/crjob.js
  job: {
    label: 'How we replace it',
    text: 'The scope, the price and the phasing plan are in writing before work starts.',
    parts: [
      { title: 'We survey the whole roof', against: 'Photos', text: 'A roofer walks it and photographs it area by area: seams, old patches, soft spots, drains, curbs and parapet walls.' },
      { title: 'We match the system', against: 'Plan', text: 'Drainage, rooftop equipment and foot traffic decide it. We install modified bitumen and other [low-slope systems](/residential-roofing/flat-roofing/), and your scope says which and why.' },
      { title: 'We go section by section', against: 'Build', text: 'One section comes down to the deck, gets photographed, and gets its new roof with new flashings at curbs, drains and edges. Then we move to the next.' },
      { title: 'We hand it over', against: 'Closeout', text: 'Nail sweeps clear the walkways and parking. We walk the roof with your team, give you closeout photos and go over the 10-year workmanship warranty (call for details).', href: '/commercial-roofing/maintenance/', link: 'Keeping the new roof in shape' },
    ],
  },
  // In the order of crverdict.js
  verdict: {
    label: 'What the survey tells you',
    heading: 'Now, next year, or __can it wait?__',
    text: 'The color shows the roof’s condition, from blue for sound to red for failed.',
    items: [
      { id: 'wait', title: 'It can wait', text: 'One problem on a roof that is otherwise sound, like a leak at a curb or a drain. Repair it.', href: '/commercial-roofing/repair/', link: 'Commercial roof repair' },
      { id: 'budget', title: 'Next year’s budget', text: 'Wear is spreading across part of the roof. You have photos to plan with, and phases can be spread across budget cycles.' },
      { id: 'due', title: 'It’s due now', text: 'Leaks show up in new places each season, seams are opening, and it’s soft underfoot. More patches won’t add up.' },
    ],
    button: 'Request a Roof Survey',
  },
  // In the order of craround.js; `keep` is KEEP_RUNNING in data/start.js
  around: {
    label: 'While we work',
    heading: 'What has to __keep running?__',
    text: 'Your building stays open. Staging, hoisting and debris removal are planned around you before the first section starts.',
    items: [
      { title: 'Your front doors', keep: 'customers', text: 'Staging goes away from the entrance, and the paths your customers use stay clear.' },
      { title: 'Your deliveries', keep: 'deliveries', text: 'Hoisting waits while a truck is at the dock. Delivery times are settled with you in advance. See [warehouse roofing](/commercial-roofing/warehouses/) for long, flat roofs.' },
      { title: 'Your tenants', keep: 'tenants', text: 'You get dates for each phase to pass on, and only one section is open at a time. If rain is forecast, that section is covered when needed.' },
    ],
    button: 'Plan it around my building',
    drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
  },
};
