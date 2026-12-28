// Every page, in site order, with the text AI assistants should know about it.
// llms.txt, llms-full.txt and the OKF knowledge bundle (lib/aiFiles.js) are built from this list.
//
// A page: { path, kind, group, parent, label, name, title, description, keyword, summary, paragraphs, lists, faqs }
//   kind: 'home' | 'hub' | 'service' | 'areas' | 'region' | 'city' | 'about' | 'careers' | 'contact' | 'reviews' | 'projects' | 'project' | 'legal'
//   group: 'company' | 'services' | 'residential' | 'commercial' | 'service-areas'; parent: the address of the page above it
//   label: short link text; name: the page's H1; title/description: its meta title and description
//   lists: [{ heading, items: [{ title, text?, bullets?, href? }] }] (process steps, reasons to choose QRS, and so on)
// Text may contain the data files' [links](/path/) and **bold**.

import { ABOUT_LINK, ACCESSIBILITY_LINK, BLOG_LINK, blogPath, CAREERS_LINK, CONTACT_LINK, CONTRACTORS_LINK, CREDENTIALS_LINK, LOCATIONS_LINK, PRIVACY_LINK, PROGRAMS, PROJECTS_LINK, RESIDENTIAL, RESIDENTIAL_TYPES, REVIEWS_LINK, TERMS_LINK } from '@/data/catalog';
import { COMMERCIAL, COOL, EMERGENCY, FINANCING, FIRE, FLASHING, HOA, INSPECTION, SECTIONS, STORM, SERVICE_HUB_PAGES, VENTILATION, cardFor, sectionPages as pagesOf, serviceHref } from '@/data/content';
import { PUBLISHED_POSTS } from '@/data/blog/posts';
import { FAQS } from '@/data/faqs';
import { LOCATION_PAGES } from '@/data/locationPages';
import { ALSO_SERVING, citiesIn, cityPath, LOCATIONS, REGIONS, regionPath } from '@/data/locations';
import { ABOUT_PAGE } from '@/data/pages/about';
import { CAREERS_PAGE } from '@/data/pages/careers';
import { BLOG_PAGE } from '@/data/pages/blog';
import { CONTACT_PAGE } from '@/data/pages/contact';
import { CONTRACTORS_PAGE } from '@/data/pages/contractors';
import { CREDENTIALS_PAGE, CREDENTIALS_PUBLIC } from '@/data/pages/credentials';
import { GLOSSARY_PAGE } from '@/data/pages/glossary';
import { FAQ_PAGE } from '@/data/pages/roofingFaq';
import { CARE_PLAN } from '@/data/pages/carePlan';
import { ACCESSIBILITY, PRIVACY_POLICY, TERMS } from '@/data/pages/legal';
import { LOCATIONS_PAGE } from '@/data/pages/locations';
import { PROJECTS_PAGE } from '@/data/pages/projects';
import { HOLLYWOOD_HILLS_PROJECT } from '@/data/pages/hollywood-hills-project';
import { MID_WILSHIRE_PROJECT } from '@/data/pages/mid-wilshire-project';
import { PANORAMA_CITY_PROJECT } from '@/data/pages/panorama-city-project';
import { GARDEN_GROVE_PROJECT } from '@/data/pages/garden-grove-project';
import { SHOW_GARDEN_GROVE } from '@/data/pages/projects';
import { GRANADA_HILLS_PROJECT } from '@/data/pages/granada-hills-project';
import { HACIENDA_HEIGHTS_PROJECT } from '@/data/pages/hacienda-heights-project';
import { PICO_RIVERA_PROJECT } from '@/data/pages/pico-rivera-project';
import { WESTMINSTER_COMMERCIAL_PROJECT } from '@/data/pages/westminster-commercial-project';
import { LA_90057_PROJECT } from '@/data/pages/la-90057-project';
import { LA_90061_PROJECT } from '@/data/pages/la-90061-project';
import { LA_90020_PROJECT } from '@/data/pages/la-90020-project';
import { WEST_HOLLYWOOD_FLAT_PROJECT } from '@/data/pages/west-hollywood-flat-project';
import { HUNTINGTON_BEACH_FLAT_PROJECT } from '@/data/pages/huntington-beach-flat-project';
import { EAST_LOS_ANGELES_PROJECT } from '@/data/pages/east-los-angeles-project';
import { SAN_DIMAS_PROJECT } from '@/data/pages/san-dimas-project';
import { SOUTH_PASADENA_PROJECT } from '@/data/pages/south-pasadena-project';
import { GARDEN_GROVE_TILE_PROJECT } from '@/data/pages/garden-grove-tile-project';
import { LA_90029_PROJECT } from '@/data/pages/la-90029-project';
import { LA_90048_PROJECT } from '@/data/pages/la-90048-project';
import { LA_90063_HILLSIDE_PROJECT } from '@/data/pages/la-90063-hillside-project';
import { LA_90065_PROJECT } from '@/data/pages/la-90065-project';
import { RIVERSIDE_PROJECT } from '@/data/pages/riverside-project';
import { GARDEN_GROVE_FLAT_PROJECT } from '@/data/pages/garden-grove-flat-project';
import { PLACENTIA_PROJECT } from '@/data/pages/placentia-project';
import { DOWNEY_PROJECT } from '@/data/pages/downey-project';
import { BURBANK_PROJECT } from '@/data/pages/burbank-project';
import { ENCINO_PROJECT } from '@/data/pages/encino-project';
import { SAN_BERNARDINO_PROJECT } from '@/data/pages/san-bernardino-project';
import { LADERA_HEIGHTS_PROJECT } from '@/data/pages/ladera-heights-project';
import { VENICE_PROJECT } from '@/data/pages/venice-project';
import { WHITE_FLAT_PROJECT } from '@/data/pages/white-flat-roof-project';
import { SAN_PEDRO_FULL_ROOF_PROJECT } from '@/data/pages/san-pedro-full-roof-project';
import { SAN_PEDRO_PROJECT } from '@/data/pages/san-pedro-project';
import { RESIDENTIAL_PAGE } from '@/data/pages/residential';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';
import { REPAIR_SECTIONS } from '@/data/pages/repairSections';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';
import { REVIEW_DESTINATIONS, REVIEWS_PAGE } from '@/data/pages/reviews';
import { REGION_PAGES } from '@/data/regionPages';
import { SERVICES } from '@/data/services';
import { BUSINESS, COMPANY, HOME_DESCRIPTION, HOME_H1, HOME_TITLE, OFFICES } from '@/data/site';
import { formatDate } from './dates';
import { QUOTE_PAGE } from '@/data/pages/freeRoofEstimate';
import { plainText } from './richText';

