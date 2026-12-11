import { PROOF_POINTS } from '@/data/site';
import { t, tCount } from '@/lib/lang';
import ProofMarquee from './ProofMarquee';
import { HOLIDAY_DECOR } from '@/data/promo';
import './ProofBar.css';

// The four proof points. `strip`: the slim navy marquee above the shared header (ProofMarquee.jsx); `onDark`: sitting directly on a photo
// instead of its own white bar; neither: a white band.
// `lang`: 'es' on the Spanish home page (data/i18n/es.js)
export default function ProofBar({ onDark = false, strip = false, lang = 'en' }) {
  const label = t(lang, 'Why homeowners and clients choose QRS');
  if (strip) {
    const points = PROOF_POINTS.map((p) => ({ ...p, title: tCount(lang, p.title), text: t(lang, p.text) }));
    return (
      <section className="proofbar proofbar-strip" aria-label={label}>
        <ProofMarquee points={points} label={label} />
        {HOLIDAY_DECOR && (
        <div className="proofbar-holiday-trim" aria-hidden="true">
          <svg viewBox="0 0 1200 30" preserveAspectRatio="none" focusable="false">
            <path className="pht-wire" d="M0 4 C170 25 250 26 400 10 S650 2 800 14 1030 27 1200 5" />
            <path className="pht-tinsel" d="M0 6 C170 27 250 28 400 12 S650 4 800 16 1030 29 1200 7" />
            <g className="pht-ornaments">
              <path d="M250 18v3m0 0c-5 0-7 3-7 5a7 5 0 0 0 14 0c0-2-2-5-7-5z" />
              <path d="M600 9v3m0 0c-6 0-8 3-8 6a8 6 0 0 0 16 0c0-3-2-6-8-6z" />
              <path d="M950 18v3m0 0c-5 0-7 3-7 5a7 5 0 0 0 14 0c0-2-2-5-7-5z" />
              <circle cx="250" cy="28" r="1.6" /><circle cx="600" cy="18" r="1.8" /><circle cx="950" cy="28" r="1.6" />
            </g>
            <g className="pht-holly" transform="translate(32 1)">
              <path d="M0 12c5-9 11-10 16-9-1 5-4 9-10 11 7-1 12 1 14 5-6 2-11 0-15-4-1 7-5 10-11 9 1-6 3-10 8-12-6 2-11 0-14-5 5-4 10-4 16-1z" />
              <circle cx="1" cy="11" r="2" /><circle cx="5" cy="8" r="2" /><circle cx="6" cy="13" r="2" />
            </g>
            <g className="pht-holly" transform="translate(1168 1) scale(-1 1)">
              <path d="M0 12c5-9 11-10 16-9-1 5-4 9-10 11 7-1 12 1 14 5-6 2-11 0-15-4-1 7-5 10-11 9 1-6 3-10 8-12-6 2-11 0-14-5 5-4 10-4 16-1z" />
              <circle cx="1" cy="11" r="2" /><circle cx="5" cy="8" r="2" /><circle cx="6" cy="13" r="2" />
            </g>
          </svg>
        </div>
        )}
      </section>
    );
  }
  return (
    <section className={'proofbar' + (onDark ? ' on-dark' : '') + (strip ? ' proofbar-strip' : '')} aria-label="Why homeowners and clients choose QRS">
      <div className="container proof-grid">
        {PROOF_POINTS.map((point) => (
          <div className="proof-item" key={point.title}>
            <b>{point.title}</b>
            <span>{point.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
