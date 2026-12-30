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
};
