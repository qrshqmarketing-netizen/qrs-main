'use client';

import useLang from '@/components/ui/useLang';
import { useEffect, useRef, useState } from 'react';
import { PRIVACY_POLICY_URL } from '@/data/site';
import { COOKIE_SETTINGS_EVENT, currentConsent, saveConsent, storedConsent } from '@/lib/consent';
import { COOKIE_OK_EVENT, COOKIE_OK_KEY } from '@/lib/events';
import { local } from '@/lib/storage';
import { afterSplash } from '@/lib/splash';
import './CookieNotice.css';

// The cookie notice (owner, October 15 2026; a card in the bottom-left corner since November 19 2026, after a reference the owner liked:
// "We value your privacy", a short line with the Cookie Policy link, and Customize / Reject All / Accept All). On phones it spans the width
// above the action bar. "Customize" opens switches for each kind of cookie (lib/consent.js applies and saves them).
// The October 26 version that opened with the switches showing (about 612px tall on a phone) was taken back on October 27 after calls dropped.
// The footer's "Cookie settings" link opens it again at the settings. While it is up, body has `cookie-open` (the El Niño pop-up waits for it).

const KINDS = [
  { key: 'necessary', title: 'Necessary', text: 'Keep the site working: your light or dark theme, this cookie choice and the details a request form needs. Always on.', locked: true },
  { key: 'analytics', title: 'Analytics', text: 'Google Analytics counts which pages are visited and how people found us, Google Ads and the ChatGPT ads pixel measure which ads bring visits and requests (each sets a cookie to connect a request to the ad that was clicked), and CallRail may show a tracking phone number so we know how callers found us.' },
  { key: 'clarity', title: 'Site improvement', text: 'Microsoft Clarity records clicks and scrolling (not what you type) so we can see where the site is hard to use.' },
];

export default function CookieNotice() {
  const { tr } = useLang(); // Spanish on /es/ (data/i18n/es.js)
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [mini, setMini] = useState(false); // no answer yet: a small "Cookie settings" chip in the corner instead of the card
  const kept = useRef(false); // the visitor opened the card again: it stays open
  const [choice, setChoice] = useState({ analytics: true, clarity: true });
  const panel = useRef(null);
  const fromLink = useRef(false); // opened from the footer link: move the focus to the first switch (not on a first visit)
  const bar = useRef(null);

  // First visit: show the bar after a moment, until a choice is saved
  useEffect(() => {
    setChoice(currentConsent());
    if (storedConsent()) return undefined;
    // On a first visit to the home page it waits for the opening splash to finish (lib/splash.js)
    let t;
    try { if (sessionStorage.getItem('qrs-cookie-mini')) setMini(true); } catch {}
    const stop = afterSplash(() => { t = setTimeout(() => setOpen(true), 1200); });
    return () => { stop(); clearTimeout(t); };
  }, []);

  // Visitors who don't answer (owner, December 31 2026): after 8 seconds, or once they scroll on, the card shrinks to the chip and stays small for
  // the rest of the visit. A tap on the chip opens the card again. Not while the card is being used (focus inside it, or its settings open).
  useEffect(() => {
    if (!open || mini || settings) return undefined;
    const from = window.scrollY;
    const shrink = () => {
      if (kept.current || bar.current?.contains(document.activeElement)) return;
      setMini(true);
      try { sessionStorage.setItem('qrs-cookie-mini', '1'); } catch {}
    };
    const onScroll = () => { if (Math.abs(window.scrollY - from) > 240) shrink(); };
    const t = setTimeout(shrink, 8000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [open, mini, settings]);

  // The footer link: open again, at the settings
  useEffect(() => {
    const show = () => {
      setChoice(currentConsent());
      fromLink.current = true;
      kept.current = true;
      setMini(false);
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, show);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, show);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('cookie-open', open && !mini);
  }, [open, mini]);

  // While the bar is up, its height is --cookie-h on <html>, so the chat bubble (RoofAssistant.css) rises above it instead of covering its buttons
  useEffect(() => {
    const root = document.documentElement;
    const el = bar.current;
    if (!open || mini || !el || !('ResizeObserver' in window)) return undefined;
    // Only on phones, where the card spans the width; from 621px it sits at the left and the bubble at the right stays put
    const watch = new ResizeObserver(() => root.style.setProperty('--cookie-h', window.innerWidth < 621 ? `${el.offsetHeight + 12}px` : '0px'));
    watch.observe(el);
    return () => {
      watch.disconnect();
      root.style.removeProperty('--cookie-h');
    };
  }, [open, mini]);

  useEffect(() => {
    if (open && settings && fromLink.current) panel.current?.querySelector('input:not([disabled])')?.focus({ preventScroll: true });
  }, [open, settings]);

  if (!open) return null;
  if (mini) {
    return (
      <button className="cookie-mini" type="button" onClick={() => { kept.current = true; setMini(false); }}>
        {tr('Cookie settings')}
      </button>
    );
  }

  const save = (next) => {
    saveConsent(next);
    local.set(COOKIE_OK_KEY, '1');
    window.dispatchEvent(new Event(COOKIE_OK_EVENT));
    setOpen(false);
    setSettings(false);
    fromLink.current = false;
  };

  return (
    <div className={'cookie' + (settings ? ' is-settings' : '')} role="region" aria-label={tr('Cookie settings')} ref={bar}>
      <div className="cookie-inner">
        <p className="cookie-title">{tr('We value your privacy')}</p>
        {settings && (
          <fieldset className="cookie-kinds" ref={panel}>
            <legend>{tr('Choose which cookies we can use')}</legend>
            {KINDS.map((k) => (
              <label key={k.key} className="cookie-kind">
                <span className="cookie-kind-copy">
                  <b>{tr(k.title)}</b>
                  <span>{tr(k.text)}</span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={k.locked ? true : choice[k.key]}
                  disabled={k.locked}
                  onChange={(e) => setChoice({ ...choice, [k.key]: e.target.checked })}
                />
                <i className="cookie-switch" aria-hidden="true" />
              </label>
            ))}
          </fieldset>
        )}
        <div className="cookie-bar">
          {!settings && (
            <p>
              <span className="cookie-long">{tr('We use cookies to keep the site working and, with your OK, to see how it’s used and which of our ads bring requests. By clicking “Accept All”, you agree to our use of cookies.')}</span>
              {/* phones: one short line, so the card doesn’t cover the page’s own buttons (December 31 2026) */}
              <span className="cookie-short">{tr('We use cookies to run the site and see which ads bring requests.')}</span>
              {PRIVACY_POLICY_URL && (
                <>
                  {' '}
                  <a href={PRIVACY_POLICY_URL}>{tr('Cookie Policy')}</a>
                </>
              )}
            </p>
          )}
          <div className="cookie-actions">
            {settings ? (
              <button className="cookie-btn cookie-line" type="button" onClick={() => save(choice)}>
                {tr('Save my choices')}
              </button>
            ) : (
              <button className="cookie-btn cookie-line" type="button" aria-expanded="false" onClick={() => setSettings(true)}>
                {tr('Customize')}
              </button>
            )}
            <button className="cookie-btn cookie-ok" type="button" onClick={() => save({ analytics: false, clarity: false })}>
              {tr('Reject All')}
            </button>
            <button className="cookie-btn cookie-ok" type="button" onClick={() => save({ analytics: true, clarity: true })}>
              {tr('Accept All')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
