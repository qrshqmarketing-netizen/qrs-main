import Image from 'next/image';
import { BBB, TRUST_LOGOS } from '@/data/site';
import { t, tCount } from '@/lib/lang';
import './TrustLogos.css';

// The review and trust profiles under the home hero (owner, November 2 2026): Google, BBB and Yelp logos side by side, each linking to its profile
// (data/site.js TRUST_LOGOS; a logo without `href` shows without a link). The logos are transparent; in the dark theme they sit on light tiles so
// the dark lettering stays readable.
// `lang`: 'es' on the Spanish home page
const labelFor = (lang, item) => (item.id === 'bbb' ? t(lang, 'Accredited, {rating} rating', { rating: BBB.rating }) : tCount(lang, item.label));
// `lead`: an optional line above the logos (the home page: what the logos and the certifications mean, owner, November 30 2026)
export default function TrustLogos({ lang = 'en', lead }) {
  return (
    <section className="trust-logos" aria-label={t(lang, 'Find our reviews and accreditation')}>
      <div className="container">
        {lead && <p className="tl-lead">{lead}</p>}
        <ul>
          {TRUST_LOGOS.map((t) => {
            const inner = (
              <>
                <span className="tl-logo">
                  <Image src={t.logo} alt={`${t.name} logo`} width={t.width} height={t.height} sizes="200px" />
                </span>
                <span className="tl-label">{labelFor(lang, t)}</span>
              </>
            );
            return (
              <li key={t.id}>
                {t.href ? (
                  <a className="tl-item" href={t.href} target="_blank" rel="noopener" title={`${t.name} (opens in a new tab)`}>
                    {inner}
                  </a>
                ) : (
                  <span className="tl-item">{inner}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
