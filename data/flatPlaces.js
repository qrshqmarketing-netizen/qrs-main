// The five low-slope roofs of "Where is your flat roof?" on the Flat Roofing page (components/flat/Flat.jsx), in the order of its scene
// (components/roof3d/flatplaces.js). Facts from the hub, installation and repair pages in data/services/flat.js; `out` is how that roof sheds water in the scene.
export const FLAT_PLACES = [
  { id: 'modern', label: 'Modern home', out: 'Out through a drain', text: 'Mid-century and modern roofs are wide and low. We look for low spots and blocked drains first.', link: { label: 'Flat roof replacement', href: '/residential-roofing/flat-roofing/replacement/' } },
  { id: 'spanish', label: 'Spanish-style home', out: 'Out through the wall', text: 'The flat part hides behind the walls and drains through scuppers. We check the wall caps too, not just the tile.', link: { label: 'Where tile meets flat', href: '/residential-roofing/tile-roofing/repair/#tile-meets-flat' } },
  { id: 'garage', label: 'Garage', out: 'Into a gutter', text: 'A small roof still needs a slope, sealed laps and a clear way off. One open seam may only need a repair.', link: { label: 'Flat roof repair', href: '/residential-roofing/flat-roofing/repair/' } },
  { id: 'patio', label: 'Patio cover', out: 'Off the open edge', text: 'The joint with the house is the part to watch. It’s flashed so water runs away from it, not into it.', link: { label: 'Torch down roofing', href: '/residential-roofing/flat-roofing/torch-down/' } },
  { id: 'adu', label: 'ADU or addition', out: 'Through a planned scupper', text: 'A new roof is the one chance to plan the slope and drains on paper, before anything is built.', link: { label: 'New flat roofs', href: '/residential-roofing/flat-roofing/installation/' } },
];
