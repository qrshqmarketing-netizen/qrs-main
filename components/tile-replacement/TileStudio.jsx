'use client';

import { useState } from 'react';
import SiteLink from '@/components/ui/SiteLink';
import { TILE_REPLACEMENT } from '@/data/pages/tileReplacement';

// Material, shape and color on a drawn slope (owner, December 24 2026). A shape or color made in one material only is left out for the other.
const S = TILE_REPLACEMENT.studio;
const [W, H] = [60, 54];
// Each shape: the tile, its light and its shade, drawn once per spot
const SHAPE = {
  barrel: { base: 'M4 -4H42V44Q23 62 4 44Z', dark: 'M42 -4H62V34Q52 26 42 34Z', light: 'M17 0V46' },
  s: { base: 'M0 -4H60V42Q46 58 32 46T0 44Z', dark: 'M42 -4H60V42Q52 51 44 50Z', light: 'M16 0V44' },
  flat: { base: 'M1 -4H59V50H1Z', dark: 'M1 45H59V50H1Z', light: 'M8 4H40' },
};
const SPOTS = Array.from({ length: 5 * 9 }, (_, i) => ({ r: Math.floor(i / 9), c: i % 9 }));

export default function TileStudio() {
  const [material, setMaterial] = useState('clay');
  const [shape, setShape] = useState('barrel');
  const [color, setColor] = useState('terracotta');
  const fits = (list, m) => list.filter((x) => !x.only || x.only === m);
  const change = (m) => {
    setMaterial(m);
    if (!fits(S.shapes, m).some((x) => x.id === shape)) setShape('s');
    if (!fits(S.colors, m).some((x) => x.id === color)) setColor('terracotta');
  };
  const t = SHAPE[shape];
  const hex = S.colors.find((c) => c.id === color).hex;
  return (
    <section className="ha rs" id="tile-looks" aria-labelledby="tn-studio">
      <div className="container">
        <p className="st-label">{S.label}</p>
        <h2 id="tn-studio">{S.heading}</h2>
        <p className="rs-sub">{S.text}</p>
        <div className="cm-phase">
          <svg className="tn-slope" viewBox="0 0 480 262" style={{ '--tn': hex }} aria-hidden="true">
            <path d="M0 0H480V262H0Z" fill="#2b1710" />
            {SPOTS.map(({ r, c }) => (
              <g transform={`translate(${c * W - (shape === 'flat' && r % 2 ? 30 : 0)} ${r * H})`} key={`${r}-${c}`}>
                <path className="tm-dark" d={shape === 'barrel' ? t.dark : 'M0 0'} />
                <path className="tm-base" d={t.base} style={{ filter: `brightness(${[1, 0.93, 1.06, 0.97][(r * 3 + c * 2) % 4]})` }} />
                {shape !== 'barrel' && <path className="tm-shade" d={t.dark} />}
                <path className={`tm-light${shape === 'flat' ? ' is-thin' : ''}`} d={t.light} />
              </g>
            ))}
          </svg>
          <div>
            {[[S.materialLabel, S.materials, material, change], [S.shapeLabel, fits(S.shapes, material), shape, setShape], [S.colorLabel, fits(S.colors, material), color, setColor]].map(([legend, items, value, set]) => (
              <fieldset className="tn-pick" key={legend}>
                <legend>{legend}</legend>
                {items.map((i) => <button type="button" aria-pressed={i.id === value} onClick={() => set(i.id)} key={i.id}>{i.hex && <i style={{ background: i.hex }} />}{i.label}</button>)}
              </fieldset>
            ))}
            <p className="tn-about" aria-live="polite">{S.materials.find((m) => m.id === material).text}</p>
          </div>
        </div>
        <p className="tn-small">{S.note}</p>
        <p className="tn-links">{S.links.map((l) => <SiteLink className="rs-text-link" href={l.href} key={l.href}>{l.label}</SiteLink>)}</p>
      </div>
    </section>
  );
}
