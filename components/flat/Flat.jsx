'use client';

import { useState } from 'react';
import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { FLAT_PLACES } from '@/data/flatPlaces';
import '@/components/shingle/Shingle.css'; // the frame, the name plate, the dry / rain switch (.sg-)
import '@/components/tile/Tile.css'; // the row of cards (.ty-)
import './Flat.css';

// "Where is your flat roof?" (owner, December 29 2026: live 3D scenes in place of the pictures): five low-slope roofs on one property, and a switch that makes it
// rain, so each shows how its water gets away. Words: data/flatPlaces.js; scene: components/roof3d/flatplaces.js.
const ICON = { // each roof from the street
  modern: 'M3 22V9h24v13M27 22v-9h16v9M8 22v-7h9v7M1 9h28M27 13h18', spanish: 'M4 22V6h28v16M2 6h32M18 14l8-4 14 4M20 14v8M38 14v8M9 22v-7a3 3 0 0 1 6 0v7',
  garage: 'M6 22V8h34v14M4 8h38M12 22v-9h22v9M12 16h22M12 19h22', patio: 'M4 22V4h16v18M20 9h24M42 9v13M24 9v13', adu: 'M9 22V8h28v14M7 8h32M13 22v-9h6v9M23 13h10v5H23z',
};
export default function FlatPlaces() {
  const t = useTour(FLAT_PLACES.length, 8000);
  const [rain, setRain] = useState(true); const place = FLAT_PLACES[t.now];
  const pick = (i) => { t.pick(i); if (typeof window.gtag === 'function') window.gtag('event', 'flat_place_pick', { place: FLAT_PLACES[i].id }); };
  return (
    <section className="ha rs fz-places" id="flat-places" aria-labelledby="fz-places">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">Low-slope roofs at home</p><h2 id="fz-places"><Mark text="Where is your flat __roof__?" /></h2></div>
          <p className="rs-sub">Every flat roof needs a way to get rid of water. Pick yours and watch where the rain goes.</p>
        </div>
        <div className="sg-frame fz-frame" data-rain={rain || undefined}>
          <RoofScene name="flatplaces" pic={`flatplaces-${t.now}${rain ? '' : '-dry'}`} state={{ place: t.now, rain }} held={t.held} onLive={t.onLive} className="r3-stage r3-studio">
            {t.moving ? <Pause held={t.held} what="the homes" onClick={t.toggle} /> : null}
          </RoofScene>
          <div className="sg-lights" role="group" aria-label="Weather">
            <button type="button" aria-pressed={!rain} onClick={() => setRain(false)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" /><path d="M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1l1.8 1.8M17.1 17.1l1.8 1.8M5.1 18.9l1.8-1.8M17.1 6.9l1.8-1.8" /></svg>Dry</button>
            <button type="button" aria-pressed={rain} onClick={() => setRain(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14.5a4 4 0 0 1 .4-8 5 5 0 0 1 9.5 1.3 3.4 3.4 0 0 1-.4 6.7zM8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3" /></svg>Raining</button>
          </div>
          <p className="sg-name" aria-live={t.run ? 'off' : 'polite'}><strong>{place.label}</strong><span>{place.out}</span></p>
        </div>
        <ul className="ty-tiles fz-cards" role="list">
          {FLAT_PLACES.map((x, i) => (
            <li key={x.id} className={i === t.now ? 'is-now' : undefined}>
              <svg viewBox="0 0 46 26" aria-hidden="true"><path d={ICON[x.id]} /></svg>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => pick(i)}>{x.label}</button></h3>
              <div className="ty-open"><div><p>{x.text}</p><SiteLink className="sg-go" href={x.link.href}>{x.link.label} <ArrowRight /></SiteLink></div></div>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ul>
        <div className="sg-after">
          <p>Not sure how yours drains, or water still sits there a day or two after rain? A roofer can check it and show you the photos.</p>
          <div><SiteLink className="btn btn-gold" href={`/start/?need=inspection&flat=${place.id}`}>Have mine checked <ArrowRight /></SiteLink></div>
        </div>
      </div>
    </section>
  );
}