const processList = (process) => process && { heading: process.subheading || process.heading, items: process.steps };
const CORE_VALUES = { heading: 'Our core values', items: COMPANY.values };
const pointsList = (block) => block && { heading: block.heading, items: block.points || block.items };

// A service page (section services and the stand-alone rain gutters and HOA pages)
const servicePage = (path, page, group, parent) => ({
  path,
  kind: 'service',
  group,
  parent,
  label: page.title,
  name: page.h1 || page.title,
  title: page.metaTitle,
  description: page.metaDescription,
  keyword: page.keyword,
  summary: page.hero.intro,
  // A page rewritten with a `story` (ServiceStory) has its statement, paragraph and principles instead of the overview, process and why blocks
  paragraphs: page.story
    ? [page.story.lead, page.story.text, ...(page.about?.paragraphs || []), ...(page.sections || []).flatMap((s) => s.paragraphs)].filter(Boolean)
    : [...page.overview.paragraphs, ...(page.sections || []).flatMap((s) => s.paragraphs)],
  lists: (page.story
    ? [...(page.story.first || page.story.roofs ? [{ heading: page.story.label, items: page.story.first || page.story.roofs }] : []), { heading: page.story.heading, items: page.story.principles.map((p) => ({ title: p.title, text: p.text })) }, ...(page.sections || []).map(pointsList)]
    : [...(page.sections || []).map(pointsList), processList(page.process), pointsList(page.why)]
  ).filter(Boolean),
  faqs: page.faqs,
});

// A roof-type or commercial hub and its service pages
const sectionPages = (section, group) => [
  {
    path: section.href,
    kind: 'hub',
    group,
    parent: section.parent ? section.parent.href : '/',
    label: section.label,
    name: section.hub.hero.heading,
    title: section.hub.metaTitle,
    description: section.hub.metaDescription,
    keyword: section.hub.keyword,
    summary: section.hub.hero.intro,
    paragraphs: section.hub.overview.paragraphs,
    lists: [
      { heading: section.hub.cards.heading, items: pagesOf(section).map((s) => ({ title: s.title, text: s.card, href: serviceHref(section, s) })) },
      pointsList(section.hub.highlights),
      ...(section.key === 'commercial' ? [{ heading: COMMERCIAL_SECTIONS.services.heading, items: COMMERCIAL_SECTIONS.services.rows.map((r) => ({ title: r.when, text: r.text, href: r.href })) }] : []),
    ],
    faqs: section.hub.faqs,
  },
  ...pagesOf(section).map((s) => servicePage(serviceHref(section, s), s, group, section.href)),
];

const cityPage = (location) => {
  const page = LOCATION_PAGES[location.slug];
  return {
    path: cityPath(location.slug),
    kind: 'city',
    group: 'service-areas',
    parent: regionPath(location.region),
    label: `${location.city} Roofing`,
    name: page.hero.heading,
    title: page.metaTitle,
    description: page.metaDescription,
    keyword: page.keyword,
    summary: page.hero.sub,
    paragraphs: page.intro.paragraphs,
    lists: [
      { heading: `Neighborhoods we serve in ${location.city}`, items: page.neighborhoods.map((n) => ({ title: n })) },
      { heading: 'Roof conditions we plan for', items: page.considerations },
      { heading: 'Nearby service areas', items: page.nearby.map((slug) => ({ title: `${LOCATIONS.find((l) => l.slug === slug).city} Roofing`, href: cityPath(slug) })) },
    ],
    faqs: page.faqs,
    city: location.city,
    county: location.county,
  };
};

const residentialSections = SECTIONS.filter((s) => s.parent === RESIDENTIAL);

// A service-first hub (/roof-repair/, …)
const serviceHubPage = (h) => ({
  path: h.href,
  kind: 'hub',
  group: 'services',
  parent: '/',
  label: h.label,
  name: h.hub.hero.heading,
  title: h.hub.metaTitle,
  description: h.hub.metaDescription,
  keyword: h.hub.keyword,
  summary: h.hub.hero.intro,
  paragraphs: h.hub.overview.paragraphs,
  lists: [
    { heading: h.hub.cards.heading, items: h.cards.map(cardFor).filter(Boolean).map((c) => ({ title: c.title, text: c.text, href: c.href })) },
    pointsList(h.hub.highlights),
    ...(h.key === 'repair' ? [
      { heading: REPAIR_SECTIONS.tracer.heading, items: REPAIR_SECTIONS.tracer.spots.map((x) => ({ title: x.label, text: x.from, href: x.href })) },
      { heading: REPAIR_SECTIONS.menu.heading, items: REPAIR_SECTIONS.menu.roofs.flatMap((r) => r.rows.map(([title, text]) => ({ title: `${r.title}: ${title}`, text }))) },
    ] : []),
    ...(h.key === 'replacement' ? [
      { heading: REPLACEMENT_SECTIONS.days.heading, items: REPLACEMENT_SECTIONS.days.steps.map((x) => ({ title: x.when, text: `${x.roof} ${x.house}` })) },
      { heading: REPLACEMENT_SECTIONS.options.heading, items: REPLACEMENT_SECTIONS.options.items.map((x) => ({ title: x.title, text: `${x.fits}. ${x.know}`, href: x.href })) },
    ] : []),
  ],
  faqs: h.hub.faqs,
});

