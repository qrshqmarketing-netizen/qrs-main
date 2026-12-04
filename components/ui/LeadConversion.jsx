'use client';

import { useEffect } from 'react';
import { newLeadId, takeRememberedLead, trackLead } from '@/lib/tracking';
import { measureChatGptLead } from '@/components/ui/ChatGptPixel';

// On the thank-you page: reports the conversion (generate_lead) once, and only when the visitor arrived from a
// delivered form, so reloads and direct visits to /thank-you/ don't count as leads.
export default function LeadConversion() {
  useEffect(() => {
    const lead = takeRememberedLead();
    if (lead) {
      const extra = { ...lead.extra, transaction_id: lead.extra?.transaction_id || newLeadId() };
      trackLead(lead.source, extra);
      // ChatGPT ads (OpenAI pixel, loaded on every page by app/layout.js), with the same one-time id so OpenAI drops a repeat
      measureChatGptLead(extra.transaction_id);
      // Load the tags now instead of waiting for a scroll or 4 seconds: a visitor who closes the tab right away would otherwise take the
      // conversion with them (the loader still checks the cookie choice)
      window.__qrsLoadTracking?.();
    }
  }, []);
  return null;
}
