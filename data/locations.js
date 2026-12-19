// Service regions and their cities. Each region has a page at /service-areas/<region>/ (copy in data/regionPages.js)
// and each city a page at /service-areas/<region>/<city>/ (copy in data/locationPages.js).
// To expand to a new market, add a region here, then its cities (with that region's slug) and their page copy.

export const REGIONS = [
  { slug: 'la-county', name: 'Los Angeles County', short: 'LA County', state: 'CA' },
  { slug: 'orange-county', name: 'Orange County', short: 'Orange County', state: 'CA' },
  { slug: 'riverside-county', name: 'Riverside County', short: 'Riverside County', state: 'CA' },
  { slug: 'san-bernardino-county', name: 'San Bernardino County', short: 'San Bernardino County', state: 'CA' },
  // The Bay Area, around our San Jose office (owner, November 5 2026)
  { slug: 'santa-clara-county', name: 'Santa Clara County', short: 'Santa Clara County', state: 'CA' },
];


export const LOCATIONS = [
  { city: 'Los Angeles', slug: 'los-angeles', county: 'Los Angeles County', region: 'la-county', lat: 34.0522, lng: -118.2437 },
  { city: 'Santa Monica', slug: 'santa-monica', county: 'Los Angeles County', region: 'la-county', lat: 34.0195, lng: -118.4912 },
  { city: 'Pasadena', slug: 'pasadena', county: 'Los Angeles County', region: 'la-county', lat: 34.1478, lng: -118.1445 },
  { city: 'Burbank', slug: 'burbank', county: 'Los Angeles County', region: 'la-county', lat: 34.1808, lng: -118.309 },
  { city: 'Woodland Hills', slug: 'woodland-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.1684, lng: -118.6058 },
  { city: 'Long Beach', slug: 'long-beach', county: 'Los Angeles County', region: 'la-county', lat: 33.7701, lng: -118.1937 },
  { city: 'Huntington Beach', slug: 'huntington-beach', county: 'Orange County', region: 'orange-county', lat: 33.6595, lng: -117.9988 },
  { city: 'Newport Beach', slug: 'newport-beach', county: 'Orange County', region: 'orange-county', lat: 33.6189, lng: -117.9298 },
  { city: 'Vernon', slug: 'vernon', county: 'Los Angeles County', region: 'la-county', lat: 34.0018, lng: -118.2184 },
  // Pages for places with something real behind them (owner, October 15 2026): our Google listing (West Hollywood) or a finished project
  { city: 'West Hollywood', slug: 'west-hollywood', county: 'Los Angeles County', region: 'la-county', lat: 34.09, lng: -118.3617 },
  { city: 'Venice', slug: 'venice', county: 'Los Angeles County', region: 'la-county', lat: 33.985, lng: -118.4695 },
  { city: 'Hollywood Hills', slug: 'hollywood-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.1155, lng: -118.3545 },
  { city: 'San Pedro', slug: 'san-pedro', county: 'Los Angeles County', region: 'la-county', lat: 33.7361, lng: -118.2923 },
  { city: 'Panorama City', slug: 'panorama-city', county: 'Los Angeles County', region: 'la-county', lat: 34.2242, lng: -118.4492 },
  { city: 'Granada Hills', slug: 'granada-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.2647, lng: -118.5233 },
  { city: 'Pico Rivera', slug: 'pico-rivera', county: 'Los Angeles County', region: 'la-county', lat: 33.9831, lng: -118.0967 },
  { city: 'Hacienda Heights', slug: 'hacienda-heights', county: 'Los Angeles County', region: 'la-county', lat: 33.9931, lng: -117.9687 },
  // Neighborhood pages from the map plan (owner, November 3 2026), each with a finished project
  { city: 'Mid-Wilshire', slug: 'mid-wilshire', county: 'Los Angeles County', region: 'la-county', lat: 34.0618, lng: -118.3437 },
  { city: 'Westlake', slug: 'westlake', county: 'Los Angeles County', region: 'la-county', lat: 34.0587, lng: -118.2766 },
  // Our San Jose office (owner, November 5 2026)
  { city: 'San Jose', slug: 'san-jose', county: 'Santa Clara County', region: 'santa-clara-county', lat: 37.3382, lng: -121.8863 },
];

// Places inside the outlined service area (data/serviceAreaOutline.js) that have no page of their own. They have a pin and a label on the service area map
// (components/sections/ServiceArea.jsx), are listed on their county's page (components/sections/AlsoServing.jsx), count for the ZIP check, structured data and the AI
// files, and link to their county page. A place gets its own page only when there is something real behind it (a project, reviews, a photo): move its row into
// LOCATIONS and add its copy to data/locationPages.js (drafts for these places are in data/locationCopy/). Every place was checked to sit inside the outline.
export const OTHER_PLACES = [
  // City pages folded into their county page (owner, October 30 2026: city searches are rare and these pages had nothing of their own behind them)
  { city: 'Glendale', slug: 'glendale', county: 'Los Angeles County', region: 'la-county', lat: 34.1425, lng: -118.2551 },
  { city: 'Torrance', slug: 'torrance', county: 'Los Angeles County', region: 'la-county', lat: 33.8358, lng: -118.3406 },
  { city: 'Anaheim', slug: 'anaheim', county: 'Orange County', region: 'orange-county', lat: 33.8366, lng: -117.9143 },
  { city: 'Santa Ana', slug: 'santa-ana', county: 'Orange County', region: 'orange-county', lat: 33.7455, lng: -117.8677 },
  { city: 'Irvine', slug: 'irvine', county: 'Orange County', region: 'orange-county', lat: 33.6846, lng: -117.8265 },
  // Cities around the Vernon office (owner, November 3 2026): listed on the Vernon page as places it serves
  { city: 'Huntington Park', slug: 'huntington-park', county: 'Los Angeles County', region: 'la-county', lat: 33.9817, lng: -118.2251 },
  { city: 'Maywood', slug: 'maywood', county: 'Los Angeles County', region: 'la-county', lat: 33.9867, lng: -118.1854 },
  { city: 'Bell', slug: 'bell', county: 'Los Angeles County', region: 'la-county', lat: 33.9775, lng: -118.187 },
  { city: 'Bell Gardens', slug: 'bell-gardens', county: 'Los Angeles County', region: 'la-county', lat: 33.9653, lng: -118.1514 },
  { city: 'South Gate', slug: 'south-gate', county: 'Los Angeles County', region: 'la-county', lat: 33.9547, lng: -118.212 },
  { city: 'Commerce', slug: 'commerce', county: 'Los Angeles County', region: 'la-county', lat: 34.0006, lng: -118.1598 },
  { city: 'East Los Angeles', slug: 'east-los-angeles', county: 'Los Angeles County', region: 'la-county', lat: 34.0239, lng: -118.172 },
  { city: 'Beverly Hills', slug: 'beverly-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.0736, lng: -118.4004 },
  { city: 'Culver City', slug: 'culver-city', county: 'Los Angeles County', region: 'la-county', lat: 34.0211, lng: -118.3965 },
  { city: 'Sherman Oaks', slug: 'sherman-oaks', county: 'Los Angeles County', region: 'la-county', lat: 34.1511, lng: -118.4492, servedBy: 'woodland-hills' },
  { city: 'Encino', slug: 'encino', county: 'Los Angeles County', region: 'la-county', lat: 34.1592, lng: -118.5019 },
  { city: 'Van Nuys', slug: 'van-nuys', county: 'Los Angeles County', region: 'la-county', lat: 34.1899, lng: -118.4514 },
  // West Valley and Calabasas area (owner, December 1 2026): no pages of their own yet; their pins lead to the Woodland Hills page (our Valley office)
  { city: 'Calabasas', slug: 'calabasas', county: 'Los Angeles County', region: 'la-county', lat: 34.1367, lng: -118.6615, servedBy: 'woodland-hills' },
  { city: 'Hidden Hills', slug: 'hidden-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.1675, lng: -118.6609, servedBy: 'woodland-hills' },
  { city: 'Agoura Hills', slug: 'agoura-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.1533, lng: -118.7617, servedBy: 'woodland-hills' },
  { city: 'West Hills', slug: 'west-hills', county: 'Los Angeles County', region: 'la-county', lat: 34.1973, lng: -118.644, servedBy: 'woodland-hills' },
  { city: 'Inglewood', slug: 'inglewood', county: 'Los Angeles County', region: 'la-county', lat: 33.9617, lng: -118.3531 },
  { city: 'Alhambra', slug: 'alhambra', county: 'Los Angeles County', region: 'la-county', lat: 34.0953, lng: -118.127 },
  { city: 'South Pasadena', slug: 'south-pasadena', county: 'Los Angeles County', region: 'la-county', lat: 34.1161, lng: -118.1503, servedBy: 'pasadena' },
  // Google Trends, roofing searches December 11-18 2026 (owner, December 18 2026): LA County places with interest but no entry yet.
  // Altadena (next to Pasadena, the fire-rebuild area) and Signal Hill (inside Long Beach) lead to those city pages; the rest to the county page.
  { city: 'Altadena', slug: 'altadena', county: 'Los Angeles County', region: 'la-county', lat: 34.1897, lng: -118.1312, servedBy: 'pasadena' },
  { city: 'Glendora', slug: 'glendora', county: 'Los Angeles County', region: 'la-county', lat: 34.1361, lng: -117.8653 },
  { city: 'Covina', slug: 'covina', county: 'Los Angeles County', region: 'la-county', lat: 34.09, lng: -117.8903 },
  { city: 'Carson', slug: 'carson', county: 'Los Angeles County', region: 'la-county', lat: 33.8317, lng: -118.2817 },
  { city: 'Signal Hill', slug: 'signal-hill', county: 'Los Angeles County', region: 'la-county', lat: 33.8044, lng: -118.1678, servedBy: 'long-beach' },
  { city: 'El Segundo', slug: 'el-segundo', county: 'Los Angeles County', region: 'la-county', lat: 33.9192, lng: -118.4165 },
  { city: 'Arcadia', slug: 'arcadia', county: 'Los Angeles County', region: 'la-county', lat: 34.1397, lng: -118.0353 },
  { city: 'Pomona', slug: 'pomona', county: 'Los Angeles County', region: 'la-county', lat: 34.0551, lng: -117.75 },
  { city: 'San Dimas', slug: 'san-dimas', county: 'Los Angeles County', region: 'la-county', lat: 34.1067, lng: -117.8067 },
  { city: 'West Covina', slug: 'west-covina', county: 'Los Angeles County', region: 'la-county', lat: 34.0686, lng: -117.9389 },
  { city: 'Whittier', slug: 'whittier', county: 'Los Angeles County', region: 'la-county', lat: 33.9792, lng: -118.0328 },
  { city: 'Downey', slug: 'downey', county: 'Los Angeles County', region: 'la-county', lat: 33.9401, lng: -118.1332 },
  { city: 'Redondo Beach', slug: 'redondo-beach', county: 'Los Angeles County', region: 'la-county', lat: 33.8492, lng: -118.3884 },
  { city: 'Manhattan Beach', slug: 'manhattan-beach', county: 'Los Angeles County', region: 'la-county', lat: 33.8847, lng: -118.4109 },
  { city: 'Fullerton', slug: 'fullerton', county: 'Orange County', region: 'orange-county', lat: 33.8704, lng: -117.9243 },
  { city: 'Brea', slug: 'brea', county: 'Orange County', region: 'orange-county', lat: 33.9167, lng: -117.9006 },
  { city: 'Placentia', slug: 'placentia', county: 'Orange County', region: 'orange-county', lat: 33.8722, lng: -117.8703 },
  { city: 'Yorba Linda', slug: 'yorba-linda', county: 'Orange County', region: 'orange-county', lat: 33.8886, lng: -117.8131 },
  { city: 'Orange', slug: 'orange', county: 'Orange County', region: 'orange-county', lat: 33.7879, lng: -117.8531 },
  { city: 'Tustin', slug: 'tustin', county: 'Orange County', region: 'orange-county', lat: 33.7458, lng: -117.8261 },
  { city: 'Garden Grove', slug: 'garden-grove', county: 'Orange County', region: 'orange-county', lat: 33.7743, lng: -117.938 },
  { city: 'Costa Mesa', slug: 'costa-mesa', county: 'Orange County', region: 'orange-county', lat: 33.6411, lng: -117.9187 },
  { city: 'Mission Viejo', slug: 'mission-viejo', county: 'Orange County', region: 'orange-county', lat: 33.6, lng: -117.672 },
  { city: 'Lake Forest', slug: 'lake-forest', county: 'Orange County', region: 'orange-county', lat: 33.6469, lng: -117.6892 },
  { city: 'Laguna Niguel', slug: 'laguna-niguel', county: 'Orange County', region: 'orange-county', lat: 33.5225, lng: -117.7075 },
  { city: 'Laguna Beach', slug: 'laguna-beach', county: 'Orange County', region: 'orange-county', lat: 33.5427, lng: -117.7854 },
  { city: 'Dana Point', slug: 'dana-point', county: 'Orange County', region: 'orange-county', lat: 33.4672, lng: -117.6981 },
  { city: 'San Clemente', slug: 'san-clemente', county: 'Orange County', region: 'orange-county', lat: 33.4269, lng: -117.612 },
  { city: 'Seal Beach', slug: 'seal-beach', county: 'Orange County', region: 'orange-county', lat: 33.7414, lng: -118.1048 },
  { city: 'Riverside', slug: 'riverside', county: 'Riverside County', region: 'riverside-county', lat: 33.9533, lng: -117.3962 },
  { city: 'Corona', slug: 'corona', county: 'Riverside County', region: 'riverside-county', lat: 33.8753, lng: -117.5664 },
  { city: 'Norco', slug: 'norco', county: 'Riverside County', region: 'riverside-county', lat: 33.9311, lng: -117.5481 },
  { city: 'Eastvale', slug: 'eastvale', county: 'Riverside County', region: 'riverside-county', lat: 33.9525, lng: -117.5848 },
  { city: 'Jurupa Valley', slug: 'jurupa-valley', county: 'Riverside County', region: 'riverside-county', lat: 34.0029, lng: -117.4685 },
  { city: 'Moreno Valley', slug: 'moreno-valley', county: 'Riverside County', region: 'riverside-county', lat: 33.9425, lng: -117.2297 },
  { city: 'Perris', slug: 'perris', county: 'Riverside County', region: 'riverside-county', lat: 33.7825, lng: -117.2286 },
  { city: 'Menifee', slug: 'menifee', county: 'Riverside County', region: 'riverside-county', lat: 33.6971, lng: -117.1853 },
  { city: 'Lake Elsinore', slug: 'lake-elsinore', county: 'Riverside County', region: 'riverside-county', lat: 33.6681, lng: -117.3273 },
  { city: 'Murrieta', slug: 'murrieta', county: 'Riverside County', region: 'riverside-county', lat: 33.5539, lng: -117.2139 },
  { city: 'Temecula', slug: 'temecula', county: 'Riverside County', region: 'riverside-county', lat: 33.4936, lng: -117.1484 },
  { city: 'Chino', slug: 'chino', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0122, lng: -117.6889 },
  { city: 'Chino Hills', slug: 'chino-hills', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 33.9898, lng: -117.7326 },
  { city: 'Ontario', slug: 'ontario', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0633, lng: -117.6509 },
  { city: 'Montclair', slug: 'montclair', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0775, lng: -117.6898 },
  { city: 'Upland', slug: 'upland', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0975, lng: -117.6484 },
  { city: 'Rancho Cucamonga', slug: 'rancho-cucamonga', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.1064, lng: -117.5931 },
  { city: 'Fontana', slug: 'fontana', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0922, lng: -117.435 },
  { city: 'Rialto', slug: 'rialto', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.1064, lng: -117.3703 },
  { city: 'Colton', slug: 'colton', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0739, lng: -117.3137 },
  { city: 'Grand Terrace', slug: 'grand-terrace', county: 'San Bernardino County', region: 'san-bernardino-county', lat: 34.0339, lng: -117.3131 },
];

// Every place on the map: the cities with a page, then the others
export const ALL_PLACES = [...LOCATIONS, ...OTHER_PLACES];
// A few well-known places per county, named in the "near you" section of service and hub pages (owner, December 1 2026: visitors from the
// Inland Empire and San Jose bounced off pages that only named Los Angeles and Orange County). Kept short on purpose: a long block of
// place names reads as keyword stuffing; the county page and /service-areas/ list every place.
export const FEATURED_PLACES = {
  'la-county': ['Los Angeles', 'Santa Monica', 'Pasadena', 'Long Beach'],
  'orange-county': ['Huntington Beach', 'Newport Beach', 'Anaheim', 'Irvine'],
  'riverside-county': ['Riverside', 'Corona', 'Temecula', 'Menifee'],
  'san-bernardino-county': ['Ontario', 'Rancho Cucamonga', 'Fontana', 'Chino'],
  'santa-clara-county': ['San Jose'],
};
export const placesIn = (region) => OTHER_PLACES.filter((p) => p.region === region);
export const hasPage = (place) => LOCATIONS.some((l) => l.slug === place.slug);
// Where a place's pin and label lead: its own page, the city page that covers it (`servedBy`), or else its county page
export const placePath = (place) => (hasPage(place) ? cityPath(place.slug) : place.servedBy ? cityPath(place.servedBy) : regionPath(place.region));
// The words for that link: "Santa Monica roofing page", "Los Angeles roofing page" (West Hollywood), "Los Angeles County roofing page"
export const placeLinkName = (place) =>
  hasPage(place) ? place.city : place.servedBy ? findCity(place.servedBy).city : REGIONS.find((r) => r.slug === place.region).name;

// The places without a page, by county, as plain names (the "We also serve" lists)
export const ALSO_SERVING = REGIONS.map((r) => ({ name: r.name, region: r.slug, places: placesIn(r.slug).map((p) => p.city) })).filter((g) => g.places.length);

// A ZIP code within this many miles of a city above counts as "in our service area"
export const SERVICE_RADIUS_MI = 15;

// Counties listed as service areas for search engines
export const SERVICE_COUNTIES = ['Los Angeles County, CA', 'Orange County, CA', 'Riverside County, CA', 'San Bernardino County, CA', 'Santa Clara County, CA'];

export const findCity = (slug) => LOCATIONS.find((l) => l.slug === slug);
export const findRegion = (slug) => REGIONS.find((r) => r.slug === slug);
export const regionPath = (region) => `/service-areas/${region}/`;
export const cityPath = (slug) => regionPath(findCity(slug).region) + slug + '/';
export const citiesIn = (region) => LOCATIONS.filter((l) => l.region === region);
