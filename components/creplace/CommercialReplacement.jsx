'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { COMMERCIAL_REPLACEMENT } from '@/data/pages/commercialReplacement';
import '@/components/shingle/Shingle.css'; // the frame, the split and the opening text (.sg-)
import './CommercialReplacement.css';

// The Commercial Roof Replacement page's own sections (owner, December 29 2026). Words: data/pages/commercialReplacement.js; scenes: components/roof3d/crverdict.js
// and craround.js.
const { verdict, around } = COMMERCIAL_REPLACEMENT;

export function Verdict() {
  const t = useTour(verdict.items.length, 9500);
  return (
    <section className="ha rs cv-verdict" id="now-or-later" aria-labelledby="cv-verdict">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="cv-words">
            <p className="st-label">{verdict.label}</p>
            <h2 id="cv-verdict"><Mark text={verdict.heading} /></h2>
            <p>{verdict.text}</p>
            <ol className="cv-list" role="list">
              {verdict.items.map((s, i) => (
                <li key={s.id} className={`is-${s.id}${i === t.now ? ' is-now' : ''}`}>
                  <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
                  <p>{s.text}{s.href ? <> <SiteLink href={s.href}>{s.link}</SiteLink></> : null}</p>
                  <Bar on={i === t.now && t.run} ms={t.stay} />
                </li>
              ))}
            </ol>
            <SiteLink className="btn btn-gold" href="/start/?need=inspection&property=commercial">{verdict.button} <ArrowRight /></SiteLink>
          </div>
          <RoofScene name="crverdict" pic={`crverdict-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs r3-verdict">
            {t.moving ? <Pause held={t.held} what="the survey" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
      </div>
    </section>
  );
}

export function AroundYourDay() {
  const t = useTour(around.items.length, 12000); const item = around.items[t.now];
  return (
    <section className="ha rs rs-gray cv-around" id="keep-running" aria-labelledby="cv-around">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">{around.label}</p><h2 id="cv-around"><Mark text={around.heading} /></h2></div>
          <p className="rs-sub">{around.text}</p>
        </div>
        <div className="cv-stage">
          <RoofScene name="craround" pic={`craround-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-studio r3-around">
            {t.moving ? <Pause held={t.held} what="the building" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <ol className="cv-picks" role="list">
          {around.items.map((s, i) => (
            <li key={s.keep} className={i === t.now ? 'is-now' : undefined}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
              <p><Rich text={s.text} /></p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <div className="cv-act"><SiteLink className="btn btn-gold" href={`/start/?need=replacement&property=commercial&keep=${item.keep}`}>{around.button} <ArrowRight /></SiteLink></div>
        <p className="cm-drawn">{around.drawn}</p>
      </div>
    </section>
  );
}
