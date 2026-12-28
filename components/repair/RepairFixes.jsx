'use client';

import RoofScene, { Bar, Pause, useTour } from '@/components/roof3d/RoofScene';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';

// One roof of "What broke, and how we fix it": its four troubles on a 3D piece of that roof, and the repair of the picked line acted out
// (components/roof3d/fixes.js). It steps through the four by itself until one is picked.
export default function RepairFixes({ roof: r, problem: broke, fix: how }) {
  const t = useTour(r.rows.length, 8500); const kind = r.title.toLowerCase();
  return (
    <div className="r3-fixes" ref={t.ref}>
      <RoofScene name="fixes" pic={`fixes-${kind}-${t.now}`} phone={false} state={{ kind, row: t.now }} held={t.held} onLive={t.onLive} className="r3-roof r3-fix">
        {t.moving ? <Pause held={t.held} what={`the ${kind} roof`} onClick={t.toggle} /> : null}
      </RoofScene>
      <h3>{r.title}</h3>
      <dl>
        {r.rows.map(([problem, fix], i) => (
          <div key={problem} className={i === t.now ? 'is-now' : undefined}>
            <dt><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><span className="sr-only">{broke}: </span>{problem}</button><Bar on={i === t.now && t.run} ms={t.stay} /></dt>
            <dd><span className="sr-only">{how}: </span><Rich text={fix} /></dd>
          </div>
        ))}
      </dl>
      <SiteLink className="rs-text-link" href={r.href}>{r.link}</SiteLink>
    </div>
  );
}
