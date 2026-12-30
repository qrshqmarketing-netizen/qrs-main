'use client';

import RoofScene, { Bar, Live, Pause, useTour } from '@/components/roof3d/RoofScene';
import { RoofSystem, Steps } from '@/components/shingle/Shingle';
import SiteLink from '@/components/ui/SiteLink';
import { TILE_REPAIR as D } from '@/data/pages/tileRepair';
import '@/components/shingle/Shingle.css'; // the frame and the list beside a scene (.sg-)

// The Tile Roof Repair page's own sections (owner, December 24 2026), with live 3D scenes in place of their drawings and photos (owner, December 30 2026). Words in
// data/pages/tileRepair.js; scenes in components/roof3d/ (tpleaks, tpshape, tpedge, tpsteps, tpjoin, tpsizes).
const Head = ({ s, id }) => (
  <>
    <p className="st-label">{s.label}</p>
    <h2 id={id}>{s.heading}</h2>
    {s.text && <p className="rs-sub">{s.text}</p>}
  </>
);

// "A leak can start in either layer": the six places, one after another, on a roof in the rain. `leaks`: ['**Title:** text'] (data/roofDiagrams.js)
export function TpLeaks({ story, leaks }) {
  const parts = leaks.items.map((l) => { const [, title, text] = l.match(/^\*\*(.+?):\*\* (.+)$/); return { title, text }; });
  return <RoofSystem system={{ label: story.label, text: leaks.text, parts, more: D.leaks.more }} overview={{ heading: story.lead, paragraphs: [story.text] }} scene="tpleaks" stay={8500} />;
}

export function TpMatch() {
  const s = D.match; const t = useTour(s.shapes.length, 9600); const id = s.shapes[t.now].id;
  return (
    <section className="ha rs" id="match" aria-labelledby="tp-match">
      <div className="container" ref={t.ref}>
        <Head s={s} id="tp-match" />
        <RoofScene name="tpshape" pic={`tpshape-${id}`} state={id} held={t.held} onLive={t.onLive} className="r3-roof tp-wide">
          {t.moving ? <Pause held={t.held} what="the tiles" onClick={t.toggle} /> : null}
        </RoofScene>
        <ul className="tp-shapes" role="list">
          {s.shapes.map((x, i) => (
            <li key={x.id} className={i === t.now ? 'is-now' : undefined}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{x.title}</button></h3><p>{x.text}</p>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ul>
        <div className="tp-two">
          <Live name="tpedge" phone={false} what="the broken tiles" className="r3-roof tp-edge" />
          <div>
            <h3>{s.clay.title}</h3><p>{s.clay.text}</p>
            <SiteLink className="rs-text-link" href={s.clay.link.href}>{s.clay.link.label}</SiteLink>
            <h3 className="tp-ways">{s.waysTitle}</h3>
            <ul className="tp-check is-one" role="list">{s.ways.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TpSteps() {
  const s = D.steps; const t = useTour(s.list.length, [9000, 9000, 9000, 10000]);
  return (
    <section className="ha rs rs-gray" id="how" aria-labelledby="tp-how">
      <div className="container" ref={t.ref}>
        <Head s={s} id="tp-how" />
        <div className="sg-split is-turned">
          <RoofScene name="tpsteps" pic={`tpsteps-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof r3-jobs">
            {t.moving ? <Pause held={t.held} what="the repair" onClick={t.toggle} /> : null}
          </RoofScene>
          <Steps t={t} items={s.list} kind="services" />
        </div>
      </div>
    </section>
  );
}

export function TpJoin() {
  const s = D.join;
  return (
    <section className="ha rs rs-answers own-band sg-system tp-join" id="tile-meets-flat" aria-labelledby="tp-join">
      <div className="container sg-split">
        <div className="sg-words">
          <Head s={s} id="tp-join" />
          <p className="tp-seen">{s.link.text} <SiteLink href={s.link.href}>{s.link.label}</SiteLink></p>
          <SiteLink className="hs-btn" href={s.more.href}>{s.more.label}</SiteLink>
        </div>
        <Live name="tpjoin" what="the rain" className="r3-roof r3-system" />
      </div>
    </section>
  );
}

export function TpChoose() {
  const s = D.choose; const t = useTour(s.options.length, [8000, 7000, 10000, 11000], 1);
  return (
    <section className="ha rs" id="which" aria-labelledby="tp-choose">
      <div className="container" ref={t.ref}>
        <Head s={s} id="tp-choose" />
        <RoofScene name="tpsizes" pic={`tpsizes-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="r3-roof tp-wide">
          {t.moving ? <Pause held={t.held} what="the four roofs" onClick={t.toggle} /> : null}
        </RoofScene>
        <ol className="tp-sizes" role="list">
          {s.options.map((o, i) => (
            <li className={i === t.now ? 'is-now' : undefined} key={o.title}>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{o.title}</button></h3><p>{o.when}</p><p><b>{o.keep}</b></p>
              <SiteLink className="rs-text-link" href={o.link.href}>{o.link.label}</SiteLink>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        <p className="cm-drawn">{D.drawn}</p>
      </div>
    </section>
  );
}
