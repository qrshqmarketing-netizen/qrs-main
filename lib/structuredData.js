// Structured data (JSON-LD) that describes the business and each page to search engines and AI assistants:
// who QRS is, what a page offers, where it sits in the site and its FAQs. Built from the data/ files so it
// always matches what the page shows.

import { ALL_PLACES, cityPath, LOCATIONS, SERVICE_COUNTIES } from '@/data/locations';
import { SERVICES } from '@/data/services';
import { BBB, BUSINESS, OFFICES, PHONE_INTL, SITE_URL, SOCIAL } from '@/data/site';
import { plainText } from './richText';

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SHARE_IMAGE = `${SITE_URL}/og-image-qrs.jpg`;

const url = (path) => `${SITE_URL}${path}`;
const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const COUNTIES = SERVICE_COUNTIES.map((name) => ({ '@type': 'AdministrativeArea', name }));

const postalAddress = (a) => ({
  '@type': 'PostalAddress',
  streetAddress: a.street,
  addressLocality: a.city,
  addressRegion: a.region,
  postalCode: a.postalCode,
  addressCountry: a.country,
});

// A branch office (every office after the main one), tied to the city page it sits in
const branchOffice = (office) => ({
  '@type': 'RoofingContractor',
  '@id': `${url(cityPath(office.citySlug))}#office`,
  name: BUSINESS.legalName,
  alternateName: `${BUSINESS.shortName} ${office.name}`,
  url: url(cityPath(office.citySlug)),
  image: SHARE_IMAGE,
  telephone: office.phoneIntl || PHONE_INTL,
  priceRange: BUSINESS.priceRange,
  address: postalAddress(office.address),
  geo: { '@type': 'GeoCoordinates', latitude: office.geo.latitude, longitude: office.geo.longitude },
  hasMap: office.mapUrl,
  // An office with its own hours (San Jose) lists them; the others share the business hours
  openingHoursSpecification: office.hours ? office.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days.length === 1 ? h.days[0] : h.days, opens: h.opens, closes: h.closes })) : undefined,
  sameAs: office.gbpUrl ? [office.gbpUrl] : undefined,
  parentOrganization: { '@id': ORG_ID },
});

// The business (main office) and its branch offices. Every page includes it, so each page's structured data stands on its own.
function business() {
  const { geo } = BUSINESS;
  return {
    '@type': 'RoofingContractor',
    '@id': ORG_ID,
    name: BUSINESS.legalName, // the brand name in meta and schema is the full name (owner, November 3 2026)
    legalName: BUSINESS.legalName,
    alternateName: [BUSINESS.name, BUSINESS.shortName],
    url: url('/'),
    logo: { '@type': 'ImageObject', url: url('/images/logo/qrs-logo-official-v2.webp'), width: 581, height: 164 }, // the official logo (owner, November 5 2026)
    image: SHARE_IMAGE,
    description: BUSINESS.description,
    telephone: PHONE_INTL,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    address: postalAddress(BUSINESS.address),
    geo: { '@type': 'GeoCoordinates', latitude: geo.latitude, longitude: geo.longitude },
    hasMap: BUSINESS.mapUrl,
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.length === 1 ? h.days[0] : h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [...COUNTIES, ...ALL_PLACES.map((l) => ({ '@type': 'City', name: `${l.city}, CA` }))],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: `California contractor license #${BUSINESS.license}`,
      validFrom: BUSINESS.licenseSince,
      recognizedBy: { '@type': 'GovernmentOrganization', name: 'Contractors State License Board', url: 'https://www.cslb.ca.gov/' },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Roofing services',
      itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.schemaName, url: url(s.href) } })),
    },
    department: OFFICES.slice(1).map(branchOffice),
    // Each office's Google Business Profile, then the social profiles
    sameAs: [BUSINESS.mapUrl, ...OFFICES.map((o) => o.gbpUrl).filter(Boolean), ...Object.values(SOCIAL).filter((link) => link.startsWith('http')), BBB.url],
  };
}

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: url('/'),
  name: BUSINESS.legalName,
  alternateName: [BUSINESS.name, BUSINESS.shortName],
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-US',
});

const question = (faq) => ({
  '@type': 'Question',
  name: plainText(faq.q),
  acceptedAnswer: { '@type': 'Answer', text: plainText(faq.a) },
});

