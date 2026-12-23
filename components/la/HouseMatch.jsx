'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LA } from '@/data/pages/losAngeles';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Los Angeles page's opener (owner, December 24 2026): four houses drawn from the street are the buttons. The one picked shows what is usually on
// its roof, what we check first and a real job on a house like it. Every style's words and links stay in the HTML. The button carries the answers to
// /start/ (houseFromLink in data/start.js).
const S = LA.homes;
const TILES = Array.from({ length: 13 }, (_, i) => `M${58 + i * 9} 62q4.5 7 9 0`).join('');
const DRAW = {
  spanish: (
    <>
      <path className="cm-fill" d="M150 132V48H216V132Z" /><path className="cm-line" d="M146 48H220V41H146Z" />
      <path className="cm-fill" d="M64 132V62H168V132Z" /><path className="lh-tile" d="M50 63L78 32H150L182 63Z" /><path className="lh-scallop" d={TILES} />
      <path className="cm-glass" d="M84 132V104A13 13 0 0 1 110 104V132ZM126 92A9 9 0 0 1 144 92V112H126ZM184 70A8 8 0 0 1 200 70V90H184Z" />
      <path className="cm-line" d="M28 132V92M28 92Q16 80 8 88M28 92Q40 80 48 88M28 92Q22 76 26 70M28 92Q34 78 40 76" />
    </>
  ),
  craftsman: (
    <>
      <path className="cm-fill" d="M156 34V14H170V42Z" /><path className="cm-fill" d="M58 132V72H190V132Z" /><path className="cm-roof" d="M36 78L124 30L212 78L208 86L124 41L40 86Z" />
      <path className="cm-fill" d="M40 132V96H120V132Z" /><path className="cm-roof" d="M26 100L80 72L134 100L131 107L80 81L29 107Z" />
      <path className="cm-fill" d="M46 132L50 104H58L62 132ZM98 132L102 104H110L114 132Z" /><path className="cm-glass" d="M74 132V108H90V132ZM140 92H172V114H140ZM156 92V114" /><path className="cm-thin" d="M124 54V66M112 62V68M136 62V68" />
    </>
  ),
  midcentury: (
    <>
      <path className="cm-fill" d="M120 62V28H142V62Z" /><path className="cm-fill" d="M60 132V72H190V132Z" /><path className="cm-roof" d="M22 62H218V73H22Z" />
      <path className="cm-glass" d="M66 80H136V126H66ZM89 80V126M112 80V126M150 80H184V92H150Z" /><path className="cm-line" d="M32 73V132M204 73V132" /><path className="cm-fill" d="M158 132V102H174V132Z" />
    </>
  ),
  apartment: (
    <>
      <path className="cm-fill" d="M44 132V40H196V132Z" /><path className="cm-roof" d="M38 32H202V42H38Z" /><path className="cm-line" d="M70 32V22H88V32M150 32V18M144 18H156" /><path className="cm-line" d="M44 88H196" />
      <path className="cm-glass" d="M58 54H78V74H58ZM92 54H112V74H92ZM128 54H148V74H128ZM162 54H182V74H162ZM58 100H78V120H58ZM162 100H182V120H162Z" /><path className="cm-fill" d="M108 132V100H132V132Z" />
    </>
  ),
};

export default function HouseMatch() {
  const [id, setId] = useState('spanish');
  const [touched, setTouched] = useState(false);
  const [added, setAdded] = useState([]);
  const toggle = (a) => setAdded((list) => (list.includes(a) ? list.filter((x) => x !== a) : [...list, a]));
  const query = new URLSearchParams({ need: 'inspection', ...(touched && { house: id }), ...(added.length && { added: added.join() }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="la-homes">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="la-homes">{S.heading}</h2>
        <p>{S.text}</p>
        <div className="lh-street" role="group" aria-label={S.heading}>
          {S.styles.map((s) => (
            <button type="button" className="lh-house" aria-pressed={id === s.id} onClick={() => { setId(s.id); setTouched(true); trackEvent('house_match', { house_style: s.id }); }} key={s.id}>
              <svg viewBox="0 0 240 140" aria-hidden="true">{DRAW[s.id]}<path className="cm-ground" d="M0 133H240" /></svg>
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <div className="lh-panel">
          <div aria-live="polite">
            {S.styles.map((s) => (
              <div className="lh-match" hidden={s.id !== id} key={s.id}>
                <figure>
                  <div className="rs-photo"><Image src={s.image} alt={s.alt} fill sizes="(min-width: 901px) 460px, 100vw" /></div>
                  <figcaption><Link className="cm-link" href={s.jobHref}>{s.job}</Link></figcaption>
                </figure>
                <div className="cm-words">
                  <h3>{S.top}</h3><p>{s.top}</p>
                  <h3>{S.check}</h3><p>{s.check}</p>
                  <Link className="cm-link" href={s.href}>{s.link}</Link>
                </div>
              </div>
            ))}
          </div>
          <div>
            <fieldset className="rp-material">
              <legend>{S.addedLabel}</legend>
              {S.added.map((a) => <button type="button" aria-pressed={added.includes(a.id)} onClick={() => toggle(a.id)} key={a.id}>{a.label}</button>)}
            </fieldset>
            <p className="lh-note" aria-live="polite">{added.length > 0 && S.addedNote}</p>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{S.button}</Link>
    </section>
  );
}
