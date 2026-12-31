import Image from 'next/image';
import Link from 'next/link';
import QuickLeadForm from '@/components/widgets/QuickLeadForm';
import HeroVideo from '@/components/widgets/HeroVideo';
import QrsMarkSvg from '@/components/ui/QrsMarkSvg';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import HeroPicker from './HeroPicker';
import { MAIN_PAGES, popPhoto, ROOF_PAGES } from '@/data/homeBrief';
import { LATEST_PROJECTS } from '@/data/projectPages';
import { BUSINESS, OFFICES, PHONE, TEL } from '@/data/site';
import { homeArticles } from '@/lib/articles';
import { t } from '@/lib/lang';
import { th } from '@/lib/langHome';
import './HeroFilm.css';
import './HomeBrief.css';

// The short home page (owner, December 28 2026: "minimal homepage to important pages", after sherritt.com and angeluspavingstones.com): the film with
// a large heading and a badge, one statement, the four main pages, eight photo tiles, the latest jobs and articles, the online estimate and a short
// request form. Pages and photos: data/homeBrief.js. `lang`: 'es' on /es/, with the words in data/i18n/esHome.js (keys are the English text exactly).

// The owner's complete film, then photos of finished jobs (scripts/hero-film/build.sh)
export const HERO_FILM = {
  poster: '/images/home-hero-full-poster.webp',
  sources: [
    { src: '/videos/home-hero-full.webm', type: 'video/webm' },
    { src: '/videos/home-hero-full-h264.mp4', type: 'video/mp4' },
  ],
};

const HERO_CORNER = true;

// The badge at the film's corner: facts from data/site.js, a link to the credentials
function Badge({ lang }) {
  const T = (x, vars) => th(lang, x, vars);
  const year = BUSINESS.licenseSince.slice(0, 4);
  return (
    <Link className="hb-badge" href="/credentials/" aria-label={T('Licensed, bonded and insured since {year}. License CSLB #{number}. See our credentials', { year, number: BUSINESS.license })}>
      <svg viewBox="0 0 200 216" aria-hidden="true">
        <path className="hb-badge-fill" d="M100 3 195 57v102l-95 54L5 159V57z" />
        <path className="hb-badge-line" d="M100 13 186 62v92l-86 49-86-49V62z" />
        <text x="100" y="98">{T('Licensed')}</text>
        <text x="100" y="116">{T('Bonded & Insured')}</text>
        <path className="hb-badge-rule" d="M40 127h120" />
        <text className="big" x="100" y="156">{T('Since {year}', { year })}</text>
        <text className="small" x="100" y="176">CSLB #{BUSINESS.license}</text>
      </svg>
      <QrsMarkSvg className="hb-badge-mark" />
    </Link>
  );
}

export function HomeHero({ lang = 'en', title }) {
  const T = (x) => th(lang, x);
  return (
    <div className="qh-scope qh-opening">
      <div className="qh-hero qh-hero-media qh-home-film hf-film hf-full hf-graded hb-hero">
        <div className="qh-hero-bg">
          <Image src={HERO_FILM.poster} alt={T('A Quality Roofing Specialists truck parked at a job site')} fill priority sizes="100vw" quality={70} />
          <HeroVideo sources={HERO_FILM.sources} />
        </div>
        {/* The owner's blue and gold roof in the bottom right corner, over the film (back for the evening of December 28 2026). Take it off: HERO_CORNER = false */}
        {HERO_CORNER && (
          <div className="hb-roof" aria-hidden="true">
            <Image src="/images/home-hero-gold-ridge-corner.webp" alt="" fill sizes="(max-width: 700px) 130vw, 78vw" quality={75} priority />
          </div>
        )}
        <div className="qh-film-copy hb-copy">
          <h1 id="qh-h1">{title[0]} <em>{title[1]}</em></h1>
          <div className="hf-actions">
            {/* the request window is English, so the Spanish page keeps its plain button */}
            {lang === 'en' ? <HeroPicker /> : <SiteLink className="hf-btn solid" href="#roof-check">{t(lang, 'Free Estimate')}</SiteLink>}
            <a className="hb-line" href="#services">{T('View roofing services')}</a>
          </div>
        </div>
        <Badge lang={lang} />
      </div>
    </div>
  );
}

export function HomeStatement({ lang = 'en' }) {
  const T = (x, vars) => th(lang, x, vars);
  return (
    <section className="hb hb-band hb-say">
      <Image src="/images/roofer-homeowner-tablet-tile-home-evening.webp" alt={T('A roofer from Quality Roofing Specialists goes over a tablet with a homeowner in front of a home with a clay tile roof')} fill sizes="(min-width: 901px) 90vw, 220vw" />
      <div className="hb-in">
        <h2>{T('A roofer looks at your roof')} <em>{T('before anyone tries to sell you one')}</em></h2>
        <p className="fill"><span>
          <Rich text={T('{name} is a family-owned roofing contractor for homes and commercial buildings, licensed since {year}. We do roof replacement, roof repair and inspections in [Los Angeles](/service-areas/la-county/), [Orange](/service-areas/orange-county/), [Riverside](/service-areas/riverside-county/), [San Bernardino](/service-areas/san-bernardino-county/) and [Santa Clara](/service-areas/santa-clara-county/) Counties from {offices} offices. You see photos of what we find and approve a written price before any work.', { name: BUSINESS.legalName, year: BUSINESS.licenseSince.slice(0, 4), offices: OFFICES.length })} />
        </span></p>
        <Link className="hb-line" href="/about-us/">{T('About our company')}</Link>
      </div>
    </section>
  );
}