// What a page offers. service: { name, type, category, area, catalog: [{ name, href }], provider }
// area defaults to both counties; catalog lists the services the page links to; provider: an office's @id (default: the business).
function serviceNode(pageUrl, description, service) {
  return {
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: plainText(service.name),
    serviceType: sentence(service.type || service.name),
    ...(service.category && { category: service.category }),
    description,
    url: pageUrl,
    provider: { '@id': service.provider || ORG_ID },
    areaServed: service.area || COUNTIES,
    ...(service.catalog?.length > 0 && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.name,
        itemListElement: service.catalog.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: plainText(c.name), url: url(c.href) } })),
      },
    }),
  };
}

// Structured data for a page, from the same title, description and address as its meta tags.
// type: 'WebPage', 'CollectionPage' (hubs and lists) or 'AboutPage'. crumbs: the breadcrumb trail shown on the page.
// service: what the page offers (see serviceNode). faqs: the FAQs shown on the page. parts: pages it lists, [{ label, href }].
// image: the page's main photo, when it has one. article: { headline, datePublished, dateModified, author } for blog
// posts; author is a person's name (a QRS team member), else the business is the author.
// terms: [{ term, def, href? }] adds a DefinedTermSet (the glossary) as the page's main entity.
export function pageJsonLd({ path, title, description, type = 'WebPage', crumbs, service, faqs = [], parts, image, article, terms, video, language = 'en-US' }) {
  const pageUrl = url(path);
  const page = {
    '@type': faqs.length > 0 ? [type, 'FAQPage'] : type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: path === '/' || language !== 'en-US' ? title : `${title} | ${BUSINESS.legalName}`, // matches the <title> (the home titles have no suffix)
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': service ? `${pageUrl}#service` : ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: image ? url(image) : SHARE_IMAGE },
    inLanguage: language, // 'es-MX' on the Spanish home page
  };
  if (type === 'AboutPage') page.mainEntity = { '@id': ORG_ID };
  if (faqs.length > 0) page.mainEntity = faqs.map(question);
  if (parts) page.hasPart = parts.map((p) => ({ '@type': 'WebPage', '@id': `${url(p.href)}#webpage`, url: url(p.href), name: p.label }));

  const graph = [business(), website(), page];
  if (crumbs) {
    page.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: url(c.href) })),
    });
  }
  if (service) graph.push(serviceNode(pageUrl, description, service));
  // A video on the page (the home page's brand film, data/brandFilm.js): a VideoObject the page points to
  if (video) {
    page.video = { '@id': `${pageUrl}#video` };
    graph.push({
      '@type': 'VideoObject',
      '@id': `${pageUrl}#video`,
      name: video.name,
      description: plainText(video.description),
      thumbnailUrl: url(video.poster),
      contentUrl: url(video.contentUrl),
      uploadDate: video.uploadDate,
      duration: video.duration,
      inLanguage: 'en-US',
      publisher: { '@id': ORG_ID },
    });
  }
  if (terms?.length) {
    const setId = `${pageUrl}#terms`;
    page.mainEntity = { '@id': setId };
    graph.push({
      '@type': 'DefinedTermSet',
      '@id': setId,
      name: title,
      url: pageUrl,
      hasDefinedTerm: terms.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: plainText(t.def), inDefinedTermSet: { '@id': setId }, ...(t.href ? { url: url(t.href) } : {}) })),
    });
  }
  if (article) {
    if (faqs.length === 0) page.mainEntity = { '@id': `${pageUrl}#article` }; // with FAQs, the questions stay the main entity
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: article.headline,
      description,
      datePublished: article.datePublished,
      dateModified: article.dateModified || article.datePublished,
      // The author (data/authors.js): a Person with a job title and the About page as profile, working for the business
      author: article.author
        ? typeof article.author === 'string'
          ? { '@type': 'Person', name: article.author, worksFor: { '@id': ORG_ID } }
          : { '@type': 'Person', name: article.author.name, jobTitle: article.author.role, url: `${SITE_URL}${article.author.href}`, worksFor: { '@id': ORG_ID } }
        : { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      image: page.primaryImageOfPage.url,
      inLanguage: 'en-US',
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
