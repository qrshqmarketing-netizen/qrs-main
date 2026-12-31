// Permanent redirects from the old WordPress site's addresses to their new pages (used by next.config.mjs).
// Old addresses that match a new page exactly (/contact-us/, /service-areas/la-county/pasadena/, …)
// need no redirect and aren't listed. Plain data with no imports, so next.config.mjs can load it directly.
// Cities without their own page go to the nearest city page when they border it, otherwise to their region page.

const LA = '/service-areas/la-county/';
const OC = '/service-areas/orange-county/';
const city = (region, slug) => `${region}${slug}/`;

const R = '/residential-roofing/';

// Retired WordPress blog posts (at the site root and under /blog/) go to the page that now covers the same topic.
export const BLOG_REDIRECTS = {
  'flat-roof-repair-contractors': `${R}flat-roofing/repair/`,
  'commercial-roof-repair-services': '/commercial-roofing/repair/',
  'signs-of-storm-damage': '/roof-repair/emergency/',
  'signs-of-a-leaky-roof': '/blog/how-to-find-a-roof-leak/', // covered by the roof leak guide
  'roof-coating-applications': `${R}flat-roofing/`,
  'storm-damage-roof-repair-boost-home': '/roof-repair/emergency/',
  'guide-to-roof-repair-vs-replacement': '/blog/roof-restoration-vs-replacement/', // covered by the new restoration vs replacement post
  'how-to-repair-a-tiled-roof': `${R}tile-roofing/repair/`,
  '5-temporary-roof-repair-options': '/blog/temporary-roof-repair-options/', // rewritten as a new blog post
  '5-winter-roof-repair-tips': '/roof-maintenance-plans/',
  'asphalt-shingle-roof-repair': `${R}shingle-roofing/repair/`,
  '6-diy-roof-repair-tips': '/roof-repair/',
  '5-tips-roof-maintenance': '/roof-maintenance-plans/',
  'how-to-keep-your-roof-cool': `${R}flat-roofing/replacement/`,
  '5-signs-damaged-asphalt-shingle-roof': `${R}shingle-roofing/repair/`,
  'tile-roofs-frequently-asked-questions': `${R}tile-roofing/`,
  'how-to-prolong-the-life-of-your-roof': '/roof-maintenance-plans/',
  '5-musts-reliable-roofing-specialist': '/about-us/',
  'wooden-roofing-pros-cons': '/blog/wooden-roof-pros-and-cons/', // rewritten as a new blog post
  'how-to-remove-mold-from-roof': '/roof-maintenance-plans/',
  'solar-panel-tiles-are-they-worth-it': R,
  'how-often-should-you-clean-your-gutters': R, // Rain Gutters is hidden for now
  '5-types-of-roofing': R,
  'asphalt-shingles-faqs': `${R}shingle-roofing/`,
};

// Articles retired from the site (owner, December 9 2026: "I don't want articles that don't get traffic"). Search Console, November 9 to
// December 8 2026: each had zero clicks after at least 30 days live, or competed with a stronger page for the same searches (cannibalization,
// marked). Each goes for good (permanent redirect) to the most relevant page that gets clicks. The rows stay in the Supabase table and the
// dashboard; HIDDEN_POSTS in lib/postsStore.js keeps them off the site. Remove a row to bring an article back.
export const RETIRED_POSTS = {
  'roof-repair-cost': '/roof-repair/',
  'how-to-vet-commercial-roofing-near-me': '/commercial-roofing/',
  'top-qualities-shingle-roofers-los-angeles-orange-county': '/blog/best-roofer-los-angeles/',
  'prepare-a-commercial-roof-for-el-nino': '/blog/prepare-your-roof-for-el-nino/',
  'commercial-roof-repair-company': '/commercial-roofing/',
  'how-to-choose-a-shingle-roofer-los-angeles': '/blog/best-roofer-los-angeles/',
  'roofing-permits-los-angeles': '/blog/roof-replacement-guide/',
  'tile-roof-reset-vs-repair': '/blog/tile-lift-and-relay-vs-new-tile-roof/',
  'how-to-choose-a-commercial-roofing-company-los-angeles': '/commercial-roofing/',
  'how-to-choose-a-roofer-los-angeles-ca': '/blog/best-roofer-los-angeles/',
  'roof-warranty-explained': '/blog/roof-replacement-guide/',
  'stop-a-roof-leak': '/blog/how-to-stop-a-leaking-roof-now/', // also cannibalized: the stronger article holds "stop roof leak"
  'tile-roof-guide-southern-california': '/blog/spanish-tile-roof-los-angeles/',
  'most-in-demand-commercial-roofing': '/commercial-roofing/replacement/',
  'how-to-pay-for-a-new-roof': '/roof-financing/',
  'cool-roof-southern-california': '/residential-roofing/shingle-roofing/',
  'wildfire-resistant-roof-los-angeles': '/blog/wooden-roof-pros-and-cons/',
  'how-to-choose-a-commercial-roofing-contractor': '/commercial-roofing/',
  'commercial-roof-leak-repair': '/commercial-roofing/repair/', // cannibalization: outranked the Commercial Roof Repair page for "commercial roof leak repair"
  'commercial-roof-replacement-planning': '/commercial-roofing/',
  'tpo-roofing-pros-and-cons': '/commercial-roofing/replacement/',
  'tpo-vs-epdm-vs-modified-bitumen': '/commercial-roofing/replacement/', // TPO content removed (owner, December 18 2026)
  'commercial-roof-inspection-checklist': '/commercial-roofing/inspection/',
  'roof-maintenance-checklist': '/roof-maintenance-plans/',
  'roof-storm-damage-signs': '/roof-repair/storm-damage/',
  'tile-roof-underlayment': '/blog/tile-lift-and-relay-vs-new-tile-roof/',
  'roof-leak-source': '/blog/how-to-find-a-roof-leak/', // cannibalization: split "how to find a roof leak" / "is my roof leaking" with the stronger guide
  'shingle-granule-loss': '/blog/shingle-granules-in-gutter/', // cannibalization: competed with the granules article that gets the clicks
};

