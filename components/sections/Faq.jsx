import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { FAQS } from '@/data/faqs';
import './Faq.css';
import Mark from '@/components/ui/Mark';
import MobileFold from '@/components/ui/MobileFold';

const FOLD_AT = 5; // questions shown before "Show N more questions" (components/ui/MobileFold.jsx; every answer stays in the page)

// FAQ accordion. The home page uses data/faqs.js; other pages pass their own questions.
export default function Faq({
  id = 'faq',
  heading = 'Frequently Asked __Questions__',
  sub = 'Straight answers to the questions homeowners ask us most.',
  faqs = FAQS,
  cta = true,
}) {
  const titleId = `${id}Title`;
  return (
    <section className="faq" id={id} aria-labelledby={titleId}>
      <div className="container">
        <h2 id={titleId}><Mark text={heading} /></h2>
        {sub && <p className="faq-sub">{sub}</p>}
        <MobileFold always total={faqs.length} shown={FOLD_AT} more="Show {n} more questions">
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details name={`${id}-one`} className={'faq-item' + (i >= FOLD_AT ? ' mfold-x' : '')} open={i === 0} key={faq.q}>
              <summary>{faq.q}</summary>
              <p>
                <Rich text={faq.a} />
              </p>
            </details>
          ))}
        </div>
        </MobileFold>
        {cta && (
          <div className="faq-cta">
            <SiteLink className="btn btn-gold" href="#roof-check">Free Estimate</SiteLink>
          </div>
        )}
      </div>
    </section>
  );
}
