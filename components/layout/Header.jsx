'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from '@/lib/sitePath';
import BrandLogo from '@/components/ui/BrandLogo';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { HEADER_CTA, HEADER_MENU } from '@/data/navigation';
import { isFocusPath, isLandingPath } from '@/lib/landing';
import HeaderPreferences from './HeaderPreferences';
import HeaderSearch from './HeaderSearch';
import LiquidGlass from './LiquidGlass';
import { PHONE, TEL } from '@/data/site';
import { LANGS, esHref, langOf, t } from '@/lib/lang';
import './Header.css';

// The mobile panel mirrors the top-level desktop links.
const isCurrent = (pathname, href) => href !== '/' && pathname.startsWith(href);

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Spanish home page (/es/): the menus in Spanish (data/i18n/es.js); the language switcher shows on the two home pages only (owner, November 3 2026)
  const lang = langOf(pathname || '/');
  const T = (x, v) => t(lang, x, v);
  const requestPage = isFocusPath(pathname); // /start/ and the ad landing pages: logo, preferences and phone (lib/landing.js)
  const landing = isLandingPath(pathname);
  const button = useRef(null);
  const [drop, setDrop] = useState(null); // the open dropdown's label in the bar
  const bar = useRef(null);
  const leave = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  // A new page closes the panel and any dropdown
  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  // A dropdown closes on Escape (focus back on its button) and on a click outside the bar
  useEffect(() => {
    if (!drop) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      bar.current?.querySelector(`[data-drop="${drop}"]`)?.focus();
      setDrop(null);
    };
    const onDown = (e) => { if (!bar.current?.contains(e.target)) setDrop(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [drop]);

  // Liquid glass once the page has scrolled (LiquidGlass.jsx): data-scrolled on the header, styled at the end of Header.css
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // On the home page the El Niño banner sits above the bar: glass only once the bar itself has reached the top of the screen
    const onScroll = () => setScrolled(window.scrollY > 4 && (document.querySelector('.site-header')?.getBoundingClientRect().top ?? 0) < 1);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the panel and puts the focus back on the menu button
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => { setOpen(false); setDrop(null); };
  const hoverOpen = (label) => { clearTimeout(leave.current); setDrop(label); };
  const hoverClose = () => { clearTimeout(leave.current); leave.current = setTimeout(() => setDrop(null), 160); };
  const inMenu = (item) => isCurrent(pathname, item.href) || item.groups?.some((g) => g.links.some((l) => isCurrent(pathname, l.href.split('#')[0])));
  const link = (l, className) => {
    const on = isCurrent(pathname, l.href) || isCurrent(pathname, esHref(l.href));
    return (
      <SiteLink className={className + (on ? ' on' : '')} href={lang === 'es' ? esHref(l.href) : l.href} prefetch={false} aria-current={on ? 'page' : undefined} onClick={close}>
        {l.urgent && <i className="hd-urgent" aria-hidden="true" />}
        {T(l.label)}
      </SiteLink>
    );
  };

  return (
    <>
      <header
        lang={lang === 'es' ? LANGS.es.code : undefined}
        data-scrolled={scrolled ? '' : undefined}
        className={'site-header' + (open ? ' is-open' : '') + (requestPage ? ' is-start' : '') + (landing ? ' is-lp' : '')}
      >
      <div className="hd-backdrop" onClick={close} aria-hidden="true"></div>
      <div className="hd-bar">
        {!landing && <LiquidGlass on={scrolled} />}
        <div className="hd-brand">
          <BrandLogo variant="adaptive" preload />
        </div>
        {!requestPage && (
          <nav className="hd-links" aria-label={T('Main')} ref={bar}>
            {/* Residential | Commercial as a pill switch beside the logo (the current section filled); the other links centered in the bar (owner, December 1 2026) */}
            <div className="hd-seg">
              {HEADER_MENU.filter((item) => item.toggle).map((item) => {
                const on = isCurrent(pathname, item.href) || isCurrent(pathname, esHref(item.href));
                return (
                  <SiteLink key={item.href} className={'hd-seg-link' + (on ? ' on' : '')} href={lang === 'es' ? esHref(item.href) : item.href} prefetch={false} aria-current={on ? 'page' : undefined} onClick={close}>
                    {T(item.label)}
                  </SiteLink>
                );
              })}
            </div>
            <div className="hd-center">
            {HEADER_MENU.filter((item) => !item.toggle).map((item) =>
              item.groups ? (
                <div className={'hd-dd' + (drop === item.label ? ' is-open' : '')} key={item.label} onMouseEnter={() => hoverOpen(item.label)} onMouseLeave={hoverClose}>
                  <button
                    type="button"
                    className={'hd-link hd-dd-btn' + (inMenu(item) ? ' on' : '')}
                    data-drop={item.label}
                    aria-expanded={drop === item.label}
                    aria-controls={`hdDrop-${item.label.replace(/\W+/g, '')}`}
                    onClick={() => setDrop((d) => (d === item.label ? null : item.label))}
                  >
                    {T(item.label)}
                    <svg className="hd-chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div className={'hd-drop' + (item.mega ? ' hd-mega' : '')} id={`hdDrop-${item.label.replace(/\W+/g, '')}`} inert={drop !== item.label}>
                    {item.groups.map((g) => (
                      <div className="hd-drop-col" key={g.title}>
                        <p className="hd-drop-title">{T(g.title)}</p>
                        <ul>
                          {g.links.map((l) => (
                            <li key={l.href + l.label}>{link(l, 'hd-drop-link')}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <span key={item.href}>{link(item, 'hd-link')}</span>
              ),
            )}
            </div>
          </nav>
        )}
        <div className="hd-actions">
          <a className="hd-cell hd-phone" href={TEL} aria-label={T('Call {phone}', { phone: PHONE })}>
            <PhoneIcon />
            <span>{PHONE}</span>
          </a>
          {!requestPage && (
            <SiteLink className="hd-cell hd-cta" href={HEADER_CTA.href} onClick={close}>
              {lang === 'es' ? T('Free Estimate (short)') : HEADER_CTA.label}
            </SiteLink>
          )}
          <HeaderPreferences />
          {!requestPage && <HeaderSearch onOpen={() => setOpen(false)} />}
          {!requestPage && (
            <button
              className="hd-cell hd-menu"
              type="button"
              ref={button}
              aria-label={T(open ? 'Close menu' : 'Open menu')}
              aria-expanded={open}
              aria-controls="hdPanel"
              onClick={() => setOpen((o) => !o)}
            >
              <span></span>
              <span></span>
            </button>
          )}
        </div>
      </div>
      {!requestPage && (
        <div className="hd-panel" id="hdPanel" inert={!open} data-lenis-prevent="">
          <nav aria-label={T('Menu')}>
            <ul className="hd-primary">
              {HEADER_MENU.map((item, i) => (
                <li key={item.label} style={{ '--n': i }}>
                  {link(item, 'hd-row hd-row-big')}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
      </header>
    </>
  );
}
