import Image from 'next/image';
import Link from 'next/link';
import { SEASON_PROMO, promoLandingHref } from '@/data/promo';
import { th } from '@/lib/langHome';
import './ElNinoAd.css';

// The El Niño banner above the menu bar on the home pages, / and /es/ (owner, December 22 2026, after duda.co's banner; it replaced the full-height ad of
// the same day): one slim strip that is a single link to the El Niño page, tagged utm_medium=home-banner. No form, nothing to close, it scrolls
// away with the page. Off with SEASON_PROMO.active (data/promo.js).
export default function ElNinoAd({ lang = 'en' }) {
  if (!SEASON_PROMO.active) return null;
  return (
    <aside className="en-ad" aria-label={th(lang, 'El Niño roof evaluation')}>
      <Link href={promoLandingHref('home-banner')} prefetch={false}>
        <Image src="/images/el-nino-storm-hero-homeowner-los-angeles.webp" alt="" fill sizes="100vw" quality={60} loading="eager" />
        <span className="en-ad-word" aria-hidden="true">El Niño</span>
        <span className="en-ad-text">
          <small>{th(lang, 'El Niño is here')}</small>
          <b>{th(lang, 'Is your roof ready for the next storm?')}</b>
        </span>
        <span className="en-ad-btn">{lang === 'es' ? 'Evaluación gratis' : 'Free roof evaluation'}</span>
      </Link>
    </aside>
  );
}
