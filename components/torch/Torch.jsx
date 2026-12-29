'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { TORCH_DOWN } from '@/data/pages/torchDown';
import '@/components/shingle/Shingle.css'; // the frame, the split and the list (.sg-)
import './Torch.css';

// The Torch Down page's own sections (owner, December 29 2026). Words: data/pages/torchDown.js; scenes: components/roof3d/torchspots.js and torchcap.js.
const { spots, cap } = TORCH_DOWN;

const Fire = ({ off }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.6 3.2 5 5.2 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.6 1 2.4 1.7 2.6C10.3 8.6 10.5 5.4 12 3Z" />{off ? <path d="M4 4l16 16" /> : null}</svg>;

export function FlameSpots() {
  const t = useTour(spots.items.length, 9500);
  return (
    <section className="ha rs td-spots" id="flame-or-not" aria-labelledby="td-spots">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">{spots.label}</p><h2 id="td-spots"><Mark text={spots.heading} /></h2></div>
          <p className="rs-sub">{spots.text}</p>
        </div>
        <div className="td-stage">
          <RoofScene name="torchspots" pic={`torchspots-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-studio r3-torch">
            {t.moving ? <Pause held={t.held} what="the roof" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <ol className="td-picks" role="list">
          {spots.items.map((s, i) => (
            <li key={s.id} className={i === t.now ? 'is-now' : undefined}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
              <span className={s.how === 'Torch' ? 'is-fire' : undefined}><Fire off={s.how !== 'Torch'} />{s.how}</span>
              <p>{s.text}</p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <div className="td-act"><SiteLink className="btn btn-gold" href="/start/?need=inspection&roofs=flat">{spots.button} <ArrowRight /></SiteLink></div>
      </div>
    </section>
  );
}

export function CapSheets() {
  const t = useTour(cap.sides.length, 8000);
  return (
    <section className="ha rs rs-gray td-cap" aria-labelledby="td-cap">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="td-words">
            <p className="st-label">{cap.label}</p>
            <h2 id="td-cap"><Mark text={cap.heading} /></h2>
            <p>{cap.text}</p>
            <div className="td-sides" role="group" aria-label="Cap sheet color">
              {cap.sides.map((s, i) => <button type="button" key={s.title} aria-pressed={i === t.now} onClick={() => t.pick(i)}><i aria-hidden="true" /><strong>{s.title}</strong><span>{s.text}</span></button>)}
            </div>
            <p><Rich text={cap.more} /></p>
          </div>
          <RoofScene name="torchcap" pic={`torchcap-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs r3-cap">
            {t.moving ? <Pause held={t.held} what="the two roofs" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <p className="cm-drawn">{cap.drawn}</p>
      </div>
    </section>
  );
}