const regionPage = (r) => {
  const page = REGION_PAGES[r.slug];
  return {
    path: regionPath(r.slug),
    kind: 'region',
    group: 'service-areas',
    parent: LOCATIONS_LINK.href,
    label: `${r.name} Roofing`,
    name: page.hero.heading,
    title: page.metaTitle,
    description: page.metaDescription,
    keyword: page.keyword,
    summary: page.hero.intro,
    paragraphs: page.intro.paragraphs,
    lists: [
      { heading: `Cities we serve in ${r.name}`, items: citiesIn(r.slug).map((l) => ({ title: `${l.city} Roofing`, text: LOCATION_PAGES[l.slug].hero.sub, href: cityPath(l.slug) })) },
      ...ALSO_SERVING.filter((g) => g.region === r.slug).map((g) => ({ heading: `More places we serve in ${r.name}`, items: g.places.map((title) => ({ title })) })),
      { heading: 'Roof conditions we plan for', items: page.considerations },
    ],
    faqs: page.faqs,
  };
};

// Privacy policy and terms: each section becomes a list
const legalPage = (path, page) => ({
  path,
  kind: 'legal',
  group: 'company',
  parent: '/',
  label: page.title,
  name: page.h1 || page.title,
  title: page.metaTitle,
  description: page.metaDescription,
  keyword: page.keyword,
  summary: page.intro,
  paragraphs: [],
  lists: page.sections.map((s) => ({ heading: s.heading, items: [...(s.paragraphs || []), ...(s.items || []), ...(s.after || [])].map((text) => ({ text })) })),
  faqs: [],
});

// A blog post block (data/blog/posts.js) as list items: subheadings become bold items, tables one item per row
function postBlockItems(block) {
  if (typeof block === 'string') return [{ text: block }];
  if (block.h3) return [{ title: block.h3 }];
  if (block.note) return [{ text: block.note }];
  if (block.pov) return [{ title: 'Our point of view', text: block.pov }];
  if (block.img) return block.caption ? [{ text: block.caption }] : [];
  if (block.list || block.checklist) return (block.list || block.checklist).map((text) => ({ text }));
  if (block.steps) return block.steps.map((text, i) => ({ text: `${i + 1}. ${text}` }));
  if (block.table) {
    const { head, rows } = block.table;
    return rows.map(([first, ...rest]) => ({ title: first, text: rest.map((cell, i) => `${head[i + 1]}: ${cell}`).join(' ') }));
  }
  return [];
}

