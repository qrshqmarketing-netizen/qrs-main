// The project pages (/projects/<name>/), for "Recent projects" links from the service and city pages they relate to, and for the
// home page hero photos. The list itself is PROJECT_PAGES in data/pages/projects.js (newest first, the order of the Projects
// page): add a new project there and it shows up everywhere. Each project lists the pages it relates to in `related`
// (data/pages/*-project.js) and has a short `label` for the link.
import { HOLLYWOOD_HILLS_PROJECT as hollywood } from './pages/hollywood-hills-project';
import { SAN_BERNARDINO_PROJECT as inland } from './pages/san-bernardino-project';
import { LOCATIONS } from './locations';
import { LA_90029_PROJECT as commercial } from './pages/la-90029-project';
import { WESTMINSTER_COMMERCIAL_PROJECT as warehouse } from './pages/westminster-commercial-project';
import { LA_90063_HILLSIDE_PROJECT as hillside } from './pages/la-90063-hillside-project';
import { LA_90065_PROJECT as solar } from './pages/la-90065-project';
import { RIVERSIDE_PROJECT as riverside } from './pages/riverside-project';
import { LA_90048_PROJECT as valley } from './pages/la-90048-project';
import { LA_90020_PROJECT as apartments } from './pages/la-90020-project';
import { GARDEN_GROVE_TILE_PROJECT as relay } from './pages/garden-grove-tile-project';
import { SOUTH_PASADENA_PROJECT as cool } from './pages/south-pasadena-project';
import { WEST_HOLLYWOOD_FLAT_PROJECT as townhomes } from './pages/west-hollywood-flat-project';
import { GARDEN_GROVE_PROJECT as tearoff } from './pages/garden-grove-project';
import { MID_WILSHIRE_PROJECT as tile } from './pages/mid-wilshire-project';
import { HUNTINGTON_BEACH_FLAT_PROJECT as coastal } from './pages/huntington-beach-flat-project';
import { PROJECT_PAGES } from './pages/projects';

export { PROJECT_PAGES };

// The home page hero rotates through these projects' cover photos (app/page.js), newest first
export const LATEST_PROJECTS = PROJECT_PAGES;

// Links to the projects that list `href` (a service or city page) as related: [{ href, label }]
export const projectsRelatedTo = (href) => PROJECT_PAGES.filter((p) => p.related?.includes(href)).map((p) => ({ href: p.path, label: p.label }));

// The project pages that list `href` (a service or city page) as related, newest first, as full project objects (for the stacked project cards)
export const projectPagesFor = (href, limit = 4) => PROJECT_PAGES.filter((p) => p.related?.includes(href)).slice(0, limit);

// The projects a service or hub page shows, matched to the page's topic (owner, October 22 2026: "the projects on those pages should match
// the topic of the page"). A project's roof types come from its own address (tile, flat, shingle; a tile and flat job is both, tile first),
// the page's from its section in the address (/tile-roofing/, /flat-roofing/ ...). Each project scores: listed in this page's `related` (100), its main roof is the page's
// roof (40) or one of its roofs is (20), related to a page under this hub or in the same section (10), the same kind of work, repair,
// replacement or installation (5). On a page about one roof type only projects with that roof are shown (none on the metal pages until a
// metal job is published); commercial pages show only commercial projects, and residential pages never show a commercial one. Pages with no roof type (inspection, maintenance
// plans, financing, the repair and replacement hubs) show the best matches, then the newest. Highest score first, newest first within a
// score, up to `limit`. Returns { projects, exact, roof, heading } (heading: for the section, with one underlined word).
const KINDS = ['repair', 'replacement', 'installation'];
const ROOF_TYPES = ['tile', 'flat', 'shingle', 'metal'];
// A project can name its roofs itself (`roofs`), when its address also names the roof it had before
export const projectRoofs = (p) => p.roofs || [/tile/.test(p.path) && 'tile', /flat/.test(p.path) && 'flat', /shingle|full-roof/.test(p.path) && 'shingle'].filter(Boolean);

