// How the site's pages fit together: labels, addresses, parent pages, placeholder art and the short
// descriptions used on cards. Page copy lives in data/services/, data/pages/ and data/locationPages.js
// (combined in data/content.js).

export const HOME = { label: 'Home', href: '/' };
export const RESIDENTIAL = { label: 'Residential Roofing', href: '/residential-roofing/' };
export const COMMERCIAL_LINK = { label: 'Commercial Roofing', href: '/commercial-roofing/' };
export const LOCATIONS_LINK = { label: 'Service Areas', href: '/service-areas/' };
export const ABOUT_LINK = { label: 'About QRS', href: '/about-us/' };
export const CAREERS_LINK = { label: 'Careers', href: '/careers/' };
export const CONTRACTORS_LINK = { label: 'Contractors', href: '/contractors/' };
export const CREDENTIALS_LINK = { label: 'Credentials', href: '/credentials/' };
export const CONTACT_LINK = { label: 'Contact Us', href: '/contact-us/' };
export const REVIEWS_LINK = { label: 'Reviews', href: '/reviews/' };
export const PROJECTS_LINK = { label: 'Projects', href: '/projects/' };
export const BLOG_LINK = { label: 'Roofing Blog', href: '/blog/' };
export const blogPath = (slug) => `/blog/${slug}/`;
export const PRIVACY_LINK = { label: 'Privacy Policy', href: '/privacy-policy/' };
export const TERMS_LINK = { label: 'Terms & Conditions', href: '/terms-and-conditions/' };
export const ACCESSIBILITY_LINK = { label: 'Accessibility Statement', href: '/accessibility-statement/' };
export const ROOF_REPAIR_LINK = { label: 'Roof Repair', href: '/roof-repair/' };

// Sections with a hub page and service pages under it.
// `scenes` are placeholder art for cards (rotated); `image` is a real photo for the hub hero, when there is one.
export const GROUPS = {
  shingle: {
    key: 'shingle',
    label: 'Shingle Roofing',
    href: '/residential-roofing/shingle-roofing/',
    parent: RESIDENTIAL,
    scenes: ['scene-shingle', 'scene-replace', 'scene-inspect'],
    image: '/images/shingle-roof-completed-drone-view.webp',
    imageAlt: 'Aerial view of a finished shingle roof on a Southern California home',
    cardImage: '/images/shingle-roof-grey-roofing-services-card.webp',
    blurb: 'Premium shingle roofs installed to the manufacturer’s requirements, with proper ventilation and clean lines.',
  },
  tile: {
    key: 'tile',
    label: 'Tile Roofing',
    href: '/residential-roofing/tile-roofing/',
    parent: RESIDENTIAL,
    scenes: ['scene-tile', 'scene-repair', 'scene-hoa'],
    image: '/images/tile-roof-replacement.webp',
    imageAlt: 'Finished clay barrel tile roof on a Southern California home, viewed from above',
    cardImage: '/images/tile-roof-replacement.webp',
    blurb: 'Clay, concrete and slate tile roofs repaired, re-laid over new underlayment or replaced, keeping the look you love.',
  },
  flat: {
    key: 'flat',
    label: 'Flat Roofing',
    href: '/residential-roofing/flat-roofing/',
    parent: RESIDENTIAL,
    scenes: ['scene-flat', 'scene-commercial', 'scene-inspect'],
    image: '/images/flat-roof-replacement-completed-white-membrane.webp',
    imageAlt: 'Flat roofing in Los Angeles: a completed white flat roof membrane with tile coping, seen from above',
    cardImage: '/images/flat-roof-torch-down-drone-view-services.webp',
    blurb: 'Modified bitumen and low-slope systems planned around drainage and the way water moves across your roof.',
  },
  metal: {
    key: 'metal',
    label: 'Metal Roofing',
    href: '/residential-roofing/metal-roofing/',
    parent: RESIDENTIAL,
    scenes: ['scene-metal'],
    image: '/images/metal-roof-standing-seam-modern-home.webp',
    imageAlt: 'Modern two-story home with a dark gray standing seam metal roof over wood and stucco walls',
    cardImage: '/images/metal-roof-standing-seam-modern-home.webp',
    blurb: 'Standing seam metal roofs with clean lines and concealed fasteners, plus repairs for leaks and loose fasteners.',
  },
  commercial: {
    key: 'commercial',
    label: 'Commercial Roofing',
    href: '/commercial-roofing/',
    parent: null,
    scenes: ['scene-commercial', 'scene-flat', 'scene-inspect', 'scene-tile'],
    image: '/images/projects/flat-roof-replacement-los-angeles-90029/flat-los-angeles-90029-01.webp', // the Los Angeles 90029 commercial project (owner, November 19 2026)
    imageAlt: 'Aerial view of a two-story commercial building in Los Angeles with a new white flat roof and a stepped parapet',
    blurb: 'Roofing for offices, retail, churches, warehouses and other commercial buildings across LA and Orange County.',
  },
};

