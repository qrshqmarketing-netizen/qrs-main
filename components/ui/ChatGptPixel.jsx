'use client';

import { useEffect } from 'react';
import { currentConsent, CONSENT_EVENT } from '@/lib/consent';
import { visitorId } from '@/lib/visitor';

// The OpenAI (ChatGPT ads) Measurement Pixel, on every page (December 4 2026; it was on /thank-you/ only from November 11). A ChatGPT ad click
// lands with an `oppref` click reference in the address, and the pixel saves it in a first-party `__oppref` cookie (30 days) only on the page it
// runs on: with the pixel on /thank-you/ alone the reference was never read, so the leads reached OpenAI with no ad click to credit
// (9 lead_created events, 0 attributed conversions). It is the vendor's setup script (oaiq stub, oaiq.min.js from bzrcdn.openai.com, init with
// our pixel id), debug off, started after the page has loaded and only when the visitor's cookie choice allows Analytics (lib/consent.js, the
// same rule as Google Analytics and Google Ads; switching Analytics off later calls oaiq('consent', false), which deletes its cookies).
// Rendered once in app/layout.js on the live site only (LOAD_TRACKING). The conversion itself is measureChatGptLead(), called by LeadConversion.
export default function ChatGptPixel({ pixelId }) {
  useEffect(() => {
    try {
      if (localStorage.getItem('qrs-team') === '1') return undefined; // the team's own browser isn't counted (app/layout.js)
    } catch {}
    let started = false;
    const start = async () => {
      const allowed = currentConsent().analytics;
      if (started) {
        window.oaiq?.('consent', allowed);
        return;
      }
      if (!allowed) return;
      started = true;
      // External ID (December 18 2026: Ads Manager warned "External ID coverage 0.0%"): OpenAI asks for "a stable, pseudonymous customer
      // identifier from your system", SHA-256 hashed (trimmed, case kept), as `external_id_sha256` in the pixel's user object. Ours is the
      // browser's random visitor id (lib/visitor.js, the one the polls use; not tied to a name or email), so every pageview and lead from
      // this browser carries the same id. The form sends the same id with the lead, and the server event hashes it too (lib/chatgptConversions.js).
      let base = { country: 'US' };
      try {
        if (window.crypto?.subtle) base = { external_id_sha256: await sha256(visitorId().trim()), country: 'US' };
      } catch {}
      window.__qrsOaiUser = base;
      (function (w, d, s, u) {
        if (w.oaiq) return;
        const q = function () { q.q.push(arguments); };
        q.q = [];
        w.oaiq = q;
        const j = d.createElement(s);
        j.async = 1;
        j.src = u;
        const f = d.getElementsByTagName(s)[0];
        f.parentNode.insertBefore(j, f);
      })(window, document, 'script', 'https://bzrcdn.openai.com/sdk/oaiq.min.js');
      window.__qrsOaiPixel = pixelId;
      window.oaiq('init', { pixelId, debug: false, user: base });
      // A lead measured before the pixel started (the thank-you page reports it at once) is sent now
      const waiting = window.__qrsOaiLead;
      if (waiting) {
        window.__qrsOaiLead = null;
        sendLead(waiting);
      }
    };
    const begin = () => start();
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    window.addEventListener(CONSENT_EVENT, start);
    return () => {
      window.removeEventListener('load', begin);
      window.removeEventListener(CONSENT_EVENT, start);
    };
  }, [pixelId]);
  return null;
}

function sendLead(eventId) {
  // Customer matching (December 7 2026): Ads Manager showed 14 lead_created events with 0% identifier coverage, so none could be credited
  // to an ad when the oppref click reference was missing (another device, cookies cleared, Safari's limits). OpenAI's docs: user data goes
  // in init, hashed, and "if user data becomes available after the first init call ... call init again with the complete user object".
  // The form saved the SHA-256 hashes (never the raw email or phone) in sessionStorage; they are sent once, with this lead, then deleted.
  const stored = takeChatGptUser();
  if (stored) {
    const user = { ...(window.__qrsOaiUser || {}), ...stored };
    window.oaiq('init', window.__qrsOaiPixel ? { pixelId: window.__qrsOaiPixel, user } : { user });
  }
  window.oaiq('measure', 'lead_created', { type: 'customer_action' }, { event_id: eventId });
}

const USER_KEY = 'qrs-oai-user';

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Called by each lead form when it sends a request. Normalized as OpenAI's Measurement Pixel docs say (email: trimmed, lowercase; phone:
// digits only with the country code, a 10-digit US number gets the leading 1), hashed in the browser, and kept only for the hop to
// /thank-you/. The raw values never leave the form here; the pixel only sends them if it was allowed to load (Analytics consent).
export async function rememberChatGptUser({ email, phone, zip } = {}) {
  try {
    if (typeof window === 'undefined' || !window.crypto?.subtle) return;
    const user = { country: 'US' };
    const em = (email || '').trim().toLowerCase();
    if (em) user.email_sha256 = await sha256(em);
    let ph = (phone || '').replace(/\D/g, '').replace(/^0+/, '');
    if (ph.length === 10) ph = `1${ph}`;
    if (ph.length >= 11) user.phone_number_sha256 = await sha256(ph);
    const pc = (zip || '').trim();
    if (/^[A-Za-z0-9 -]{3,32}$/.test(pc)) user.postal_code = pc;
    if (user.email_sha256 || user.phone_number_sha256) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch {}
}

function takeChatGptUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// The conversion: a lead was created. Called by LeadConversion on /thank-you/ once per delivered form (never on a reload or a direct visit),
// with the request's one-time id (the same as Google Ads' transaction_id), which OpenAI uses to drop a repeat. If the pixel hasn't started
// yet it is sent as soon as it does; without the Analytics choice it never is.
export function measureChatGptLead(eventId) {
  if (typeof window === 'undefined' || !eventId) return;
  if (window.oaiq) sendLead(eventId);
  else window.__qrsOaiLead = eventId;
}