export function projectsShownOn(href, limit = 4) {
  const roof = ROOF_TYPES.find((r) => href.includes(`/${r}-roofing/`)); // the roof a page is about, from its section (/tile-roofing/ ...)
  const parent = href.replace(/[^/]+\/$/, '');
  const kind = KINDS.find((k) => href.includes(k));
  const commercial = href.startsWith('/commercial-roofing/');
  const scored = PROJECT_PAGES.map((p, order) => {
    const related = p.related || [];
    const roofs = projectRoofs(p);
    let score = related.includes(href) ? 100 : 0;
    if (roof && roofs[0] === roof) score += 40;
    else if (roof && roofs.includes(roof)) score += 20;
    if (related.some((r) => r !== href && (r.startsWith(href) || (parent.split('/').length > 3 && r.startsWith(parent))))) score += 10;
    if (kind && (p.path.includes(kind) || related.some((r) => r.includes(kind)))) score += 5;
    const commercialJob = related.some((r) => r.startsWith('/commercial-roofing/'));
    // a commercial job is never shown on the residential roof pages (/residential-roofing/...), only on commercial and general pages
    const fits = commercial ? commercialJob : (!roof || score >= 20) && !(commercialJob && href.startsWith('/residential-roofing/'));
    return { p, score, order, fits };
  });
  const ranked = scored.filter((x) => x.fits).sort((a, b) => b.score - a.score || a.order - b.order).map((x) => x.p);
  // A page about no one roof shows a mix (the best tile, flat and shingle job first), so it doesn't read as shingle-only
  // (projects listed in this page's `related` always come first, in their own order)
  const own = ranked.filter((p) => p.related?.includes(href));
  const rest = ranked.filter((p) => !own.includes(p));
  const mixed = roof ? ranked : [...own, ...new Set([...rest.filter((p, i) => rest.findIndex((q) => projectRoofs(q)[0] === projectRoofs(p)[0]) === i), ...rest])];
  const projects = mixed.slice(0, limit);
  const exact = projects.length > 0 && projects[0].related?.includes(href);
  const heading = exact ? 'This work, on real __roofs__' : roof ? `Recent ${roof} roof __projects__` : 'Recent roofing __projects__';
  return { projects, exact, roof, heading };
}

// One-based gallery positions, not file numbers. Each cover keeps its original
// alt text. For systems without a completed example, show preparation work.
const covers = {
  '/residential-roofing/': [valley, 10],
  '/residential-roofing/hoa-multi-family/': [apartments, 1],
  '/residential-roofing/attic-ventilation/': [solar, 11],
  '/residential-roofing/cool-roofing/': [cool, 1],
  '/residential-roofing/shingle-roofing/': [solar, 7],
  '/residential-roofing/shingle-roofing/installation/': [hillside, 7],
  '/residential-roofing/shingle-roofing/repair/': [valley, 3],
  '/residential-roofing/shingle-roofing/replacement/': [hillside, 8],
  '/residential-roofing/tile-roofing/': [tile, 3],
  '/residential-roofing/tile-roofing/lift-and-relay/': [relay, 2],
  '/residential-roofing/tile-roofing/repair/': [relay, 9],
  '/residential-roofing/tile-roofing/replacement/': [tile, 2],
  '/residential-roofing/tile-roofing/slate/': [hillside, 5],
  '/residential-roofing/tile-roofing/concrete/': [hillside, 2],
  '/residential-roofing/flat-roofing/': [cool, 6],
  '/residential-roofing/flat-roofing/installation/': [townhomes, 8],
  '/residential-roofing/flat-roofing/repair/': [coastal, 3],
  '/residential-roofing/flat-roofing/replacement/': [coastal, 6],
  '/residential-roofing/flat-roofing/torch-down/': [townhomes, 10],
  '/residential-roofing/metal-roofing/': [hillside, 1],
  '/residential-roofing/metal-roofing/standing-seam/': [hillside, 6],
  '/residential-roofing/metal-roofing/repair/': [hillside, 3],
  '/roof-repair/': [relay, 10],
  '/roof-repair/storm-damage/': [coastal, 2],
  '/roof-replacement/': [tearoff, 6],
  '/roof-inspection/': [solar, 4],
  '/roof-maintenance-plans/': [solar, 8],
  '/roof-financing/': [hillside, 10],

  '/commercial-roofing/': [commercial, 1],
  '/commercial-roofing/inspection/': [commercial, 9],
  '/commercial-roofing/maintenance/': [warehouse, 18],
  '/commercial-roofing/repair/': [commercial, 8],
  '/commercial-roofing/replacement/': [warehouse, 8],
  '/commercial-roofing/industrial/': [warehouse, 19],
  '/commercial-roofing/industrial-roof-repair/': [warehouse, 13],
  '/commercial-roofing/warehouses/': [warehouse, 7],
  '/commercial-roofing/malls/': [warehouse, 9],
  '/commercial-roofing/property-managers/': [commercial, 11],
  '/commercial-roofing/office-buildings/': [commercial, 4],
  '/commercial-roofing/shops/': [commercial, 6],
  '/commercial-roofing/retail/': [commercial, 2],
  '/commercial-roofing/churches/': [commercial, 10],
  '/commercial-roofing/orange-county/': [warehouse, 6],

  '/about-us/': [relay, 5],
  '/careers/': [hillside, 4],
  '/contractors/': [tearoff, 1],
  '/credentials/': [hillside, 17],
  '/projects/': [tile, 1],
  '/contact-us/': [relay, 3],
  '/roofing-faq/': [valley, 5],
  '/roofing-glossary/': [solar, 12],
  '/blog/': [valley, 7],
  '/service-areas/': [solar, 6],
  '/service-areas/la-county/': [hillside, 9],
  '/service-areas/orange-county/': [coastal, 9],
  '/service-areas/san-bernardino-county/': [inland, 1],
  '/service-areas/riverside-county/': [riverside, 2],
  '/service-areas/santa-clara-county/': [valley, 2],
  '/service-areas/santa-clara-county/san-jose/': [solar, 9],
  '/service-areas/la-county/los-angeles/': [solar, 3],
  '/service-areas/la-county/hollywood-hills/': [hollywood, 1],
  '/service-areas/la-county/pasadena/': [cool, 3],
  '/service-areas/la-county/long-beach/': [coastal, 7],
  '/service-areas/la-county/mid-wilshire/': [tile, 4],
  '/service-areas/orange-county/newport-beach/': [coastal, 8],
  '/service-areas/la-county/vernon/': [warehouse, 17],
};

