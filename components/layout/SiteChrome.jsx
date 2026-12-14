'use client';

import { useEffect } from 'react';
import { GA_ID, GOOGLE_ADS_ACCOUNT_ID, GOOGLE_ADS_ID } from '@/data/site';
import { usePathname } from '@/lib/sitePath';

// The public site's header, footer, floating widgets and analytics, left out of the dashboard at /admin/ (a plain page for the team,
// not for visitors, so no chat widget, no cookie notice and no analytics hits).
// Google tracking is off on /admin/ (owner, December 14 2026): the tag script in <head> (app/layout.js) doesn't start there, and when someone
// moves from a site page into the dashboard without a full page load, Google's own off switch (window['ga-disable-<id>']) stops Google
// Analytics and the Google Ads tags from recording the dashboard pages (GA4 counts in-app page changes by itself), and Clarity stops recording.
const IDS = [GA_ID, GOOGLE_ADS_ID, GOOGLE_ADS_ACCOUNT_ID].filter(Boolean);

export default function SiteChrome({ children }) {
  const admin = Boolean(usePathname()?.startsWith('/admin'));
  useEffect(() => {
    IDS.forEach((id) => {
      window[`ga-disable-${id}`] = admin;
    });
    if (admin) window.clarity?.('stop');
    else if (window.clarity && window.__qrsClarityStopped) window.clarity('start');
    if (admin && window.clarity) window.__qrsClarityStopped = true;
  }, [admin]);
  return admin ? null : children;
}