// The list of every page, with the blog articles passed in: buildPageIndex(posts). PAGE_INDEX (below) is the version with the articles from the
// site files; lib/siteIndex.js builds it with the published articles from the dashboard.
export const buildPageIndex = (posts, homeFaqs = FAQS) => [
  {
    path: '/',
    kind: 'home',
    group: 'company',
    label: 'Home',
    name: HOME_H1,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    summary: 'Clear inspections. Straightforward estimates. Clean workmanship.',
    paragraphs: [], // the brand film's description was here until the film left the home page (owner, October 19 2026)
    lists: [{ heading: 'Roofing services', items: SERVICES.map((s) => ({ title: s.title, text: s.text, href: s.href })) }],
    faqs: homeFaqs,
  },
  {
    path: RESIDENTIAL.href,
    kind: 'hub',
    group: 'residential',
    parent: '/',
    label: RESIDENTIAL.label,
    name: RESIDENTIAL_PAGE.hero.heading,
    title: RESIDENTIAL_PAGE.metaTitle,
    description: RESIDENTIAL_PAGE.metaDescription,
    keyword: RESIDENTIAL_PAGE.keyword,
    summary: RESIDENTIAL_PAGE.hero.intro,
    paragraphs: RESIDENTIAL_PAGE.overview.paragraphs,
    lists: [
      { heading: RESIDENTIAL_PAGE.cards.heading, items: RESIDENTIAL_TYPES.map((t) => ({ title: t.label, text: t.blurb, href: t.href })) },
      { heading: RESIDENTIAL_PAGE.finder.heading, items: RESIDENTIAL_PAGE.finder.rows },
      ...['signs', 'answers'].map((k) => ({ heading: RESIDENTIAL_SECTIONS[k].heading, items: RESIDENTIAL_SECTIONS[k].items })),
    ],
    faqs: RESIDENTIAL_PAGE.faqs,
  },
  ...SERVICE_HUB_PAGES.map(serviceHubPage),
  ...[EMERGENCY, STORM, FLASHING, FIRE, INSPECTION, FINANCING].map((p) => servicePage(p.href, p.page, 'services', p.parent?.href || '/')),
  {
    // The Free Online Roof Estimate page (app/free-roof-estimate/page.js): the Instant Quote as a page of its own
    path: QUOTE_PAGE.path,
    kind: 'service',
    group: 'services',
    parent: '/',
    label: QUOTE_PAGE.label,
    name: plainText(QUOTE_PAGE.heading),
    title: QUOTE_PAGE.metaTitle,
    description: QUOTE_PAGE.metaDescription,
    keyword: QUOTE_PAGE.keyword,
    summary: QUOTE_PAGE.intro,
    paragraphs: [QUOTE_PAGE.intro, ...QUOTE_PAGE.written.paragraphs, QUOTE_PAGE.financing],
    lists: [
      { heading: QUOTE_PAGE.steps.heading, items: QUOTE_PAGE.steps.items },
      { heading: QUOTE_PAGE.factors.heading, items: QUOTE_PAGE.factors.items },
      { heading: QUOTE_PAGE.materials.heading, items: QUOTE_PAGE.materials.items },
    ],
    faqs: QUOTE_PAGE.faqs,
  },
  {
    // The Roof Care Plan: a bespoke page (app/roof-maintenance-plans/page.js), not the generic
    // ServicePage template, so it gets a hand-built entry (like Contractors below) instead of servicePage().
    path: PROGRAMS.plans.href,
    kind: 'service',
    group: 'services',
    parent: '/',
    label: PROGRAMS.plans.label,
    name: CARE_PLAN.hero.heading,
    title: CARE_PLAN.metaTitle,
    description: CARE_PLAN.metaDescription,
    keyword: CARE_PLAN.keyword,
    summary: CARE_PLAN.hero.intro,
    paragraphs: [CARE_PLAN.scope.intro, ...CARE_PLAN.tuneUp.paragraphs],
    lists: [
      { heading: 'Plans and pricing', items: CARE_PLAN.plans.map((p) => ({ title: `${p.name} — $${p.prices.small}–$${p.prices.large}/year`, text: `${p.tagline}. ${p.visits}.` })) },
      { heading: 'Every visit includes', items: CARE_PLAN.scope.included.map((i) => ({ title: i.title, text: i.text })) },
      { heading: 'Not included', items: CARE_PLAN.scope.excluded.map((text) => ({ text })) },
      { heading: CARE_PLAN.byRoof.heading, items: CARE_PLAN.byRoof.items },
      { heading: CARE_PLAN.tuneUp.heading, items: CARE_PLAN.tuneUp.points },
      { heading: CARE_PLAN.schedule.heading, items: CARE_PLAN.schedule.steps.map((s) => ({ title: s.title, text: s.text })) },
      { heading: CARE_PLAN.memberBenefits.heading, items: CARE_PLAN.memberBenefits.points.map((p) => ({ title: p.title, text: p.text })) },
    ],
    faqs: CARE_PLAN.faqs,
  },
  ...residentialSections.flatMap((s) => sectionPages(s, 'residential')),
  // Rain Gutters is hidden for now (see app/residential-roofing/rain-gutters/page.js)
  servicePage(HOA.href, HOA.page, 'residential', RESIDENTIAL.href),
  servicePage(VENTILATION.href, VENTILATION.page, 'residential', RESIDENTIAL.href),
  servicePage(COOL.href, COOL.page, 'residential', RESIDENTIAL.href),
  ...sectionPages(COMMERCIAL, 'commercial'),
  {
    path: CONTRACTORS_LINK.href,
    kind: 'service',
    group: 'commercial',
    parent: '/',
    label: 'Contractor Partnerships',
    name: CONTRACTORS_PAGE.hero.heading,
    title: CONTRACTORS_PAGE.metaTitle,
    description: CONTRACTORS_PAGE.metaDescription,
    keyword: CONTRACTORS_PAGE.keyword,
    summary: CONTRACTORS_PAGE.hero.intro,
    paragraphs: [...CONTRACTORS_PAGE.overview.paragraphs, ...CONTRACTORS_PAGE.whiteLabel.paragraphs],
    lists: [pointsList(CONTRACTORS_PAGE.audiences), pointsList(CONTRACTORS_PAGE.whiteLabel), processList(CONTRACTORS_PAGE.process), pointsList(CONTRACTORS_PAGE.why)],
    faqs: CONTRACTORS_PAGE.faqs,
  },
  ...(CREDENTIALS_PUBLIC ? [{
    path: CREDENTIALS_LINK.href,
    kind: 'about',
    group: 'company',
    parent: '/',
    label: 'Credentials',
    name: CREDENTIALS_PAGE.hero.heading,
    title: CREDENTIALS_PAGE.metaTitle,
    description: CREDENTIALS_PAGE.metaDescription,
    keyword: CREDENTIALS_PAGE.keyword,
    summary: CREDENTIALS_PAGE.hero.intro,
    paragraphs: [CREDENTIALS_PAGE.license.text, CREDENTIALS_PAGE.manufacturers.intro],
    lists: [
      { heading: 'License', items: CREDENTIALS_PAGE.license.facts.map((f) => ({ title: f.label, text: f.value })) },
      { heading: 'Manufacturer certifications', items: CREDENTIALS_PAGE.manufacturers.items.map((m) => ({ title: m.program ? `${m.name} ${m.program}` : m.name })) },
      { heading: 'On every job', items: CREDENTIALS_PAGE.standards.items },
    ],
    faqs: CREDENTIALS_PAGE.faqs,
  }] : []),
  {
    path: FAQ_PAGE.path,
    kind: 'faq',
    group: 'company',
    parent: '/',
    label: 'Roofing FAQ',
    name: FAQ_PAGE.heading,
    title: FAQ_PAGE.metaTitle,
    description: FAQ_PAGE.metaDescription,
    keyword: FAQ_PAGE.keyword,
    summary: FAQ_PAGE.intro,
    paragraphs: [],
    lists: [],
    faqs: [], // the answers are listed with the pages they come from
  },
  {
    path: GLOSSARY_PAGE.path,
    kind: 'glossary',
    group: 'blog',
    parent: '/',
    label: 'Roofing Glossary',
    name: GLOSSARY_PAGE.hero.heading,
    title: GLOSSARY_PAGE.metaTitle,
    description: GLOSSARY_PAGE.metaDescription,
    keyword: GLOSSARY_PAGE.keyword,
    summary: GLOSSARY_PAGE.hero.intro,
    paragraphs: [],
    lists: GLOSSARY_PAGE.groups.map((g) => ({ heading: g.title, items: g.terms.map((t) => ({ title: t.term, text: t.def, href: t.href })) })),
    faqs: [],
  },
  {
    path: LOCATIONS_LINK.href,
    kind: 'areas',
    group: 'service-areas',
    parent: '/',
    label: 'Roofing Service Areas',
    name: LOCATIONS_PAGE.hero.heading,
    title: LOCATIONS_PAGE.metaTitle,
    description: LOCATIONS_PAGE.metaDescription,
    keyword: LOCATIONS_PAGE.keyword,
    summary: LOCATIONS_PAGE.hero.intro,
    paragraphs: [],
    lists: REGIONS.map((r) => r.name).map((county) => ({
      heading: county,
      items: [
        ...LOCATIONS.filter((l) => l.county === county).map((l) => ({ title: `${l.city} Roofing`, text: LOCATION_PAGES[l.slug].hero.sub, href: cityPath(l.slug) })),
        ...ALSO_SERVING.filter((g) => g.name === county).flatMap((g) => g.places.map((title) => ({ title }))),
      ],
    })),
    faqs: LOCATIONS_PAGE.faqs,
  },
  ...REGIONS.flatMap((r) => [regionPage(r), ...citiesIn(r.slug).map(cityPage)]),
  {
    path: PROJECTS_LINK.href,
    kind: 'projects',
    group: 'company',
    parent: '/',
    label: 'Roofing Projects',
    name: PROJECTS_PAGE.hero.heading,
    title: PROJECTS_PAGE.metaTitle,
    description: PROJECTS_PAGE.metaDescription,
    keyword: PROJECTS_PAGE.keyword,
    summary: PROJECTS_PAGE.hero.intro,
    paragraphs: [PROJECTS_PAGE.hero.more],
    lists: [],
    faqs: [],
  },
  {
    path: MID_WILSHIRE_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: 'Tile & Flat Roofing in Mid-Wilshire 90019',
    name: MID_WILSHIRE_PROJECT.title,
    title: MID_WILSHIRE_PROJECT.title,
    description: MID_WILSHIRE_PROJECT.description,
    keyword: MID_WILSHIRE_PROJECT.keyword,
    summary: MID_WILSHIRE_PROJECT.paragraphs[0],
    paragraphs: MID_WILSHIRE_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: SAN_PEDRO_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: SAN_PEDRO_PROJECT.title,
    name: SAN_PEDRO_PROJECT.title,
    title: SAN_PEDRO_PROJECT.title,
    description: SAN_PEDRO_PROJECT.description,
    keyword: SAN_PEDRO_PROJECT.keyword,
    summary: SAN_PEDRO_PROJECT.paragraphs[0],
    paragraphs: SAN_PEDRO_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: SAN_PEDRO_FULL_ROOF_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: SAN_PEDRO_FULL_ROOF_PROJECT.title,
    name: SAN_PEDRO_FULL_ROOF_PROJECT.title,
    title: SAN_PEDRO_FULL_ROOF_PROJECT.title,
    description: SAN_PEDRO_FULL_ROOF_PROJECT.description,
    keyword: SAN_PEDRO_FULL_ROOF_PROJECT.keyword,
    summary: SAN_PEDRO_FULL_ROOF_PROJECT.paragraphs[0],
    paragraphs: SAN_PEDRO_FULL_ROOF_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: WESTMINSTER_COMMERCIAL_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: WESTMINSTER_COMMERCIAL_PROJECT.title,
    name: WESTMINSTER_COMMERCIAL_PROJECT.title,
    title: WESTMINSTER_COMMERCIAL_PROJECT.title,
    description: WESTMINSTER_COMMERCIAL_PROJECT.description,
    keyword: WESTMINSTER_COMMERCIAL_PROJECT.keyword,
    summary: WESTMINSTER_COMMERCIAL_PROJECT.paragraphs[0],
    paragraphs: WESTMINSTER_COMMERCIAL_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: PICO_RIVERA_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: PICO_RIVERA_PROJECT.title,
    name: PICO_RIVERA_PROJECT.title,
    title: PICO_RIVERA_PROJECT.title,
    description: PICO_RIVERA_PROJECT.description,
    keyword: PICO_RIVERA_PROJECT.keyword,
    summary: PICO_RIVERA_PROJECT.paragraphs[0],
    paragraphs: PICO_RIVERA_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: HACIENDA_HEIGHTS_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: HACIENDA_HEIGHTS_PROJECT.title,
    name: HACIENDA_HEIGHTS_PROJECT.title,
    title: HACIENDA_HEIGHTS_PROJECT.title,
    description: HACIENDA_HEIGHTS_PROJECT.description,
    keyword: HACIENDA_HEIGHTS_PROJECT.keyword,
    summary: HACIENDA_HEIGHTS_PROJECT.paragraphs[0],
    paragraphs: HACIENDA_HEIGHTS_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: GRANADA_HILLS_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: GRANADA_HILLS_PROJECT.title,
    name: GRANADA_HILLS_PROJECT.title,
    title: GRANADA_HILLS_PROJECT.title,
    description: GRANADA_HILLS_PROJECT.description,
    keyword: GRANADA_HILLS_PROJECT.keyword,
    summary: GRANADA_HILLS_PROJECT.paragraphs[0],
    paragraphs: GRANADA_HILLS_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  ...(SHOW_GARDEN_GROVE
    ? [
    {
      path: GARDEN_GROVE_PROJECT.path,
      kind: 'project',
      group: 'company',
      parent: PROJECTS_LINK.href,
      label: GARDEN_GROVE_PROJECT.title,
      name: GARDEN_GROVE_PROJECT.title,
      title: GARDEN_GROVE_PROJECT.title,
      description: GARDEN_GROVE_PROJECT.description,
      keyword: GARDEN_GROVE_PROJECT.keyword,
      summary: GARDEN_GROVE_PROJECT.paragraphs[0],
      paragraphs: GARDEN_GROVE_PROJECT.paragraphs,
      lists: [],
      faqs: [],
    },
      ]
    : []),
  {
    path: LA_90057_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90057_PROJECT.title,
    name: LA_90057_PROJECT.title,
    title: LA_90057_PROJECT.title,
    description: LA_90057_PROJECT.description,
    keyword: LA_90057_PROJECT.keyword,
    summary: LA_90057_PROJECT.paragraphs[0],
    paragraphs: LA_90057_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90061_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90061_PROJECT.title,
    name: LA_90061_PROJECT.title,
    title: LA_90061_PROJECT.title,
    description: LA_90061_PROJECT.description,
    keyword: LA_90061_PROJECT.keyword,
    summary: LA_90061_PROJECT.paragraphs[0],
    paragraphs: LA_90061_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: RIVERSIDE_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: RIVERSIDE_PROJECT.title,
    name: RIVERSIDE_PROJECT.title,
    title: RIVERSIDE_PROJECT.title,
    description: RIVERSIDE_PROJECT.description,
    keyword: RIVERSIDE_PROJECT.keyword,
    summary: RIVERSIDE_PROJECT.paragraphs[0],
    paragraphs: RIVERSIDE_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90065_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90065_PROJECT.title,
    name: LA_90065_PROJECT.title,
    title: LA_90065_PROJECT.title,
    description: LA_90065_PROJECT.description,
    keyword: LA_90065_PROJECT.keyword,
    summary: LA_90065_PROJECT.paragraphs[0],
    paragraphs: LA_90065_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90063_HILLSIDE_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90063_HILLSIDE_PROJECT.title,
    name: LA_90063_HILLSIDE_PROJECT.title,
    title: LA_90063_HILLSIDE_PROJECT.title,
    description: LA_90063_HILLSIDE_PROJECT.description,
    keyword: LA_90063_HILLSIDE_PROJECT.keyword,
    summary: LA_90063_HILLSIDE_PROJECT.paragraphs[0],
    paragraphs: LA_90063_HILLSIDE_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90048_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90048_PROJECT.title,
    name: LA_90048_PROJECT.title,
    title: LA_90048_PROJECT.title,
    description: LA_90048_PROJECT.description,
    keyword: LA_90048_PROJECT.keyword,
    summary: LA_90048_PROJECT.paragraphs[0],
    paragraphs: LA_90048_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90029_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90029_PROJECT.title,
    name: LA_90029_PROJECT.title,
    title: LA_90029_PROJECT.title,
    description: LA_90029_PROJECT.description,
    keyword: LA_90029_PROJECT.keyword,
    summary: LA_90029_PROJECT.paragraphs[0],
    paragraphs: LA_90029_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: GARDEN_GROVE_TILE_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: GARDEN_GROVE_TILE_PROJECT.title,
    name: GARDEN_GROVE_TILE_PROJECT.title,
    title: GARDEN_GROVE_TILE_PROJECT.title,
    description: GARDEN_GROVE_TILE_PROJECT.description,
    keyword: GARDEN_GROVE_TILE_PROJECT.keyword,
    summary: GARDEN_GROVE_TILE_PROJECT.paragraphs[0],
    paragraphs: GARDEN_GROVE_TILE_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: SOUTH_PASADENA_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: SOUTH_PASADENA_PROJECT.title,
    name: SOUTH_PASADENA_PROJECT.title,
    title: SOUTH_PASADENA_PROJECT.title,
    description: SOUTH_PASADENA_PROJECT.description,
    keyword: SOUTH_PASADENA_PROJECT.keyword,
    summary: SOUTH_PASADENA_PROJECT.paragraphs[0],
    paragraphs: SOUTH_PASADENA_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: SAN_DIMAS_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: SAN_DIMAS_PROJECT.title,
    name: SAN_DIMAS_PROJECT.title,
    title: SAN_DIMAS_PROJECT.title,
    description: SAN_DIMAS_PROJECT.description,
    keyword: SAN_DIMAS_PROJECT.keyword,
    summary: SAN_DIMAS_PROJECT.paragraphs[0],
    paragraphs: SAN_DIMAS_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: EAST_LOS_ANGELES_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: EAST_LOS_ANGELES_PROJECT.title,
    name: EAST_LOS_ANGELES_PROJECT.title,
    title: EAST_LOS_ANGELES_PROJECT.title,
    description: EAST_LOS_ANGELES_PROJECT.description,
    keyword: EAST_LOS_ANGELES_PROJECT.keyword,
    summary: EAST_LOS_ANGELES_PROJECT.paragraphs[0],
    paragraphs: EAST_LOS_ANGELES_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: HUNTINGTON_BEACH_FLAT_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: HUNTINGTON_BEACH_FLAT_PROJECT.title,
    name: HUNTINGTON_BEACH_FLAT_PROJECT.title,
    title: HUNTINGTON_BEACH_FLAT_PROJECT.title,
    description: HUNTINGTON_BEACH_FLAT_PROJECT.description,
    keyword: HUNTINGTON_BEACH_FLAT_PROJECT.keyword,
    summary: HUNTINGTON_BEACH_FLAT_PROJECT.paragraphs[0],
    paragraphs: HUNTINGTON_BEACH_FLAT_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: WEST_HOLLYWOOD_FLAT_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: WEST_HOLLYWOOD_FLAT_PROJECT.title,
    name: WEST_HOLLYWOOD_FLAT_PROJECT.title,
    title: WEST_HOLLYWOOD_FLAT_PROJECT.title,
    description: WEST_HOLLYWOOD_FLAT_PROJECT.description,
    keyword: WEST_HOLLYWOOD_FLAT_PROJECT.keyword,
    summary: WEST_HOLLYWOOD_FLAT_PROJECT.paragraphs[0],
    paragraphs: WEST_HOLLYWOOD_FLAT_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LA_90020_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LA_90020_PROJECT.title,
    name: LA_90020_PROJECT.title,
    title: LA_90020_PROJECT.title,
    description: LA_90020_PROJECT.description,
    keyword: LA_90020_PROJECT.keyword,
    summary: LA_90020_PROJECT.paragraphs[0],
    paragraphs: LA_90020_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: GARDEN_GROVE_FLAT_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: GARDEN_GROVE_FLAT_PROJECT.title,
    name: GARDEN_GROVE_FLAT_PROJECT.title,
    title: GARDEN_GROVE_FLAT_PROJECT.title,
    description: GARDEN_GROVE_FLAT_PROJECT.description,
    keyword: GARDEN_GROVE_FLAT_PROJECT.keyword,
    summary: GARDEN_GROVE_FLAT_PROJECT.paragraphs[0],
    paragraphs: GARDEN_GROVE_FLAT_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: PLACENTIA_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: PLACENTIA_PROJECT.title,
    name: PLACENTIA_PROJECT.title,
    title: PLACENTIA_PROJECT.title,
    description: PLACENTIA_PROJECT.description,
    keyword: PLACENTIA_PROJECT.keyword,
    summary: PLACENTIA_PROJECT.paragraphs[0],
    paragraphs: PLACENTIA_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: DOWNEY_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: DOWNEY_PROJECT.title,
    name: DOWNEY_PROJECT.title,
    title: DOWNEY_PROJECT.title,
    description: DOWNEY_PROJECT.description,
    keyword: DOWNEY_PROJECT.keyword,
    summary: DOWNEY_PROJECT.paragraphs[0],
    paragraphs: DOWNEY_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: BURBANK_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: BURBANK_PROJECT.title,
    name: BURBANK_PROJECT.title,
    title: BURBANK_PROJECT.title,
    description: BURBANK_PROJECT.description,
    keyword: BURBANK_PROJECT.keyword,
    summary: BURBANK_PROJECT.paragraphs[0],
    paragraphs: BURBANK_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: ENCINO_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: ENCINO_PROJECT.title,
    name: ENCINO_PROJECT.title,
    title: ENCINO_PROJECT.title,
    description: ENCINO_PROJECT.description,
    keyword: ENCINO_PROJECT.keyword,
    summary: ENCINO_PROJECT.paragraphs[0],
    paragraphs: ENCINO_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: SAN_BERNARDINO_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: SAN_BERNARDINO_PROJECT.title,
    name: SAN_BERNARDINO_PROJECT.title,
    title: SAN_BERNARDINO_PROJECT.title,
    description: SAN_BERNARDINO_PROJECT.description,
    keyword: SAN_BERNARDINO_PROJECT.keyword,
    summary: SAN_BERNARDINO_PROJECT.paragraphs[0],
    paragraphs: SAN_BERNARDINO_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: LADERA_HEIGHTS_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: LADERA_HEIGHTS_PROJECT.title,
    name: LADERA_HEIGHTS_PROJECT.title,
    title: LADERA_HEIGHTS_PROJECT.title,
    description: LADERA_HEIGHTS_PROJECT.description,
    keyword: LADERA_HEIGHTS_PROJECT.keyword,
    summary: LADERA_HEIGHTS_PROJECT.paragraphs[0],
    paragraphs: LADERA_HEIGHTS_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: WHITE_FLAT_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: WHITE_FLAT_PROJECT.title,
    name: WHITE_FLAT_PROJECT.title,
    title: WHITE_FLAT_PROJECT.title,
    description: WHITE_FLAT_PROJECT.description,
    keyword: WHITE_FLAT_PROJECT.keyword,
    summary: WHITE_FLAT_PROJECT.paragraphs[0],
    paragraphs: WHITE_FLAT_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: VENICE_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: VENICE_PROJECT.title,
    name: VENICE_PROJECT.title,
    title: VENICE_PROJECT.title,
    description: VENICE_PROJECT.description,
    keyword: VENICE_PROJECT.keyword,
    summary: VENICE_PROJECT.paragraphs[0],
    paragraphs: VENICE_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: PANORAMA_CITY_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: PANORAMA_CITY_PROJECT.title,
    name: PANORAMA_CITY_PROJECT.title,
    title: PANORAMA_CITY_PROJECT.title,
    description: PANORAMA_CITY_PROJECT.description,
    keyword: PANORAMA_CITY_PROJECT.keyword,
    summary: PANORAMA_CITY_PROJECT.paragraphs[0],
    paragraphs: PANORAMA_CITY_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: HOLLYWOOD_HILLS_PROJECT.path,
    kind: 'project',
    group: 'company',
    parent: PROJECTS_LINK.href,
    label: HOLLYWOOD_HILLS_PROJECT.title,
    name: HOLLYWOOD_HILLS_PROJECT.title,
    title: HOLLYWOOD_HILLS_PROJECT.title,
    description: HOLLYWOOD_HILLS_PROJECT.description,
    keyword: HOLLYWOOD_HILLS_PROJECT.keyword,
    summary: HOLLYWOOD_HILLS_PROJECT.paragraphs[0],
    paragraphs: HOLLYWOOD_HILLS_PROJECT.paragraphs,
    lists: [],
    faqs: [],
  },
  {
    path: REVIEWS_LINK.href,
    kind: 'reviews',
    group: 'company',
    parent: '/',
    label: 'Customer Reviews',
    name: REVIEWS_PAGE.hero.heading,
    title: REVIEWS_PAGE.metaTitle,
    description: REVIEWS_PAGE.metaDescription,
    keyword: REVIEWS_PAGE.keyword,
    summary: REVIEWS_PAGE.hero.intro,
    paragraphs: [REVIEWS_PAGE.hero.intro, ...REVIEWS_PAGE.note.paragraphs],
    lists: [{
      heading: 'Leave a review by location and platform',
      items: REVIEW_DESTINATIONS.flatMap(({ location, links }) =>
        links.map(({ platform, href }) => ({ title: `${platform} review for ${location}`, href })),
      ),
    }],
    faqs: [],
  },
  {
    path: ABOUT_LINK.href,
    kind: 'about',
    group: 'company',
    parent: '/',
    label: 'About Us',
    name: ABOUT_PAGE.hero.heading,
    title: ABOUT_PAGE.metaTitle,
    description: ABOUT_PAGE.metaDescription,
    keyword: ABOUT_PAGE.keyword,
    summary: ABOUT_PAGE.hero.intro,
    paragraphs: [...ABOUT_PAGE.intro.paragraphs, ...ABOUT_PAGE.story.paragraphs, COMPANY.mission, COMPANY.vision],
    lists: [pointsList(ABOUT_PAGE.process), CORE_VALUES],
    faqs: ABOUT_PAGE.faqs,
  },
  {
    path: CAREERS_LINK.href,
    kind: 'careers',
    group: 'company',
    parent: '/',
    label: 'Careers',
    name: CAREERS_PAGE.hero.heading,
    title: CAREERS_PAGE.metaTitle,
    description: CAREERS_PAGE.metaDescription,
    keyword: CAREERS_PAGE.keyword,
    summary: CAREERS_PAGE.hero.intro,
    paragraphs: [],
    lists: [pointsList(CAREERS_PAGE.values), CORE_VALUES, { heading: CAREERS_PAGE.roles.heading, items: CAREERS_PAGE.roles.items }, processList(CAREERS_PAGE.apply)],
    faqs: CAREERS_PAGE.faqs,
  },
  {
    path: CONTACT_LINK.href,
    kind: 'contact',
    group: 'company',
    parent: '/',
    label: 'Contact Us',
    name: CONTACT_PAGE.hero.heading,
    title: CONTACT_PAGE.metaTitle,
    description: CONTACT_PAGE.metaDescription,
    keyword: CONTACT_PAGE.keyword,
    summary: CONTACT_PAGE.hero.intro,
    paragraphs: [],
    lists: [
      { heading: 'Offices', items: OFFICES.map((o) => ({ title: o.name, text: `${o.address.street}, ${o.address.city}, ${o.address.region} ${o.address.postalCode}` })) },
      pointsList(CONTACT_PAGE.ways),
    ],
    faqs: CONTACT_PAGE.faqs,
  },
  // The blog index is listed once it has a published post (until then it's a "coming soon" page, kept out of search)
  ...(posts.length === 0 ? [] : [{
    path: BLOG_LINK.href,
    kind: 'blog',
    group: 'blog',
    parent: '/',
    label: 'Roofing Blog',
    name: BLOG_PAGE.hero.heading,
    title: BLOG_PAGE.metaTitle,
    description: BLOG_PAGE.metaDescription,
    keyword: BLOG_PAGE.keyword,
    summary: BLOG_PAGE.hero.intro,
    paragraphs: BLOG_PAGE.note.paragraphs,
    lists: [{ heading: 'Articles', items: posts.map((p) => ({ title: p.title, text: p.excerpt, href: blogPath(p.slug) })) }],
    faqs: [],
  }]),
  ...posts.map((p) => ({
    path: blogPath(p.slug),
    kind: 'post',
    group: 'blog',
    parent: BLOG_LINK.href,
    label: p.title,
    name: p.title,
    title: p.metaTitle,
    description: p.metaDescription,
    keyword: p.keyword,
    summary: p.excerpt,
    paragraphs: [...(p.author ? [`By ${p.author}, ${BUSINESS.name}. Published ${formatDate(p.datePublished)}.`] : []), ...(p.intro || [])],
    lists: [...p.sections, ...(p.closing ? [p.closing] : [])].map((s) => ({ heading: s.heading, items: s.blocks.flatMap(postBlockItems) })),
    faqs: p.faqs || [],
  })),
  legalPage(PRIVACY_LINK.href, PRIVACY_POLICY),
  legalPage(TERMS_LINK.href, TERMS),
  legalPage(ACCESSIBILITY_LINK.href, ACCESSIBILITY),
];

export const PAGE_INDEX = buildPageIndex(PUBLISHED_POSTS);
