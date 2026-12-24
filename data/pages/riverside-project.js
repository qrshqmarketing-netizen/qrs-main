// Project page: a home in Riverside 92505 taken from Spanish tile and solar panels to shingles with a white flat roof, tile kept on the front porch and the
// small rear gable (owner, December 24 2026, "Spanish tile to combo tile, shingle and flat"). 19 of the owner's 20 drone photos, all of the finished roof, as
// WebP (1800px) in public/images/projects/tile-to-shingle-flat-roof-conversion-riverside-92505/; plates and a passer-by are blurred; the chimney close-up
// (its crown is broken) was left out. The "before" is only described: the owner showed it on Google's satellite view, which we can't republish. The page
// doesn't say who took the solar panels down or whether they go back up, and names no brands. The map pin is the center of the ZIP code, not the home.
import { mediaUrl } from '@/lib/media';

const DIR = 'projects/tile-to-shingle-flat-roof-conversion-riverside-92505/tile-shingle-flat-riverside-92505-';
const photo = (n, alt) => ({ src: mediaUrl(`${DIR}${String(n).padStart(2, '0')}.webp`), alt });
const COVER = 'Aerial view of a Riverside home with new gray and brown shingles, a white flat roof at the back and clay tile on the front porch';

export const RIVERSIDE_PROJECT = {
  path: '/projects/tile-to-shingle-flat-roof-conversion-riverside-92505/',
  roofs: ['shingle', 'flat'], // what the roof is now; without this the "tile" in the address would list it as a tile job (data/projectPages.js)
  keyword: 'tile to shingle roof conversion',
  h1: 'Tile to shingle roof conversion in Riverside, with a white flat roof',
  title: 'Spanish Tile to Shingle and Flat Roof Conversion in Riverside 92505',
  metaTitle: 'Tile to Shingle Roof Conversion in Riverside, CA 92505',
  description:
    'Tile to shingle roof conversion in Riverside 92505: a Spanish tile roof replaced with architectural shingles and a white flat roof, with tile kept on the porch.',
  image: mediaUrl(`${DIR}01.webp`), // also the first photo in `photos`
  imageAlt: COVER,
  // No "tile" in the label: the ad landing pages sort projects by the words in it (components/landing/LandingPage.jsx)
  label: 'Shingle and flat roof conversion, Riverside 92505',
  related: [
    '/residential-roofing/shingle-roofing/replacement/',
    '/residential-roofing/flat-roofing/replacement/',
    '/residential-roofing/shingle-roofing/',
    '/residential-roofing/flat-roofing/',
    '/residential-roofing/attic-ventilation/',
    '/service-areas/riverside-county/',
  ],
  headings: {
    1: 'What was there before',
    2: 'New shingles on the main roof',
    3: 'A white flat roof at the back',
    4: 'Tile where it shows',
    5: 'Vents, pipes and edges',
    6: 'Roofing in Riverside and the Inland Empire',
  },
  // The photo after each chapter (index in `photos`)
  chapterPhotos: { 1: 2, 2: 5, 3: 3, 4: 1, 5: 7 },
  place: 'Riverside, CA 92505',
  geo: [33.9229, -117.4871],
  photos: [
    photo(1, COVER),
    photo(2, 'The finished roof from the front: clay tile over the porch, shingles on the main house and the white flat roof behind'),
    photo(3, 'The whole roof from above the side yard, with shingles on the left, the white flat roof on the right and solar panels stacked by the wall'),
    photo(4, 'The home from the back corner, with the white flat roof meeting the shingles in a straight line'),
    photo(5, 'New shingles on the front slopes, with a clean valley where two slopes meet'),
    photo(6, 'A capped ridge between two shingle slopes, half in shade and half in evening sun, with a low attic vent'),
    photo(7, 'Capped ridges meeting at the top of the shingle roof, with two small box vents'),
    photo(8, 'A tall vent pipe on new metal flashing set into the shingles, beside a capped ridge'),
    photo(9, 'Two vent pipes, each on its own metal flashing woven into the shingle courses'),
    photo(10, 'A low, flat attic vent set into the new shingles'),
    photo(11, 'The edge where the white flat roof meets the shingles'),
    photo(12, 'The corner of the white flat roof, with its seams running straight to the edge beside the shingles'),
    photo(13, 'The white flat roof from above, laid in long, even strips'),
    photo(14, 'The outside edge of the white flat roof in evening light'),
    photo(15, 'The white flat roof turned up and sealed where it meets the patio cover'),
    photo(16, 'The white flat roof running up to the small clay tile gable, with the seams sealed'),
    photo(17, 'The base of the small clay tile gable, wrapped in the white flat roofing and sealed at the joints'),
    photo(18, 'Clay barrel tiles on the small gable, just above the new white flat roof'),
    photo(19, 'Vent pipes sealed into the white flat roof, with the wrapped base of the tile gable at the top'),
  ],
  paragraphs: [
    'This tile to shingle roof conversion in Riverside 92505 gave one home three kinds of roof, each where it fits. The main roof went from Spanish tile to architectural shingles, the low section at the back is now a white flat roof, and clay tile stays on the front porch and a small gable at the rear.',
    'The home had a Spanish tile roof with rows of solar panels across it. In some of the photos you can see solar panels stacked beside the house, off the roof. Tile is also heavy. Shingles weigh far less, so a change like this takes weight off the framing. Our guide to [shingle vs. tile roofs](/blog/asphalt-shingle-vs-tile-roof/) covers how the two compare.',
    'The front of the house has two wide slopes, with more running across behind them. All of them now carry the same architectural shingles in a gray and brown blend. The ridges are capped to match, and the valleys, where two slopes drain into each other, are cut in clean lines.',
    'The back section is too low for shingles or tile to shed water well, so it got a proper [flat roof](/residential-roofing/flat-roofing/replacement/): a white cap sheet laid in long strips, with every seam sealed. It meets the shingles in one straight line. White also reflects more sun than a dark roof does, which suits Riverside summers.',
    'The clay tile over the front porch keeps the Spanish look from the street, and the small gable at the back has tile too. The flat roof runs up around the base of that gable and is sealed at the joints, because a spot where two kinds of roof meet is a common place for leaks to start.',
    'Low, flat vents and small box vents sit in the shingles to let the attic breathe. The pipes through the shingles each have their own metal flashing set into the courses, and the pipes through the flat roof are sealed right into the white surface.',
    'Thinking about changing your roof from tile to shingles in Riverside, Corona, Norco or Jurupa Valley? Our roofers handle [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) and flat roof sections across [Riverside County](/service-areas/riverside-county/). Prefer to keep the tile? A [tile lift and relay](/residential-roofing/tile-roofing/lift-and-relay/) may save it. Homeowners can start with a [free roof evaluation](/contact-us/).',
  ],
};
