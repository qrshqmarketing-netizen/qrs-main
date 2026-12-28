'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import SiteLink from '@/components/ui/SiteLink';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';

// A replacement one roof section at a time on a row of shops that stays open (components/roof3d/phases.js). It goes through the steps by itself until one is
// picked.
const S = COMMERCIAL_SECTIONS.phases;

export default function PhasePlan() {
  const t = useTour(S.steps.length, 9000);
  const step = t.now;
  return (
    <section className="ha rs rs-gray cm-phases" id="phases" aria-labelledby="cm-phases">
      <div className="container" ref={t.ref}>
        <p className="st-label">{S.label}</p>
        <h2 id="cm-phases">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-steps" role="group" aria-label={S.label}>
          {S.steps.map((s, i) => <button type="button" aria-pressed={i === step} onClick={() => t.pick(i)} key={s.name}><i>{i + 1}</i>{s.name}<Bar on={i === step && t.run} ms={t.stay} /></button>)}
        </div>
        <div className="cm-phase">
          <div>
            <RoofScene name="phases" pic={`phases-${step}`} state={step} held={t.held} onLive={t.onLive} className="r3-roof r3-phase">
              {t.moving ? <Pause held={t.held} what="the replacement" onClick={t.toggle} /> : null}
            </RoofScene>
            <ul className="cm-legend" role="list">{Object.entries(S.legend).map(([k, label]) => <li className={`is-${k}`} key={k}>{label}</li>)}</ul>
          </div>
          <div aria-live="polite">
            {S.steps.map((s, i) => (
              <div className="cm-words" hidden={i !== step} key={s.name}>
                <h3>{S.roof}</h3><p>{s.roof}</p>
                <h3>{S.below}</h3><p>{s.below}</p>
              </div>
            ))}
            <SiteLink className="rs-text-link" href={S.link.href}>{S.link.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