export function HomeMainPages({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hb-main" id="services">
      <div className="hb-in">
        <span className="hb-glide" aria-hidden="true">{T('Services')}</span>
        <h2 className="hb-rule">{T('Roofing services')}</h2>
        <ul className="hb-cards">
          {MAIN_PAGES.map(([title, href, image, line]) => (
            <li key={href}>
              <Link className="hb-card" href={href}>
                <Image src={popPhoto(image)} alt="" fill sizes="(min-width: 760px) 50vw, 100vw" />
                <span className="hb-card-text">
                  <b className="hb-card-title">{T(title)}</b>
                  <span className="hb-card-more"><span>{T(line)}</span><span className="hb-card-go">{T('Learn more')}</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeTiles({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hb-roofs">
      <div className="hb-in">
        <span className="hb-glide" aria-hidden="true">{T('Roofs')}</span>
        <h2 className="hb-rule">{T('What’s on your roof?')}</h2>
        <p className="fill"><span>{T('Start with your roof type, or with the job it needs. Every photo is a roof we worked on.')}</span></p>
      </div>
      <ul className="hb-tiles">
        {ROOF_PAGES.map(([title, href, image, tag]) => (
          <li key={href}>
            <Link className="hb-tile" href={href}>
              <Image src={popPhoto(image)} alt="" fill sizes="(min-width: 901px) 25vw, 50vw" />
              {tag && <span className="hb-tag">{T(tag)}</span>}
              <b>{T(title)}</b>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// "Nov 30" for the article's date tile; the project's ZIP code for a job's tile
const month = (iso, lang) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { month: 'short', timeZone: 'UTC' }).replace('.', '');

export async function HomeNews({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  const jobs = LATEST_PROJECTS.slice(0, 2).map((p) => ({ href: p.path, title: p.label, top: T('ZIP'), num: p.place.match(/\d{5}/)?.[0] || '' }));
  const posts = (await homeArticles(2)).map((p) => ({ href: `/blog/${p.slug}/`, title: p.title, top: month(p.datePublished, lang), num: String(Number(p.datePublished.slice(8))), date: p.datePublished }));
  const list = (items) => (
    <ul>
      {items.map((x) => (
        <li key={x.href}>
          <Link className="hb-new" href={x.href}>
            {x.date ? <time className="hb-stamp" dateTime={x.date}><i>{x.top}</i>{x.num}</time> : <span className="hb-stamp zip"><i>{x.top}</i>{x.num}</span>}
            <span className="hb-new-title">{x.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="hb hb-news">
      <div className="hb-in">
        <div>
          <h2 className="hb-rule">{T('Recent work')}</h2>
          {list(jobs)}
          <Link className="hb-go" href="/projects/">{T('See all projects')}</Link>
        </div>
        <div>
          <h2 className="hb-rule">{T('Roofing advice')}</h2>
          {list(posts)}
          <Link className="hb-go" href="/blog/">{T('Read the blog')}</Link>
        </div>
      </div>
    </section>
  );
}

export function HomeEstimate({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hb-band hb-est">
      <Image src={popPhoto('projects/shingle-flat-roof-replacement-encino/shingle-flat-encino-01')} alt={T('A home in Encino with new shingle and white flat roofs, seen from above')} fill sizes="100vw" />
      <div className="hb-in">
        <h2>{T('See a price range for your new roof')}</h2>
        <p>{T('Enter your address and we measure the roof from aerial imagery.')}</p>
        <Link className="hb-line" href="/free-roof-estimate/">{T('Get my price range')}</Link>
      </div>
    </section>
  );
}

// The request form over the photo. The ids are the site's: "#roof-check" links scroll to #estimate, and the phone bar steps aside for #roof-check.
export function HomeRequest({ lang = 'en' }) {
  const T = (x) => th(lang, x);
  return (
    <section className="hb hb-band hb-ask hb-crew" id="roof-check">
      <Image src="/images/roofing-crew-lead-clipboard-shingle-home-dusk.webp" alt={T('A Quality Roofing Specialists crew in front of a two-story home with a dark shingle roof at dusk, the lead roofer holding a clipboard')} fill sizes="(min-width: 901px) 100vw, 170vw" />
      <div className="hb-in">
        <h2>{T('Get a roofer’s answer, with photos')}</h2>
        <p>{T('The evaluation is free for homes. For a commercial building or HOA, we set up a roof survey.')}</p>
        <div id="estimate">
          <QuickLeadForm title="" note="Home page: short request form." leadSource="home_form" button={T('Book a roofer')} fine="" />
        </div>
        <p className="hb-call"><Rich text={T('Leaking right now?')} /> <a href={TEL}>{T('Call')} {PHONE}</a></p>
      </div>
    </section>
  );
}
