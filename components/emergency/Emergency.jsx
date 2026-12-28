'use client';

import RoofScene, { Bar, Live, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import './Emergency.css';

// The Emergency Roof Repair page's own sections (owner, December 28 2026: 3D scenes in place of the pictures). The words are EMERGENCY_ROOF_REPAIR's in
// data/services/programs.js; the scenes are components/roof3d/tarp.js, firsthour.js and rescue.js.

// Beside the introduction: a night storm, a limb through the roof, and the tarp that goes over the hole
export function StormTarp({ caption, links = [] }) {
  return (
    <div className="re-storm">
      <Live name="tarp" what="the storm" className="r3-storm" />
      <p className="qh-rr-time">{caption}</p>
      {links.length > 0 && <ul className="qh-leak-links">{links.map((l) => <li key={l.href}><SiteLink href={l.href}>{l.label}</SiteLink></li>)}</ul>}
    </div>
  );
}

// The buttons beside a scene: the picked one is what the scene shows
function Steps({ items, t, className }) {
  return (
    <ol className={className} role="list">
      {items.map((s, i) => (
        <li key={s.title} className={i === t.now ? 'is-now' : undefined}>
          <span aria-hidden="true">{i + 1}</span>
          <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
          <p><Rich text={s.text} /></p>
          <Bar on={i === t.now && t.run} ms={t.stay} />
        </li>
      ))}
    </ol>
  );
}

// Before the roofer arrives: a living room cut open under the hole in its roof
const HOUR = [8000, 8000, 7000, 8000, 9000];
export function FirstHour({ story }) {
  const t = useTour(story.first.length, HOUR);
  return (
    <section className="ha rs rs-answers own-band re-hour" aria-labelledby="re-hour">
      <div className="container" ref={t.ref}>
        <p className="st-label">{story.label}</p>
        <h2 id="re-hour"><Mark text={story.lead} /></h2>
        <p className="rs-sub">{story.text}</p>
        <RoofScene name="firsthour" pic={`firsthour-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-hour">
          {t.moving ? <Pause held={t.held} what="the room" onClick={t.toggle} /> : null}
        </RoofScene>
        <Steps items={story.first} t={t} className="re-five" />
        <SiteLink className="re-more" href={story.article.href}>{story.article.label} <ArrowRight /></SiteLink>
      </div>
    </section>
  );
}

// The visit, from the call to the nail sweep, on one home
const VISIT = [9000, 12000, 13000, 12000];
export function Rescue({ story }) {
  const t = useTour(story.principles.length, VISIT);
  return (
    <section className="ha rs re-rescue" aria-labelledby="re-rescue">
      <div className="container" ref={t.ref}>
        <h2 id="re-rescue"><Mark text={story.heading} auto /></h2>
        <div className="re-visit">
          <RoofScene name="rescue" pic={`rescue-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-rescue">
            {t.moving ? <Pause held={t.held} what="the visit" onClick={t.toggle} /> : null}
          </RoofScene>
          <Steps items={story.principles} t={t} className="re-steps" />
        </div>
        <p className="cm-drawn">{story.drawn}</p>
      </div>
    </section>
  );
}
