'use client';

import { useState } from 'react';
import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { TILES } from '@/data/tileLooks';
import '@/components/shingle/Shingle.css'; // the frame, the name plate and the opening text (.sg-)
import './Tile.css';

// Four tiles to try on a Spanish home (owner, December 29 2026: live 3D scenes in place of the pictures). Words: data/tileLooks.js; scene: components/roof3d/villa.js.
// The page's other 3D sections are the Shingle Roofing page's own (components/shingle/Shingle.jsx) with tile scenes.
const PROFILE = { // each tile seen from its lower end
  barrel: 'M2 20a9 9 0 0 1 18 0q4 5 8 0a9 9 0 0 1 18 0',
  s: 'M2 18c4-9 11-9 15-1s8 8 11 1 11-9 15 0 3 3 3 3',
  flat: 'M2 20v-5h3v2h18v3M25 20v-5h3v2h18v3',
  slate: 'M2 21l1-4h20v4zM25 21l1-4h20v4zM13 14l1-4h20v4z',
};
export default function TileLooks() {
  const t = useTour(TILES.length, 7500);
  const [shade, setShade] = useState({}); const tile = TILES[t.now], color = tile.colors[shade[tile.id] ?? 0];
  const dye = (i) => { t.pick(t.now); setShade({ ...shade, [tile.id]: i }); };
  const pick = (i) => { t.pick(i); if (typeof window.gtag === 'function') window.gtag('event', 'tile_look_pick', { tile: TILES[i].id }); };
  return (
    <section className="ha rs ty-looks" id="tile-looks" aria-labelledby="ty-looks">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">Clay, concrete and slate</p><h2 id="ty-looks"><Mark text="Try a tile on the __house__" /></h2></div>
          <p className="rs-sub">Pick a tile, then a color. The one you pick also turns on the pedestal, so you can see its shape up close.</p>
        </div>
        <div className="sg-frame ty-frame">
          <RoofScene name="villa" pic={`villa-${tile.id}-${color.id}`} state={{ kind: tile.id, hex: color.hex }} held={t.held} onLive={t.onLive} className="r3-stage r3-studio">
            {t.moving ? <Pause held={t.held} what="the home" onClick={t.toggle} /> : null}
          </RoofScene>
          <div className="ty-colors" role="group" aria-label={`Colors for ${tile.label}`}>
            {tile.colors.map((c, i) => <button type="button" key={c.id} aria-pressed={c === color} aria-label={c.name} title={c.name} onClick={() => dye(i)}><i style={{ background: c.hex }} /></button>)}
          </div>
          <p className="sg-name" aria-live={t.run ? 'off' : 'polite'}><i aria-hidden="true" style={{ background: color.hex }} /><strong>{tile.label}</strong><span>{color.name}</span></p>
        </div>
        <ul className="ty-tiles" role="list">
          {TILES.map((x, i) => (
            <li key={x.id} className={i === t.now ? 'is-now' : undefined}>
              <svg viewBox="0 0 48 26" aria-hidden="true"><path d={PROFILE[x.id]} /></svg>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => pick(i)}>{x.label}</button><span>{x.made}</span></h3>
              <div className="ty-open"><div><p>{x.text}</p><SiteLink className="sg-go" href={x.link.href}>{x.link.label} <ArrowRight /></SiteLink></div></div>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ul>
        <div className="sg-after">
          <p>These are general looks, not product names. We go over real options with you before anything goes into your written scope.</p>
          <div><SiteLink className="btn btn-gold" href={`/start/?need=replacement&look=${tile.id}&shade=${color.id}`}>Ask about this tile <ArrowRight /></SiteLink></div>
        </div>
      </div>
    </section>
  );
}
