import Image from 'next/image';
import SiteLink from '@/components/ui/SiteLink';
import { heroGrade } from '@/components/ui/heroGrade';
import HeroVideo from '@/components/widgets/HeroVideo';
import { BBB, GOOGLE_REVIEWS } from '@/data/site';
import { t } from '@/lib/lang';
import { th } from '@/lib/langHome';
import HeroProof from './HeroProof';
import './HeroFilm.css';

// The hero of the home page, About (`full`: a whole screen) and, through QhHero, every sub page (owner, December 22 2026, after bricxlabs.com): the
// film or background picture (WAVE; location pages: their map); at the bottom a proof pill over the heading at the left, pill buttons at the right, then a hairline with one small fact at each end.
// No paragraph. The outer class names are QhHero's, which the snow edge and the shade already know. `base`: [left, right], text or nodes.
const proofFor = (lang, commercial) => [
  { text: th(lang, '{n} Google reviews', { n: GOOGLE_REVIEWS.count }), href: '/reviews/' },
  { text: th(lang, 'BBB accredited, {rating} rating', { rating: BBB.rating }), href: '/credentials/' },
  commercial
    ? { text: th(lang, 'Roofer-led roof survey'), href: '/commercial-roofing/inspection/' }
    : { text: th(lang, 'Free roof evaluation for homes'), href: '/roof-inspection/' },
];
// The background of every sub-page hero (owner, December 28 2026) except the location pages (locationMap) and the project pages (their own cover photo).
// A new picture needs a new file name.
export const WAVE = { poster: '/images/sub-hero-gold-ridge.webp', wave: true };
// A location page's own map: a gold pin on the city, or the county's outline (scripts/location-maps.mjs)
export const locationMap = (slug, name) => ({ poster: `/images/location-maps/${slug}.webp`, alt: `Map of ${name}`, wave: true, map: true });
const ACTIONS = [
  { label: 'Free Estimate', href: '#roof-check' },
  { label: 'View projects', href: '/projects/' },
];

export default function HeroFilm({ title, background = WAVE, base, actions = ACTIONS, full = false, commercial = false, lang = 'en', children }) {
  return (
    <div className="qh-scope qh-opening">
      <div className={`qh-hero qh-hero-media qh-home-film hf-film${full ? ' hf-full' : ''}${background.sources ? ' hf-graded' : ''}${background.wave ? ' hf-wave' : ''}${background.map ? ' hf-map' : ''}`}>
        <div className={`qh-hero-bg${background.sources || background.wave ? '' : ' hero-grade'}`} style={background.sources || background.wave ? undefined : heroGrade(background.poster)}>
          <Image src={background.poster} alt={background.alt || ''} fill priority sizes="100vw" quality={background.wave ? 75 : 70} style={background.position ? { objectPosition: background.position } : undefined} />
          {background.sources && <HeroVideo sources={background.sources} />}
        </div>
        {background.map && <a className="hf-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener nofollow">© OpenStreetMap contributors</a>}
        <div className="qh-film-copy">
          <div className="hf-main">
            <div>
              <HeroProof items={proofFor(lang, commercial)} />
              <h1 id="qh-h1">{title}</h1>
            </div>
            <div className="hf-actions">
              {actions.map((a, i) => {
                const cls = `hf-btn${i ? '' : ' solid'}`;
                return a.drawer ? (
                  <button type="button" className={cls} data-rm-open="" key={a.label}>{a.label}</button>
                ) : (
                  <SiteLink className={cls} href={a.href} key={a.label}>{t(lang, a.label)}</SiteLink>
                );
              })}
            </div>
          </div>
          <div className="hf-base">
            <div>{base[0]}</div>
            <div>{base[1]}</div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
