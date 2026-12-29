// The four tiles a visitor can try on the villa of the Tile Roofing page (components/tile/Tile.jsx; scene: components/roof3d/villa.js). General looks, not
// products: no brand names. Facts from the clay, concrete and slate pages and FAQs (data/services/tile.js). A new color needs its still picture:
//   node scripts/roof3d/posters.mjs villa
const TERRACOTTA = { id: 'terracotta', name: 'Terracotta', hex: '#c26a43' }, TAN = { id: 'tan', name: 'Desert tan', hex: '#c9a579' }, BROWN = { id: 'brown', name: 'Weathered brown', hex: '#8a6049' };
export const TILES = [
  { id: 'barrel', label: 'Clay barrel', made: 'Clay', text: 'The Spanish Revival roof. Clay is fired in a kiln and tends to hold its color.', link: { label: 'Keep the clay tile you have', href: '/residential-roofing/tile-roofing/lift-and-relay/' }, colors: [TERRACOTTA, TAN, BROWN] },
  { id: 's', label: 'S tile', made: 'Clay or concrete', text: 'One curved piece in a softer wave, common on Mediterranean-style homes.', link: { label: 'Clay vs. concrete', href: '/blog/clay-vs-concrete-tile-roof/' }, colors: [TERRACOTTA, TAN, BROWN] },
  { id: 'flat', label: 'Flat tile', made: 'Concrete', text: 'Clean, even lines, made from cement and sand. Heavier than clay, and its color can fade.', link: { label: 'Concrete tile roofing', href: '/residential-roofing/tile-roofing/concrete/' }, colors: [{ id: 'charcoal', name: 'Charcoal', hex: '#565759' }, BROWN, TAN] },
  { id: 'slate', label: 'Slate', made: 'Natural stone', text: 'Real stone in its own colors. It’s heavy, so we check the framing before anything else.', link: { label: 'Slate tile roofing', href: '/residential-roofing/tile-roofing/slate/' }, colors: [{ id: 'gray', name: 'Gray', hex: '#69717a' }, { id: 'blue', name: 'Blue-black', hex: '#3b4654' }, { id: 'green', name: 'Gray-green', hex: '#69766b' }] },
];
