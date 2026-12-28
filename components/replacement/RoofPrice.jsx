'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';
import { PHONE, TEL } from '@/data/site';

// What moves the price: two homes over the table's two columns show the picked row (components/roof3d/price.js). No dollar figures.
const S = REPLACEMENT_SECTIONS.price;
export default function RoofPrice() {
  const t = useTour(S.rows.length, 6500);
  return (
    <section className="ha rs rs-answers own-band rv-price" id="price" aria-labelledby="rv-price">
      <div className="container rs-choose" ref={t.ref}>
        <div>
          <p className="st-label">{S.label}</p>
          <h2 id="rv-price">{S.heading}</h2>
          <p className="rs-sub">{S.text}</p>
          <div className="ha-actions">
            <SiteLink className="hs-btn" href={S.estimate.href}>{S.estimate.label}</SiteLink>
            <a className="ha-call" href={TEL}><PhoneIcon /> Call {PHONE}</a>
          </div>
          <p className="rv-links">{S.links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
        </div>
        <div>
          <RoofScene name="price" pic={`price-${t.now}`} phone={false} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-pair">
            {t.moving ? <Pause held={t.held} what="the two homes" onClick={t.toggle} /> : null}
          </RoofScene>
          <table className="rq r3-price">
            <thead><tr><th scope="col"><span className="sr-only">What</span></th><th scope="col">{S.less}</th><th scope="col">{S.more}</th></tr></thead>
            <tbody>{S.rows.map(([name, less, more], i) => <tr key={name} className={i === t.now ? 'is-now' : undefined}><th scope="row"><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{name}</button><Bar on={i === t.now && t.run} ms={t.stay} /></th><td>{less}</td><td>{more}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
