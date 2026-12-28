'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import SiteLink from '@/components/ui/SiteLink';
import { REPLACEMENT_SECTIONS } from '@/data/pages/replacementSections';

// The job, day by day, on one home (components/roof3d/days.js). It goes through the four columns by itself until one is picked.
const S = REPLACEMENT_SECTIONS.days; const MS = [8000, 12000, 11000, 9000];
export default function RoofDays() {
  const t = useTour(S.steps.length, MS);
  return (
    <section className="ha rs rs-gray" id="timeline" aria-labelledby="rv-days">
      <div className="container" ref={t.ref}>
        <p className="st-label">{S.label}</p>
        <h2 id="rv-days">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <RoofScene name="days" pic={`days-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-days">
          {t.moving ? <Pause held={t.held} what="the job" onClick={t.toggle} /> : null}
        </RoofScene>
        <ol className="rd r3-steps" role="list">
          {S.steps.map((d, i) => (
            <li key={d.when} className={i === t.now ? 'is-now' : undefined}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{d.when}</button></h3>
              <p className="rd-noise"><span aria-hidden="true">{[1, 2, 3].map((n) => <i className={n <= d.noise ? 'is-loud' : undefined} key={n} />)}</span><span className="sr-only">{S.noise}: </span>{d.noiseText}</p>
              <h4>{S.roof}</h4><p>{d.roof}</p>
              <h4>{S.house}</h4><p>{d.house}</p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <p className="rs-more">{S.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
