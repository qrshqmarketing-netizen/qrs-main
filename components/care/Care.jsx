'use client';

import { useState } from 'react';
import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { CARE_PLAN as page } from '@/data/pages/carePlan';
import { PHONE, TEL } from '@/data/site';
import '@/components/shingle/Shingle.css'; // the frame, the split and the list (.sg-)
import './Care.css';

// The Roof Maintenance Plans page's own sections (owner, December 29 2026: 3D scenes in place of the pictures). Words and prices: data/pages/carePlan.js;
// scenes: components/roof3d/carehome.js and carevisit.js, and the Roof Inspection and Roof Repair pages' checks.js and fixes.js.

// Pick a roof size: the home grows to it and the three prices follow
export function PlanPicker() {
  const { bands, plans } = page; const [band, setBand] = useState(0); 
  return (
    <section className="ha rs mt-plans" id="plans" aria-labelledby="mt-plans">
      <div className="container">
        <div className="sg-studio-head">
          <div><p className="st-label">Three plans</p><h2 id="mt-plans"><Mark text="Pick your roof __size__" /></h2></div>
          <p className="rs-sub">{page.billingNote}</p>
        </div>
        <div className="mt-stage">
          <RoofScene name="carehome" pic={`carehome-${band}`} state={band} className="r3-stage r3-studio r3-care" />
          <fieldset className="mt-sizes">
            <legend className="sr-only">Your roof size</legend>
            {bands.map((b, i) => <label key={b.key}><input type="radio" name="mt-size" value={b.key} checked={i === band} onChange={() => setBand(i)} /><span>{b.label}</span></label>)}
          </fieldset>
        </div>
        <ul className="mt-cards" role="list" aria-live="polite">
          {plans.map((p) => (
            <li key={p.key} className={p.popular ? 'is-top' : undefined}>
              {p.popular ? <em>Most popular</em> : null}
              <h3>{p.name}</h3>
              <p className="mt-price"><b key={band}>${p.prices[bands[band].key].toLocaleString('en-US')}</b> a year</p>
              <p>{p.visits}</p>
              <p className="mt-tag">{p.tagline.replace('Most popular. ', '')}</p>
              <SiteLink className={`btn ${p.popular ? 'btn-gold' : 'btn-line'}`} href="#roof-check" aria-label={`Start with ${p.name}`}>Get started</SiteLink>
            </li>
          ))}
        </ul>
        <div className="mt-fine">
          <p>Over 5,000 sq ft? <a href={TEL}>Call {PHONE}</a> for a price. <a href="/downloads/roof-care-plan.pdf" download>Download the plan (PDF)</a></p>
          <p>{page.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

// One visit: the seven things it covers, acted out on one home; then the two dates, and what a plan leaves out
const MS = [9000, 9500, 9000, 8000, 8000, 9000, 9000];
export function PlanVisit() {
  const { scope, schedule } = page; const t = useTour(scope.included.length, MS);
  return (
    <section className="ha rs rs-gray mt-visit" aria-labelledby="mt-visit">
      <div className="container" ref={t.ref}>
        <h2 id="mt-visit"><Mark text="What every visit __includes__" /></h2>
        <div className="sg-split is-turned">
          <RoofScene name="carevisit" pic={`carevisit-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs">
            {t.moving ? <Pause held={t.held} what="the visit" onClick={t.toggle} /> : null}
          </RoofScene>
          <ol className="sg-list sg-services" role="list">
            {scope.included.map((p, i) => (
              <li key={p.title} className={i === t.now ? 'is-now' : undefined}>
                <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{p.title}</button></h3>
                <div className="sg-open"><div><p>{p.text}</p></div></div>
                <Bar on={i === t.now && t.run} ms={t.stay} />
              </li>
            ))}
          </ol>
        </div>
        <dl className="mt-dates">
          {schedule.steps.map((s) => { const [when, what] = s.title.split(' — '); return <div key={s.title}><dt><b>{when}</b> {what}</dt><dd>{s.text}</dd></div>; })}
        </dl>
        <details className="sg-more mt-not">
          <summary>What a plan doesn’t include</summary>
          <p>{scope.intro}</p>
          <ul>{scope.excluded.map((x) => <li key={x}>{x}</li>)}</ul>
        </details>
      </div>
    </section>
  );
}

// What we look for on each kind of roof: a magnifier goes from spot to spot. The three take turns, so the page draws one of them at a time
const LOOK = [['shingle', 2], ['tile', 0], ['flat', 3]]; // the row of checks.js each one shows
export function PlanRoofs() {
  const { byRoof } = page; const t = useTour(LOOK.length, 10000);
  return (
    <section className="ha rs mt-roofs" id="roof-types" aria-labelledby="mt-roofs">
      <div className="container" ref={t.ref}>
        <h2 id="mt-roofs"><Mark text="What we check on __your__ roof" /></h2>
        <ul role="list">
          {byRoof.items.map((item, i) => {
            const [kind, row] = LOOK[i]; const on = i === t.now;
            return (
              <li key={item.title} className={on ? 'is-now' : undefined}>
                <RoofScene name="checks" pic={`checks-${kind}-${row}`} phone={false} state={{ kind, row }} held={t.held || !on} onLive={t.onLive} className="r3-roof r3-kind">
                  {t.moving && on ? <Pause held={t.held} what={`the ${kind} roof`} onClick={t.toggle} /> : null}
                </RoofScene>
                <h3><button type="button" aria-pressed={on} onClick={() => t.pick(i)}>{item.title}</button><Bar on={on && t.run} ms={t.stay} /></h3>
                <p><Rich text={item.text} /></p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// The one-time tune-up: a small fix on each kind of roof
export function TuneUp() {
  const { tuneUp, tuneFixes, drawn } = page; const t = useTour(tuneFixes.length, 8500); const f = tuneFixes[t.now];
  return (
    <section className="ha rs rs-gray mt-tune" id="tune-up" aria-labelledby="mt-tune">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="mt-words">
            <p className="st-label">{tuneUp.eyebrow}</p>
            <h2 id="mt-tune">Just need a tune-up?</h2>
            <p><Rich text="*RoofRevive* is one visit for a sound roof with a few small problems. You get a written list and one price before we start, and photos of every fix." /></p>
            <ol className="sg-list sg-services" role="list">
              {tuneFixes.map((x, i) => (
                <li key={x.kind} className={i === t.now ? 'is-now' : undefined}>
                  <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{x.title}</button></h3>
                  <div className="sg-open"><div><p>{x.text}</p></div></div>
                  <Bar on={i === t.now && t.run} ms={t.stay} />
                </li>
              ))}
            </ol>
            <p><Rich text={`${tuneUp.paragraphs[1]} Not sure which you need? Start with a [roof inspection](/roof-inspection/).`} /></p>
            <div><SiteLink className="btn btn-gold" href={tuneUp.cta.href}>{tuneUp.cta.label} <ArrowRight /></SiteLink></div>
          </div>
          <RoofScene key={f.kind} name="fixes" pic={`fixes-${f.kind}-${f.row}`} phone={false} state={{ kind: f.kind, row: f.row }} held={t.held} onLive={t.onLive} className="r3-roof r3-tune">
            {t.moving ? <Pause held={t.held} what="the tune-up" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <p className="cm-drawn">{drawn}</p>
      </div>
    </section>
  );
}

export function MemberBenefits() {
  const { memberBenefits: m } = page;
  return (
    <section className="ha rs mt-perks" aria-labelledby="mt-perks">
      <div className="container">
        <h2 id="mt-perks"><Mark text="What members __get__" /></h2>
        <ul role="list">{m.points.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul>
      </div>
    </section>
  );
}
