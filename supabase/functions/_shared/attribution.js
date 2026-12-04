// Where a visitor came from (the website's lib/attribution.js): the utm tags, the ad network's click ID ("gclid:…") and the landing page.
// Letters, numbers and a few separators only, so a crafted link can't carry markup into an email or spreadsheet.
const TAGS = ['source', 'medium', 'campaign', 'term', 'content'];
const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid', 'oppref'];
const cleanTag = (value) => (typeof value === 'string' ? value.replace(/[^A-Za-z0-9 ._~+-]/g, '').trim().slice(0, 80) : '');
const cleanPath = (value) => (typeof value === 'string' && value.startsWith('/') ? value.replace(/[^A-Za-z0-9/_.~%-]/g, '').slice(0, 200) : '');
function cleanClick(value) {
  if (typeof value !== 'string') return '';
  const [name, id] = value.split(':');
  if (!CLICK_IDS.includes(name)) return '';
  const clean = String(id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 200);
  return clean ? `${name}:${clean}` : '';
}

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
