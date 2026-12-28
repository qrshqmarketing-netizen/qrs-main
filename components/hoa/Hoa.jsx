'use client';

import RoofScene, { Bar, Live, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import './Hoa.css';

// The HOA & Multi-Family page's own sections (owner, December 28 2026: 3D scenes in place of the pictures). The words are HOA_MULTI_FAMILY's in
// data/services/specialty.js; the scenes are components/roof3d/community.js, collection.js and board.js, one community built in property.js.

// Beside the introduction: every roof of a community gets its own answer, and the answers become one report
export function CommunitySurvey({ caption, links = [] }) {
  return (
    <div className="hm-survey">
      <Live name="community" what="the community" className="r3-community" />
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

// Why each roof needs its own answer: the same community, five roofs
export function Collection({ story }) {
  const t = useTour(story.roofs.length, 9000);
  return (
    <section className="ha rs rs-answers own-band hm-roofs" aria-labelledby="hm-roofs">
      <div className="container" ref={t.ref}>
        <p className="st-label">{story.label}</p>
        <h2 id="hm-roofs"><Mark text={story.lead} /></h2>
        <p className="rs-sub">{story.text}</p>
        <RoofScene name="collection" pic={`collection-${t.now}`} phone state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-collection">
          {t.moving ? <Pause held={t.held} what="the community" onClick={t.toggle} /> : null}
        </RoofScene>
        <Steps items={story.roofs} t={t} className="hm-five" />
        <SiteLink className="hm-more" href={story.article.href}>{story.article.label} <ArrowRight /></SiteLink>
      </div>
    </section>
  );
}

// The work with a board, from the first walk to closeout
const BOARD = [12000, 12000, 15000, 12000];
export function Board({ story }) {
  const t = useTour(story.principles.length, BOARD);
  return (
    <section className="ha rs hm-board" aria-labelledby="hm-board">
      <div className="container" ref={t.ref}>
        <h2 id="hm-board"><Mark text={story.heading} auto /></h2>
        <div className="hm-work">
          <RoofScene name="board" pic={`board-${t.now}`} phone state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-board">
            {t.moving ? <Pause held={t.held} what="the steps" onClick={t.toggle} /> : null}
          </RoofScene>
          <Steps items={story.principles} t={t} className="hm-steps" />
        </div>
        <p className="cm-drawn">{story.drawn}</p>
      </div>
    </section>
  );
}
