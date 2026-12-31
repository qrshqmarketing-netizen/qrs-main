// Tile Roofing section: the /residential-roofing/tile-roofing/ hub page and its six service pages.
// Rich fields accept [link text](/path/) and **bold**. Plain fields take text only.

export const TILE_CONTENT = {
  hub: {
    keyword: 'tile roofing',
    // Meta for the searches the owner picked (October 30 2026: tile roof specialist(s), tile roofing los angeles, tile roofers, tile roof contractor,
    // tile roof installers). 60 / 160 characters.
    metaTitle: 'Tile Roofing in Los Angeles & Orange County', // rolled back to the October 28 wording (owner, November 2 2026)
    metaDescription: 'Tile roofing in Los Angeles & Orange County: clay, concrete and slate tile repair, lift & relay, replacement and roof care. Start with a free roof evaluation.',
    hero: {
      heading: 'Tile Roofing Services',
      intro: 'Tile roofing that looks after what’s under the tile. Repairs, tune-ups, inspections, roof care, lift & relay and replacement for clay, concrete and slate tile roofs across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. The tiles often outlast the layers beneath them, so we focus on the underlayment, flashings and valleys you can’t see. Every job starts with a free roof evaluation.',
      highlights: ['Clay, concrete and slate options', 'Focused on what’s under the tile', 'Free drone roof evaluation to start'],
    },
    overview: {
      heading: 'A Tile Roof Is More Than Its Tiles',
      paragraphs: [
        'Tile roofing from QRS covers repairs, tune-ups, inspections, roof care, lift & relay and replacement for clay, concrete and slate tile roofs. Tile is part of the look of Southern California, from the clay barrel tile on Spanish Revival homes in Pasadena and Glendale to the concrete tile on newer Mediterranean-style homes in Irvine. The tiles themselves are tough. What actually keeps water out is the underlayment beneath them, helped by the flashings and valleys that steer water off the roof. Heat, Santa Ana winds and the occasional earthquake work on those layers for years, and they usually wear out well before the tile does. That’s why every tile job we do starts with what’s happening under the tile.',
        'If you live in a tiled roof house, the right service depends on where your roof is in its life. A few cracked or slipped tiles call for a targeted [tile roof repair](/residential-roofing/tile-roofing/repair/). Worn underlayment beneath tiles that are still sound is the job for a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/), which keeps your home’s original look. If you are comparing materials, explore [concrete tile roofing](/residential-roofing/tile-roofing/concrete/) and [slate tile roofing](/residential-roofing/tile-roofing/slate/). When the tiles themselves are failing, a [tile roof replacement](/residential-roofing/tile-roofing/replacement/) starts fresh. A free roof evaluation helps identify what your roof needs.',
      ],
    },
    // The page's 3D tile roof, part by part (components/shingle/Shingle.jsx RoofSystem; the order is the scene's: components/roof3d/tilesystem.js). Facts from the
    // overview above and the highlights below; no lifespans.
    system: {
      text: 'Tile sheds most of the rain. The parts under and around it do the rest. Pick one to see its job.',
      parts: [
        { title: 'The tiles', against: 'Sun', text: 'Clay and concrete stand up to intense sun. Whole tiles also shade the layers beneath, so one missing tile matters.' },
        { title: 'Underlayment', against: 'Rain', text: 'This is what actually keeps water out. It usually wears out well before the tile does, so we always check it.' },
        { title: 'Valleys and flashing', against: 'Runoff', text: 'Metal carries the water off where slopes, walls and chimneys meet. Leaves in a valley hold it back.' },
        { title: 'Bird stops and closures', against: 'Embers', text: 'Tile doesn’t burn. These close the open ends at the eave, so blown embers and debris stay out.' },
      ],
      more: 'More about tile roofing in Southern California',
      drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
    },
    cards: {
      heading: 'Find the Right Tile Roof Service',
      intro: 'From a single cracked tile to a complete new roof, every service starts with a roofer looking at the whole roof, not just the spot you called about.',
    },
    highlights: {
      heading: 'Why Tile Suits Southern California',
      points: [
        { title: 'Built for sun and heat', text: 'Clay and concrete tile stand up to intense sun, and intact tiles shade the underlayment from direct UV. That protection holds as long as the tiles stay whole and in place.' },
        { title: 'Noncombustible by nature', text: 'Tile itself doesn’t burn, which matters in wildfire country. Bird stops and eave closures help keep wind-blown embers and debris from getting under the tiles.' },
        { title: 'True to the architecture', text: 'Barrel and S tile are part of what makes Spanish Revival and Mediterranean homes look right. Keeping that look through every repair and relay comes down to careful handling and close tile matching.' },
      ],
    },
    faqs: [
      { q: 'How do I choose a tile roofing specialist in Los Angeles?', a: 'When you look for tile roofers near you, look for a licensed contractor who works on tile roofs every week, not just shingles: ask how they walk the roof without cracking tile, how they match discontinued profiles and how they judge the underlayment. Check the CSLB license, ask for photos of past tile jobs and expect a written scope and price that names the underlayment, flashings and tile before any work. Our [credentials](/credentials/) page shows our license and manufacturer certifications.' },
      { q: 'What’s the difference between clay and concrete tile?', a: 'Clay tile is fired in a kiln, tends to hold its color and is the traditional choice for barrel and S profiles. Concrete tile is made from cement and sand, comes in flat and S profiles and can fade or turn porous as its surface weathers. Both crack under careless footsteps, and each needs its own approach when replacement tiles have to be matched.' },
      { q: 'How long does a tile roof last?', a: 'The tiles and the layers under them age on different clocks. Well-kept clay and concrete tile can go for decades, while the underlayment beneath is usually what gives out first, especially after years of Southern California heat. When an older tile roof starts leaking, that hidden layer is the usual suspect. Our guide to [tile lift and relay vs. a new tile roof](/blog/tile-lift-and-relay-vs-new-tile-roof/) covers what to do when it wears out.' },
      { q: 'Is it safe to walk on a tile roof?', a: 'We’d advise against it. Tiles crack when weight lands on an unsupported spot, and the damage often can’t be seen from the ground. If someone needs roof access for other work, ask how they plan to protect the tile before they climb up.' },
      { q: 'My Spanish-style home has flat roof sections too. Can you handle both?', a: 'Yes. Many Spanish Revival homes pair tile with flat areas behind parapet walls, and the transitions between them need as much attention as either roof. We look at both during the roof evaluation, and our [flat roofing](/residential-roofing/flat-roofing/) work covers the low-slope side.' },
      { q: 'Do you work on tile roofs in my area?', a: 'We serve homeowners throughout Los Angeles County and Orange County, from Santa Monica and Burbank to Long Beach and Newport Beach. See our [service locations](/service-areas/), or book a [free roof evaluation](#roof-check) and we’ll confirm your address is covered.' },
      { q: 'Who installs tile roofs with a long warranty in Los Angeles and Orange County?', a: 'We do. A new tile roof we install carries our 10-year workmanship warranty (call for details), and the tile and underlayment carry their manufacturer’s warranty. Both are named in the written scope, so you know what each one covers before any work starts.' },
    ],
  },

  services: [
    {
      slug: 'replacement',
      keyword: 'tile roof replacement',
      title: 'Tile Roof Replacement',
      navLabel: 'Roof Replacement',
      card: 'When the old tiles are past saving, we tear off to the deck and build a complete new tile system, from underlayment and flashings to ridge.',
      metaTitle: 'Tile Roof Replacement in Los Angeles',
      metaDescription: 'Tile roof replacement in Los Angeles & Orange County: full tear-off, new underlayment, flashings and clay or concrete tile. Book your free roof evaluation.',
      image: '/images/tile-roof-replacement.webp',
      imageAlt: 'Finished clay barrel tile roof on a home, viewed from above',
      hero: {
        intro: 'Tile roof replacement, for tiles past saving. We take the roof down to the deck and build a complete new system: underlayment, flashings, clay or concrete tile and ridge details. Backed by our 10-year workmanship warranty (call for details), across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. It starts with a free roof evaluation.',
        highlights: ['Full tear-off down to the deck', 'Clay or concrete tile to suit your home', '10-Year workmanship warranty (call for details)'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Tile roof replacement',
        lead: 'Most of what makes a tile roof last sits __under__ the tile.',
        text: 'Tile is durable, but not permanent: older concrete tile turns brittle and porous, clay cracks after years of foot traffic, and some roofs carry more patches than sound tile. When the tiles fail along with the underlayment, relaying them only puts worn material back on your house.',
        heading: 'How we replace a tile roof',
        image: '/images/tile-roof-replacement-drone-view.webp',
        imageAlt: 'Aerial view of a large finished clay tile roof',
        principles: [
          { title: 'Relay or replace? A straight answer.', text: 'A roofer-led evaluation photographs the tile, flashing and underlayment, so the case is clear to you, not just to us. If your tiles can be saved, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) usually costs less and keeps the original look, and we’ll tell you so.' },
          { title: 'The tile that suits your home.', text: 'Replacement is your chance to choose the profile and color. We talk through the clay and concrete options and help you pick one that suits your home and budget.', bullets: ['Clay barrel or S tile', 'Flat or S concrete tile', 'Colors that suit your home’s style'] },
          { title: 'Built for sun, Santa Anas and winter rain.', text: 'The old tile, underlayment and battens come off and the deck is checked and photographed while it’s exposed. Then the new system goes on layer by layer, exactly as the written scope describes.', bullets: ['New underlayment across the deck', 'Battens where the tile system calls for them', 'Flashings, valley metal and eave closures', 'Ridge and hip details finished'] },
          { title: 'A clean site and a walkthrough.', text: 'Tile tear-offs are heavy, dusty work, so the site is kept clean throughout. At the end we walk the finished roof with you, share photos from each stage and go over our 10-year workmanship warranty (call for details).' },
        ],
      },
      faqs: [
        { q: 'How much does a tile roof replacement cost?', a: 'It depends on the roof’s size, pitch and number of stories, whether you choose clay or concrete tile, and how much of the deck, underlayment and flashing needs replacing. If your tiles are still sound, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) usually costs less, because the tiles are reused. Your written scope and price come after a [free roof evaluation](#roof-check), before work begins.' },
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        // Search Console (owner, December 2 2026): "tile roof replacement contractor" at position 10
        { q: 'How do I choose a tile roof replacement contractor?', a: 'Check the license on the CSLB website, ask how the old tile and underlayment come off and what goes on the deck, and get the tile, underlayment and flashings named in a written scope. A good tile contractor will also tell you when a relay would do the job for less. Our [credentials](/credentials/) are listed in one place, and our guide to [choosing a tile roofing specialist](/blog/tile-roofing-specialist-los-angeles/) has the questions to ask.' },
        // Search Console, December 2 to 29 2026: spanish tile roof replacement (131 at 11), spanish tile roof installation (96 at 23), tile roof replacement company (189 at 20)
        { q: 'Do you replace Spanish tile roofs?', a: 'Yes. On a Spanish tile roof replacement, the old tile and underlayment come off, the deck is checked, and new underlayment, flashings and clay barrel or S tile go on. If most of your tiles are sound, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) keeps them instead. Our [Spanish tile roof guide](/blog/spanish-tile-roof-los-angeles/) helps you tell which you have.' },
        { q: 'How do I know my tile roof needs replacing, not relaying?', a: 'The tiles tell you. Widespread cracking, concrete tile that has gone soft or porous, or a patchwork of mismatched repairs usually points to replacement. If most tiles are sound and the trouble is underneath, a relay is often the better value, and a [tile roof inspection](/roof-inspection/#tile-roofs) shows which side of that line your roof is on.' },
        { q: 'Should I choose clay or concrete tile for my new roof?', a: 'It comes down to looks, weight and budget. Clay is the traditional choice for Spanish Revival architecture and holds its color well, while concrete comes in many colors and profiles and suits a wide range of home styles. We’ll walk you through both before anything goes into your written scope.' },
        { q: 'Can I replace my tile roof with a different roof type?', a: 'Yes. Some homeowners choose a [shingle roof installation](/residential-roofing/shingle-roofing/installation/) instead, while others want to keep the character tile gives their home. We’ll lay out the trade-offs in plain English, including how each option would look on your house.' },
        { q: 'Does the underlayment matter if the tile is brand new?', a: 'It matters most. Even new tile sheds water rather than sealing it out, so wind-driven rain that gets past the tiles depends on the underlayment and flashings to stop it. That’s why your scope covers those layers in as much detail as the tile you can see.' },
      ],
      related: ['/residential-roofing/tile-roofing/lift-and-relay/', '/roof-inspection/#tile-roofs', '/residential-roofing/tile-roofing/repair/'],
    },

    {
      slug: 'repair',
      keyword: 'tile roof repair',
      title: 'Tile Roof Repair',
      navLabel: 'Roof Repairs',
      card: 'Cracked or slipped tiles, loose ridges, failed flashings and clogged valleys, traced to their source and fixed with photos of the work.',
      // Search Console wording (owner, October 23 2026): "tile roof repair(s)", "roof tile repair", "tile roof specialist(s)", "broken roof tile repair
      // orange county", "highland park tile roof repair", "cracked tile roof repair", "tile roof leak repair". "Same day" is not promised.
      metaTitle: 'Tile Roof Repair in Los Angeles & Orange County',
      metaDescription: 'Tile roof repair in Los Angeles & Orange County: leaks traced, cracked tiles matched and flashings fixed, with photos. Book a free roof evaluation.',
      image: '/images/tile-lift-off-and-reset-drone-view-2.webp',
      imageAlt: 'Tile roof repair and relay in progress, with tiles staged on the roof',
      // Supporting section from the Search Console export of November 30 2026 (ServicePage `about`): the searches this page shows for, answered in one place
      about: {
        heading: 'Tile Roof Repair Specialists in Los Angeles',
        paragraphs: [
          'As tile roof repair specialists in Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, we repair clay, concrete and Spanish tile roofs: broken and slipped tiles, ridge and hip tiles, flashings and valleys, and the leaks underneath. Our guide to [Spanish tile roofs](/blog/spanish-tile-roof-los-angeles/) explains what usually goes wrong, and [how to choose a tile roofing specialist](/blog/tile-roofing-specialist-los-angeles/) covers what to ask before you hire one.',
          'A new tile rarely matches a weathered roof perfectly, so we look for the closest match, use salvaged tiles where we can and tell you up front how close it will be; see [will a roof patch match the rest of your roof](/blog/will-a-roof-patch-match/). When the tiles are sound but the underlayment is worn, what many homeowners call tile roof restoration is usually a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/): the same tiles, back on over new underlayment.',
        ],
      },
      hero: {
        intro: 'Tile roof repair that finds where water really gets in. It’s often well away from the stain on your ceiling. We fix the tiles, flashings or underlayment responsible, with the closest available tile match. Roof tile repair across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, with photos of the problem and the fix.',
        highlights: ['Leaks traced to where water gets in', 'Closest available tile match', 'Photos of the problem and the fix'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Tile roof repair',
        lead: 'A tile roof keeps water out in __two__ layers, and a leak can start in either.',
        text: 'The tiles turn away most of the rain and the underlayment beneath catches what slips past, so water can run a long way before it finds a way in. Finding the real entry point, instead of patching the spot that drips, is what makes a tile repair last. As tile roof specialists, we handle everything from a single broken roof tile to a full tile roof leak repair, across Los Angeles, from Highland Park to the Westside, and Orange County.',
        heading: 'How we repair a tile roof',
        principles: [
          { title: 'Trace the water. Then touch the tiles.', text: 'A roofer inspects the roof above and around the problem, photographs what they find and follows the water back to where it gets in. You approve a written scope and price, including which tiles will be replaced, before work starts.', bullets: ['Broken or shifted tiles', 'Flashings at walls, chimneys and vents', 'Valleys, ridges and eave closures'] },
          { title: 'Step where the tiles are supported.', text: 'We walk only where tiles are supported and lift the overlapping courses by hand, so fixing one problem doesn’t crack the tiles around it.' },
          { title: 'Matched tiles. The original pattern.', text: 'Damaged pieces are replaced with the closest available color and profile, mortar and fasteners are renewed where needed, and the surrounding tiles go back in their original pattern. You see before-and-after photos of the repair.' },
          { title: 'A repair, a tune-up or a relay.', text: 'One leak gets a targeted repair. A handful of small issues can be handled in one [tile roof tune-up](/roof-maintenance-plans/#tune-up). If the underlayment is worn across the whole roof, we’ll tell you a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) is the lasting fix, instead of selling you repair after repair.' },
        ],
      },
      faqs: [
        { q: 'Is one cracked tile worth fixing right away?', a: 'Usually, yes. A cracked tile roof repair is a small job, and a cracked tile lets sun and water reach the underlayment beneath it, which ages that spot faster and can eventually cause a leak. Replacing it early protects the layer that actually keeps your home dry.' },
        // Search Console (owner, December 2 2026): "tile roof repair cost", "tile roof restoration"; no prices, as everywhere on the site
        { q: 'How much does tile roof repair cost in Los Angeles?', a: 'It depends on how many tiles are broken, whether the closest match is easy to find, how much of the underlayment or flashing beneath them needs work, and how easy the spot is to reach. A few cracked tiles over sound underlayment is a small job; a leak that has soaked the layers beneath is a bigger one. You get the price in writing after a free roof evaluation, before any work starts.' },
        { q: 'Do you restore Spanish tile roofs?', a: 'Yes. What most people call tile roof restoration is usually a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/): the sound tiles come off, new underlayment and flashings go on, and the same tiles go back, with broken ones replaced by the closest match. It keeps the look of a [Spanish tile roof](/blog/spanish-tile-roof-los-angeles/) and fixes the layer that usually wears out first. We don’t apply coatings.' },
        { q: 'Can you match tiles that aren’t made anymore?', a: 'Often, though not always perfectly. Many older clay and concrete profiles and colors have been discontinued, and weathered tiles rarely look identical to new ones. We look for the closest available match and tell you up front how close it will be.' },
        { q: 'Do you repair broken roof tiles in Orange County and Los Angeles?', a: 'Yes. We handle broken roof tile repair in both counties, on clay and concrete tile. We replace the broken pieces with the closest available match, check the underlayment beneath them and photograph the finished repair. See our [tile roofing](/residential-roofing/tile-roofing/) page for the full range of tile work.' },
        { q: 'What is the process for getting a tile roof repair?', a: 'Book a [free roof evaluation](#roof-check). A roofer looks at the roof, photographs the broken tiles and the layers under them, and gives you a written scope and price. Once you approve it, we schedule the repair, match the tiles as closely as we can and send photos of the finished work.' },
        { q: 'My tile roof leaks near the chimney. What usually causes it?', a: 'Usually the flashing, not the tile. Around a chimney the tiles are cut, and the metal flashing and the underlayment beneath them carry the water past the brick. When that flashing rusts, lifts or was only sealed with roof cement, water gets in during heavy rain. We lift the tiles around it, check the underlayment, reset or replace the flashing and set the tiles back. [How to spot failing chimney flashing](/blog/failing-chimney-flashing/) shows the signs.' },
        { q: 'Why does my tile roof only leak in heavy rain?', a: 'Heavy, wind-driven rain pushes more water under the tiles, testing worn underlayment, clogged valleys and tired flashings in ways a light shower doesn’t. That’s why a leak can stay hidden for a long time and then show up in one storm. A [tile roof inspection](/roof-inspection/#tile-roofs) can pinpoint the weak spot before the next one, and our guide to [tile lift and relay vs. a new tile roof](/blog/tile-lift-and-relay-vs-new-tile-roof/) explains why tiles can look fine while the roof leaks.' },
        { q: 'What if the leak is where my tile roof meets a flat section?', a: 'That transition is a common leak point on Spanish-style homes, especially along parapet walls. We check both sides of it, and if the flat side is the source, a [flat roof repair](/residential-roofing/flat-roofing/repair/) becomes part of the fix.' },
        { q: 'Can you fix tiles cracked by other work on the roof?', a: 'Yes. Tiles often break when painters, HVAC technicians or other trades walk a roof without knowing where to step. We replace the broken tiles, check the underlayment beneath them for damage and photograph the finished repair.' },
      ],
      related: ['/residential-roofing/tile-roofing/lift-and-relay/', '/roof-maintenance-plans/#tune-up', '/roof-inspection/#tile-roofs'],
    },

    {
      slug: 'lift-and-relay',
      keyword: 'tile lift & relay',
      title: 'Tile Lift & Relay · *SecondLife*',
      navLabel: 'Lift & Relay',
      card: 'Keep the tile roof you love. We lift the tiles, replace the worn underlayment underneath and reset your roof in its original pattern.',
      metaTitle: 'Tile Lift & Relay (Tile Roof Re-Paper) in Los Angeles', // "re-paper" is the LA name for the same job (owner, November 4 2026)
      metaDescription: 'Tile lift & relay, or tile roof re-paper, in LA & Orange County: new underlayment under your existing tiles, reset to keep your look. Free roof evaluation.',
      image: '/images/tile-lift-off-and-reset-drone-view.webp',
      cardImage: '/images/tile-lift-and-relay-crew-stacking-tiles-drone-view.webp', // owner, November 10 2026: the card's photo on /roof-replacement/ (and the tile hub); the page keeps its own hero
      imageAlt: 'Aerial view of tiles lifted off a roof during a tile lift and relay, exposing the underlayment',
      hero: {
        intro: 'Tile lift & relay keeps your roof’s look. Many roofers in Los Angeles call it a tile roof re-paper. We lift your tiles, replace the worn underlayment beneath them and reset the same tiles in their original pattern. Worn battens and flashings are renewed; only cracked or broken tiles are replaced. That’s our *SecondLife* Tile Reset, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
        highlights: ['Your tiles reused, broken ones matched', 'New underlayment and flashings', 'Written scope and price first'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Tile lift & relay',
        lead: 'Your tiles can last for decades. The layer __beneath__ them can’t.',
        text: 'Underlayment dries out and cracks after years of Southern California heat, and water that slips past the tiles then has nowhere to go but into the deck. A lift & relay, or re-paper, fixes it at the source and keeps your roof’s look.',
        heading: 'How we do a tile lift & relay',
        image: '/images/tile-lift-off-and-reset-drone-view-2.webp',
        imageAlt: 'Aerial view of a tile roof mid lift and relay, with tiles staged and a crew member on a ladder',
        principles: [
          { title: 'A relay, a repair or a new roof.', text: 'A roofer photographs the underlayment wherever it can be seen, along with the tiles and details, and tells you whether a relay is right, a smaller repair will do, or the tiles are past saving and a [tile roof replacement](/residential-roofing/tile-roofing/replacement/) makes more sense.', bullets: ['Underlayment condition', 'Cracked, slipped or missing tiles', 'Valleys, flashings and penetrations'] },
          { title: 'Off by hand, stacked with care.', text: 'Tiles are heavy and crack if mishandled, so they come off by hand and are stacked until they go back in the same pattern. Some older tiles break anyway, which is why matching replacements are planned from the start.' },
          { title: 'New underlayment, renewed details.', text: 'With the tiles off, new underlayment goes on across the roof and the worn details beneath are renewed, as your written scope and price spell out before work starts.', bullets: ['New underlayment across the roof', 'Worn battens replaced', 'Flashings, valleys and vents addressed', 'Deck checked while it’s exposed'] },
          { title: 'The same tiles, back in their pattern.', text: 'Sound tiles go back in their original pattern and broken ones are replaced with the closest available match, with ridge and hip tiles, bird stops and eave closures in place. On a Spanish Revival home, where the original clay is part of the character, that matters. We finish with a walkthrough, photos and our 10-year workmanship warranty (call for details).' },
        ],
      },
      faqs: [
        { q: 'What is a tile roof re-paper?', a: 'It’s another name for a tile lift & relay (also written “repaper”). The “paper” is the underlayment under the tiles. In a re-paper we lift the tiles by hand, put new underlayment across the roof, renew the battens and flashings your written scope calls for, and reset the same tiles in their pattern. It’s the usual fix when the tiles are sound but the paper under them has worn out. A few broken tiles call for a [tile roof repair](/residential-roofing/tile-roofing/repair/) instead, and tiles that are failing for a [tile roof replacement](/residential-roofing/tile-roofing/replacement/).' },
        { q: 'How do I know if my tile roof needs a lift & relay?', a: 'Common signs are leaks with no visibly broken tiles, ceiling stains after heavy rain, repeated repairs in different spots, and underlayment that’s brittle or torn where it can be seen. A [tile roof inspection](/roof-inspection/#tile-roofs) confirms it with photos, and our guide to [tile lift and relay vs. a new tile roof](/blog/tile-lift-and-relay-vs-new-tile-roof/) walks through the options.' },
        { q: 'Will my roof look the same afterward?', a: 'That’s the point of a relay. We reuse your tiles wherever they’re sound and replace broken ones with the closest available match. Where a match isn’t exact, replacement tiles can go on less visible slopes so the originals stay where people will see them.' },
        { q: 'Is a lift & relay less expensive than a new tile roof?', a: 'Usually, because the tiles are reused. Your written scope shows the price before any work starts, and if replacement makes more sense, we’ll explain why.' },
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        { q: 'Can you replace just a few cracked tiles instead?', a: 'If the underlayment is still in good shape, a targeted [tile roof repair](/residential-roofing/tile-roofing/repair/) may be all you need. The roof evaluation tells you which applies.' },
        { q: 'What happens to the battens, bird stops and ridge tiles?', a: 'The relay is the natural time to fix them. Damp battens can rot, and missing bird stops let birds, debris and embers in at the eaves. Ridge and hip tiles go back in fresh mortar or with a mechanically fastened detail, and your written scope spells out which.' },
      ],
      related: ['/residential-roofing/tile-roofing/repair/', '/residential-roofing/tile-roofing/replacement/', '/roof-inspection/#tile-roofs'],
    },

    {
      slug: 'slate',
      keyword: 'slate tile roofing',
      title: 'Slate Tile Roofing',
      navLabel: 'Slate Tile Roofing',
      card: 'A distinctive natural-stone roof option, planned around your home’s structure, roof details and the slate profile you want.',
      metaTitle: 'Slate Tile Roofing in Los Angeles & Orange County',
      metaDescription: 'Slate tile roofing in Los Angeles & Orange County: a natural-stone roof planned around structure, underlayment and flashing. Request a roof evaluation.',
      image: '/images/tile-roof-replacement.webp',
      imageAlt: 'Tile roof on a Southern California home',
      hero: {
        intro: 'Slate tile roofing: the color and texture of natural stone. Slate is heavy, so we review the framing and roof details first. The full scope goes in writing before work begins. We plan slate roofs from the structure up across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, starting with a roof evaluation.',
        highlights: ['Natural slate appearance', 'Roof structure and details reviewed', 'Written scope before work begins'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Slate tile roofing',
        lead: 'A slate roof starts with the __structure__, not the stone.',
        text: 'Slate gives a home the natural color and texture of stone and a long service life when the roof is designed and installed for it. It’s heavy and fastened its own way, so planning matters more than with most roofs.',
        heading: 'How we plan a slate roof',
        principles: [
          { title: 'Look at the home first.', text: 'We document the roof’s condition, shape and visible details, and talk through the look and the goals for the project.' },
          { title: 'Check the framing before choosing the material.', text: 'Slate is a substantial roofing material, so the roof framing, slope, drainage and the project’s requirements are reviewed before a final system is selected.' },
          { title: 'Every layer in the written scope.', text: 'The proposal explains the roof assembly, the slate selection, underlayment, flashing, drainage and clean-up, with the price, before installation begins.' },
          { title: 'Laid out with care, or a lighter option.', text: 'Work follows the approved scope, with attention to the slate layout and every transition, and we review the finished roof and photos with you. If slate isn’t the right fit for the structure or budget, [concrete tile roofing](/residential-roofing/tile-roofing/concrete/) and other [tile roof replacement](/residential-roofing/tile-roofing/replacement/) options are worth a look.' },
        ],
      },
      faqs: [
        { q: 'Can every home support slate tile roofing?', a: 'Not necessarily. Slate is heavy, so the existing framing and project requirements need to be reviewed before choosing it. A roof evaluation is the right first step.' },
        { q: 'What does slate roofing cost?', a: 'Cost depends on the roof, access, slate selection and the work needed beneath it. We inspect the roof and provide a written scope and price for the specific home.' },
        { q: 'What if slate is not a fit for my home?', a: 'We can compare other options, including [concrete tile roofing](/residential-roofing/tile-roofing/concrete/) and a complete [tile roof replacement](/residential-roofing/tile-roofing/replacement/), based on the home and your goals.' },
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        { q: 'Is the installation covered by a warranty?', a: 'Yes. New roof installations carry our 10-year workmanship warranty (call for details), and the materials carry their manufacturer’s warranty.' },
        { q: 'Can I finance a slate roof?', a: 'For a home roof replacement, [roof financing](/roof-financing/) through Momnt Financing or Service Financing is available, subject to credit approval.' },
      ],
      related: ['/residential-roofing/tile-roofing/concrete/', '/residential-roofing/tile-roofing/replacement/', '/roof-inspection/#tile-roofs'],
    },
    {
      slug: 'concrete',
      keyword: 'concrete tile roofing',
      title: 'Concrete Tile Roofing',
      navLabel: 'Concrete Tile Roofing',
      card: 'Explore concrete tile profiles and colors, with a roof system planned around the deck, underlayment and flashing.',
      metaTitle: 'Concrete Tile Roofing in Los Angeles & Orange County',
      metaDescription: 'Concrete tile roofing in Los Angeles & Orange County: compare profiles, colors and roof-system details with a local roofing crew. Request a roof evaluation.',
      image: '/images/tile-roof-replacement.webp',
      imageAlt: 'Concrete tile roof on a Southern California home',
      hero: {
        intro: 'Concrete tile roofing, in a range of profiles and colors. We help you choose, then plan the deck, underlayment, flashing and drainage alongside the tile. One complete roof system, with a written scope before work begins, on homes across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
        highlights: ['Multiple profiles and color choices', 'Underlayment and flashing included in planning', 'Written scope before work begins'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Concrete tile roofing',
        lead: 'The tile you see is only one part of the __roof__.',
        text: 'A concrete tile roof suits many home styles, from Spanish-inspired architecture to newer Mediterranean designs. What keeps it dry is planned underneath: the deck, the underlayment, the flashing and the way water runs off.',
        heading: 'How we plan a concrete tile roof',
        principles: [
          { title: 'Start with the roof you have.', text: 'We photograph the roof, check what can be seen and talk through your goals. If the tiles can be reused and the underlayment is the real concern, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) may be worth considering instead.' },
          { title: 'A profile and color that fit the house.', text: 'We go through the concrete tile options and how each fits your home’s architecture and the project. If you’re drawn to a natural-stone look, we can also talk through [slate tile roofing](/residential-roofing/tile-roofing/slate/).' },
          { title: 'The layers below, planned with the tile.', text: 'Your written scope covers removal as needed, the underlayment, the flashing and drainage details that direct water off the roof, and the tile installation, so nothing under the tile is left to chance.' },
          { title: 'Installed, then walked through.', text: 'Our crew completes the approved work and reviews the finished roof and the photos with you. As a small local company, we take on focused tile work and larger roof projects alike.' },
        ],
      },
      faqs: [
        { q: 'What is a concrete tile roof?', a: 'A concrete tile roof is made of tiles molded from sand, cement and water and cured, in many profiles and colors, and it’s often called simply a concrete roof. It is generally heavier than clay and usually costs less. What keeps it dry is the system beneath the tile: the deck, underlayment, flashing and drainage details. Our [clay vs. concrete tile](/blog/clay-vs-concrete-tile-roof/) article explains the differences.' },
        { q: 'How do I know if I have a concrete tile roof?', a: 'A broken edge tells you: concrete shows gray cement and sand inside, even when the surface is colored, while clay is one fired color all the way through. A roof inspection confirms it, with photos, and shows the condition of the underlayment beneath.' },
        { q: 'Do concrete tile roofs need maintenance?', a: 'Yes. Concrete tile can turn porous as its surface wears, and the underlayment beneath it wears out before the tile does, so a periodic [tile roof inspection](/roof-inspection/#tile-roofs) is worth having. Cracked or slipped tiles call for a [tile roof repair](/residential-roofing/tile-roofing/repair/).' },
        { q: 'What concrete tile styles are available?', a: 'Concrete tiles come in different profiles and colors. The options available for your project depend on the home, product selection and scope; we can review those during the estimate.' },
        { q: 'Can you replace only damaged concrete tiles?', a: 'Often, yes. We inspect the surrounding tiles and underlayment, then explain whether a targeted [tile roof repair](/residential-roofing/tile-roofing/repair/) or more extensive work makes sense.' },
        { q: 'Can concrete tile be installed over my existing roof?', a: 'That depends on the existing roof assembly and project requirements. We evaluate the roof and describe any tear-off or preparation needed in the written scope.' },
        { q: 'Should I choose concrete tile or clay tile?', a: 'Both make a sound tile roof when the layers beneath are planned well. They differ in weight, look and how they age; our [clay vs. concrete tile](/blog/clay-vs-concrete-tile-roof/) article compares them, and we go through both for your home during the evaluation.' },
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        { q: 'Is the installation covered by a warranty?', a: 'Yes. New roof installations carry our 10-year workmanship warranty (call for details), and the materials carry their manufacturer’s warranty.' },
        { q: 'Can I finance a concrete tile roof?', a: 'For a home roof replacement, [roof financing](/roof-financing/) through Momnt Financing or Service Financing is available, subject to credit approval.' },
      ],
      related: ['/residential-roofing/tile-roofing/slate/', '/residential-roofing/tile-roofing/replacement/', '/residential-roofing/tile-roofing/repair/'],
    },
  ],
};
