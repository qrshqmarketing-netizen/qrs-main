import Image from 'next/image';
import QuoteTrigger from '@/components/ui/QuoteTrigger';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { PHONE, TEL } from '@/data/site';
import './FinalCta.css';
import Mark from '@/components/ui/Mark';
import { t } from '@/lib/lang';
import { CREDENTIALS_PAGE, CREDENTIALS_PUBLIC } from '@/data/pages/credentials';

const TRUST = ['CSLB licensed, bonded & insured', '10-year workmanship warranty (call for details)', 'Google customer reviews'];

// Closing call to action above the footer: white copy on solid navy with a faint gold roof-line pattern (owner, November 10 2026: the navy-to-gold
// gradient is gone; the footer under it is solid navy again; the job-site photo, CtaParallax, is no longer used), the main button plus a
// call button, and a short trust row. It stays full width as it scrolls into view (owner, October 29 2026: no longer opens from an inset card; data-expand is off). Pages can change the words and the main button (cta.style: 'gold', or
// 'plum' for a "call now" button — the separate call button is then left out). trust={false} hides the trust row.
export default function FinalCta({
  heading = 'Detail-First __Roofing__',
  text = 'At QRS, there’s no pressure, no mystery scope and no surprises — ever. Start with a roofer-led roof check today!',
  cta = { label: 'Free Estimate', href: '#roof-check' },
  trust = true,
  certs = false, // off since December 15 2026 (the badges are a strip above the footer, Footer.jsx); the manufacturer logos at the top of the band (owner, December 11 2026: moved here from the heroes); false on /credentials/, which shows them itself
  lang = 'en', // 'es' on the Spanish home page: the default words in Spanish, and no Instant Quote button (the quote tool is English)
}) {
  const T = (x) => t(lang, x);
  const isCall = cta.href.startsWith('tel:');
  const logos = certs && CREDENTIALS_PUBLIC ? CREDENTIALS_PAGE.manufacturers.items.filter((m) => m.logo) : [];
  return (
    <section className="final">
      {/* A job photo, barely there under the navy (owner, December 9 2026: "faintly see it, with a cinematic feel"); lazy, decorative */}
      <div className="final-photo" aria-hidden="true">
        <Image src="/images/los-angeles-drone-view.webp" alt="" fill sizes="100vw" quality={55} loading="lazy" />
      </div>
      <div className="final-pattern" aria-hidden="true" />
      <div className="container final-inner">
        {logos.length > 0 && (
          <div className="final-certs">
            <p>{T('Certified with the manufacturers we install')}</p>
            <ul>
              {logos.map((m) => (
                <li key={m.id}>
                  <SiteLink href="/credentials/#certifications" title={m.program ? `${m.name} ${m.program}` : m.name}>
                    <Image src={m.logo} alt={m.program ? `${m.name} ${m.program}` : m.name} width={m.width} height={m.height} sizes="130px" loading="lazy" />
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        )}
        <h2><Mark text={T(heading)} /></h2>
        <p>{T(text)}</p>
        <div className="final-actions">
          <SiteLink className={`btn btn-${cta.style || 'gold'}`} href={cta.href}>
            {isCall && <PhoneIcon />}
            {T(cta.label)}
            {!isCall && <span className="arrow">→</span>}
          </SiteLink>
          {!isCall && (
            <a className="btn btn-light" href={TEL}>
              <PhoneIcon />
              {T('Call {phone}').replace('{phone}', PHONE)}
            </a>
          )}
          {!isCall && lang === 'en' && <QuoteTrigger />}
        </div>
        {trust && (
          <ul className="final-trust">
            {TRUST.map((item) => (
              <li key={item}>{T(item)}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
