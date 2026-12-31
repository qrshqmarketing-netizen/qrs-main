// Service pages whose introduction is the home page's statement band (components/home/PageStatement.jsx): the Google, BBB and Yelp row under the hero, then
// the words on navy beside a photo. One row per page address; a page without a row keeps its earlier introduction. Service pages only: not locations,
// projects or the others (owner, December 30 2026). The heading is the page's line in data/heroOutcomes.js and the text its own introduction.
//   accent: the end of that line, shown in gold. image: in public/images, both people near the middle. at: object-position on wide screens, if not centered.
export const PAGE_INTROS = {
  '/commercial-roofing/': {
    image: '/images/commercial-roof-survey-downtown-los-angeles-dusk.webp',
    alt: 'A roofer from Quality Roofing Specialists goes over notes with a client on a commercial flat roof, with Downtown Los Angeles behind them at dusk',
    accent: 'around your business',
    link: { label: 'Request a roof survey', href: '#roof-check' },
  },
  '/residential-roofing/': {
    image: '/images/residential-roofer-homeowner-tablet-tile-home-dusk.webp',
    alt: 'A roofer from Quality Roofing Specialists goes over a tablet with a homeowner outside a stucco home with a clay tile roof',
    accent: 'what can stay',
    link: { label: 'Book a free roof evaluation', href: '#roof-check' },
    at: '47% 50%',
  },
  '/residential-roofing/tile-roofing/repair/': {
    image: '/images/tile-roof-repair-roofer-homeowner-clay-tile-home.webp',
    alt: 'A roofer points up at the clay tile roof of a two-story home while the homeowner looks on, with a Quality Roofing Specialists truck in the driveway',
    accent: 'beneath the tile',
    link: { label: 'Book a free roof evaluation', href: '#roof-check' },
    at: '48% 50%',
  },
  '/roof-repair/': {
    image: '/images/roof-repair-roofer-homeowner-leak-photos-tablet.webp',
    alt: 'A roofer from Quality Roofing Specialists shows a homeowner photos of roof leak points on a tablet outside a home with a clay tile roof, a company van behind them',
    accent: 'Fix it there',
    link: { label: 'Book a free roof evaluation', href: '#roof-check' },
    at: '48% 50%',
  },
  '/roof-replacement/': {
    image: '/images/roof-replacement-roofer-couple-clipboard-dusk.webp',
    alt: 'A roofer from Quality Roofing Specialists with a clipboard talks through a new roof with two homeowners in front of their home at dusk',
    accent: 'under your new roof',
    link: { label: 'Book a free roof evaluation', href: '#roof-check' },
    at: '46% 50%',
  },
};
