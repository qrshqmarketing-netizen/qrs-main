'use client';

import RoofScene, { Bar, Live, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import './Inspection.css';

// The Roof Inspection page's own sections (owner, December 28 2026: 3D scenes in place of the pictures). The words are ROOF_INSPECTION's in
// data/services/programs.js; the scenes are components/roof3d/scan.js, checks.js and visit.js.

// Beside the introduction: the drone goes once round a home, photographs four findings and stops at one next step
export function DroneScan({ caption, links = [] }) {
  return (
    <div className="ri-scan">
      <Live name="scan" what="the drone" className="r3-scan" />
      <p className="qh-rr-time">{caption}</p>
      {links.length > 0 && <ul className="qh-leak-links">{links.map((l) => <li key={l.href}><SiteLink href={l.href}>{l.label}</SiteLink></li>)}</ul>}
    </div>
  );
}

// One roof type: its four checks are buttons, and a magnifier goes to what the picked one names
export function RoofChecks({ section, kind, tone = '', turn = false }) {
  const t = useTour(section.points.length, 10000); const what = section.eyebrow.toLowerCase();
  return (
    <section className={`ha rs ri-checks ${tone}${turn ? ' is-turned' : ''}`} id={section.id} aria-labelledby={`ri-${kind}`}>
      <div className="container" ref={t.ref}>
        <div className="ri-top">
          <div className="ri-words">
            <p className="st-label">{section.eyebrow}</p>
            <h2 id={`ri-${kind}`}><Mark text={section.heading} auto /></h2>
            {section.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
          </div>
          <RoofScene name="checks" pic={`checks-${kind}-${t.now}`} phone={false} state={{ kind, row: t.now }} held={t.held} onLive={t.onLive} className="r3-roof r3-checks">
            {t.moving ? <Pause held={t.held} what={`the ${what}`} onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <ul className="ri-points" role="list">
          {section.points.map((p, i) => (
            <li key={p.title} className={i === t.now ? 'is-now' : undefined}>
              <i className="ri-tick" aria-hidden="true" />
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{p.title}</button></h3>
              <p><Rich text={p.text} /></p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// The visit, step by step, on one home
const MS = [9000, 11000, 10000, 9000];
export function InspectionVisit({ process, drawn }) {
  const t = useTour(process.steps.length, MS);
  return (
    <section className="ha rs ri-visit" aria-labelledby="ri-visit">
      <div className="container" ref={t.ref}>
        <h2 id="ri-visit"><Mark text={process.heading || 'Our Process'} auto /></h2>
        <p className="rs-sub">{process.subheading}</p>
        <div className="ri-steps">
          <RoofScene name="visit" pic={`visit-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-visit">
            {t.moving ? <Pause held={t.held} what="the visit" onClick={t.toggle} /> : null}
          </RoofScene>
          <ol role="list">
            {process.steps.map((s, i) => (
              <li key={s.title} className={i === t.now ? 'is-now' : undefined}>
                <span aria-hidden="true">{i + 1}</span>
                <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
                <p><Rich text={s.text} /></p>
                <Bar on={i === t.now && t.run} ms={t.stay} />
              </li>
            ))}
          </ol>
        </div>
        <p className="cm-drawn">{drawn}</p>
      </div>
    </section>
  );
}
