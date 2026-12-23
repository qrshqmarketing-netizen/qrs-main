'use client';

import { useState } from 'react';
import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { FLAT_REPLACEMENT } from '@/data/pages/flatReplacement';

// The Huntington Beach job day by day (owner, December 24 2026): the drawn roof gains a layer as the days go by. Facts: that project's page.
const S = FLAT_REPLACEMENT.job;
const Photo = ({ p }) => (
  <figure className="rs-figure">
    <div className="rs-photo"><Image src={p.image} alt={p.alt} fill sizes="(min-width: 761px) 50vw, 100vw" /></div>
    <figcaption>{p.caption}</figcaption>
  </figure>
);

export default function JobDays() {
  const [day, setDay] = useState(0);
  return (
    <section className="ha rs rs-gray" id="real-job" aria-labelledby="fn-job">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="fn-job">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-steps fn-days" role="group" aria-label={S.heading}>
          {S.days.map((d, i) => <button type="button" aria-pressed={i === day} onClick={() => setDay(i)} key={d.when}>{d.when}</button>)}
        </div>
        <div className="cm-phase">
          <div>
            <svg className="fn-stack" data-layers={S.days[day].layers} viewBox="0 4 480 236" aria-hidden="true">
              <path className="fk-deck" d="M40 150L240 214L440 150L240 86Z" /><path className="fk-deck fk-side" d="M40 150V164L240 228L440 164V150L240 214Z" />
              <path className="fk-new" d="M118 150L178 169L214 157L154 138ZM290 119L330 132L362 121L322 109Z" />
              {[1, 2, 3].map((n) => <g className={`fk-l fk-l${n}`} key={n}><path d={`M40 ${150 - n * 23}L240 ${214 - n * 23}L440 ${150 - n * 23}L240 ${86 - n * 23}Z`} /></g>)}
            </svg>
            <ol className="fn-key" role="list">{S.key.map((k, i) => <li className={i < S.days[day].layers ? 'is-on' : undefined} key={k}><i className={`k${i}`} />{k}</li>)}</ol>
          </div>
          <div aria-live="polite">
            {S.days.map((d, i) => <div className="cm-words" hidden={i !== day} key={d.when}><h3>{d.title}</h3><p>{d.text}</p></div>)}
            {day < S.days.length - 1 && <button type="button" className="hs-btn" onClick={() => setDay(day + 1)}>{S.next}</button>}
          </div>
        </div>
        <div className="fn-pair"><Photo p={S.before} /><Photo p={S.after} /></div>
        <SiteLink className="rs-text-link" href={S.link.href}>{S.link.label}</SiteLink>
      </div>
    </section>
  );
}
