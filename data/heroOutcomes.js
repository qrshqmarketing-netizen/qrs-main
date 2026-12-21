// The "dream outcome" line under each page's hero heading (components/sections/Hero.jsx shows it in gold, inside the H1, right after the
// keyword line, so the page's H1 holds both the keyword and the result the visitor wants). Keyed by page address.
//
// How to write one: the end state the visitor is after (a dry home, a roof they can stop thinking about, a business that keeps running),
// short enough for two lines, in plain words. Never a guarantee or a number (no "leak-free", "forever", "guaranteed", years or prices) and
// nothing the page doesn't already say. Homeowners and clients stay "homeowners" and "clients" (data/pages terminology rule).
//
// The underlined word in each page's H1 is in HERO_UNDERLINES below (a hand-drawn gold line that draws itself).
//
// The home page sets its own headline in app/page.js.

import { LOCATION_PAGES } from './locationPages';
import { cityPath, LOCATIONS } from './locations';

export const HERO_OUTCOMES = {
  // Residential hubs and programs
  '/residential-roofing/': 'See what needs work and what can stay.',
  '/roof-repair/': 'Find where the water gets in. Fix it there.',
  '/roof-replacement/': 'Know what’s under your new roof.',
  '/roof-repair/emergency/': 'Keep the water from spreading.',
  '/roof-repair/storm-damage/': 'See what changed after the storm.',
  '/roof-repair/flashing/': 'Seal the joints where leaks start.',
  '/roof-repair/fire-damage/': 'Know what the fire did to your roof.',
  '/roof-inspection/': 'See your roof through a roofer’s eyes.',
  '/roof-financing/': 'Find a monthly payment that fits your budget.',
  '/roof-maintenance-plans/': 'Fix small problems before the rain finds them.',

  // Shingle
  '/residential-roofing/shingle-roofing/': 'Find the shingle color that brings your home together.',
  '/residential-roofing/shingle-roofing/replacement/': 'Start with the deck beneath the shingles.',
  '/residential-roofing/shingle-roofing/repair/': 'See if a few new shingles will do.',
  '/residential-roofing/shingle-roofing/installation/': 'Give your addition a roof that fits the house.',

  // Tile
  '/residential-roofing/tile-roofing/': 'Keep the character of your home.',
  '/residential-roofing/tile-roofing/replacement/': 'Choose the tile. See what goes underneath.',
  '/residential-roofing/tile-roofing/repair/': 'Find the leak beneath the tile.',
  '/residential-roofing/tile-roofing/lift-and-relay/': 'Keep your tile. Replace the layer underneath.',
  '/residential-roofing/tile-roofing/slate/': 'Bring natural stone to your roofline.',
  '/residential-roofing/tile-roofing/concrete/': 'Choose the shape and shade that fit your home.',

  // Flat
  '/residential-roofing/flat-roofing/': 'Give rainwater a way off your roof.',
  '/residential-roofing/flat-roofing/replacement/': 'Plan where the water will go.',
  '/residential-roofing/flat-roofing/repair/': 'Trace the leak back from the ceiling stain.',
  '/residential-roofing/flat-roofing/installation/': 'Plan the drainage before the first layer goes down.',
  '/residential-roofing/flat-roofing/torch-down/': 'Seal the seams where water can get in.',

  // Metal
  '/residential-roofing/metal-roofing/': 'Give your home a clean, crisp roofline.',
  '/residential-roofing/metal-roofing/standing-seam/': 'Let the lines of your roof stand out.',
  '/residential-roofing/metal-roofing/repair/': 'Find where water slips past the seams.',

  // HOA and ventilation
  '/residential-roofing/hoa-multi-family/': 'Give your board a plan residents can follow.',
  '/residential-roofing/attic-ventilation/': 'Let hot air out of the attic.',
  '/residential-roofing/cool-roofing/': 'Reflect more sun. Bring less heat indoors.',

  // Commercial
  '/commercial-roofing/': 'Plan roof work around your business.',
  '/commercial-roofing/repair/': 'Get the leak under control while you work.',
  '/commercial-roofing/replacement/': 'Schedule the work around your busiest hours.',
  '/commercial-roofing/maintenance/': 'Plan repairs before tenants spot a leak.',
  '/commercial-roofing/office-buildings/': 'Plan the work around your tenants.',
  '/commercial-roofing/retail/': 'Keep the focus on the sales floor.',
  '/commercial-roofing/churches/': 'Plan roof work around services and gatherings.',
  '/commercial-roofing/industrial/': 'Protect the equipment that keeps production moving.',
  '/commercial-roofing/industrial-roof-repair/': 'Trace the leak above your production line.',
  '/commercial-roofing/inspection/': 'See what needs attention this budget cycle.',
  '/commercial-roofing/orange-county/': 'Plan around your tenants and your budget.',
  '/commercial-roofing/shops/': 'Get back to serving your customers.',
  '/commercial-roofing/warehouses/': 'Protect the stock beneath your roof.',
  '/commercial-roofing/malls/': 'Coordinate roof work across storefronts.',
  '/commercial-roofing/property-managers/': 'Give owners a clear picture of every roof.',
  '/contractors/': 'Keep roofing on your construction schedule.',
  '/credentials/': 'Check our license before you hire us.',
  '/roofing-glossary/': 'Read your estimate like a roofer.',
  '/roofing-faq/': 'Know what to ask before you hire a roofer.',

  // Service areas
  '/service-areas/': 'Find a roofer near your property.',
  '/service-areas/la-county/': 'Find local roofers from the coast to the Valley.',
  '/service-areas/orange-county/': 'Explore roofing options from Anaheim to Newport Beach.',
  '/service-areas/riverside-county/': 'Plan for long stretches of Inland Empire heat.',
  '/service-areas/san-bernardino-county/': 'Prepare for hot days and Santa Ana winds.',
  '/service-areas/santa-clara-county/': 'Get ready for the Bay Area rainy season.',
  '/service-areas/santa-clara-county/san-jose/': 'Check your roof before the winter rains.',
  '/service-areas/la-county/los-angeles/': 'See what your roof needs before you commit.',
  '/service-areas/la-county/santa-monica/': 'Plan for sun and salt air.',
  '/service-areas/la-county/pasadena/': 'Keep the character of your home.',
  '/service-areas/la-county/burbank/': 'Prepare for long Valley summers.',
  '/service-areas/la-county/woodland-hills/': 'Meet the roofers at our Valley office.',
  '/service-areas/la-county/long-beach/': 'Find roofers from Belmont Shore to Bixby Knolls.',
  '/service-areas/la-county/vernon/': 'Plan industrial roof work around production.',
  '/service-areas/la-county/west-hollywood/': 'Fit roof work around neighbors and tight spaces.',
  '/service-areas/la-county/venice/': 'Choose materials for life by the beach.',
  '/service-areas/la-county/hollywood-hills/': 'Plan around the slopes of your hillside home.',
  '/service-areas/la-county/san-pedro/': 'Get ready for wind off the harbor.',
  '/service-areas/la-county/panorama-city/': 'Keep summer heat out of the attic.',
  '/service-areas/la-county/granada-hills/': 'Explore ways to keep your home cooler.',
  '/service-areas/la-county/pico-rivera/': 'Plan your new roof around your solar panels.',
  '/service-areas/la-county/hacienda-heights/': 'Check the roof over your home and garage.',
  '/service-areas/la-county/mid-wilshire/': 'Keep the Spanish tile look you love.',
  '/service-areas/la-county/westlake/': 'Protect the valleys where rooflines meet.',
  '/service-areas/orange-county/huntington-beach/': 'Plan for salt air and coastal sun.',
  '/service-areas/orange-county/newport-beach/': 'Choose a roof that fits your coastal home.',

  // Company pages
  '/projects/': 'See how each roof came together.',
  '/reviews/': 'Hear from the people under our roofs.',
  '/about-us/': 'Meet the family behind the work.',
  '/careers/': 'Build your roofing career with us.',
  '/contact-us/': 'Tell a roofer what you’re seeing.',
  '/blog/': 'Learn what to look for on your roof.',
};

