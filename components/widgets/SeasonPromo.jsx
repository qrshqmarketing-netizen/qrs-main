'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from '@/lib/sitePath';
import { SEASON_PROMO as promo, promoLandingHref } from '@/data/promo';
import { local, session } from '@/lib/storage';
import PromoCard from './PromoCard';
import './SeasonPromo.css';

const EXIT_ARM_MS = 8000;
const FLICK_PX = 350, FLICK_MS = 300; // phones: an upward scroll this far this fast, once they're a screen down, reads as leaving
const PHOTO = '/images/season-promo-storm-over-los-angeles.webp'; // the card's background (SeasonPromo.css)

// Fetch the background photo a few seconds before the card can open, so it doesn't appear on an empty navy card
const preloadPhoto = () => {
  new Image().src = PHOTO;
};

// The El Niño season promo for the free roof evaluation (copy in data/promo.js): a "before you go" modal over a dark overlay,
// at most once per visit. Preview it any time with ?promo or ?promo=exit on any page. It opens only on exit intent:
// on desktop when the pointer leaves through the top of the window; on phones and tablets after a quick upward flick or tab return.
// Click outside, Esc or ✕ closes it (the exit version also has "No thanks"); once someone books from it, it never shows again.
// '/' means the home page only; any other entry covers that page and the pages under it
const excluded = (entry, path) => (entry === '/' ? path === '/' : path.startsWith(entry));

export default function SeasonPromo() {
  const [view, setView] = useState(null); // 'card' | 'exit' | null
  const pathname = usePathname();
  const router = useRouter();
  const path = useRef(pathname);
  const closeRef = useRef(null);

  useEffect(() => {
    path.current = pathname;
    if (promo.exclude.some((p) => excluded(p, pathname))) setView(null);
  }, [pathname]);

  const blocked = (ignore = []) =>
    !promo.active ||
    promo.exclude.some((p) => excluded(p, path.current)) ||
    ['menu-open', 'rm-lock', 'cookie-open', 'ep-open'].filter((c) => !ignore.includes(c)).some((c) => document.body.classList.contains(c));

  // Preview: ?promo or ?promo=exit opens the card right away, whatever this browser has seen before
  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get('promo');
    if (preview !== null) setView(preview === 'exit' ? 'exit' : 'card');
  }, []);

  // Exit intent
  useEffect(() => {
    if (!promo.active) return;
    let armed = false;
    const arm = setTimeout(() => {
      armed = true;
      if (!session.get('promoShown') && !local.get('promoClaimed')) preloadPhoto();
    }, EXIT_ARM_MS);
    const showExit = () => {
      if (!armed || session.get('promoShown') || local.get('promoClaimed') || blocked()) return;
      session.set('promoShown', '1');
      setView('exit');
    };

    // Mouse and trackpad: the pointer leaves through the top of the window
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const onOut = (e) => !e.relatedTarget && e.clientY <= 0 && showExit();
      document.addEventListener('mouseout', onOut);
      return () => {
        clearTimeout(arm);
        document.removeEventListener('mouseout', onOut);
      };
    }

    // Touch: a fast flick back up the page, or returning to the tab after leaving it
    let mark = { y: window.scrollY, t: Date.now() };
    const onScroll = () => {
      const y = window.scrollY, t = Date.now();
      if (y > mark.y || t - mark.t > FLICK_MS) mark = { y, t };
      else if (mark.y > window.innerHeight && mark.y - y > FLICK_PX) showExit();
    };
    const onVisible = () => document.visibilityState === 'visible' && showExit();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(arm);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('promo-open', view !== null);
    if (!view) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && setView(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [view]);

  if (!view) return null;

  const close = () => setView(null);
  const isExit = view === 'exit';
  const landing = promoLandingHref(isExit ? 'modal-exit' : 'modal-timed');

  // The button opens the El Niño landing page (owner, October 27 2026; data/promo.js), tagged with which popup it was (modal-timed or
  // modal-exit), so the lead email, sheet and dashboard show where the visitor came from
  const cta = { label: promo.cta.label, href: landing };
  const claim = (e) => {
    e.preventDefault();
    close();
    router.push(landing);
  };

  return (
    <div className="promo-backdrop" onClick={close}>
      <PromoCard
        variant="modal"
        track={isExit ? 'modal-exit' : 'modal-timed'}
        exit={isExit}
        eyebrow={promo.eyebrow}
        heading={promo.modalHeading}
        headingId="promoTitle"
        text={isExit ? promo.exit.text : promo.text}
        cta={cta}
        rain={promo.rain}
        onClose={close}
        closeRef={closeRef}
        onSkip={isExit ? close : undefined}
        onClaim={claim}
      />
    </div>
  );
}
