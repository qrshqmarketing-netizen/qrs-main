import { dbRequest } from '@/lib/supabase';

// The dashboard's Analytics page (/admin/analytics/; owner, December 4 2026): where leads come from and what they turn into, from the `leads` table
// only (phone-call rows left out, as everywhere in the dashboard). Every lead is put in one channel from its utm tags and the ad line in its message
// ("Ad: keyword … · ad … · click gclid:…", lib/leads.js): paid ads, Google Business Profile, organic search, the site's own El Niño pop-ups and
// sections, email, referral, or direct / not tagged. Traffic itself (visits, pages) is in Google Analytics; this page is the other half: leads.

const NOT_CALLS = `or(source.is.null,source.not.like.${encodeURIComponent('Phone call*')})`;
const COLUMNS = 'id,created_at,status,source,service,roof_type,zip,page,landing_page,utm_source,utm_medium,utm_campaign,message';
const PAID = /^(cpc|ppc|paid|paidsearch|paid_search|paid-social|paidsocial|display)$/i;
const DAY = 86400000;

export const RANGES = [7, 30, 90, 365];

export function channelOf(lead) {
  const src = (lead.utm_source || '').toLowerCase();
  const med = (lead.utm_medium || '').toLowerCase();
  const camp = (lead.utm_campaign || '').toLowerCase();
  const click = /click (gclid|gbraid|wbraid|msclkid|fbclid|oppref):/i.exec(lead.message || '')?.[1]?.toLowerCase();
  if (PAID.test(med) || click) {
    if (click === 'oppref' || /chatgpt|openai/.test(src)) return 'Paid ads: ChatGPT';
    if (click === 'msclkid' || /bing|microsoft/.test(src)) return 'Paid ads: Microsoft';
    if (click === 'fbclid' || /facebook|instagram|meta/.test(src)) return 'Paid ads: Facebook';
    return 'Paid ads: Google';
  }
  if (camp.startsWith('gbp')) return 'Google Business Profile';
  if (med === 'organic') return 'Organic search';
  if (src === 'website') return 'El Niño pop-up and sections';
  if (med === 'email' || med === 'drip' || med === 'newsletter') return 'Email';
  if (med === 'referral' || med === 'social') return 'Referral and social';
  return 'Direct or not tagged';
}

export const keywordOf = (lead) => /Ad: (?:[^\n]*?)keyword ([^·\n]+)/.exec(lead.message || '')?.[1]?.trim().toLowerCase() || '';
const pathOf = (u) => {
  if (!u) return '';
  try {
    return new URL(u, 'https://qualityroofingspecialists.com').pathname;
  } catch {
    return String(u).split('?')[0];
  }
};
export const landingOf = (lead) => pathOf(lead.landing_page) || pathOf(lead.page) || '(not recorded)';

// Group rows by a key: leads, worked (past New), won, lost, newest
function group(rows, keyOf, top = 0) {
  const map = new Map();
  for (const r of rows) {
    const key = keyOf(r);
    if (!key) continue;
    const g = map.get(key) || { key, leads: 0, worked: 0, won: 0, lost: 0, spam: 0 };
    g.leads += 1;
    if (r.status && r.status !== 'new') g.worked += 1;
    if (r.status === 'won') g.won += 1;
    if (r.status === 'lost' || r.status === 'remarketing') g.lost += 1;
    if (r.status === 'spam') g.spam += 1;
    map.set(key, g);
  }
  const list = [...map.values()].sort((a, b) => b.leads - a.leads || b.won - a.won);
  return top ? list.slice(0, top) : list;
}

// Monday-start weeks, Pacific dates, oldest first
function weeks(rows, since, until) {
  const out = [];
  const start = new Date(since);
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7));
  for (let t = start.getTime(); t < until; t += 7 * DAY) out.push({ start: t, leads: 0, won: 0 });
  for (const r of rows) {
    const t = Date.parse(r.created_at);
    const w = out.findLast((x) => x.start <= t);
    if (!w) continue;
    w.leads += 1;
    if (r.status === 'won') w.won += 1;
  }
  return out;
}

export async function leadAnalytics(days = 30) {
  const now = Date.now();
  const since = now - days * DAY;
  const prevSince = since - days * DAY;
  const rows =
    (await dbRequest(`leads?select=${COLUMNS}&and=(${NOT_CALLS})&created_at=gte.${new Date(prevSince).toISOString()}&order=created_at.desc&limit=10000`)) || [];
  const current = rows.filter((r) => Date.parse(r.created_at) >= since);
  const previous = rows.filter((r) => Date.parse(r.created_at) < since);
  const real = current.filter((r) => r.status !== 'spam');
  const won = real.filter((r) => r.status === 'won').length;
  const fresh = real.filter((r) => r.status === 'new');
  const stale = fresh.filter((r) => now - Date.parse(r.created_at) > 2 * DAY);
  const paid = real.filter((r) => channelOf(r).startsWith('Paid ads')).length;
  return {
    days,
    total: real.length,
    previous: previous.filter((r) => r.status !== 'spam').length,
    spam: current.length - real.length,
    won,
    worked: real.filter((r) => r.status !== 'new').length,
    paid,
    fresh: fresh.length,
    stale: stale.length,
    lost: real.filter((r) => r.status === 'lost').length,
    weeks: weeks(real, since, now),
    channels: group(real, channelOf),
    sources: group(real, (r) => r.source || '(not recorded)'),
    campaigns: group(real, (r) => r.utm_campaign || '', 15),
    keywords: group(real, keywordOf, 15),
    landings: group(real, landingOf, 15),
    services: group(real, (r) => r.service || 'Not sure yet', 12),
    zips: group(real, (r) => (/^\d{5}$/.test(r.zip || '') ? r.zip : ''), 12),
  };
}
