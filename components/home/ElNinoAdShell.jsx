'use client';

import { useEffect, useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import PromoRain from '@/components/widgets/PromoRain';
import { session } from '@/lib/storage';
import { trackEvent } from '@/lib/tracking';

const OPEN = 'en-ad-open';
const track = (event) => trackEvent(event, { promo_name: 'el-nino-2026', promo_variant: 'home-ad' });
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Opens and folds the ad (ElNinoAd.jsx). Whether it is open is the en-ad-open class on <html>, set before the first paint; `open` follows it.
export default function ElNinoAdShell({ children, more }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(null); // the hero, once open, for the rain

  useBeforePaint(() => {
    const root = document.documentElement;
    // Coming from another page of the site: ElNinoAd's script didn't run, so it opens here
    if (!window.__qrsAd && !window.location.hash) root.classList.add(OPEN);
    if (root.classList.contains(OPEN)) {
      setOpen(true);
      session.set('promoShown', '1'); // one El Niño message per visit: no "before you go" pop-up after it
      track('promo_view');
    }
    window.__qrsAd = 1;
    // Left the page: open again next time (after React's double mount in development, the ad is still there)
    return () => setTimeout(() => {
      if (document.querySelector('.en-ad')) return;
      root.classList.remove(OPEN);
      delete window.__qrsAd;
    }, 0);
  }, []);

  const toggle = (next) => {
    document.documentElement.classList.toggle(OPEN, next);
    setOpen(next);
    if (next) {
      session.set('promoShown', '1');
      track('promo_view');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    setStage(open ? document.querySelector('.en-ad .lp-hero') : null);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && window.scrollY < 80 && !document.body.classList.contains('menu-open')) toggle(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The menu and search panels hang from the menu bar, which sits under the ad: bring the bar to the top of the screen first
  useEffect(() => {
    const onClick = (e) => {
      if (!e.target.closest?.('.site-header :is(.hd-menu,.hd-search)')) return;
      const top = document.querySelector('.site-header').getBoundingClientRect().top;
      if (top > 0) window.scrollBy({ top, behavior: 'instant' });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <aside className="en-ad lp lp-el-nino" aria-label="El Niño roof evaluation offer">
      <button type="button" className="en-ad-strip" aria-expanded={open} aria-controls="en-ad-panel" onClick={() => toggle(true)}>
        <i aria-hidden="true" />
        <span><b>El Niño is here.</b> <span className="en-ad-long">Get a free roof evaluation before the next storm.</span><span className="en-ad-short">Free roof evaluation</span></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <div className="en-ad-panel" id="en-ad-panel">
        {children}
        <Link className="btn btn-gold en-ad-more" href={more} prefetch={false} onClick={() => track('promo_click')}>Book My Free Evaluation</Link>
        <button type="button" className="en-ad-close" onClick={() => toggle(false)}>
          Close <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      {stage && createPortal(<PromoRain rich />, stage)}
    </aside>
  );
}