export function projectCover(href, isCommercial = false) {
  const path = href.replace(/^\/es\//, '/');
  if (path === '/reviews/') {
    return {
      src: '/images/contact-hero-homeowners-phone.webp',
      alt: 'Two homeowners smiling as they look at a phone outside their home',
      position: '50% 39%',
    };
  }
  if (path === '/roof-repair/flashing/') {
    return { src: '/images/roofscan-360-roofer-tablet-chimney-flashing-v2.webp', alt: 'A roofer with a tablet pointing at worn flashing around a chimney' };
  }
  if (path === '/roof-repair/fire-damage/') {
    return { src: '/images/shingle-roof-replacement-tear-off-crew-drone-view.webp', alt: 'A crew tearing a damaged roof down to the deck' };
  }
  if (path === '/roof-repair/emergency/') {
    return {
      src: '/images/emergency-roof-repair-hero.webp',
      alt: 'A roofer reviews a tablet with two homeowners beside a home with a blue roof tarp',
      position: '50% 30%',
    };
  }
  const [project, number] = covers[path] || [];
  if (project && PROJECT_PAGES.includes(project) && project.photos[number - 1]) {
    return project.photos[number - 1];
  }

  // Use the nearest documented job when a city has no project of its own.
  const business = isCommercial || path.startsWith('/commercial-roofing/');
  const { projects } = projectsShownOn(business ? '/commercial-roofing/' : path, PROJECT_PAGES.length);
  const candidates = projects.filter((p) => business || !p.related?.some((link) => link.startsWith('/commercial-roofing/')));
  const city = LOCATIONS.find((place) => path === `/service-areas/${place.region}/${place.slug}/`);
  const exact = candidates.find((p) => p.related?.includes(path) || (city && p.place?.startsWith(city.city + ',')));
  if (city && !exact) {
    const distance = ({ geo: [lat, lng] }) => (lat - city.lat) ** 2 + ((lng - city.lng) * Math.cos(city.lat * Math.PI / 180)) ** 2;
    candidates.sort((a, b) => distance(a) - distance(b));
  }
  const fallback = exact || candidates[0] || (business ? commercial : solar);
  return { src: fallback.image, alt: fallback.imageAlt };
}