export const REDIRECTS = [
  ['/financing/', '/roof-financing/'],
  ...Object.entries(RETIRED_POSTS).map(([slug, to]) => [`/blog/${slug}/`, to]),
  // Pages renamed, merged or moved on the new site (October 2026): one inspection page and one maintenance page
  // (with one-time tune-ups) for every roof type, singular /repair/ slugs, residential pages under
  // /residential-roofing/, and every project under /projects/. Specific addresses come before the catch-alls.
  ['/roof-tune-ups/', '/roof-maintenance-plans/'],
  ['/roof-tune-up/', '/roof-maintenance-plans/'],
  ...['shingle', 'tile', 'flat'].flatMap((type) => [
    [`/${type}-roofing/tune-up/`, '/roof-maintenance-plans/'],
    [`/${type}-roofing/roof-care/`, '/roof-maintenance-plans/'],
    [`/${type}-roofing/inspection/`, '/roof-inspection/'],
    [`/${type}-roofing/repairs/`, `/residential-roofing/${type}-roofing/repair/`],
    [`/${type}-roofing/`, `/residential-roofing/${type}-roofing/`],
    [`/${type}-roofing/:service/`, `/residential-roofing/${type}-roofing/:service/`],
  ]),
  ['/rain-gutters/', R], // Rain Gutters is hidden for now; point these back at /residential-roofing/rain-gutters/ when it returns
  ['/hoa-multi-family/', '/residential-roofing/hoa-multi-family/'],
  ['/emergency-roof-repair/', '/roof-repair/emergency/'],
  ['/project/tile-flat-roofing-in-mid-wilshire-90019/', '/projects/tile-flat-roofing-in-mid-wilshire-90019/'],
  ['/projects/shingle-roof-replacement-north-san-bernardino/', '/projects/shingle-roof-replacement-san-bernardino-92346/'], // the ZIP added (November 17 2026)
  ['/commercial-roofing/roof-replacement/', '/commercial-roofing/replacement/'],
  ['/commercial-roofing/tpo-roofing/', '/commercial-roofing/replacement/'], // TPO roofing removed (owner, December 18 2026)
  ['/residential-roofing/roof-inspection/', '/roof-inspection/'],
  // Service pages
  ['/residential-roofing-services/', '/residential-roofing/'],
  ['/residential-roofing-services/roof-repair/', '/roof-repair/'],
  ['/residential-roofing-services/roof-replacement/', '/roof-replacement/'],
  ['/residential-roofing-services/roof-inspection/', '/roof-inspection/'],
  ['/residential-roofing-services/new-roof-installation/', '/roof-replacement/'],
  ['/residential-roofing-services/roof-storm-damage/', '/roof-repair/storm-damage/'],
  ['/residential-roofing-services/gutter-replacement/', R],
  ['/residential-roofing-services/attic-ventilation/', '/residential-roofing/attic-ventilation/'],
  ['/commercial-roofing-services/', '/commercial-roofing/'],
  ['/commercial-roofing-services/commercial-roof-repair/', '/commercial-roofing/repair/'],
  ['/commercial-roofing-services/commercial-roof-installation/', '/commercial-roofing/replacement/'],
  ['/commercial-roofing-services/commercial-roof-replacement/', '/commercial-roofing/replacement/'],
  ['/commercial-roofing-services/commercial-roof-inspection/', '/commercial-roofing/inspection/'],
  ['/commercial-roofing-contractor-los-angeles/', '/commercial-roofing/'],
  ['/los-angeles-commercial-roof-replacement/', '/commercial-roofing/replacement/'],
  ['/roof-insurance-claims/', '/blog/roof-insurance-claims-california/'], // rewritten as a new blog post
  ['/instant-quote-roof-replacement/', '/roof-replacement/'],
  ['/coupons-special-offers/', '/roof-inspection/'],
  ['/free-estimate/', '/contact-us/'],
  ['/thank-you-free-estimate/', '/contact-us/'],
  ['/thank-you-contact-us/', '/contact-us/'],
  ['/locations.kml', '/service-areas/'],
  ['/locations/san-jose/', '/service-areas/santa-clara-county/san-jose/'], // owner, December 31 2026
  // Broken-link scan (owner, December 31 2026). Search Console's "Not found" list: a project's address with a photo number on the end
  ['/projects/:slug/:n(\\d+)/', '/projects/:slug/'],
  // /locations/<place>/ and a bare place name: that place's page
  ['/locations/', '/service-areas/'],
  ...[
    ...['los-angeles', 'west-hollywood', 'woodland-hills', 'vernon', 'santa-monica', 'pasadena', 'burbank', 'long-beach'].map((s) => [s, city(LA, s)]),
    ...['huntington-beach', 'newport-beach'].map((s) => [s, city(OC, s)]),
    ['san-jose', '/service-areas/santa-clara-county/san-jose/'],
    ['la-county', LA],
    ['los-angeles-county', LA],
    ...['orange-county', 'riverside-county', 'san-bernardino-county', 'santa-clara-county'].map((s) => [s, `/service-areas/${s}/`]),
  ].flatMap(([s, to]) => [
    ...(s === 'san-jose' ? [] : [[`/locations/${s}/`, to]]),
    ...(s === 'huntington-beach' ? [] : [[`/${s}/`, to]]), // /huntington-beach/ is listed below with the old city pages
  ]),
  // Short or common versions of our own addresses
  ...Object.entries({
    contact: '/contact-us/', about: '/about-us/', team: '/about-us/', services: '/residential-roofing/', 'roofing-services': '/residential-roofing/',
    residential: '/residential-roofing/', commercial: '/commercial-roofing/', 'service-area': '/service-areas/', testimonials: '/reviews/',
    gallery: '/projects/', portfolio: '/projects/', project: '/projects/', faq: '/roofing-faq/', faqs: '/roofing-faq/', blogs: '/blog/', feed: '/blog/',
    privacy: '/privacy-policy/', terms: '/terms-and-conditions/', career: '/careers/', jobs: '/careers/', emergency: '/roof-repair/emergency/',
    'roof-repairs': '/roof-repair/', 'roof-leak-repair': '/roof-repair/', 'roof-inspections': '/roof-inspection/', home: '/', 'index.html': '/',
    quote: '/free-roof-estimate/', 'get-a-quote': '/free-roof-estimate/', estimate: '/free-roof-estimate/',
  }).map(([from, to]) => [from.includes('.') ? `/${from}` : `/${from}/`, to]),

  // Blog posts
  ...Object.entries(BLOG_REDIRECTS).flatMap(([slug, to]) => [[`/${slug}/`, to], [`/blog/${slug}/`, to]]),
  // WordPress archive pages: blog categories ("Roofing", "Roofing Repairs"), author pages and blog page 2, 3, …
  ['/roofing/', R],
  ['/roofing/page/:n/', R],
  ['/roofing-repairs/', '/roof-repair/'],
  ['/roofing-repairs/page/:n/', '/roof-repair/'],
  ['/author/:name/', '/about-us/'],
  ['/author/:name/page/:n/', '/about-us/'],
  ['/blog/page/:n/', '/blog/'],
  ['/blog/roofing-blog-updates/', '/blog/'], // the "coming soon" placeholder post, replaced by real articles

  // Metal roofing moved under Residential Roofing with the other roof types; while it is hidden (owner, November 2 2026) the old addresses go
  // straight to /residential-roofing/ (put '/residential-roofing/metal-roofing/' and ':slug/' back when it returns)
  ['/metal-roofing/', '/residential-roofing/'],
  ['/metal-roofing/:slug/', '/residential-roofing/'],

  // City pages at the site root
  ['/huntington-beach/', city(OC, 'huntington-beach')],
  ['/woodland-hills-roofing-specialists/', city(LA, 'woodland-hills')],
  ['/vernon-roofing-specialists/', city(LA, 'vernon')],

  // LA County: old city pages → our city page (same city or a bordering one) or the region page
  ...[
    ['los-angeles-roofing-contractor', 'los-angeles'],
    ['long-beach-roofing-contractor', 'long-beach'],
    ['pasadena-roof-repairs', 'pasadena'],
    ['roofing-services-in-burbank', 'burbank'],
    ['beverly-hills', 'los-angeles'],
    ['culver-city', 'los-angeles'],
    ['inglewood', 'los-angeles'],
    ['el-segundo', 'los-angeles'],
    ['pico-rivera-new-roof-installation', 'pico-rivera'],
    ['malibu-roof-repair-services', 'santa-monica'],
    ['south-pasadena', 'pasadena'],
    ['sierra-madre', 'pasadena'],
    ['arcadia', 'pasadena'],
    ['roof-inspection-services-in-san-marino', 'pasadena'],
    ['calabasas', 'woodland-hills'],
    ['agoura-hills', 'woodland-hills'],
    ['westlake-village', 'woodland-hills'],
    ['signal-hill', 'long-beach'],
    ['lakewood-new-roof-installation', 'long-beach'],
    // Cities around the Vernon office (owner, November 3 2026): to the Vernon page, which now lists them
    ...['bell-gardens', 'bell', 'commerce', 'cudahy', 'roofing-services-in-maywood', 'south-gate'].map((o) => [o, 'vernon']),
  ].map(([old, slug]) => [`${LA}${old}/`, city(LA, slug)]),
  ...[
    'alhambra', 'artesia', 'azusa', 'baldwin-park', 'bellflower', 'bradbury', 'cerritos',
    'commercial-roofing-services-in-montebello', 'commercial-roofing-services-in-san-fernando', 'compton', 'covina',
    'downey', 'duarte', 'el-monte', 'la-mirada-roof-repair-services', 'la-puente-roof-replacement-services',
    'la-verne-wind-damage-restoration', 'lancaster-commercial-roofing-services', 'lynwood-commercial-roof-installation',
    'monterey-park', 'norwalk-roofing', 'paramount-commercial-roofing-services',
    'pomona-roof-inspection-services', 'residential-roof-repairs-in-san-gabriel', 'residential-roofing-services-in-monrovia',
    'roof-installation-in-irwindale', 'roof-replacement-services-in-rosemead', 'roofing-services-in-san-dimas', 'santa-clarita', 'santa-fe-springs', 'south-el-monte', 'temple-city',
    'walnut', 'whittier',
  ].map((old) => [`${LA}${old}/`, LA]),
  [`${LA}la-habra-roofing/`, OC],

  // Orange County
  ...[
    ['costa-mesa', 'newport-beach'],
    ['fountain-valley', 'huntington-beach'],
    ['westminster', 'huntington-beach'],
    ['midway-city', 'huntington-beach'],
  ].map(([old, slug]) => [`${OC}${old}/`, city(OC, slug)]),
  [`${OC}lawndale/`, LA],
  [`${OC}los-alamitos/`, city(LA, 'long-beach')],
  ...['brea', 'capistrano-beach', 'cypress', 'foothill-ranch', 'la-habra', 'la-palma', 'ladera-ranch'].map((old) => [`${OC}${old}/`, OC]),

  // City pages folded into their county page (owner, October 30 2026: city searches are rare and these pages had nothing of their own behind
  // them; the places stay on the map and their county page). The older addresses that used to point at them go straight to the county too.
  ...['glendale', 'torrance'].map((slug) => [city(LA, slug), LA]),
  ...['anaheim', 'santa-ana', 'irvine'].map((slug) => [city(OC, slug), OC]),
  ...['roofing-services-in-la-canada-flintridge', 'lomita-gutter-replacement-services', 'redondo-beach-gutter-replacement-services', 'manhattan-beach-roof-inspections', 'palos-verdes-estates-roofing', 'rancho-palos-verdes-residential-roofing-services', 'roof-repairs-in-rolling-hills', 'roof-installations-in-rolling-hills-estates', 'gardena'].map((old) => [`${LA}${old}/`, LA]),
  ...['fullerton', 'placentia', 'orange-roofing', 'lake-forest'].map((old) => [`${OC}${old}/`, OC]),
];

// Temporary redirects (307) for pages hidden for now, so search engines keep the address for when the page returns (next.config.mjs).
// Metal roofing hidden for now (owner, November 2 2026): its hub and service pages, and the metal vs. shingles article.
export const TEMPORARY_REDIRECTS = [
  ['/residential-roofing/metal-roofing/', '/residential-roofing/'],
  ['/residential-roofing/metal-roofing/:slug/', '/residential-roofing/'],
  ['/blog/metal-roof-vs-shingles/', '/blog/asphalt-shingle-roof-guide/'],
];
