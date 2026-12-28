'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import SiteLink from '@/components/ui/SiteLink';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';

// A home cut open in the rain with one leak running through it (components/roof3d/signs.js). A place in the list, or its number on the house, takes the
// view there; until one is picked it goes round the four by itself.
const S = RESIDENTIAL_SECTIONS.signs;
export default function RoofSigns() {
  const t = useTour(S.items.length, 7000);
  return (
    <section className="ha rs" aria-labelledby="rs-signs">
      <div className="container rs-split rs-walk r3-walk" ref={t.ref}>
        <div>
          <p className="st-label">{S.label}</p>
          <h2 id="rs-signs">{S.heading}</h2>
          <p className="rs-sub">{S.text}</p>
          <RoofScene name="signs" pic={`signs-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-signs">
            {S.items.map((it, i) => <button type="button" data-pin="" key={it.title} className="r3-pin" aria-label={it.title} aria-pressed={i === t.now} onClick={() => t.pick(i)}>{i + 1}</button>)}
            {t.moving ? <Pause held={t.held} what="the house" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <ol className="rs-spots r3-spots" role="list">
          {S.items.map((it, i) => (
            <li key={it.title} className={i === t.now ? 'is-now' : undefined}>
              <span aria-hidden="true">{i + 1}</span>
              <div><h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{it.title}</button></h3><p>{it.text}</p><SiteLink className="rs-text-link" href={it.href}>{it.link}</SiteLink></div>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
