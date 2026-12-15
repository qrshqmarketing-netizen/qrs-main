import FinalCta from '@/components/sections/FinalCta';
import RoofCheck from '@/components/sections/RoofCheck';
import TrustLogos from '@/components/sections/TrustLogos';
import { QhHero } from '@/components/home/QrsSections';
import '@/components/home/QrsHome.css';
import JsonLd from '@/components/ui/JsonLd';
import { LeanCards, LeanCredentials } from '@/components/templates/Lean';
import { cardFor } from '@/data/content';
import { GROUPS, HOME, RESIDENTIAL_TYPES, SERVICE_HUBS, typeCard } from '@/data/catalog';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';

// Services index (owner, December 15 2026: "Services > Projects > About > Contact" in the menu, after a small roofer's services page): a short
// intro and every main service as a card, residential then commercial. Each card links to its own page.
const SERVICES_PATH = '/services/';
const PAGE = {
  keyword: 'roofing services',
  title: 'Roofing Services',
  metaTitle: 'Roofing Services: Repair, Replacement & Inspection',
  metaDescription:
    'Roofing services from Quality Roofing Specialists: roof repair, roof replacement and inspections for shingle, tile and flat roofs, plus commercial roofing. Free estimate for homes.',
  intro:
    'Quality Roofing Specialists provides roofing services for homes and commercial buildings: roof repair, roof replacement, inspections and maintenance for shingle, tile and flat roofs. Every job starts with a roofer looking at the roof and a written scope and price before any work.',
};

const hubCard = (h, text) => ({ title: h.label, text, href: h.href, image: h.image });
const RESIDENTIAL = [
  hubCard(SERVICE_HUBS.repair, 'Leaks traced to where water gets in, then fixed at the source, with photos of the problem and the repair.'),
  hubCard(SERVICE_HUBS.replacement, 'A new roof built from the deck up, with permits pulled, the site protected and a written price first.'),
  ...RESIDENTIAL_TYPES.map(typeCard),
  cardFor('/roof-inspection/'),
  cardFor('/roof-repair/emergency/'),
  cardFor('/roof-maintenance-plans/'),
  cardFor('/roof-financing/'),
].filter(Boolean);
const COMMERCIAL = [
  { title: GROUPS.commercial.label, text: GROUPS.commercial.blurb, href: GROUPS.commercial.href, image: GROUPS.commercial.image },
  cardFor('/commercial-roofing/repair/'),
  cardFor('/commercial-roofing/replacement/'),
  cardFor('/commercial-roofing/maintenance/'),
  cardFor('/commercial-roofing/tpo-roofing/'),
  cardFor('/residential-roofing/hoa-multi-family/'),
].filter(Boolean);

const CRUMBS = [HOME, { label: PAGE.title, href: SERVICES_PATH }];
export const metadata = pageMetadata({ title: PAGE.metaTitle, description: PAGE.metaDescription, path: SERVICES_PATH });
const schema = pageJsonLd({
  path: SERVICES_PATH,
  title: PAGE.metaTitle,
  description: PAGE.metaDescription,
  type: 'CollectionPage',
  crumbs: CRUMBS,
  service: { name: PAGE.title, type: PAGE.keyword, catalog: [...RESIDENTIAL, ...COMMERCIAL].map((c) => ({ name: c.title, href: c.href })) },
});

export default function ServicesPage() {
  return (
    <main id="top" className="lean">
      <JsonLd data={schema} />
      <div className="qh-scope">
        <QhHero crumbs={CRUMBS} title={PAGE.title} text={PAGE.intro} visual={false} areas={false} />
      </div>
      <TrustLogos />
      <LeanCards id="residential" heading="Residential Roofing Services" cards={RESIDENTIAL} />
      <LeanCards id="commercial" heading="Commercial Roofing Services" cards={COMMERCIAL} />
      <LeanCredentials offer="home" />
      <RoofCheck tone="white" />
      <FinalCta heading="Not Sure Which Service You Need?" text="Tell us what you’re seeing. A roofer looks at the roof first and gives you a clear next step, with a written scope and price." />
    </main>
  );
}
