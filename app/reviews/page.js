import { QhHero, QhReviewCompose } from '@/components/home/QrsSections';
import IndexNote from '@/components/sections/IndexNote';
import ReviewDestinations from '@/components/sections/ReviewDestinations';
import ReviewMarquee from '@/components/sections/ReviewMarquee';
import TrustLogos from '@/components/sections/TrustLogos';
import JsonLd from '@/components/ui/JsonLd';
import { HOME, REVIEWS_LINK } from '@/data/catalog';
import { heroOutcome } from '@/data/heroOutcomes';
import { REVIEWS_PAGE as page } from '@/data/pages/reviews';
import { GOOGLE_REVIEWS } from '@/data/site';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: REVIEWS_LINK.href });

const CRUMBS = [HOME, REVIEWS_LINK];
const schema = pageJsonLd({ path: REVIEWS_LINK.href, title: page.metaTitle, description: page.metaDescription, crumbs: CRUMBS });

export default function ReviewsPage() {
  return (
    <main id="top" className="qh">
      <JsonLd data={schema} />
      <QhHero
        crumbs={CRUMBS}
        title={page.hero.heading}
        outcome={heroOutcome('/reviews/')}
        text={page.hero.intro}
        checks={['Google or Yelp', 'Pick the office you worked with', `${GOOGLE_REVIEWS.count} Google reviews so far`]}
        actions={[
          { label: 'Leave a review', href: '#leave-a-review', style: 'gold' },
          { label: 'Read reviews', href: '#reviews', style: 'line' },
        ]}
        visual={<QhReviewCompose image={page.hero.image} alt={page.hero.imageAlt} caption="A few sentences about your roof help the next homeowner decide." />}
      />
      <TrustLogos />
      <ReviewMarquee
        heading="Roofing reviews from the people we work for"
        text={`${GOOGLE_REVIEWS.count} reviews from the people we roof for, on Google.`}
      />
      <ReviewDestinations />
      <IndexNote note={page.note} />
    </main>
  );
}
