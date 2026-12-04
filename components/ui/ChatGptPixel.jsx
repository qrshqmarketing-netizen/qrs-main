'use client';

import { useEffect } from 'react';
import { currentConsent, CONSENT_EVENT } from '@/lib/consent';

// The OpenAI (ChatGPT ads) Measurement Pixel, on every page (December 4 2026; it was on /thank-you/ only from November 11). A ChatGPT ad click
// lands with an `oppref` click reference in the address, and the pixel saves it in a first-party `__oppref` cookie (30 days) only on the page it
// runs on: with the pixel on /thank-you/ alone the reference was never read, so the leads reached OpenAI with no ad click to credit
// (9 lead_created events, 0 attributed conversions). It is the vendor's setup script (oaiq stub, oaiq.min.js from bzrcdn.openai.com, init with
// our pixel id), debug off, started after the page has loaded and only when the visitor's cookie choice allows Analytics (lib/consent.js, the
// same rule as Google Analytics and Google Ads; switching Analytics off later calls oaiq('consent', false), which deletes its cookies).
// Rendered once in app/layout.js on the live site only (LOAD_TRACKING). The conversion itself is measureChatGptLead(), called by LeadConversion.
export default function ChatGptPixel({ pixelId }) {
  useEffect(() => {
    let started = false;
    const start = () => {
      const allowed = currentConsent().analytics;
      if (started) {
        window.oaiq?.('consent', allowed);
        return;
      }
      if (!allowed) return;
      started = true;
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
      window.oaiq('init', { pixelId, debug: false });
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
  window.oaiq('measure', 'lead_created', { type: 'customer_action' }, { event_id: eventId });
}

// The conversion: a lead was created. Called by LeadConversion on /thank-you/ once per delivered form (never on a reload or a direct visit),
// with the request's one-time id (the same as Google Ads' transaction_id), which OpenAI uses to drop a repeat. If the pixel hasn't started
// yet it is sent as soon as it does; without the Analytics choice it never is.
export function measureChatGptLead(eventId) {
  if (typeof window === 'undefined' || !eventId) return;
  if (window.oaiq) sendLead(eventId);
  else window.__qrsOaiLead = eventId;
}
