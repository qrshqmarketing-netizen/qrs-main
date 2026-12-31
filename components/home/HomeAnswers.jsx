import Image from 'next/image';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { cardFor } from '@/data/content';
import { popPhoto } from '@/data/homeBrief';
import { th } from '@/lib/langHome';
import './HomeAnswers.css';

// The home page's answers (owner, December 29 2026: "restore it", after the short home page dropped to about 345 words while the site that ranks first
// for "roof replacement los angeles" has a long one): the roof replacement section and every roofing service, in the short page's look. What matters shows;
// the longer text opens with a tap and is always in the page's HTML. The questions (Faq) follow in app/page.js. Facts as on the pages they link to.
// Spanish: "Home page answers" in data/i18n/esHome.js, keyed by the exact English text.
const STEPS = [
  ['Before', 'We pull the permit. Your written scope names the material, the color and the price. You move cars off the driveway and take pictures off the walls.'],
  ['First day', 'Tarps go down, the old roof comes off and we check the deck. New underlayment covers it before we leave. This is the loudest day.'],
  ['Middle days', 'New flashing and vents go in, then the new roof, from the eaves up. We clean up and sweep for nails every day.'],
  ['Last day', 'Ridges and details are finished and the inspection is booked. We walk the roof with you, with photos, and go over the 10-year workmanship warranty (call for details).'],
];

export function HomeReplacement({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hq-new" id="roof-replacement">
      <div className="hb-in">
        <h2 className="hb-rule">{T('Roof replacement in Los Angeles & Orange County')}</h2>
        <div className="hq-split">
          <div>
            <p className="hq-lead">{T('A roof replacement starts at the wood deck. We tear off the old roof, replace damaged deck, then install new underlayment, flashing and your new roof. We pull the permit, and most homes take 3 to 5 days.')}</p>
            <p>{T('Age alone doesn’t mean you need a new roof. If the wear is in one place, we repair it. If it’s spread across the roof or the deck has gone soft, another patch only delays the work, and we’ll show you why in photos.')}</p>
            <p><Rich text={T('See [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/), [tile roof replacement](/residential-roofing/tile-roofing/replacement/), [flat roof replacement](/residential-roofing/flat-roofing/replacement/) and your [financing options](/roof-financing/).')} /></p>
            <details className="hq-fold">
              <summary>{T('How a roof replacement works, day by day')}</summary>
              <dl>
                {STEPS.map(([when, text]) => <div key={when}><dt>{T(when)}</dt><dd>{T(text)}</dd></div>)}
              </dl>
            </details>
            <details className="hq-fold">
              <summary>{T('What sets the price of a new roof')}</summary>
              <p>{T('Six things move the number: the size of the roof, how steep it is, how many stories up it sits, the material, how many old layers have to come off and how much of the wood deck needs replacing. A shingle roof usually costs less than a new tile roof, and relaying sound tiles usually costs less than buying new ones.')}</p>
              <p><Rich text={T('You get one written price after a roofer has seen the roof, before any work. For a range today, use the [free online roof estimate](/free-roof-estimate/), or read [how roof replacement cost comes together](/blog/roof-replacement-cost-los-angeles/).')} /></p>
            </details>
            <SiteLink className="hq-more" href="/roof-replacement/">{T('More about roof replacement')}</SiteLink>
          </div>
          <div className="hq-photo">
            <Image src={popPhoto('shingle-roof-replacement-tear-off-drone-view')} alt={T('A shingle roof torn off down to the wood deck')} fill sizes="(min-width: 761px) 40vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

const S = '/residential-roofing/';
const GROUPS = [
  ['Roof replacement services', [`${S}shingle-roofing/replacement/`, `${S}tile-roofing/replacement/`, `${S}tile-roofing/lift-and-relay/`, `${S}flat-roofing/replacement/`, `${S}flat-roofing/torch-down/`, `${S}cool-roofing/`, '/commercial-roofing/replacement/']],
  ['Roof repair services', [`${S}shingle-roofing/repair/`, `${S}tile-roofing/repair/`, `${S}flat-roofing/repair/`, '/roof-repair/flashing/', '/roof-repair/storm-damage/', '/roof-repair/fire-damage/', '/roof-repair/emergency/']],
  ['Commercial roofing services', ['/commercial-roofing/repair/', '/commercial-roofing/inspection/', '/commercial-roofing/maintenance/', '/commercial-roofing/industrial/', '/commercial-roofing/industrial-roof-repair/', '/commercial-roofing/orange-county/', '/commercial-roofing/warehouses/', '/commercial-roofing/property-managers/']],
];

// Every service page with its own card line (data/content.js), so nothing is written twice
export function HomeServices({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hq-all" id="all-services">
      <div className="hb-in">
        <h2 className="hb-rule">{T('Every roofing service we do')}</h2>
        <p>{T('Our own roofers repair, replace and look after shingle, tile and flat roofs on homes, HOAs and commercial buildings. Open a list to find your job.')}</p>
        {GROUPS.map(([title, hrefs]) => (
          <details className="hq-fold hq-group" key={title}>
            <summary>{T(title)}</summary>
            <ul>
              {hrefs.map((href) => {
                const card = cardFor(href);
                return (
                  <li key={href}>
                    <SiteLink href={href}>{T(card.title.split(' · ')[0].split(':')[0])}</SiteLink>
                    <p>{T(card.text)}</p>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
