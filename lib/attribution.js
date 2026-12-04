// Where a visit came from: the utm_* tags on the link (Google Business Profile links, ads, emails...), the ad networks' click IDs and the page the
// link landed on. CampaignWelcome and the landing pages note them in sessionStorage so they're still known when the visitor reaches a form on a
// later page; the form widgets send them with the lead, and app/api/lead and app/api/chat clean them again before lib/leads.js puts them in the
// email, the spreadsheet and the leads table.
//
// Ads tracking (December 3 2026): utm_term (the Google Ads keyword) and utm_content (the ad) are kept too, and so is the click ID an ad network adds
// to the link (gclid, gbraid, wbraid from Google Ads auto-tagging; msclkid from Microsoft Ads; fbclid from Facebook). A Google Ads click with
// auto-tagging but no utm tags used to arrive with no source at all: now a click ID alone fills in the source and medium (google / cpc,
// bing / cpc, facebook / social). A visit with no tags and no click ID that came from a search engine or another site is noted as
// organic or referral, once per visit, so leads from search are told apart from direct visits (a tagged visit always wins).
import { session } from '@/lib/storage';

const KEY = 'qrs-utm';
const TAGS = ['source', 'medium', 'campaign', 'term', 'content'];
// The click ID parameters, in the order they're looked for, with the source and medium they imply when the link has no utm tags
const CLICK_IDS = [
  ['gclid', 'google', 'cpc'],
  ['gbraid', 'google', 'cpc'],
  ['wbraid', 'google', 'cpc'],
  ['msclkid', 'bing', 'cpc'],
  ['fbclid', 'facebook', 'social'],
  ['oppref', 'chatgpt', 'cpc'], // ChatGPT ads (OpenAI): the click reference OpenAI adds to the ad's link
];
const SEARCH_ENGINES = [
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)yahoo\.com$/, 'yahoo'],
  [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)search\.brave\.com$/, 'brave'],
];

// Letters, numbers and a few separators only, so a crafted link can't carry markup into an email or sheet
const cleanTag = (value) => (typeof value === 'string' ? value.replace(/[^A-Za-z0-9 ._~+-]/g, '').trim().slice(0, 80) : '');

// A click ID as "gclid:Cj0KCQ…": the parameter's name and its value (letters, numbers, - and _ only), or ''
function cleanClick(value) {
  if (typeof value !== 'string') return '';
  const [name, id] = value.split(':');
  if (!CLICK_IDS.some(([n]) => n === name)) return '';
  const clean = String(id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200);
  return clean ? `${name}:${clean}` : '';
}

// A page address like /service-areas/la-county/vernon/ (no query string), or '' for anything else
const cleanPath = (value) => (typeof value === 'string' && value.startsWith('/') ? value.replace(/[^A-Za-z0-9/_.~%-]/g, '').slice(0, 200) : '');

// { source, medium, campaign, term, content, click, landing }, keeping only the parts that are present
export function cleanAttribution(value) {
  const clean = {};
  for (const tag of TAGS) {
    const text = cleanTag(value?.[tag]);
    if (text) clean[tag] = text;
  }
  const click = cleanClick(value?.click);
  if (click) clean.click = click;
  const landing = cleanPath(value?.landing);
  if (landing) clean.landing = landing;
  return clean;
}

// The source and medium for a visit with no tags, from the site it came from: a search engine is "organic", any other site a "referral".
// Our own pages and an empty referrer (typed in, bookmarks, apps) give nothing.
function fromReferrer(referrer) {
  let host = '';
  try {
    host = new URL(referrer).hostname.replace(/^www\./, '');
  } catch {
    return {};
  }
  if (!host || host === window.location.hostname.replace(/^www\./, '')) return {};
  const engine = SEARCH_ENGINES.find(([re]) => re.test(host));
  return engine ? { source: engine[1], medium: 'organic' } : { source: host, medium: 'referral' };
}

// Browser only. Notes the current link's utm tags and click ID and the page it landed on (a new tagged visit replaces the old note), and returns
// what's known. Without tags it notes where the visit came from, but only when nothing is noted yet.
export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const found = cleanAttribution(Object.fromEntries(TAGS.map((tag) => [tag, params.get(`utm_${tag}`)])));
  const click = CLICK_IDS.find(([name]) => params.get(name));
  if (click) {
    const id = cleanClick(`${click[0]}:${params.get(click[0])}`);
    if (id) found.click = id;
    if (!found.source) found.source = click[1];
    if (!found.medium) found.medium = click[2];
  }
  if (Object.keys(found).length) {
    session.set(KEY, JSON.stringify({ ...found, landing: window.location.pathname }));
  } else if (!session.get(KEY)) {
    const ref = fromReferrer(document.referrer);
    if (ref.source) session.set(KEY, JSON.stringify({ ...ref, landing: window.location.pathname }));
  }
  return currentAttribution();
}

// Browser only. What was noted earlier in this visit: {} for a visit without any.
export function currentAttribution() {
  try {
    return cleanAttribution(JSON.parse(session.get(KEY)));
  } catch {
    return {};
  }
}

// The lead fields lib/leads.js shows (email rows, spreadsheet columns, leads table) for a { source, medium, campaign, term, content, click,
// landing } object
export function leadAttribution(value) {
  const utm = cleanAttribution(value);
  return {
    utmSource: utm.source || '',
    utmMedium: utm.medium || '',
    utmCampaign: utm.campaign || '',
    utmTerm: utm.term || '',
    utmContent: utm.content || '',
    clickId: utm.click || '',
    landingPage: utm.landing || '',
  };
}
