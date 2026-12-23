'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SHINGLE_REPAIR } from '@/data/pages/shingleRepair';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Shingle Roof Repair page's opener (owner, December 24 2026): a drawn piece of roof that takes on whatever the visitor picks (missing, creased,
// cracked, curled, nail pop, bald) and how far it has spread. The button carries both to /start/ (shingleFromLink in data/start.js).
const S = SHINGLE_REPAIR.spotter;
const W = 80;
const H = 44;
// Every shingle on the drawing: six rows, each one shifted half a shingle; `tone` gives the blended look
const TABS = Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => ({ r, c, x: c * W - (r % 2 ? 80 : 40), y: r * H + 14, tone: (r * 3 + c * 5) % 4 }))).flat();
const GRIT = Array.from({ length: 190 }, (_, i) => `M${(i * 73) % 480} ${18 + ((i * 47) % 258)}h.1`).join('');
const HIT = { one: ['2-3'], few: ['2-3', '4-5', '1-5', '3-1'], all: TABS.filter((t) => (t.r + t.c * 2) % 3 !== 1).map((t) => `${t.r}-${t.c}`) };
const DAMAGE = {
  missing: <><path className="sf-hole" d="M1 0H79V43H1Z" /><path className="sf-felt" d="M1 14H79M1 29H79" /><circle className="sf-gold" cx="20" cy="9" r="3" /><circle className="sf-gold" cx="60" cy="9" r="3" /></>,
  creased: <><path className="sf-hole" d="M1 16H79V43H1Z" /><path className="sf-flap" d="M1 16H79L70 -12H12Z" /><path className="sf-mark" d="M1 16H79" /></>,
  cracked: <path className="sf-mark" d="M34 1L42 11L35 20L46 30L39 43M42 11L52 15M35 20L24 25" />,
  curled: <><path className="sf-hole" d="M1 43V27Q12 33 18 43ZM79 43V27Q68 33 62 43Z" /><path className="sf-flap" d="M1 27Q12 33 18 43L22 29Q12 20 1 27ZM79 27Q68 33 62 43L58 29Q68 20 79 27Z" /></>,
  nail: <><ellipse className="sf-bump" cx="40" cy="23" rx="19" ry="12" /><circle className="sf-gold" cx="40" cy="21" r="5.5" /></>,
  bald: <><path className="sf-hole" d="M14 12Q26 3 38 11Q55 7 62 18Q72 29 56 34Q42 41 30 33Q12 32 14 12Z" /><path className="sf-dots" d="M10 38h.1M68 10h.1M72 38h.1M8 8h.1M46 5h.1M24 40h.1" /></>,
};

export default function ShingleSpotter() {
  const [kind, setKind] = useState('missing');
  const [spread, setSpread] = useState('one');
  const [touched, setTouched] = useState(false);
  const pick = (set, id) => () => { set(id); setTouched(true); trackEvent('shingle_spotter', { shingle_answer: id }); };
  const verdict = S.spread.find((s) => s.id === spread);
  const query = new URLSearchParams({ need: 'repair', ...(touched && { shingle: kind, spread }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="sf-spot">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="sf-spot">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="cm-pick" role="group" aria-label={S.heading}>
          {S.kinds.map((k) => <button type="button" aria-pressed={k.id === kind} onClick={pick(setKind, k.id)} key={k.id}>{k.label}</button>)}
        </div>
        <div className="cm-board">
          <div>
            <svg className="sf-roof" viewBox="0 0 480 280" aria-hidden="true">
              {TABS.map((t) => <rect className={`sf-tab t${t.tone}`} x={t.x} y={t.y} width={W} height={H} key={`${t.r}-${t.c}`} />)}
              {[0, 1, 2, 3, 4, 5].map((r) => <path className="sf-row" d={`M0 ${r * H + 14}H480v9H0Z`} key={r} />)}
              <path className="sf-grit" d={GRIT} />
              {TABS.filter((t) => HIT[spread].includes(`${t.r}-${t.c}`)).map((t) => <g transform={`translate(${t.x} ${t.y})`} key={`${t.r}-${t.c}`}>{DAMAGE[kind]}</g>)}
            </svg>
            <fieldset className="rp-material">
              <legend>{S.spreadLabel}</legend>
              {S.spread.map((s) => <button type="button" aria-pressed={s.id === spread} onClick={pick(setSpread, s.id)} key={s.id}>{s.label}</button>)}
            </fieldset>
          </div>
          <div className="cm-side" aria-live="polite">
            <div>
              {S.kinds.map((k) => (
                <div className="cm-words" hidden={k.id !== kind} key={k.id}>
                  <h3>{S.means}</h3><p>{k.means}</p>
                  <h3>{S.fix}</h3><p>{k.fix}</p>
                </div>
              ))}
            </div>
            <div className="sf-verdict">
              <h3>{verdict.title}</h3>
              <p>{verdict.text}</p>
              {verdict.link && <Link className="cm-link" href={verdict.link.href}>{verdict.link.label}</Link>}
            </div>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
