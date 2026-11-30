import Mark from '@/components/ui/Mark';
import { PROJECT_PAGES } from '@/data/pages/projects';
import { BUSINESS, GOOGLE_REVIEWS, OFFICES } from '@/data/site';
import CountUp from './CountUp';
import './NumbersBand.css';

// "The numbers behind the work" (home page, owner, November 30 2026, after legitscript.com's numbers band): a navy band of six numbers that count
// up from zero once, as the band scrolls into view (CountUp.jsx). Every number is one the site already states or counts: the Google review count
// (GOOGLE_REVIEWS, updated daily), the license year, 12 crews and 3 languages (About page), the offices (OFFICES) and the project pages with
// photos (PROJECT_PAGES). The real numbers are in the HTML; the year doesn't count.
export default function NumbersBand() {
  const items = [
    { value: GOOGLE_REVIEWS.count, label: 'Google reviews' },
    { value: new Date(BUSINESS.licenseSince).getUTCFullYear(), label: 'Licensed since', still: true },
    { value: 12, label: 'Crews for shingle, tile and flat roofs' },
    { value: OFFICES.length, label: 'Local offices, each with its own number' },
    { value: 3, label: 'Languages spoken: English, Spanish and Tagalog' },
    { value: PROJECT_PAGES.length, label: 'Finished projects with photos on this site' },
  ];
  return (
    <section className="nband" aria-labelledby="nband-title">
      <div className="container">
        <p className="eyebrow">By the numbers</p>
        <h2 id="nband-title"><Mark text="The numbers behind the __work__" /></h2>
        <CountUp items={items} />
      </div>
    </section>
  );
}
