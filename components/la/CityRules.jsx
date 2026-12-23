'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { LA } from '@/data/pages/losAngeles';

// What LADBS usually asks of a new roof: two answers fill in a permit slip (permit, cool roof, fire rating).
const S = LA.rules;
const Pick = ({ legend, items, value, set }) => (
  <fieldset className="cr-pick">
    <legend>{legend}</legend>
    {items.map((i) => <button type="button" aria-pressed={i.id === value} onClick={() => set(i.id)} key={i.id}>{i.label}</button>)}
  </fieldset>
);

export default function CityRules() {
  const [workId, setWork] = useState('more');
  const [zoneId, setZone] = useState('unsure');
  const work = S.work.find((w) => w.id === workId);
  const zone = S.zones.find((z) => z.id === zoneId);
  return (
    <section className="ha rs rs-gray" id="city-rules" aria-labelledby="la-rules">
      <div className="container cr">
        <div>
          <p className="st-label">{S.label}</p>
          <h2 id="la-rules">{S.heading}</h2>
          <p className="rs-sub">{S.text}</p>
          <Pick legend={S.workLabel} items={S.work} value={workId} set={setWork} />
          <Pick legend={S.zoneLabel} items={S.zones} value={zoneId} set={setZone} />
        </div>
        <div>
          <div className="cr-slip" aria-live="polite">
            <p className="cr-top"><b>City of Los Angeles</b><span>{work.label}</span></p>
            <dl>
              <div><dt>{S.results.permit}</dt><dd>{work.permit}</dd></div>
              <div><dt>{S.results.cool}</dt><dd>{work.cool}</dd></div>
              <div><dt>{S.results.fire}</dt><dd>{work.fire || zone.fire}</dd></div>
            </dl>
          </div>
          <p className="cr-note">{S.note}</p>
          <p className="cr-links">
            {S.links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}
            <a className="rs-text-link" href={S.source.href} target="_blank" rel="noopener">{S.source.label}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
