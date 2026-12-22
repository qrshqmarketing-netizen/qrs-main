'use client';

import Image from 'next/image';
import Link from 'next/link';
import { HOLIDAY_DECOR } from '@/data/promo';
import { BUSINESS } from '@/data/site';
import { LANGS } from '@/lib/lang';
import useLang from './useLang';
import './BrandLogo.css';

// The official QRS logo (owner, November 5 2026; replaces the gold mark with QUALITY set as text): the gold roof mark with "QUALITY", "ROOFING"
// and "SPECIALISTS" (public/images/logo/qrs-logo-official-v2.webp, from the owner's PNG, saved in assets/originals/qrs-logo-official-2026-11-05.png).
// Its "ROOFING" is black, so on dark backgrounds the white-text copy (qrs-logo-official-white-v2.webp, the black recolored to white) shows instead:
// `variant` 'dark' (the footer) always uses it; 'adaptive' (the header) uses the black version on the light bar and the white one in the dark
// theme and over a photo hero (Header.css). The logo is sized by the link's font-size (height 2.1em). Links to the home page in the page's
// language (/ or /es/). `tagline` is no longer used
// (the words are in the logo).
// The santa hat on the logo's chimney (owner, December 22 2026), drawn over the logo so the logo files stay as they are; on and off with the
// other holiday decorations (HOLIDAY_DECOR, data/promo.js)
const SantaHat = () => (
  <svg className="brand-hat" viewBox="0 0 120 72" aria-hidden="true" focusable="false">
    <g transform="rotate(-5 45 56)">
      <path d="M16 54C18 28 34 6 60 5c23-1 39 10 44 27l-10 4c-6-9-13-12-20-9 3 9 3 18 1 29Z" fill="#c8202f" />
      <path d="M74 27c-7-6-14-8-22-7 9 3 15 9 18 17 2 6 2 12 1 19h4c2-11 2-20-1-29Z" fill="#9c1522" />
      <rect x="7" y="47" width="77" height="18" rx="9" fill="#fff" stroke="#c3ccd6" strokeWidth="2" />
      <circle cx="101" cy="37" r="11" fill="#fff" stroke="#c3ccd6" strokeWidth="2" />
    </g>
  </svg>
);

export default function BrandLogo({ variant = 'adaptive', preload = false }) {
  const { lang } = useLang();
  const es = lang === 'es';
  const label = es ? `Página de inicio de ${BUSINESS.shortName}` : `${BUSINESS.shortName} homepage`;
  return (
    <Link className={`brand brand-${variant === 'dark' ? 'on-dark' : 'adaptive'}`} href={LANGS[lang].home} aria-label={label} title={es ? label : `Go to the ${BUSINESS.shortName} homepage.`}>
      {variant !== 'dark' && (
        <Image className="brand-img brand-img-light" src="/images/logo/qrs-logo-official-v2.webp" alt="" width={581} height={164} preload={preload} unoptimized />
      )}
      {HOLIDAY_DECOR && <SantaHat />}
      <Image className="brand-img brand-img-dark" src="/images/logo/qrs-logo-official-white-v2.webp" alt="" width={581} height={164} unoptimized />
    </Link>
  );
}
