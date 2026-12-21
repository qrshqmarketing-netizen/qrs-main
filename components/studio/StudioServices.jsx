'use client';

import Image from 'next/image';
import { useState } from 'react';
import CircledWord from '@/components/ui/HandCircle';
import Mark from '@/components/ui/Mark';
import { esHref } from '@/lib/lang';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import useLang from '@/components/ui/useLang';
import MobileFold from '@/components/ui/MobileFold';

const FOLD_AT = 4; // roofing systems shown on phones before "Show all" (components/ui/MobileFold.jsx; owner, December 16 2026)
const askFor = (href) => (/commercial|hoa/.test(href) ? 'Request a Roof Survey' : 'Free Estimate');

// Services in two parts. First the main kinds of work as large photo cards; then the roofing systems as a long, light list: hovering (or focusing)
// a row shows its photo beside the list on desktop, and on phones each row is just its name, a line and an arrow.
// items: [{ title, text, href, image }]. categories: [{ title, text, href, image }].
// heading: the section's H2 (the English home page passes one that names the work; /es/ keeps the default)
export default function StudioServices({ categories, items, gallery = false, heading = 'Roofing for every __home__ and building we work on' }) {
  const [active, setActive] = useState(0);
  const { tr } = useLang(); // Spanish on /es/; titles with a product name stay as written (Rich)
  return (
    <section className="st-section st-services" id="services">
      <div className="container">
        <div className="st-split st-head">
          <p className="st-label">{tr('Services')}</p>
          <h2><Mark text={tr(heading)} /></h2>
        </div>

        {gallery ? <RoofGallery categories={categories} items={items} /> : (
        <div className="st-cats">
          {categories.map((c, i) => (
            <SiteLink className="st-cat" href={c.href} key={c.title}>
              <Image src={c.image} alt="" fill sizes="(min-width: 901px) 50vw, 100vw" quality={60} />
              <span className="st-cat-body">
                <b><CircledWord variant={i}>{tr(c.title).split(' ')[0]}</CircledWord> {tr(c.title).split(' ').slice(1).join(' ')}</b>
                <span>{tr(c.text)}</span>
                <i className="st-round" aria-hidden="true"><ArrowRight /></i>
              </span>
            </SiteLink>
          ))}
        </div>

        )}

        <div className="st-systems" id="roofing-systems">
          <p className="st-label">{tr('Roofing systems')}</p>
          <MobileFold total={items.length} shown={FOLD_AT} more="Show all {total} roofing systems">
          <ul className="st-rows">
            {items.map((s, i) => (
              <li key={s.title} className={[i === active ? 'on' : '', i >= FOLD_AT ? 'mfold-x' : ''].filter(Boolean).join(' ') || undefined} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(i); }} onFocus={() => setActive(i)}>
                <SiteLink href={s.href}>
                  <span className="st-row-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="st-row-t">
                    <b><Rich text={tr(s.title)} /></b>
                    <span>{tr(s.text)}</span>
                  </span>
                  <i aria-hidden="true"><ArrowRight /></i>
                </SiteLink>
              </li>
            ))}
          </ul>
          </MobileFold>
          <div className="st-preview" aria-hidden="true">
            {items.map((s, i) => (
              <Image key={s.image} src={s.image} alt="" fill sizes="(min-width: 901px) 44vw, 0px" quality={60} className={i === active ? 'on' : ''} loading="lazy" />
            ))}
            {items[active] && (
              <div className="st-preview-caption">
                <span>{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
                <b><Rich text={tr(items[active].title)} /></b>
                <i style={{ '--selected': (active + 1) / items.length }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Use the same photos and destinations as the roofing systems list.
const serviceChoices = [
  { href: '/roof-inspection/', title: 'Roof inspection' },
  { href: '/roof-repair/', title: 'Roof repair' },
  { href: '/residential-roofing/tile-roofing/lift-and-relay/', title: 'Tile lift & relay' },
];

function RoofGallery({ categories, items }) {
  const { lang, tr } = useLang();
  const [byService, setByService] = useState(false);
  const services = serviceChoices.flatMap(choice => {
    const item = items.find(entry => entry.href === choice.href);
    return item ? [{ ...item, ...choice }] : [];
  });
  const cards = byService ? services : categories;
  return (
    <div className="roof-gallery">
      <div className="roof-switch" role="group" aria-label={tr('Browse roofing options')}>
        {['By property', 'By service'].map((label, index) => (
          <button key={label} type="button" aria-pressed={byService === Boolean(index)}
            onClick={() => setByService(Boolean(index))}>{tr(label)}</button>
        ))}
      </div>
      <div className="roof-options" aria-live="polite">
        {cards.map(card => (
          <article key={card.href}>
            <SiteLink className="roof-feature" href={lang === 'es' ? esHref(card.href) : card.href}>
              <span className="roof-frame">
                <Image src={card.image} alt="" fill sizes="(min-width: 901px) 31vw, 94vw" />
              </span>
              <h3>{card.icon ? <span className="roof-icon">{card.icon}</span> : null}{tr(card.title)}</h3>
            </SiteLink>
            <p>{tr(card.text)}</p>
            <div className="roof-links">
              <SiteLink href={lang === 'es' ? esHref(card.href) : card.href} aria-label={tr('Explore') + ' ' + tr(card.title)}>{tr('Explore')} <ArrowRight /></SiteLink>
              {/* commercial and HOA work starts with a roof survey, which is never called free */}
              <SiteLink href="#roof-check" aria-label={tr(askFor(card.href)) + ' · ' + tr(card.title)}>{tr(askFor(card.href))}</SiteLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
