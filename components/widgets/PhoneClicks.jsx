'use client';

import { useEffect } from 'react';
import { trackPhoneClick } from '@/lib/tracking';

// Renders nothing (December 3 2026). One listener for the whole site: a tap or click on any phone link (href="tel:…", wherever it is: header,
// hero, action bar, footer, landing pages) sends GA4's phone_click event (lib/tracking.js) with where on the page the number was and, on the ad
// landing pages, the page and its message-match variant (data-lp-name / data-lp-variant on their <main>). Calls are the main conversion on a
// phone, and until now they weren't counted on the site at all.
const where = (el) => {
  const box = el.closest('[id]:not(main), section, header, footer, nav, aside, form');
  if (!box) return 'page';
  return (box.id || box.classList[0] || box.tagName.toLowerCase()).slice(0, 40);
};

export default function PhoneClicks() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="tel:"]') : null;
      if (!link) return;
      const lp = link.closest('[data-lp-name]');
      trackPhoneClick({
        link_location: where(link),
        ...(lp ? { lp_name: lp.dataset.lpName, lp_variant: lp.dataset.lpVariant || 'default' } : {}),
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
