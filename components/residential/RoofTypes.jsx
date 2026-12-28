'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { RESIDENTIAL_SECTIONS } from '@/data/pages/residentialSections';

// Three roofs cut open over the table that compares them; the picked line of the table plays on all three at once (components/roof3d/samples.js).
// It steps through the lines by itself until one is picked.
const S = RESIDENTIAL_SECTIONS.types; const MS = [8000, 7000, 7500, 9000];
export default function RoofTypes() {
  const t = useTour(S.rows.length, MS);
  return (
    <section className="ha rs rs-gray" id="roof-types" aria-labelledby="rs-types">
      <div className="container" ref={t.ref}>
        <p className="st-label">{S.label}</p>
        <h2 id="rs-types">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <table className="rs-table rs-types r3-types" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <td role="cell"><span className="r3-tip">{S.pick}</span>{t.moving ? <Pause held={t.held} what="the three roofs" onClick={t.toggle} /> : null}</td>
              {S.columns.map((c, i) => (
                <th role="columnheader" scope="col" key={c.id}>
                  <RoofScene name="samples" pic={`samples-${c.id}-${t.now}`} phone={false} state={{ kind: c.id, row: t.now }} held={t.held} onLive={i ? undefined : t.onLive} className="r3-sample" />
                  <SiteLink href={c.href} aria-label={c.link}>{c.title}</SiteLink>
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {S.rows.map((r, i) => (
              <tr role="row" key={r.name} className={i === t.now ? 'is-now' : undefined}>
                <th role="rowheader" scope="row"><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{r.name}</button><Bar on={i === t.now && t.run} ms={t.stay} /></th>
                {r.cells.map((c, n) => <td role="cell" key={c}><b aria-hidden="true">{S.columns[n].title}</b><span><Rich text={c} /></span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rs-more">{S.more} {S.links.map((l) => <SiteLink className="hs-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
