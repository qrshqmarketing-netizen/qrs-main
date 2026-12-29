'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { COOL_PAGE } from '@/data/pages/coolRoofing';
import { ROOF_COLORS } from '@/data/roofColors';
import '@/components/roofColors/RoofColors.css'; // the swatches (.rc-)
import '@/components/shingle/Shingle.css'; // the frame, the split and the swatch row (.sg-)
import './Cool.css';

// The Cool Roofing page's own sections (owner, December 29 2026). Words: data/pages/coolRoofing.js; scenes: components/roof3d/coolgrain.js and coolpermit.js.
const { colors, permit } = COOL_PAGE;

export function CoolColors() {
  const t = useTour(ROOF_COLORS.length, 5600, ROOF_COLORS.findIndex((c) => c.id === 'copper-trail')); const color = ROOF_COLORS[t.now];
  const pick = (i) => { t.pick(i); if (typeof window.gtag === 'function') window.gtag('event', 'roof_color_pick', { color: ROOF_COLORS[i].id }); };
  return (
    <section className="ha rs cl-colors" id="cool-colors" aria-labelledby="cl-colors">
      <div className="container" ref={t.ref}>
        <div className="sg-split">
          <div className="cl-words">
            <p className="st-label">{colors.label}</p>
            <h2 id="cl-colors"><Mark text={colors.heading} /></h2>
            <p>{colors.text}</p>
            <p>{colors.sri}</p>
            <p><Rich text={colors.more} /></p>
          </div>
          <div className="cl-close">
            <RoofScene name="coolgrain" pic={`coolgrain-${color.id}`} state={{ hex: color.hex }} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs r3-grain">
              {t.moving ? <Pause held={t.held} what="the shingles" onClick={t.toggle} /> : null}
            </RoofScene>
            <p className="sg-name" aria-live={t.run ? 'off' : 'polite'}><i aria-hidden="true" style={{ background: color.hex }} /><strong>{color.name}</strong><span>SRI 20+</span></p>
          </div>
        </div>
        <div className="sg-swatches cl-swatches" role="group" aria-label="Cool roof shingle colors">
          {ROOF_COLORS.map((c, i) => (
            <button type="button" key={c.id} aria-pressed={i === t.now} className={`rc-swatch${i === t.now ? ' on' : ''}`} onClick={() => pick(i)}>
              <i className="tex" style={{ '--c': c.hex }}><svg className="rc-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" /></svg></i>
              <span>{c.name}</span>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </button>
          ))}
        </div>
        <div className="cl-act"><SiteLink className="btn btn-gold" href={`/start/?need=replacement&color=${color.id}`}>See {color.name} in person <ArrowRight /></SiteLink><small>{colors.note}</small></div>
      </div>
    </section>
  );
}

export function PermitCheck() {
  const t = useTour(permit.items.length, 9500);
  return (
    <section className="ha rs rs-gray cl-permit" id="cool-roof-rules" aria-labelledby="cl-permit">
      <div className="container" ref={t.ref}>
        <div className="sg-studio-head">
          <div><p className="st-label">{permit.label}</p><h2 id="cl-permit"><Mark text={permit.heading} /></h2></div>
          <p className="rs-sub">{permit.text}</p>
        </div>
        <div className="cl-stage">
          <RoofScene name="coolpermit" pic={`coolpermit-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-stage r3-studio r3-permit">
            {t.moving ? <Pause held={t.held} what="the three roofs" onClick={t.toggle} /> : null}
          </RoofScene>
        </div>
        <ol className="cl-picks" role="list">
          {permit.items.map((s, i) => (
            <li key={s.title} className={i === t.now ? 'is-now' : undefined}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{s.title}</button></h3>
              <span className={s.off ? 'is-off' : undefined}>{s.tag}</span>
              <p><Rich text={s.text} /></p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <p className="cl-after">{permit.after}</p>
        <p className="cm-drawn">{permit.drawn}</p>
      </div>
    </section>
  );
}
