// Pieces the page templates share

import { FEATURED_PLACES, LOCATIONS, REGIONS } from '@/data/locations';
import { OFFICES, PHONE, TEL } from '@/data/site';

// Closing call to action on service and hub pages, worded around the page's keyword (e.g. 'tile roof repair').
// It sends visitors to the estimate form, not away from the page; commercial pages talk about the building.
const properCase = (keyword) => keyword.replace(/\bhoa\b/gi, 'HOA');

// Section headings that name the page's work (owner, November 10 2026, from the services search review: 28 to 38 pages shared the
// same generic headings). The keyword's first letter is capitalized; headings are shown in capitals anyway.
const sentence = (keyword) => { const k = properCase(keyword); return k.charAt(0).toUpperCase() + k.slice(1); };
// Title Case for headings in the home page's voice (owner, December 15 2026, after redlillyplumbing.com: "apply the writing style to all sub pages")
const SMALL = new Set(['a', 'an', 'and', 'or', 'the', 'of', 'for', 'to', 'in', 'on', 'with', 'at', 'by']);
export const titleCase = (keyword) =>
  properCase(keyword)
    .split(' ')
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
export const faqHeading = (keyword) => `Your ${titleCase(keyword)} __Questions__, Answered`;
export const REVIEWS_HEADING = 'Our Customers Say It Best';
// Projects: "… on real roofs" only when the projects list this very page (projectsShownOn's `exact`)
export const projectsHeading = (keyword, exact) => (exact ? `${titleCase(keyword)} on Real Roofs` : 'Recent Roofing Projects');

// "… near you": one paragraph that links a service or hub page to the county pages and the office city pages (those pages had no link
// to a location page at all). Names and addresses come from data/locations.js and data/site.js, so a new county or office shows up here.
// A featured place: linked when it has its own city page, plain text otherwise
const placeLink = (name) => {
  const l = LOCATIONS.find((x) => x.city === name);
  return l ? `[${l.city}](/service-areas/${l.region}/${l.slug}/)` : name;
};
const semi = (items) => (items.length > 1 ? `${items.slice(0, -1).join('; ')}; and ${items.at(-1)}` : items[0] || '');
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items[0] || '');
export const nearYou = (keyword, offer = 'home') => {
  const topic = properCase(keyword);
  const counties = REGIONS.map((r) => `[${r.name}](/service-areas/${r.slug}/)`);
  const offices = OFFICES.map((o) => LOCATIONS.find((l) => l.slug === o.citySlug)).filter(Boolean).map((l) => `[${l.city}](/service-areas/${l.region}/${l.slug}/)`);
  return {
    heading: `${sentence(keyword)} __near you__`,
    paragraphs: [
      `QRS offers ${topic} across ${list(counties)}, from our offices in ${list(offices)}.`,
      `That includes ${semi(REGIONS.filter((r) => FEATURED_PLACES[r.slug]?.length).map((r) => `${list(FEATURED_PLACES[r.slug].map(placeLink))} in ${r.name}`))}. Not sure we reach you? Check your ZIP code on our [service areas](/service-areas/) page, or call [${PHONE}](${TEL}).`,
      offer === 'commercial'
        ? 'Wherever the building is, it starts the same way: a roofer walks the roof, you get photos of what we find, and a written scope and price comes before any work.'
        : 'Wherever you are, it starts the same way: a roofer looks at the roof, you get photos of what we find, and a written scope and price comes before any work.',
    ],
  };
};

// FAQ section subtitle on service and hub pages
export const faqSub = (keyword) => `Straight answers about ${properCase(keyword)}, from the roofers who do the work.`;
// The closing call to action in the home page's voice (owner, December 15 2026): "We're Here When You Need Us", "Don't wait", a clear next step.
// The commercial survey is never called free.
export const closingCta = (keyword, offer = 'home') => {
  const topic = properCase(keyword);
  return {
    heading: 'We’re Here When You __Need__ Us',
    text:
      offer === 'commercial'
        ? `Don’t wait for the next leak to reach your tenants. Tell us about the building, and a roofer will walk the roof and give you a clear next step on ${topic}, with a written scope and price.`
        : `Don’t wait for the next rain. Tell us what’s going on with your roof, and a roofer, not a salesperson, will give you a clear next step on ${topic}, with a written scope and price.`,
    cta: offer === 'commercial' ? { label: 'Request Your Roof Survey Today!', href: '#roof-check' } : { label: 'Schedule Your Free Estimate Today!', href: '/start/' },
  };
};

// One neighborly line under the "About" paragraph of service and hub pages (same voice)
export const voiceLine = (offer = 'home') =>
  offer === 'commercial'
    ? 'Our roofers work around your tenants and your business, and we treat every building like it’s our own.'
    : 'Our roofers are your neighbors, and we treat every roof like it’s on our own street.';

// Plum is kept for "call now" actions (see --plum in app/globals.css).
// Repair pages: the gold Roof Check button, plus a plum call button for a roof that's leaking now
export const REPAIR_ACTIONS = [
  { label: 'Free Estimate', href: '#roof-check', style: 'gold' },
  { label: `Leaking Now? Call ${PHONE}`, href: TEL, style: 'plum' },
];
// Commercial repair page: the same, with the roofer-led roof survey (never called free) in place of the free estimate
export const COMMERCIAL_REPAIR_ACTIONS = [
  { label: 'Request a Roof Survey', href: '#roof-check', style: 'gold' },
  { label: `Leaking Now? Call ${PHONE}`, href: TEL, style: 'plum' },
];
export const isRepair = (service) => ['repair', 'repairs'].includes(service.slug);

// Emergency & Storm Damage page: calling comes first
export const EMERGENCY_ACTIONS = [
  { label: `Call ${PHONE}`, href: TEL, style: 'plum' },
  { label: 'Free Estimate', href: '#roof-check', style: 'line' },
];
export const EMERGENCY_CTA = {
  heading: 'Storm Damage or a Sudden Leak?',
  text: 'Call and tell us what happened. A roofer assesses and photographs the damage, adds temporary protection if it’s needed and prices the permanent repair in writing.',
  cta: { label: `Call ${PHONE}`, href: TEL, style: 'plum' },
};
