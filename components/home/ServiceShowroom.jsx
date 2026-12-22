'use client';

import { useState } from 'react';
import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import Rail from './Rail';

// The service lineup: Homes / Commercial, a filter, and a row of tall photo cards. Every card and link of both groups is in the HTML (what isn't
// chosen is only `hidden`). intro: the line above each group's cards. groups and words: the labels (HomeApproach.jsx), in the page's language. All made on the server.
export default function ServiceShowroom({ cards, intro, groups, words, lang }) {
  const [group, setGroup] = useState('home');
  const [filter, setFilter] = useState('all');
  return (
    <>
      <div className="hs-pick">
        <div className="hs-switch" role="group" aria-label={words.pick}>
          {Object.entries(groups).map(([id, g]) => (
            <button key={id} type="button" aria-pressed={group === id} onClick={() => { setGroup(id); setFilter('all'); }}>{g.label}</button>
          ))}
        </div>
        <div className="hs-filters" role="group" aria-label={words.show}>
          {groups[group].filters.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
      </div>
      {Object.entries(groups).map(([id, g]) => (
        <div key={id} id={id === 'commercial' ? 'commercial' : undefined} hidden={group !== id}>
          <div className="hs-intro">{intro[id]}</div>
          <Rail lang={lang} label={`${g.label}: ${words.services}`} reset={`${group}-${filter}`}>
            {cards[id].map(([title, href, image, facts, kind]) => (
              <li key={href} hidden={group === id && filter !== 'all' && filter !== kind}>
                <article className="hs-card">
                  <Image src={`/images/${image}.webp`} alt="" fill sizes="(min-width: 1101px) 24vw, (min-width: 621px) 44vw, 80vw" quality={60} />
                  <h3>{title}</h3>
                  <div className="hs-card-foot">
                    <p>{facts.map((f) => <span key={f}>{f}</span>)}</p>
                    <div>
                      <SiteLink href={href} aria-label={`${words.explore}: ${title}`}>{words.explore}</SiteLink>
                      <SiteLink href="#roof-check" aria-label={`${g.ask}: ${title}`}>{g.ask}</SiteLink>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </Rail>
        </div>
      ))}
    </>
  );
}
