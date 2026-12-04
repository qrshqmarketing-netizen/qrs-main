'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from '@/lib/sitePath';
import { isLandingPath, isQuotePath } from '@/lib/landing';
import { langOf } from '@/lib/lang';

// The Instant Quote (the side tab, the drawer and the roof-measuring and price code, about 20 KB compressed) isn't part of
// every page's first load. It's fetched once the page has settled and the browser is idle (not on data-saver connections),
// or right away when someone taps one of its buttons first: that tap is remembered and the drawer opens as soon as it's here.
const InstantQuote = dynamic(() => import('./InstantQuote'), { ssr: false });

// On the roof financing page the side tab (and any Instant Quote button) goes to the page's financing form instead of the calculator (owner,
// December 4 2026; components/sections/FinancingForm.jsx). The tab says "Financing Form" there.
const FINANCING_PATH = '/roof-financing/';
function toFinancingForm() {
  const form = document.getElementById('financing-form');
  if (!form) return false;
  const lenis = window.__qrsLenis;
  if (lenis) lenis.scrollTo(form, { offset: -90, force: true });
  else form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => form.querySelector('input[name="name"]')?.focus({ preventScroll: true }), 700);
  if (window.location.hash !== '#financing-form') history.replaceState(null, '', '#financing-form');
  return true;
}

export default function InstantQuoteLoader() {
  const pathname = usePathname();
  // not on the ad landing pages (lib/landing.js), nor on the Spanish home page (the quote tool is English), nor on the Free Online Roof
  // Estimate page, which shows the estimator in the page itself
  const landing = isLandingPath(pathname) || isQuotePath(pathname) || langOf(pathname) === 'es';
  const financing = pathname === FINANCING_PATH;
  const [load, setLoad] = useState(false);
  const [opener, setOpener] = useState(null); // the button tapped before the drawer was ready
  const ready = useRef(false);

  useEffect(() => {
    const onClick = (e) => {
      if (window.location.pathname === FINANCING_PATH && e.target.closest?.('[data-rm-open]') && toFinancingForm()) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (ready.current) return; // the drawer is mounted and handles its own buttons
      const button = e.target.closest?.('[data-rm-open]');
      if (!button) return;
      e.preventDefault();
      setOpener(button);
      setLoad(true);
    };
    document.addEventListener('click', onClick, true);

    let idle, timer;
    const whenSettled = () => {
      if (navigator.connection?.saveData) return;
      if ('requestIdleCallback' in window) idle = requestIdleCallback(() => setLoad(true), { timeout: 4000 });
      else timer = setTimeout(() => setLoad(true), 2500);
    };
    if (document.readyState === 'complete') whenSettled();
    else window.addEventListener('load', whenSettled, { once: true });

    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('load', whenSettled);
      if ('requestIdleCallback' in window) cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  return load && !landing ? <InstantQuote openFrom={opener} onReady={() => { ready.current = true; }} {...(financing ? { tabTo: toFinancingForm, tabLabel: 'Financing Form' } : {})} /> : null;
}
