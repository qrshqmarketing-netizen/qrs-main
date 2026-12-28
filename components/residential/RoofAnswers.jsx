'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import SiteLink from '@/components/ui/SiteLink';
import { PhoneIcon } from '@/components/ui/icons';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';
import { BUSINESS, PHONE, TEL } from '@/data/site';

// The drone over one roof, acting out what each of the four answers means on it (components/roof3d/answers.js); the evaluation sheet under it is the control.
const S = RESIDENTIAL_SECTIONS.answers; const MS = [8500, 8500, 8000, 10000];
export default function RoofAnswers() {
  const t = useTour(S.items.length, MS);
  return (
    <section className="ha rs rs-answers r3-answers own-band" aria-labelledby="rs-answers">
      <div className="container" ref={t.ref}>
        <div className="r3-top">
          <div>
            <p className="st-label">{S.label}</p>
            <h2 id="rs-answers">{S.heading}</h2>
            <p className="rs-sub">{S.text}</p>
            <div className="ha-actions">
              <SiteLink className="hs-btn" href="#roof-check">Free Estimate</SiteLink>
              <a className="ha-call" href={TEL}><PhoneIcon /> Call {PHONE}</a>
            </div>
          </div>
          <RoofScene name="answers" pic={`answers-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof">
            {t.moving ? <Pause held={t.held} what="the roof evaluation" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <div className="rs-sheet r3-sheet">
          <p className="rs-sheet-top"><b>{S.sheet}</b><span>{BUSINESS.name}</span></p>
          <ul role="list">
            {S.items.map((it, i) => (
              <li key={it.title} className={i === t.now ? 'is-now' : undefined}>
                <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{it.title}</button></h3>
                <p>{it.text}</p>
                <SiteLink className="rs-text-link" href={it.href}>{it.link}</SiteLink>
                <Bar on={i === t.now && t.run} ms={t.stay} />
              </li>
            ))}
          </ul>
        </div>
        <p className="r3-note">{S.drawn}</p>
      </div>
    </section>
  );
}
