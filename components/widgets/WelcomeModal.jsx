'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PHONE, TEL } from '@/data/site';
import { WELCOME_CHOICES, WELCOME_COPY, WELCOME_DELAY_MS, WELCOME_EXCLUDE } from '@/data/welcome';
import { usePathname } from '@/lib/sitePath';
import { local, session } from '@/lib/storage';
import { trackEvent } from '@/lib/tracking';
import { sendSiteEvent } from '@/lib/visitor';
import './WelcomeModal.css';

// "Why I'm here" (owner, December 14 2026): a friendly pop-up for a first-time visitor, a few seconds into their first page, with four big choices
// that each open the page that answers them (data/welcome.js). Once per browser (localStorage qrs-welcome); it also counts as this visit's
// pop-up, so the El Niño "before you go" card doesn't follow it. Views, clicks and closes go to /api/track (counted at /admin/polls/) and to
// GA4 (welcome_shown, welcome_choice, welcome_dismiss). Never on the pages in WELCOME_EXCLUDE, for crawlers and speed tests, or while the menu,
// the Instant Quote or another pop-up is open. Preview any time with ?welcome.
const SEEN_KEY = 'qrs-welcome';
const LOCKS = ['menu-open', 'rm-lock', 'promo-open', 'ep-open'];

const ICONS = {
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5Z" />,
  home: <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
};

export default function WelcomeModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const firstRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).has('welcome');
    if (!preview) {
      if (WELCOME_EXCLUDE.some((p) => pathname.startsWith(p))) return undefined;
      if (local.get(SEEN_KEY) || session.get('promoShown')) return undefined;
      if (/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent)) return undefined;
      if (window.location.hash) return undefined; // came for one spot on the page
    }
    let tries = 0;
    let timer = setTimeout(function show() {
      if (!preview && LOCKS.some((c) => document.body.classList.contains(c))) {
        if (++tries < 10) timer = setTimeout(show, 3000);
        return;
      }
      local.set(SEEN_KEY, '1');
      session.set('promoShown', '1');
      setOpen(true);
      sendSiteEvent('welcome_shown');
      trackEvent('welcome_shown', { page_path: window.location.pathname });
    }, preview ? 300 : WELCOME_DELAY_MS);
    return () => clearTimeout(timer);
    // only on the first page of the visit: a later page change doesn't start it again
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A new page closes it
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('welcome-open', open);
    if (!open) return undefined;
    firstRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
      if (e.key !== 'Tab' || !boxRef.current) return;
      const items = [...boxRef.current.querySelectorAll('a[href],button')];
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('welcome-open');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function dismiss() {
    setOpen(false);
    sendSiteEvent('welcome_dismiss');
    trackEvent('welcome_dismiss', { page_path: window.location.pathname });
  }

  function choose(choice) {
    sendSiteEvent('welcome_click', choice.id);
    trackEvent('welcome_choice', { choice: choice.id, page_path: window.location.pathname });
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="wm" role="presentation" onClick={(e) => e.target === e.currentTarget && dismiss()}>
      <div className="wm-box" ref={boxRef} role="dialog" aria-modal="true" aria-labelledby="wm-title" aria-describedby="wm-text">
        <button type="button" className="wm-x" onClick={dismiss} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="wm-kicker">
          <span aria-hidden="true">👋</span> {WELCOME_COPY.kicker}
        </p>
        <h2 id="wm-title" className="wm-title">
          {WELCOME_COPY.heading}
        </h2>
        <p id="wm-text" className="wm-text">
          {WELCOME_COPY.text}
        </p>
        <ul className="wm-grid">
          {WELCOME_CHOICES.map((c, i) => (
            <li key={c.id}>
              <Link ref={i === 0 ? firstRef : undefined} href={c.href} className={`wm-choice wm-${c.id}`} onClick={() => choose(c)}>
                <span className="wm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{ICONS[c.icon]}</svg>
                </span>
                <span className="wm-label">{c.label}</span>
                <span className="wm-line">{c.line}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="wm-foot">
          <button type="button" className="wm-skip" onClick={dismiss}>
            {WELCOME_COPY.skip}
          </button>
          <span className="wm-or">
            or call <a href={TEL}>{PHONE}</a>
          </span>
        </p>
      </div>
    </div>
  );
}
