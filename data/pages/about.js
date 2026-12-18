// About page (/about-us/), linked from the footer ("About QRS") and the header ("Why QRS").
// The mission, vision and core values come from COMPANY in data/site.js.

import { BUSINESS, COMPANY, GOOGLE_REVIEWS } from '@/data/site';
import { formatDate } from '@/lib/dates';

export const ABOUT_PAGE = {
  keyword: 'quality roofing specialists',
  metaTitle: 'About Quality Roofing Specialists',
  metaDescription:
    'Quality Roofing Specialists crafts top-quality roofs with passion and precision: a family-owned, licensed California contractor since 2020, led by roofers.',
  hero: {
    eyebrow: 'About Our Company',
    heading: 'Meet Quality Roofing Specialists',
    intro: `Quality Roofing Specialists, Inc. (QRS) is a family-owned roofing contractor built on one idea: a roofer should look at your roof before anyone tries to sell you one. Co-founded by Tony and Adva Goldberg and licensed in California since 2020 (CSLB #${BUSINESS.license}), QRS repairs and replaces tile, shingle and flat roofs on homes and businesses.`,
  },
  // "Who we are" (owner, October 15 2026, after the story approach of maben.com.au): what we do and where, then who owns us. How a job runs is
  // said once, in `process` below.
  intro: {
    heading: 'Your Detail-First Roofing Team',
    paragraphs: [
      'We repair and replace tile, shingle and flat roofs on homes, [HOA and multi-family](/residential-roofing/hoa-multi-family/) buildings and [commercial](/commercial-roofing/) properties, from a single [roof repair](/roof-repair/) to a full [roof replacement](/roof-replacement/). Our approach is simple: a roofer should look at your roof before anyone tries to sell you one.',
      `QRS is family-owned, woman-owned and locally owned. It was co-founded by **Tony Goldberg** and **Adva Goldberg**, and has been a licensed, bonded and insured California contractor since 2020 (CSLB #${BUSINESS.license}).`,
    ],
  },
  mission: {
    eyebrow: 'Our Mission',
    heading: 'Lasting Protection, Built With Precision',
    paragraphs: [COMPANY.mission, COMPANY.vision, 'We’re building a team of dedicated professionals who share our core values.'],
    points: COMPANY.values,
  },
  // "Our process": how every job runs, in four stages (shown as numbered rows, AboutProcess)
  process: {
    label: 'Our process',
    heading: 'From the first look to the final walk-through',
    items: [
      { title: 'Roof evaluation', text: 'A field inspector, lead roofer or estimator on our own team looks at your roof, with drone footage of the areas of concern, and photo-documents what they find.' },
      { title: 'Written scope and price', text: 'We explain what we found in plain English and give you a clear next step: repair, monitor, maintain or replace. Before any work starts, you get a written scope and price.' },
      { title: 'The work', text: 'Dedicated crews for shingle, tile and flat roofing do the job, with our senior production manager overseeing quality control. We pull the permits, tarp the landscaping and sweep for nails every day.' },
      { title: 'Walk-through and warranty', text: 'When the job is done, we walk the finished roof with you and go over your 10-year workmanship warranty in plain English (call for details).' },
    ],
  },
  story: {
    eyebrow: 'Our Office', // matches the office team photo beside it (owner, November 3 2026)
    heading: 'Family-Owned, Locally Built',
    paragraphs: [
      'Quality Roofing Specialists, Inc. was incorporated in July 2019 and licensed as a California contractor in January 2020, co-founded by **Tony Goldberg** and **Adva Goldberg**, who serve as CEO and President. Tony did his first roofing job at 16 and never looked back — after years working in the roofing departments of other companies, he went out on his own when his uncle, who ran his own roofing business, retired.',
      'QRS is a family-owned, woman-owned and locally owned business, and giving back is part of how we operate: we’ve donated a full roof to a local church and contribute roofing work to senior living communities and elderly assistance programs in the neighborhoods we serve.',
    ],
  },
  team: {
    heading: 'Our Team',
    intro: 'Real people behind every roof, from the office to the ridge line.',
    // One card, first name and role (owner, November 19 2026); `text` is the role, `peep` the hand-drawn character above the name (only Adva drawn as a woman)
    items: [
      { title: 'Tony', peep: '/images/team/peeps/tony.svg', text: 'CEO & Co-Founder' },
      { title: 'Adva', peep: '/images/team/peeps/adva.svg', text: 'President & Co-Founder' },
      { title: 'Abner', peep: '/images/team/peeps/abner.svg', text: 'Estimating Manager' },
      { title: 'George', peep: '/images/team/peeps/george.svg', text: 'Production Manager' },
      { title: 'Steve', peep: '/images/team/peeps/steve.svg', text: 'Marketing Manager' },
      { title: 'Shade', peep: '/images/team/peeps/shade.svg', text: 'Field Roof Inspector' },
      { title: 'Daniel', peep: '/images/team/peeps/daniel.svg', text: 'Field Roofing Associate' },
    ],
  },
  services: {
    heading: 'Roofing We Do Every Day',
    paragraphs: [
      'From a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) on a Spanish Revival home to a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) or a [flat roof repair](/residential-roofing/flat-roofing/repair/) on a mid-century house, our crews bring the same care to every roof. We also handle [commercial roofing](/commercial-roofing/) and [HOA & multi-family](/residential-roofing/hoa-multi-family/) properties.',
    ],
    cta: { label: 'See residential roofing', href: '/residential-roofing/' },
  },
  careers: {
    eyebrow: 'Careers',
    heading: 'Build Something That Lasts',
    subheading: 'Join the QRS crew',
    paragraphs: ['We like meeting roofers and team members who take pride in careful, clean work and clear communication with homeowners.'],
    cta: { label: 'Explore careers', href: '/careers/' },
  },
  faqs: [
    { q: 'How can I tell if a roofing company is trustworthy?', a: `Check that its California contractor license is active on the CSLB website and that it’s bonded and insured, read its recent reviews, and expect a roofer, not a salesperson, to look at your roof. A trustworthy company gives you photos of what it found and a written scope and price before any work, and puts its warranty in writing. Ours: CSLB #1061942, licensed, bonded and insured, ${GOOGLE_REVIEWS.count} Google reviews and a 10-year workmanship warranty on installs (call for details).` },
    // DataForSEO keywords for site (owner, December 18 2026): roofing companies near me, roofing contractors near me, roof companies, local roofing companies
    { q: 'Is QRS a roofing company near me?', a: 'If you’re in Los Angeles, Orange, Riverside, San Bernardino or Santa Clara County, most likely yes. A search for roofing companies or roofing contractors near me turns up a long list of roof companies; we’re a local roofing contractor licensed in California, with offices in [West Hollywood](/service-areas/la-county/west-hollywood/), [Woodland Hills](/service-areas/la-county/woodland-hills/), [Vernon](/service-areas/la-county/vernon/) and [San Jose](/service-areas/santa-clara-county/san-jose/), and you deal with our own team from the first call. Enter your ZIP code in the map on our [service areas](/service-areas/) page for a quick answer, or call us.' },
    { q: 'Is Quality Roofing Specialists licensed and insured?', a: `Yes. QRS is licensed, bonded and insured as a California contractor: CSLB license #${BUSINESS.license}, licensed since ${formatDate(BUSINESS.licenseSince)}.` },
    { q: 'Who owns Quality Roofing Specialists?', a: 'QRS is family-owned, woman-owned and locally owned. It was co-founded by **Tony Goldberg** and **Adva Goldberg**, who serve as CEO and President. Tony did his first roofing job at 16.' },
    { q: 'What areas do you serve?', a: 'Homes and businesses across our service area, from our offices. See every city and county we serve on our [service areas](/service-areas/) page.' },
    { q: 'Do you bring in outside crews?', a: 'Our own 12 crews do the work, with dedicated crews for shingle, tile and flat roofing. We bring in vetted partner crews only during overflow, and every $199 Roof Check (our sealing and maintenance visit) is done by a field inspector, lead roofer or estimator on our own team.' },
    { q: 'What languages does your team speak?', a: 'Our office team and roofers communicate in English, Spanish and Tagalog.' },
  ],
  partners: {
    eyebrow: 'Contractors',
    heading: 'Partner With QRS',
    subheading: 'A roofing team you can put your name next to',
    paragraphs: ['Contractors, builders, remodelers and property management clients work with QRS for roofer-led assessments, written scopes and photo-documented work.'],
    cta: { label: 'Partner with us', href: '/contractors/' },
  },
};
