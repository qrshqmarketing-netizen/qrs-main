// The Commercial Roofing page's own sections (/commercial-roofing/, components/commercial/; owner, December 23 2026: "layout and elements and components
// unique to this topic", after a competitor's inspection page and the GCR whole-home remodel page; patterns only, no text from them). Every fact is one our
// commercial pages or projects already state: no prices, timelines or lifespans, and the roof survey is never called free. The title, description, H1,
// intro, overview, highlights and FAQs stay in data/services/commercial.js (hub).
const COM = '/commercial-roofing';
const LA = '/images/projects/flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-';

export const COMMERCIAL_SECTIONS = {
  // Pick the building, then what can't stop; the choices go into the /start/ steps (BUILDINGS and KEEP_RUNNING in data/start.js hold the same ids)
  planner: {
    label: 'Building planner',
    heading: 'What kind of building do you run?',
    text: 'Pick yours to see where we look first and how we’d plan the work.',
    first: 'Where we look first',
    plan: 'How we plan it',
    keepLabel: 'What has to keep running?',
    button: 'Request my roof survey',
    buildings: [
      { id: 'office', label: 'Office', first: 'Flashing at the HVAC units, the drains and the parapet walls.', plan: 'Quiet hours, hoisting and noisy work are agreed with you, and tenants know what to expect.', link: 'Office building roofing', href: `${COM}/office-buildings/` },
      { id: 'retail', label: 'Retail store', first: 'Rooftop units, skylights and sign mounts over the sales floor.', plan: 'We work around store hours and deliveries, and stage materials away from customers.', link: 'Retail store roofing', href: `${COM}/retail/` },
      { id: 'center', label: 'Shopping center', first: 'Tenant units and connected sections, where water can travel from one store to the next.', plan: 'Work moves in phases by roof section, agreed with center management.', link: 'Shopping center roofing', href: `${COM}/malls/` },
      { id: 'warehouse', label: 'Warehouse', first: 'Low spots, drains and skylight curbs across the whole roof.', plan: 'We phase it around your docks, truck traffic and the inventory below each section.', link: 'Warehouse roofing', href: `${COM}/warehouses/` },
      { id: 'industrial', label: 'Industrial', first: 'Every stack, duct, curb and equipment support.', plan: 'We go over shift schedules, restricted areas and safe roof access before anyone goes up.', link: 'Industrial roofing', href: `${COM}/industrial/` },
      { id: 'church', label: 'Church', first: 'Tile and flashing on the sanctuary, drains over the hall.', plan: 'We schedule around services, weddings, memorials and weekday programs.', link: 'Church roofing', href: `${COM}/churches/` },
      { id: 'shop', label: 'Small shop', first: 'Old patches, exhaust fans, vents and skylights.', plan: 'Work days, parking and access are set ahead, so your bays and doors aren’t caught off guard.', link: 'Shop roofing', href: `${COM}/shops/` },
    ],
    keep: [
      { id: 'tenants', label: 'Tenants or staff' },
      { id: 'customers', label: 'Customers' },
      { id: 'deliveries', label: 'Deliveries' },
      { id: 'production', label: 'Production' },
      { id: 'events', label: 'Services or events' },
    ],
  },
  overview: { image: `${LA}04.webp`, alt: 'A commercial flat roof we replaced in Los Angeles: a white cap sheet with skylights and vents sealed into it', caption: 'New white cap sheet, Los Angeles 90029.', link: { label: 'See this commercial project', href: '/projects/flat-roof-replacement-los-angeles-90029/' } },
  phases: {
    label: 'Replacing the roof',
    heading: 'Your building stays open while we work',
    text: 'Usually, anyway. If a step needs an area cleared, you’ll know ahead of time. Step through a replacement to see it.',
    legend: { old: 'Old roof', open: 'Open to the deck', fresh: 'New roof', stage: 'Staging' },
    roof: 'On the roof',
    below: 'For the people below',
    steps: [
      { name: 'Plan', roof: 'A roofer surveys the whole roof. You approve a written scope, a price and a phasing plan.', below: 'Nothing changes yet. We agree on access, noise, staging and deliveries with your building contact.' },
      { name: 'First section', roof: 'One section comes off down to the deck. We photograph the deck and repair it where it needs it.', below: 'Entrances and walkways stay clear. Only the space under this section needs attention.' },
      { name: 'Section by section', roof: 'The new roof goes on with new flashing at the curbs, drains and edges before we open the next section.', below: 'Staging moves with the work. We clean up and sweep for nails every day.' },
      { name: 'Last section', roof: 'The final section is torn off and rebuilt the same way. Open areas get temporary cover when needed.', below: 'Doors, docks and parking keep working, as agreed at the start.' },
      { name: 'Closeout', roof: 'We walk the finished roof with your team and hand over the closeout photos.', below: 'You have the photos on file and the 10-year workmanship warranty (call for details).' },
    ],
    link: { label: 'Commercial roof replacement', href: `${COM}/replacement/` },
  },
  papers: {
    label: 'What you get on paper',
    heading: 'Three things you can forward',
    text: 'Owners, boards and tenants all ask what’s happening with the roof. You’ll have an answer to send them.',
    items: [
      { title: 'The survey', who: 'For the owner or the board', image: `${LA}09.webp`, text: 'Photos of each problem area with one next step for each: repair, monitor, maintain or replace.', link: 'Commercial roof inspection', href: `${COM}/inspection/` },
      { title: 'The scope', who: 'For approval', lines: ['Roof area and system', 'Flashing at curbs, walls and drains', 'Permit', 'Phases and access', 'Price'], text: 'Everything we’ll do and what it costs, in writing. Nothing starts until you approve it.', link: 'For property managers', href: `${COM}/property-managers/` },
      { title: 'The closeout photos', who: 'For your building file', image: `${LA}11.webp`, text: 'The finished roof, section by section, to keep with the building’s records.', link: 'Commercial roof maintenance', href: `${COM}/maintenance/` },
    ],
  },
  // "What's going on?" → the service that answers it. Every commercial service page is here.
  services: {
    label: 'Commercial roofing services',
    heading: 'Start with what’s going on',
    head: ['If this sounds like you', 'What you need'],
    rows: [
      { when: 'Water is showing up inside', text: 'We trace it back to where it gets in, which is rarely right above the stain.', link: 'Commercial roof repair', href: `${COM}/repair/` },
      { when: 'Nobody has looked at the roof in a while', text: 'A roofer walks and photographs every section, so you know where it stands.', link: 'Commercial roof inspection', href: `${COM}/inspection/` },
      { when: 'You want to catch the small things', text: 'Scheduled visits clear the drains, reseal the flashing and leave a photo report.', link: 'Commercial roof maintenance', href: `${COM}/maintenance/` },
      { when: 'Every rainy season brings a new leak', text: 'When repairs stop adding up, we plan a new roof in phases.', link: 'Commercial roof replacement', href: `${COM}/replacement/` },
      { when: 'It leaks around stacks, ducts or equipment', text: 'We rebuild the flashing and plan the work around production.', link: 'Industrial roof repair', href: `${COM}/industrial-roof-repair/` },
      { when: 'You look after more than one building', text: 'You get the same photo reports and written scopes for each roof.', link: 'Property management roofing', href: `${COM}/property-managers/` },
      { when: 'Your building is in Orange County', text: 'Strong sun inland and salt air on the coast wear a roof differently.', link: 'Commercial roofing in Orange County', href: `${COM}/orange-county/` },
      { when: 'It’s an HOA, apartment or condo building', text: 'We phase the work by building and report to the board or manager.', link: 'HOA & multi-family roofing', href: '/residential-roofing/hoa-multi-family/' },
    ],
  },
  bids: {
    label: 'Before you sign',
    heading: 'Compare bids line by line, not by the total',
    text: 'Put every bid next to this list. If a line is missing, ask about it before you compare prices.',
    sheet: 'Bid checklist',
    ours: 'QRS',
    other: 'Other bid',
    lines: ['The same roof area', 'Whether the old roof comes off', 'The roof system and its manufacturer', 'Flashing at curbs, walls and drains', 'Permits', 'Protection for the building and tenants', 'Cleanup', 'Warranty'],
    note: 'Our written scope covers every line, after a roofer-led survey.',
    link: { label: 'Check our license and credentials', href: '/credentials/' },
  },
  partner: {
    label: 'For contractors and builders',
    heading: 'Need a roofing partner on your project?',
    text: 'We work with contractors, builders and property management clients: roofer-led assessments, written scopes and photo-documented work on every job we do with you.',
    link: { label: 'Partner with us', href: '/contractors/' },
    image: '/images/commercial-low-slope-roof-install-crew-drone-view.webp',
    alt: 'A crew installing a low-slope commercial roof',
  },
  areas: { label: 'Where we work', heading: 'Commercial roofers near you' },
};
