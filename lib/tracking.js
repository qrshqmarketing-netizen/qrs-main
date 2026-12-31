// Events for Google Analytics 4 (GA_ID in data/site.js, loaded with gtag.js in app/layout.js). Safe to call anywhere in
// the browser: when gtag.js isn't loaded (local dev, Vercel previews) the events just wait in window.dataLayer.
import { currentAttribution } from '@/lib/attribution';
import { GOOGLE_ADS_LEAD } from '@/data/site';

// The same call as the gtag() in Google's snippet: gtag.js reads the `arguments` objects pushed to window.dataLayer,
// so this works even before the snippet has defined its own gtag()
export function gtag() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

export const trackEvent = (event, params = {}) => gtag('event', event, params);

// Where this visit came from, as event parameters (December 3 2026): the visit's utm tags and the ad network whose click ID came with it
// (lib/attribution.js), so a lead or a call can be broken down by ad, keyword and network in GA4 even when GA4's own session source is lost
// (consent given late, a new session on the thank-you page). Register them as event-scoped custom dimensions in GA4 to report on them.
export function visitParams() {
  if (typeof window === 'undefined') return {};
  const utm = currentAttribution();
  const params = {
    lead_utm_source: utm.source || 'direct',
    lead_utm_medium: utm.medium || '(none)',
    lead_utm_campaign: utm.campaign || '',
    lead_utm_term: utm.term || '',
    lead_utm_content: utm.content || '',
    lead_click_network: utm.click ? utm.click.split(':')[0] : '',
    lead_landing_page: utm.landing || '',
  };
  return Object.fromEntries(Object.entries(params).filter(([, v]) => v));
}

// A lead reached the business (GA4's recommended "generate_lead" event); mark it as a key event in GA4.
// lead_source tells the forms apart; `extra` adds the form's own details (an ad landing page sends lp_name and lp_variant).
// Each lead also sends Google Ads' contact conversion (conversion_event_contact_1, the event from the owner's Google tag snippet,
// November 19 2026): same moment, same once-per-request rule, so a reload of /thank-you/ never counts twice.
// And straight to Google Ads (December 3 2026): the "Lead form (website, direct)" conversion (GOOGLE_ADS_LEAD), so Ads sees the lead within hours
// instead of waiting a day or two for the GA4 import. transaction_id (one per delivered request, made when the form sends) lets Ads drop a repeat.
const skipLead = () => {
  try {
    const skip = sessionStorage.getItem('qrs-lead-skip') === '1';
    sessionStorage.removeItem('qrs-lead-skip');
    return skip;
  } catch {
    return false;
  }
};
export const trackLead = (leadSource, extra = {}) => {
  if (skipLead()) return; // sent from outside the US: delivered, not counted (lib/endpoints.js)
  const { transaction_id: tid, ...rest } = extra || {};
  const params = { lead_source: leadSource, ...rest, ...visitParams() };
  trackEvent('generate_lead', params);
  trackEvent('conversion_event_contact_1', params);
  trackEvent('conversion', { send_to: GOOGLE_ADS_LEAD, value: 1, currency: 'USD', transaction_id: tid || newLeadId() });
};

// A one-time ID for a delivered request (Google Ads' transaction_id)
export function newLeadId() {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

// A tap or click on a phone number (PhoneClicks, on every page): GA4's "phone_click", with the page, where on the page the number was
// (link_location: the nearest section's id or class, e.g. "lp-hero") and the visit's source. Mark it as a key event in GA4 too:
// on a phone most people call instead of filling in a form. CallRail still records the call itself.
export const trackPhoneClick = (extra = {}) => trackEvent('phone_click', { page_path: window.location.pathname, ...extra, ...visitParams() });

// The estimate form opens /thank-you/ after a delivered request and the event fires there (LeadConversion), so the
// conversion and the thank-you page view land together. The note (the lead source and the form's extra parameters) lives in sessionStorage
// for this one hop.
const LEAD_KEY = 'qrs-lead';
export function rememberLead(leadSource, extra = {}) {
  if (skipLead()) return true;
  try {
    let tid = '';
    try { tid = sessionStorage.getItem('qrs-lead-event') || ''; sessionStorage.removeItem('qrs-lead-event'); } catch {}
    sessionStorage.setItem(LEAD_KEY, JSON.stringify({ source: leadSource, extra: { transaction_id: tid || newLeadId(), ...extra } }));
    return true;
  } catch {
    return false; // storage blocked: the caller reports the lead itself
  }
}
// { source, extra } or null. A note saved by an older version of the page is the source alone.
export function takeRememberedLead() {
  try {
    const raw = sessionStorage.getItem(LEAD_KEY);
    sessionStorage.removeItem(LEAD_KEY);
    if (!raw) return null;
    try {
      const note = JSON.parse(raw);
      if (note && typeof note.source === 'string') return { source: note.source, extra: note.extra && typeof note.extra === 'object' ? note.extra : {} };
    } catch {}
    return { source: raw, extra: {} };
  } catch {
    return null;
  }
}
