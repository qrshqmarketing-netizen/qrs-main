'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from '@/lib/sitePath';
import { START_PATH } from '@/data/start';
import { PHONE, TEL } from '@/data/site';
import { isFocusPath } from '@/lib/landing';
import { langOf } from '@/lib/lang';
import { trackEvent } from '@/lib/tracking';
import './EstimatePopup.css';

// The estimate popup (owner, December 29 2026: "make the free estimate button open the /start/ form in a modal window without leaving the page"):
// a click on any link to /start/ opens its steps (StartStepper) over the page. It listens on the document, so no button had to change; the
// link's own ?need= / ?roof= ... answers are passed on. Links to the form at the bottom of the page (#estimate) still scroll there, and open
// the popup only on a page without that form. Without JavaScript, with a modifier key, or if the steps can't load, the link opens /start/.
// Not on /start/, the online estimate, the ad landing pages (their own form is the point) or the Spanish pages (the steps are English).
const FORM = /^#(estimate|roof-check)$/;
const loadSteps = () => import('@/components/sections/StartStepper').then((m) => m.default); // fetched when a button is touched, not with the page

// The link's query string ('' for none), or null when the link has nothing to do with the request form
const startQuery = (a) => {
  const href = a.getAttribute('href') || '';
  if (FORM.test(href)) return document.getElementById('estimate') ? null : '';
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  return url.origin === window.location.origin && url.pathname === START_PATH ? url.search : null;
};

export default function EstimatePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState({ query: '', key: 0 }); // key 0: never opened
  const [Steps, setSteps] = useState(null);
  const panel = useRef(null);
  const opener = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus?.({ preventScroll: true });
  }, []);

  // Open on any estimate link click (capture phase, so it runs before the link's own scroll or page change)
  useEffect(() => {
    if (isFocusPath(pathname) || langOf(pathname) === 'es') return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.closest('.ep')) return;
      const query = startQuery(a);
      if (query === null) return;
      e.preventDefault(); // the link's own handlers still run (the menu closes itself), but Next.js leaves a prevented click alone
      opener.current = a;
      // keep the answers when the same button is pressed again; a link with other answers starts over
      setLink((prev) => (prev.key && prev.query === query ? prev : { query, key: prev.key + 1 }));
      setOpen(true);
      loadSteps().then((C) => setSteps(() => C)).catch(() => window.location.assign(START_PATH + query));
      trackEvent('estimate_popup_open', { link_text: (a.textContent || '').trim().slice(0, 60), page_path: window.location.pathname });
    };
    // Fetch the steps as the pointer or keyboard reaches a button, so they are there on the click
    const onNear = (e) => {
      const a = e.target.closest?.('a[href]');
      if (a && startQuery(a) !== null) loadSteps().catch(() => {});
    };
    document.addEventListener('pointerover', onNear, { passive: true });
    document.addEventListener('focusin', onNear);
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerover', onNear);
      document.removeEventListener('focusin', onNear);
    };
  }, [pathname]);

  // A new page closes it
  useEffect(() => setOpen(false), [pathname]);

  // While open: the page behind doesn't scroll (ep-open also pauses the smooth scrolling, StudioMotion.jsx), Escape closes, Tab stays inside
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('ep-open');
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => panel.current?.focus({ preventScroll: true }), 60);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('ep-open');
    };
  }, [open, close]);

  if (!link.key) return null; // nothing in the page until a button is pressed

  return (
    <div className={'ep' + (open ? ' is-open' : '')} hidden={!open}>
      <div className="ep-backdrop" onClick={close} aria-hidden="true" />
      <div className="ep-panel" role="dialog" aria-modal="true" aria-label="Free estimate" tabIndex={-1} ref={panel} data-lenis-prevent>
        <button type="button" className="ep-close" onClick={close} aria-label="Close the request form">
          <span aria-hidden="true">×</span>
        </button>
        {Steps ? <Steps key={link.key} modal query={link.query} /> : <p className="ep-wait" role="status">Loading the questions…</p>}
        <p className="ep-call">
          Rather talk? <a href={TEL}>Call {PHONE}</a>
        </p>
      </div>
    </div>
  );
}