// Stand-alone residential service pages (Rain Gutters is hidden for now: see app/residential-roofing/rain-gutters/page.js)
export const SINGLES = {
  gutters: {
    key: 'gutters',
    label: 'Rain Gutters',
    href: '/residential-roofing/rain-gutters/',
    parent: RESIDENTIAL,
    scenes: ['scene-gutter'],
    blurb: 'Gutters and downspouts planned with your roof, so rainwater leaves the house the way it should.',
  },
  ventilation: {
    key: 'ventilation',
    label: 'Attic Ventilation',
    href: '/residential-roofing/attic-ventilation/',
    parent: RESIDENTIAL,
    scenes: ['scene-inspect'],
    blurb: 'Vents checked, repaired or added so hot, humid air can leave your attic and cooler air can come in.',
  },
  cool: {
    key: 'cool',
    label: 'Cool Roofing',
    href: '/residential-roofing/cool-roofing/',
    parent: RESIDENTIAL,
    scenes: ['scene-flat'],
    blurb: 'Cool roof shingles and white reflective cap sheets, installed when your roof is replaced.',
  },
  hoa: {
    key: 'hoa',
    label: 'HOA & Multi-Family',
    href: '/residential-roofing/hoa-multi-family/',
    parent: RESIDENTIAL,
    scenes: ['scene-hoa'],
    blurb: 'Roofing for HOAs and multi-family properties, with photo-documented reports boards and managers can review.',
  },
};

// Stand-alone service pages for homes and commercial buildings alike (copy: data/services/programs.js).
// Emergency repair sits under the /roof-repair/ hub, so the two read as one repair cluster rather than rival pages.
export const PROGRAMS = {
  emergency: { key: 'emergency', label: 'Emergency Roof Repair', href: '/roof-repair/emergency/', parent: ROOF_REPAIR_LINK, scenes: ['scene-repair'] },
  storm: { key: 'storm', label: 'Storm Damage Roof Repair', href: '/roof-repair/storm-damage/', parent: ROOF_REPAIR_LINK, scenes: ['scene-repair'] },
  flashing: { key: 'flashing', label: 'Roof Flashing Repair', href: '/roof-repair/flashing/', parent: ROOF_REPAIR_LINK, scenes: ['scene-repair'] },
  fire: { key: 'fire', label: 'Fire Damage Roof Repair', href: '/roof-repair/fire-damage/', parent: ROOF_REPAIR_LINK, scenes: ['scene-repair'] },
  inspection: { key: 'inspection', label: 'Roof Inspection', href: '/roof-inspection/', parent: null, scenes: ['scene-inspect'] },
  plans: { key: 'plans', label: 'Roof Maintenance Plans', href: '/roof-maintenance-plans/', parent: null, scenes: ['scene-inspect'] },
  financing: { key: 'financing', label: 'Roof Financing', href: '/roof-financing/', parent: null, scenes: ['scene-replace'] },
};

// Service-first hub pages (copy: data/services/serviceHubs.js). cards: the pages each hub links to, in order.
export const SERVICE_HUBS = {
  repair: {
    key: 'repair',
    ...ROOF_REPAIR_LINK,
    scenes: ['scene-repair'],
    image: '/images/shingle-roof-repair-ridge-finish.webp',
    imageAlt: 'A roofer finishing work on a shingle roof ridge',
    cards: ['/residential-roofing/shingle-roofing/repair/', '/residential-roofing/tile-roofing/repair/', '/residential-roofing/flat-roofing/repair/', '/residential-roofing/tile-roofing/lift-and-relay/', '/roof-repair/flashing/', '/roof-repair/emergency/', '/roof-repair/storm-damage/', '/roof-repair/fire-damage/', '/commercial-roofing/repair/'],
  },
  replacement: {
    key: 'replacement',
    label: 'Roof Replacement',
    href: '/roof-replacement/',
    scenes: ['scene-replace'],
    image: '/images/shingle-roof-replacement-tear-off-drone-view.webp',
    imageAlt: 'Aerial view of a shingle roof replacement in progress',
    cards: ['/residential-roofing/shingle-roofing/replacement/', '/residential-roofing/tile-roofing/replacement/', '/residential-roofing/flat-roofing/replacement/', '/residential-roofing/tile-roofing/lift-and-relay/', '/commercial-roofing/replacement/'],
  },
};

// Residential roof types in menu order (for cards and the "Roofing Types" carousel)
// Metal roofing hidden for now (owner, November 2 2026): GROUPS.metal goes back between flat and tile when it returns
export const RESIDENTIAL_TYPES = [GROUPS.shingle, GROUPS.flat, GROUPS.tile];

export const typeCard = (t) => ({ title: t.label, text: t.blurb, href: t.href, scene: t.scenes[0], image: t.cardImage });

// "Roofing Types" carousel on residential pages: every other residential section
export const roofTypeCards = (excludeHref) => RESIDENTIAL_TYPES.filter((t) => t.href !== excludeHref).map(typeCard);
