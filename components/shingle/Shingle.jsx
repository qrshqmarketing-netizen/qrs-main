'use client';

import { useState } from 'react';
import RoofScene, { Bar, Live, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { ROOF_COLORS, ROOF_COLORS_COPY } from '@/data/roofColors';
import '@/components/roofColors/RoofColors.css'; // the swatches (.rc-)
import './Shingle.css';

// The Shingle Roofing page's own sections (owner, December 29 2026: live 3D scenes in place of the pictures). Words: the shingle hub in data/services/shingle.js and
// data/roofColors.js; scenes: components/roof3d/fan.js, studio.js, system.js and jobs.js. HeroScene, RoofSystem and RoofServices are the Tile Roofing page's too.
const SAMPLES = ROOF_COLORS.map(({ name, hex }) => ({ name, hex }));

// Beside the introduction: the eleven colors as samples on a brass pin
export const ColorFan = () => <HeroScene name="fan" state={SAMPLES} what="the samples" line="Eleven cool roof colors" href="#shingle-colors" link="Try them on a home" />;

export function HeroScene({ name, state, what, line, href, link }) {
  return (
    <div className="sg-fan">
      <Live name={name} state={state} what={what} className="r3-fan" />
      <p className="sg-fan-line"><span>{line}</span><SiteLink href={href}>{link} <ArrowRight /></SiteLink></p>
    </div>
  );
}

// The color studio: a home, eleven colors and three times of day. Before a pick it goes through the colors by itself.
const LIGHTS = [['morning', 'Morning'], ['noon', 'Noon'], ['evening', 'Evening']];
const SUN = { // half a sun over the horizon with an arrow up, a full sun, half a sun with an arrow down
  morning: <><path d="M6.5 17a5.5 5.5 0 0 1 11 0M2.5 20.5h19M12 8.5v-6M9 5l3-3 3 3M4 11l1.6 1.2M20 11l-1.6 1.2" /></>,
  noon: <><circle cx="12" cy="12" r="4.4" /><path d="M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1l1.8 1.8M17.1 17.1l1.8 1.8M5.1 18.9l1.8-1.8M17.1 6.9l1.8-1.8" /></>,
  evening: <><path d="M6.5 17a5.5 5.5 0 0 1 11 0M2.5 20.5h19M12 2.5v6M9 5.5l3 3 3-3M4 11l1.6 1.2M20 11l-1.6 1.2" /></>,
};
export function ColorStudio() {
  const t = useTour(ROOF_COLORS.length, 5200, ROOF_COLORS.findIndex((c) => c.id === 'copper-trail'));
  const [light, setLight] = useState('noon'); const [live, setLive] = useState(false); const color = ROOF_COLORS[t.now];
  const pick = (i) => { t.pick(i); if (typeof window.gtag === 'function') window.gtag('event', 'roof_color_pick', { color: ROOF_COLORS[i].id }); };
  return (
    <section className="ha rs sg-studio" id="shingle-colors" aria-labelledby="sg-colors">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">{ROOF_COLORS_COPY.label}</p><h2 id="sg-colors"><Mark text={ROOF_COLORS_COPY.heading} /></h2></div>
          <p className="rs-sub">{ROOF_COLORS_COPY.sub}</p>
        </div>
        <div className="sg-frame" data-light={light}>
          <RoofScene name="studio" pic={`studio-${color.id}`} state={{ hex: color.hex, light }} held={t.held} onLive={(m) => { setLive(true); t.onLive(m); }} className="r3-stage r3-studio">
            {t.moving ? <Pause held={t.held} what="the home" onClick={t.toggle} /> : null}
          </RoofScene>
          {live ? (
            <div className="sg-lights" role="group" aria-label="Time of day">
              {LIGHTS.map(([id, label]) => <button type="button" key={id} aria-pressed={light === id} onClick={() => setLight(id)}><svg viewBox="0 0 24 24" aria-hidden="true">{SUN[id]}</svg>{label}</button>)}
            </div>
          ) : null}
          <p className="sg-name" aria-live={t.run ? 'off' : 'polite'}><i aria-hidden="true" style={{ background: color.hex }} /><strong>{color.name}</strong><span>SRI 20+</span></p>
        </div>
        <div className="sg-swatches" role="group" aria-label="Shingle colors">
          {ROOF_COLORS.map((c, i) => (
            <button type="button" key={c.id} aria-pressed={i === t.now} className={`rc-swatch${i === t.now ? ' on' : ''}`} onClick={() => pick(i)}>
              <i className="tex" style={{ '--c': c.hex }}><svg className="rc-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" /></svg></i>
              <span>{c.name}</span>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </button>
          ))}
        </div>
        <div className="sg-after">
          <p>{ROOF_COLORS_COPY.sri}</p>
          <div><SiteLink className="btn btn-gold" href={`/start/?need=replacement&color=${color.id}`}>See {color.name} in person <ArrowRight /></SiteLink><small>{ROOF_COLORS_COPY.note}</small></div>
        </div>
      </div>
    </section>
  );
}

// A list whose picked line plays in the scene beside it: the parts of the roof, and the services
export function Steps({ t, items, kind }) {
  return (
    <ol className={`sg-list sg-${kind}`} role="list">
      {items.map((p, i) => (
        <li key={p.title} className={i === t.now ? 'is-now' : undefined}>
          <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><Rich text={p.title} /></button>{p.against ? <span className="sg-tag">{p.against}</span> : null}</h3>
          <div className="sg-open"><div><p><Rich text={p.text} /></p>{p.href ? <SiteLink className="sg-go" href={p.href}>{p.link} <ArrowRight /></SiteLink> : null}</div></div>
          <Bar on={i === t.now && t.run} ms={t.stay} />
        </li>
      ))}
    </ol>
  );
}

export function RoofSystem({ system, overview, scene = 'system', stay = 9000 }) {
  const t = useTour(system.parts.length, stay);
  return (
    <section className="ha rs rs-answers own-band sg-system" aria-labelledby="sg-system">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="sg-words">
            <p className="st-label">{system.label || 'The roof system'}</p>
            <h2 id="sg-system"><Mark text={overview.heading} auto={!overview.heading.includes('__')} /></h2>
            <p className="rs-sub">{system.text}</p>
            <Steps t={t} items={system.parts} kind="parts" />
          </div>
          <RoofScene name={scene} pic={`${scene}-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-system">
            {t.moving ? <Pause held={t.held} what="the roof" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        {system.more ? <details className="sg-more">
          <summary>{system.more}</summary>
          {overview.paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
        </details> : null}
      </div>
    </section>
  );
}

export function RoofServices({ cards, items, drawn, scene = 'jobs', stay = [12000, 8000, 11000, 12000, 12000] }) {
  const t = useTour(items.length, stay);
  return (
    <section className="ha rs sg-jobs" id="services" aria-labelledby="sg-jobs">
      <div className="container" ref={t.ref}>
        <h2 id="sg-jobs"><Mark text={cards.heading} auto /></h2>
        <p className="rs-sub">{cards.intro}</p>
        <div className="sg-split is-turned">
          <RoofScene name={scene} pic={`${scene}-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs">
            {t.moving ? <Pause held={t.held} what="the home" onClick={t.toggle} /> : null}
          </RoofScene>
          <Steps t={t} items={items} kind="services" />
        </div>
        <p className="cm-drawn">{drawn}</p>
      </div>
    </section>
  );
}
