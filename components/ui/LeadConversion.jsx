'use client';

import { useEffect } from 'react';
import { takeRememberedLead, trackLead } from '@/lib/tracking';

// On the thank-you page: reports the conversion (generate_lead) once, and only when the visitor arrived from a
// delivered form, so reloads and direct visits to /thank-you/ don't count as leads.
export default function LeadConversion() {
  useEffect(() => {
    const lead = takeRememberedLead();
    if (lead) {
      window.__qrsLead = true; // read by ChatGptPixel: this visit follows a delivered form
      trackLead(lead.source, lead.extra);
      // Load the tags now instead of waiting for a scroll or 4 seconds: a visitor who closes the tab right away would otherwise take the
      // conversion with them (the loader still checks the cookie choice)
      window.__qrsLoadTracking?.();
    }
  }, []);
  return null;
}