// The word or phrase underlined (by hand, animated) in each page's H1 (components/sections/Hero.jsx). It must appear in the H1's text exactly; one short
// distinguishing word, not the whole keyword. A page with no entry has no underline.
export const HERO_UNDERLINES = {
  '/residential-roofing/': 'Residential',
  '/roof-repair/': 'Repair',
  '/roof-replacement/': 'Replacement',
  '/roof-repair/emergency/': 'Emergency',
  '/roof-repair/storm-damage/': 'Storm',
  '/roof-repair/flashing/': 'Flashing',
  '/roof-repair/fire-damage/': 'Fire',
  '/commercial-roofing/inspection/': 'Inspection',
  '/commercial-roofing/industrial-roof-repair/': 'Industrial',
  '/commercial-roofing/orange-county/': 'Orange',
  '/roof-inspection/': 'Inspection',
  '/roof-financing/': 'Financing',
  '/roof-maintenance-plans/': 'Maintenance',
  '/residential-roofing/shingle-roofing/': 'Shingle',
  '/residential-roofing/shingle-roofing/replacement/': 'Replacement',
  '/residential-roofing/shingle-roofing/repair/': 'Repair',
  '/residential-roofing/shingle-roofing/installation/': 'Installation',
  '/residential-roofing/tile-roofing/': 'Tile',
  '/residential-roofing/tile-roofing/replacement/': 'Replacement',
  '/residential-roofing/tile-roofing/repair/': 'Repair',
  '/residential-roofing/tile-roofing/lift-and-relay/': 'Lift & Relay',
  '/residential-roofing/tile-roofing/slate/': 'Slate',
  '/residential-roofing/tile-roofing/concrete/': 'Concrete',
  '/residential-roofing/flat-roofing/': 'Flat',
  '/residential-roofing/flat-roofing/replacement/': 'Replacement',
  '/residential-roofing/flat-roofing/repair/': 'Repair',
  '/residential-roofing/flat-roofing/installation/': 'Installation',
  '/residential-roofing/flat-roofing/torch-down/': 'Torch',
  '/residential-roofing/metal-roofing/': 'Metal',
  '/residential-roofing/metal-roofing/standing-seam/': 'Standing Seam',
  '/residential-roofing/metal-roofing/repair/': 'Repair',
  '/residential-roofing/hoa-multi-family/': 'HOA',
  '/residential-roofing/attic-ventilation/': 'Attic',
  '/residential-roofing/cool-roofing/': 'Cool',
  '/commercial-roofing/': 'Commercial',
  '/commercial-roofing/repair/': 'Repair',
  '/commercial-roofing/replacement/': 'Replacement',
  '/commercial-roofing/maintenance/': 'Maintenance',
  '/commercial-roofing/office-buildings/': 'Office Building',
  '/commercial-roofing/retail/': 'Retail',
  '/commercial-roofing/churches/': 'Church',
  '/commercial-roofing/industrial/': 'Industrial',
  '/commercial-roofing/shops/': 'Shop',
  '/commercial-roofing/warehouses/': 'Warehouse',
  '/commercial-roofing/malls/': 'Mall',
  '/commercial-roofing/property-managers/': 'Property',
  '/contractors/': 'Contractors',
  '/credentials/': 'credentials',
  '/roofing-glossary/': 'Glossary',
  '/roofing-faq/': 'FAQ',
  '/service-areas/': 'Service Areas',
  '/service-areas/la-county/': 'Los Angeles',
  '/service-areas/orange-county/': 'Orange County',
  '/service-areas/riverside-county/': 'Riverside',
  '/service-areas/san-bernardino-county/': 'San Bernardino',
  '/service-areas/santa-clara-county/': 'Santa Clara',
  '/service-areas/santa-clara-county/san-jose/': 'San Jose',
  '/service-areas/la-county/los-angeles/': 'Los Angeles',
  '/service-areas/la-county/santa-monica/': 'Santa Monica',
  '/service-areas/la-county/pasadena/': 'Pasadena',
  '/service-areas/la-county/burbank/': 'Burbank',
  '/service-areas/la-county/woodland-hills/': 'Woodland Hills',
  '/service-areas/la-county/long-beach/': 'Long Beach',
  '/service-areas/la-county/vernon/': 'Vernon',
  '/service-areas/la-county/west-hollywood/': 'West Hollywood',
  '/service-areas/la-county/venice/': 'Venice',
  '/service-areas/la-county/hollywood-hills/': 'Hollywood Hills',
  '/service-areas/la-county/san-pedro/': 'San Pedro',
  '/service-areas/la-county/panorama-city/': 'Panorama City',
  '/service-areas/la-county/granada-hills/': 'Granada Hills',
  '/service-areas/la-county/pico-rivera/': 'Pico Rivera',
  '/service-areas/la-county/hacienda-heights/': 'Hacienda Heights',
  '/service-areas/la-county/mid-wilshire/': 'Mid-Wilshire',
  '/service-areas/la-county/westlake/': 'Westlake',
  '/service-areas/orange-county/huntington-beach/': 'Huntington Beach',
  '/service-areas/orange-county/newport-beach/': 'Newport Beach',
  '/projects/': 'Projects',
  '/reviews/': 'Reviews',
  '/about-us/': 'Specialists',
  '/careers/': 'Careers',
  '/contact-us/': 'Contact',
  '/blog/': 'Tips',
};

// City pages added with their copy (data/locationPages.js): the result line is the page's `outcome`, the underlined word is the city's name
for (const l of LOCATIONS) {
  const path = cityPath(l.slug);
  const outcome = LOCATION_PAGES[l.slug]?.outcome;
  if (outcome && !HERO_OUTCOMES[path]) HERO_OUTCOMES[path] = outcome;
  if (!HERO_UNDERLINES[path]) HERO_UNDERLINES[path] = l.city;
}

export const heroUnderline = (path) => HERO_UNDERLINES[path];

export const heroOutcome = (path) => HERO_OUTCOMES[path];
