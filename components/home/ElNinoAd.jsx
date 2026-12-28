'use client';

import Image from 'next/image';
import Link from 'next/link';
import SiteLink from '@/components/ui/SiteLink';
import { PROMO_LANDING_PATH, SEASON_PROMO, promoLandingHref } from '@/data/promo';
import { isFocusPath } from '@/lib/landing';
import { usePathname } from '@/lib/sitePath';
import './ElNinoAd.css';

// The El Niño banner above the menu bar (owner, December 22 2026, after duda.co's banner; on every page since December 23 2026: rendered once by
// app/layout.js, above the header). One slim strip that is a single link to the El Niño page, tagged utm_medium=home-banner or site-banner. No
// form, nothing to close, it scrolls away with the page. Commercial pages ask for the roof survey instead (never called free) and go to the
// page's own request form. Not on the El Niño page itself, the ad landing pages, /start/ or the online estimate, where nothing should pull a
// visitor off the form. Off with SEASON_PROMO.active (data/promo.js).
const COMMERCIAL = /^(\/es)?\/(commercial-roofing|contractors)\/|\/hoa-multi-family\/|\/la-county\/vernon\//;
const WORDS = {
  en: { label: 'El Niño roof evaluation', kicker: 'El Niño is here', line: 'Is your roof ready for the next storm?', home: 'Free roof evaluation', survey: 'Request a roof survey' },
  es: { label: 'Evaluación del techo por El Niño', kicker: 'El Niño ya está aquí', line: '¿Su techo está listo para la próxima tormenta?', home: 'Evaluación gratis', survey: 'Pida una revisión' },
};

// Off since December 28 2026 (owner: "remove el nino top row"): app/layout.js no longer shows it. To bring it back, render it there above <Header />.
export default function ElNinoAd() {
  const path = usePathname() || '/';
  if (!SEASON_PROMO.active || path.startsWith(PROMO_LANDING_PATH) || isFocusPath(path)) return null;
  const words = path === '/es' || path.startsWith('/es/') ? WORDS.es : WORDS.en;
  const commercial = COMMERCIAL.test(path);
  const inside = (
    <>
      <Image src="/images/el-nino-storm-hero-homeowner-los-angeles.webp" alt="" fill sizes="100vw" quality={60} loading="eager" />
      <span className="en-ad-word" aria-hidden="true">El Niño</span>
      <span className="en-ad-text">
        <small>{words.kicker}</small>
        <b>{words.line}</b>
      </span>
      <span className="en-ad-btn">{commercial ? words.survey : words.home}</span>
    </>
  );
  return (
    <aside className="en-ad" aria-label={words.label}>
      {commercial
        ? <SiteLink href="#roof-check">{inside}</SiteLink>
        : <Link href={promoLandingHref(path === '/' || path === '/es/' ? 'home-banner' : 'site-banner')} prefetch={false}>{inside}</Link>}
    </aside>
  );
}
