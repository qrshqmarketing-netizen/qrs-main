// Projects page (/projects/): a map of every project that has its own page (components/sections/ProjectMap.jsx).

import { HOLLYWOOD_HILLS_PROJECT } from './hollywood-hills-project';
import { MID_WILSHIRE_PROJECT } from './mid-wilshire-project';
import { PANORAMA_CITY_PROJECT } from './panorama-city-project';
import { GARDEN_GROVE_PROJECT } from './garden-grove-project';
import { GRANADA_HILLS_PROJECT } from './granada-hills-project';
import { HACIENDA_HEIGHTS_PROJECT } from './hacienda-heights-project';
import { PICO_RIVERA_PROJECT } from './pico-rivera-project';
import { WESTMINSTER_COMMERCIAL_PROJECT } from './westminster-commercial-project';
import { LA_90057_PROJECT } from './la-90057-project';
import { LA_90061_PROJECT } from './la-90061-project';
import { LA_90020_PROJECT } from './la-90020-project';
import { GARDEN_GROVE_FLAT_PROJECT } from './garden-grove-flat-project';
import { PLACENTIA_PROJECT } from './placentia-project';
import { DOWNEY_PROJECT } from './downey-project';
import { BURBANK_PROJECT } from './burbank-project';
import { ENCINO_PROJECT } from './encino-project';
import { SAN_BERNARDINO_PROJECT } from './san-bernardino-project';
import { LADERA_HEIGHTS_PROJECT } from './ladera-heights-project';
import { WEST_HOLLYWOOD_FLAT_PROJECT } from './west-hollywood-flat-project';
import { HUNTINGTON_BEACH_FLAT_PROJECT } from './huntington-beach-flat-project';
import { EAST_LOS_ANGELES_PROJECT } from './east-los-angeles-project';
import { SAN_DIMAS_PROJECT } from './san-dimas-project';
import { SOUTH_PASADENA_PROJECT } from './south-pasadena-project';
import { GARDEN_GROVE_TILE_PROJECT } from './garden-grove-tile-project';
import { LA_90029_PROJECT } from './la-90029-project';
import { LA_90048_PROJECT } from './la-90048-project';
import { LA_90063_HILLSIDE_PROJECT } from './la-90063-hillside-project';
import { LA_90065_PROJECT } from './la-90065-project';
import { RIVERSIDE_PROJECT } from './riverside-project';
import { VENICE_PROJECT } from './venice-project';
import { WHITE_FLAT_PROJECT } from './white-flat-roof-project';
import { SAN_PEDRO_FULL_ROOF_PROJECT } from './san-pedro-full-roof-project';
import { SAN_PEDRO_PROJECT } from './san-pedro-project';

// Projects on the map, each linking to its page, newest first. To add one: put its WebP photos in a folder named after the
// page's address (public/images/projects/<page-slug>/), give its data file a `place` and a `geo` pin ([lat, lng] of the
// ZIP code's center, not the street address), then list it here.
// Garden Grove 92840 (house and garage) was switched off until its finished photos came in (November 18 2026); set to false to hide it again
export const SHOW_GARDEN_GROVE = true;
export const PROJECT_PAGES = [RIVERSIDE_PROJECT, LA_90065_PROJECT, LA_90063_HILLSIDE_PROJECT, LA_90048_PROJECT, LA_90029_PROJECT, GARDEN_GROVE_TILE_PROJECT, ...(SHOW_GARDEN_GROVE ? [GARDEN_GROVE_PROJECT] : []), SOUTH_PASADENA_PROJECT, EAST_LOS_ANGELES_PROJECT, SAN_DIMAS_PROJECT, HUNTINGTON_BEACH_FLAT_PROJECT, WEST_HOLLYWOOD_FLAT_PROJECT, LADERA_HEIGHTS_PROJECT, SAN_BERNARDINO_PROJECT, ENCINO_PROJECT, BURBANK_PROJECT, DOWNEY_PROJECT, PLACENTIA_PROJECT, GARDEN_GROVE_FLAT_PROJECT, LA_90020_PROJECT, WESTMINSTER_COMMERCIAL_PROJECT, PICO_RIVERA_PROJECT, HACIENDA_HEIGHTS_PROJECT, GRANADA_HILLS_PROJECT, LA_90057_PROJECT, LA_90061_PROJECT, WHITE_FLAT_PROJECT, VENICE_PROJECT, PANORAMA_CITY_PROJECT, MID_WILSHIRE_PROJECT, HOLLYWOOD_HILLS_PROJECT, SAN_PEDRO_PROJECT, SAN_PEDRO_FULL_ROOF_PROJECT];

export const PROJECTS_PAGE = {
  keyword: 'roofing projects',
  metaTitle: 'Roofing Projects | Quality Roofing Specialists',
  metaDescription:
    'Roofing projects by QRS: tile, shingle and flat roofs for homes, HOAs and businesses, each with photos and how the work was done. Book a free roof evaluation.',
  hero: {
    heading: 'Roofing Projects in Los Angeles & Orange County',
    intro:
      'Roofing projects from homes, communities and commercial properties: tile, shingle and flat roofs, each shown in photos with how the work was done.',
    // Second paragraph under the intro, smaller type. Describes only what the project pages show.
    more:
      'Each project page shows the finished roof in photos, where it is and how the work was done. So far that includes [shingle roof replacements](/residential-roofing/shingle-roofing/replacement/) on apartment and multi-family buildings in Panorama City and San Pedro, a single-story home in San Pedro, a round, 12-sided home with a new [flat roof](/residential-roofing/flat-roofing/replacement/) in Hollywood Hills West, and a Mid-Wilshire building with both [tile](/residential-roofing/tile-roofing/replacement/) and flat roofing, a canal-side home in Venice re-roofed in new charcoal shingles with its flat roof section rebuilt, a white flat roof on a mid-century home in Los Angeles 90049, a shingle roof replacement in Placentia, a home and its garage in Garden Grove re-roofed in brown shingles, a [clay tile lift and relay](/residential-roofing/tile-roofing/lift-and-relay/) on a townhome in Garden Grove 92841, a shingle roof with a torch-down flat section in Downey, a hillside home and its garage in Burbank, a shingle and flat roof ready for solar in Encino, a long ranch roof in north San Bernardino, a Spanish tile roof in Riverside changed to shingles with a white flat roof at the back, a two-story home in Ladera Heights, a corner-lot home in San Dimas, a mid-century home in South Pasadena with a white flat roof around its entry courtyard, a hillside home in Los Angeles 90063 re-roofed in Mystic Gray shingles with a matching flat section, a partial shingle roof replacement in Northeast Los Angeles 90065 matched to the shingles beside its solar panels, a home in Los Angeles 90048 with a roof of many hips and valleys, a two-story commercial building in Los Angeles 90029 with a white flat roof wrapped over its stepped parapet, a hillside home with a roof of many hips in East Los Angeles, shingle roof replacements in Westlake, South Los Angeles, Granada Hills and Hacienda Heights, a roof replacement under solar panels in Pico Rivera, with the array taken down, stored and put back on the new roof, a single-family home in Garden Grove 92840 with new shingles and a white flat roof where its roofs meet, and a multi-family building in Los Angeles 90020 with new shingles around its courtyard and a white flat roof along its edges. Use the map to find the project closest to you, or enter your ZIP code. Planning a roof of your own? [Contact us](/contact-us/) to start with a free roof evaluation.',
  },
};
