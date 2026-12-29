import { sentenceCase } from '@/lib/headings';
import './coverage.css';
import { LocCards } from '@/components/loc/LocBrief';
import ServiceArea from '@/components/sections/ServiceArea';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, LOCATIONS_LINK } from '@/data/catalog';
import { cityPath, LOCATIONS, regionPath, REGIONS } from '@/data/locations';
import { LOCATIONS_PAGE as page } from '@/data/pages/locations';
import { REGION_PAGES } from '@/data/regionPages';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: LOCATIONS_LINK.href });

const CRUMBS = [HOME, LOCATIONS_LINK];

const schema = pageJsonLd({
  path: LOCATIONS_LINK.href,
  title: page.metaTitle,
  description: page.metaDescription,
  type: 'CollectionPage',
  crumbs: CRUMBS,
  parts: LOCATIONS.map((l) => ({ label: `${l.city} Roofing`, href: cityPath(l.slug) })),
});

export default function LocationsPage() {
  return (
    <main id="top" className="loc">
      <JsonLd data={schema} />
      <ServiceArea premium regionalView heading={null} sub={null} mapTitle={sentenceCase(page.hero.heading)} />
      {/* Under the map (owner, December 28 2026): one line on the area and the five county pages as photo cards (components/loc/LocBrief.jsx) */}
      <div className="loc-brief">
        <LocCards id="counties" heading="Roofers by county" text={page.hero.intro} cards={REGIONS.map((r) => [r.name, regionPath(r.slug), REGION_PAGES[r.slug].image, REGION_PAGES[r.slug].metaDescription.replace(/ Book a free.*| Free roof evaluation\./, ''), 'center 45%'])} />
      </div>
    </main>
  );
}
