import { QhHero, QhProjectWall } from '@/components/home/QrsSections';
import ProjectMap from '@/components/sections/ProjectMap';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, PROJECTS_LINK } from '@/data/catalog';
import { MID_WILSHIRE_PROJECT } from '@/data/pages/mid-wilshire-project';
import { heroOutcome } from '@/data/heroOutcomes';
import { PROJECT_PAGES, PROJECTS_PAGE as page } from '@/data/pages/projects';
import { noPlace } from '@/lib/headings';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import './projects.css';

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: PROJECTS_LINK.href });

const CRUMBS = [HOME, PROJECTS_LINK];
const schema = pageJsonLd({
  path: PROJECTS_LINK.href,
  title: page.metaTitle,
  description: page.metaDescription,
  type: 'CollectionPage',
  crumbs: CRUMBS,
  image: MID_WILSHIRE_PROJECT.image,
});

// Projects page in the new home page's theme (owner, November 6 2026; components/home/QrsSections.jsx, QrsHome.css): the dark blue hero with the
// breadcrumb trail, the H1 (the heading with its outcome line inside it, as before), the page's intro and its own visual, a tilted wall of every
// project's cover photo drifting in three columns (each a link to its project), then the project map with every project. The manufacturer
// logos, the review logos and the request form were taken off (owner, December 11 2026: just the hero and the map).
export default function ProjectsPage() {
  return (
    <main id="top" className="qh projects-hub">
      <JsonLd data={schema} />
      <QhHero path="/projects/"
        crumbs={CRUMBS}
        title={
          <>
            {noPlace(page.hero.heading)}
            <span className="sr-only"> — </span>
            <span className="qh-h1-outcome">{heroOutcome('/projects/')}</span>
          </>
        }
        text={page.hero.intro}
        visual={<QhProjectWall projects={PROJECT_PAGES} />}
      />
      <ProjectMap projects={PROJECT_PAGES} heading="Find roofing projects near you" />
    </main>
  );
}
