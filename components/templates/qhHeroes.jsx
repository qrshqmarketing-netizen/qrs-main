import { QhHero, QhSurveyFrame } from '@/components/home/QrsSections';
import { RESIDENTIAL_TYPES } from '@/data/catalog';
import { cardFor } from '@/data/content';
import { heroOutcome } from '@/data/heroOutcomes';
import { companyFirst } from '@/data/companyFirst';
import { HERO_ANNOTATIONS } from '@/data/site';
import { searchHeading } from '@/lib/headings';
import { OTHER_LABELS, VISUALS } from './QhServicePage';
import '@/components/home/QrsHome.css';
import Image from 'next/image';

// No animations in the service heroes (owner, December 15 2026): the page's own photo, still, in place of the drawn animations and the
// photo frame's scan line. VISUALS (QhServicePage.jsx) and QhSurveyFrame stay in the code, unused here.
export function HeroPhoto({ image, alt = '' }) {
  if (!image) return null;
  return (
    <div className="qh-hero-photo">
      <Image src={image} alt={alt} fill priority sizes="(min-width: 1081px) 44vw, 92vw" quality={70} />
    </div>
  );
}

// The new-theme heroes (QhHero with each page's own animation) on the service and hub pages' earlier studio layouts and content (owner,
// November 10 2026: "revert to the previous content and meta data, but use the same hero"). The hero sits in a .qh-scope wrapper, so the
// new theme's styles (QrsHome.css, `:is(main.qh,main .qh-scope)`) reach only the hero. The H1 is the page's earlier one (searchHeading with
// its place), the line is the page's own hero.intro.

export function ServiceQhHero({ page, crumbs, offer, actions }) {
  const path = crumbs.at(-1).href;
  const commercial = offer === 'commercial';
  const links = (page.related || [])
    .map((href) => {
      const c = cardFor(href);
      const label = c?.title || RESIDENTIAL_TYPES.find((t) => t.href === href)?.label || OTHER_LABELS[href];
      return label && { label: label.replace(/\s*·.*$/, ''), href };
    })
    .filter(Boolean);
  return (
    <div className="qh-scope">
      <QhHero
        path={path}
        crumbs={crumbs}
        title={searchHeading(page.h1 || page.title)}
        outcome={heroOutcome(path)}
        text={companyFirst(path)?.lead || page.hero.intro}
        full={Boolean(companyFirst(path)?.lead)}
        checks={page.heroNotes || HERO_ANNOTATIONS[commercial ? 'commercial' : 'home']}
        cta={commercial ? 'Request a roof survey' : 'Free Estimate'}
        actions={actions}
        badges
        visual={<HeroPhoto image={page.image} alt={page.imageAlt} />}
      />
    </div>
  );
}

export function HubQhHero({ hub, crumbs, offer, actions, visual, image, imageAlt, cards = [] }) {
  const path = crumbs.at(-1).href;
  const commercial = offer === 'commercial';
  return (
    <div className="qh-scope">
      <QhHero
        path={path}
        crumbs={crumbs}
        title={searchHeading(hub.hero.heading)}
        outcome={heroOutcome(path)}
        text={companyFirst(path)?.lead || hub.hero.intro}
        full={Boolean(companyFirst(path)?.lead)}
        checks={hub.heroNotes || HERO_ANNOTATIONS[commercial ? 'commercial' : 'home']}
        cta={commercial ? 'Request a roof survey' : 'Free Estimate'}
        actions={actions}
        badges
        visual={<HeroPhoto image={image} alt={imageAlt} />}
      />
    </div>
  );
}
