// Search and link-preview tags for an inner page.
// The <title> gets " | Quality Roofing Specialists" on the end only when the whole title still fits in MAX_TITLE characters;
// a longer one drops the brand so the page's own words aren't cut off mid-word in search results. Link previews always
// get the full title with the brand.

import { BUSINESS } from '@/data/site';
import { openGraphBase, twitterBase } from './seo';

const MAX_TITLE = 60; // Google shows about this many characters of a title

// noindex: keep this one page out of search results (e.g. a placeholder); site-wide rules live in lib/seo.js.
// image: { url, width, height, alt } to preview the page with its own photo instead of the site-wide one.
// article: { publishedTime, modifiedTime, author } marks a blog post in link previews.
import { META_VOICE } from '@/data/metaVoice';

export function pageMetadata({ title, description, path, noindex = false, image, article }) {
  // Titles and descriptions in gemini.google's voice (owner, December 15 2026; data/metaVoice.js), used as they are, with no suffix
  const voice = META_VOICE[path];
  if (voice) ({ title, description } = voice);
  // A title that already names the company ("Roof Replacement | Quality Roofing Specialists", owner, November 6 2026) is used as it is
  const named = Boolean(voice) || title.includes(BUSINESS.name) || /\|\s*QRS$/.test(title); // a title that already ends with the short name (location pages) too
  const fullTitle = named ? title : `${title} | ${BUSINESS.legalName}`; // the full name in titles (owner, November 3 2026)
  return {
    title: { absolute: fullTitle.length <= MAX_TITLE ? fullTitle : title },
    description,
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      ...openGraphBase,
      url: path,
      title: fullTitle,
      description,
      ...(image && { images: [image] }),
      ...(article && {
        type: 'article',
        publishedTime: article.publishedTime,
        modifiedTime: article.modifiedTime,
        ...(article.author && { authors: [article.author] }),
      }),
    },
    twitter: { ...twitterBase, title: fullTitle, description, ...(image && { images: [image.url] }) },
  };
}

// Location page titles end with the short company name (owner, November 6 2026; was the full name the same day): "Santa Monica Roofing & Roof
// Repair | QRS". Used by the city and county routes and their structured data, so the two always match.
export const brandedTitle = (title) => (/\|\s*QRS$/.test(title) || title.includes(BUSINESS.name) ? title : `${title} | QRS`);
