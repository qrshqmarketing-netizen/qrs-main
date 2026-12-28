'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';

// Where roofs leak, on a 3D roof in the rain: a flat one cut open over lit offices (`leaks`, the Commercial page) or a home's shingle roof (`homeleaks`,
// Roof Repair); components/roof3d/. The words are the shared ones of data/roofDiagrams.js; the other pages keep the drawn picture (components/sections/RoofDiagram.jsx).
export default function LeakRoof({ diagram, scene = 'leaks', id = 'cm-leaks' }) {
  const t = useTour(diagram.items.length, 6500);
  return (
    <section className="ha rs rs-answers r3-leaks own-band" aria-labelledby={id}>
      <div className="container" ref={t.ref}>
        <p className="st-label">{diagram.label}</p>
        <h2 id={id}><Mark text={diagram.heading} /></h2>
        <p className="rs-sub">{diagram.text}</p>
        <RoofScene name={scene} pic={`${scene}-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className={`r3-roof r3-leak r3-on-${scene}`}>
          {diagram.items.map((it, i) => <button type="button" data-pin="" key={it.title} className="r3-pin" aria-label={`Show ${i + 1}: ${it.title}`} aria-pressed={i === t.now} onClick={() => t.pick(i)}>{i + 1}</button>)}
          {t.moving ? <Pause held={t.held} what="the roof" onClick={t.toggle} /> : null}
        </RoofScene>
        <ol className="r3-places" role="list">
          {diagram.items.map((it, i) => (
            <li key={it.title} className={i === t.now ? 'is-now' : undefined}>
              <button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>
                <i aria-hidden="true">{i + 1}</i><strong>{it.title}</strong><span>{it.text}</span>
              </button>
              <Bar on={i === t.now && t.run} ms={t.stay} />
            </li>
          ))}
        </ol>
        {diagram.article ? <SiteLink className="r3-more" href={diagram.article.href}>{diagram.article.label} <ArrowRight /></SiteLink> : null}
      </div>
    </section>
  );
}
