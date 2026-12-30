'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import { TILE_REPAIR } from '@/data/pages/tileRepair';

// Where a footstep cracks a tile and where it doesn't: a boot comes down on a few large tiles (components/roof3d/tpfoot.js). The two spots are buttons under it.
const S = TILE_REPAIR.step;

export default function StepTest() {
  const t = useTour(S.spots.length, 12800); const id = S.spots[t.now].id;
  return (
    <section className="ha rs rs-gray" id="stepping" aria-labelledby="tp-step">
      <div className="container" ref={t.ref}>
        <p className="st-label">{S.label}</p>
        <h2 id="tp-step">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="tp-step">
          <div>
            <RoofScene name="tpfoot" pic={`tpfoot-${id}`} state={id} held={t.held} onLive={t.onLive} className="r3-roof tp-foot">
              {t.moving ? <Pause held={t.held} what="the boot" onClick={t.toggle} /> : null}
            </RoofScene>
            <div className="cm-steps" role="group" aria-label={S.text}>
              {S.spots.map((s, i) => <button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)} key={s.id}>{s.label}<Bar on={i === t.now && t.run} ms={t.stay} /></button>)}
            </div>
          </div>
          <div>
            <div className="tp-says" aria-live={t.run ? 'off' : 'polite'}>
              {S.spots.map((s) => <div className="cm-words" hidden={s.id !== id} key={s.id}><h3>{s.title}</h3><p>{s.text}</p></div>)}
            </div>
            <div className="tp-who"><h3>{S.who.title}</h3><p>{S.who.text}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
