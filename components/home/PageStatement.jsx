import Image from 'next/image';
import TrustLogos from '@/components/sections/TrustLogos';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import './HomeBrief.css';

// A service page's introduction in the home page's layout (HomeStatement): the review and accreditation row, then the page's line and introduction on
// navy beside a photo. `intro` is the page's row in data/pageIntros.js; QhHero shows this in place of its strip and centered introduction.
export default function PageStatement({ intro, heading, text }) {
  const line = heading.replace(/__/g, '').replace(/\.$/, '');
  const start = line.endsWith(intro.accent) ? line.slice(0, -intro.accent.length) : line;
  return (
    <>
      <TrustLogos />
      <section className="hb hb-band hb-say hb-say-page">
        <Image src={intro.image} alt={intro.alt} fill sizes="(min-width: 901px) 90vw, 220vw" style={intro.at ? { objectPosition: intro.at } : undefined} />
        <div className="hb-in">
          <h2>{start}{start !== line && <em>{intro.accent}</em>}</h2>
          <p className="fill"><span><Rich text={text} /></span></p>
          {intro.link && <SiteLink className="hb-line" href={intro.link.href}>{intro.link.label}</SiteLink>}
        </div>
      </section>
    </>
  );
}
