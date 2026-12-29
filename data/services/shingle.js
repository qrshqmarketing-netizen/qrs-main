// Shingle roofing section: the /residential-roofing/shingle-roofing/ hub and its six service pages.
// Rich fields may use [words](/path/) links and **bold**. Keep facts within the content brief.

export const SHINGLE_CONTENT = {
  hub: {
    keyword: 'shingle roofing',
    // Search Console wording (owner, October 23 2026): "shingle roofing services/company/contractor", "shingle roofing los angeles", "shingle roofer(s)",
    // "shingle roofing installers", "comp shingle roof installation los angeles county", "asphalt/architectural shingles los angeles", "composition roof
    // orange county". The H1 is unchanged.
    metaTitle: 'Shingle Roofing Los Angeles | Asphalt Shingle Roofers', // owner, November 3 2026 (asphalt shingle roofers, shingle roofers)
    metaDescription: 'Shingle roofing for Los Angeles & Orange County homes: replacement, repairs, new installs, inspections, tune-ups and roof care. Book a free roof evaluation.',
    hero: {
      heading: 'Shingle Roofing Services · *TotalShield*',
      intro: 'Shingle roofing from a licensed shingle roofing contractor. Replacement, new installs, repairs, inspections, tune-ups and ongoing roof care for homes across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. The underlayment, flashings and attic ventilation get the same care as the shingles. Our complete package is the *TotalShield* Shingle System. Each job starts with a free roof evaluation.',
      highlights: ['Premium shingle systems, installed to spec', 'Proper ventilation and tidy detailing', '10-Year workmanship warranty on installs (call for details)'],
    },
    overview: {
      heading: 'Shingle Roofs Built for Southern California',
      paragraphs: [
        'Shingle roofing from QRS, a licensed shingle roofing company in Los Angeles, CA, covers replacement, new installs, repairs, inspections, tune-ups and ongoing roof care for homes across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. Our shingle roofers work on asphalt shingles, often called comp or composition shingles, which you’ll find on homes all over Los Angeles County and Orange County. Our climate is hard on them. Strong sun bakes the asphalt and loosens the granules that protect it, dry Santa Ana winds pry at tabs that have lost their seal, and winter storms find any tired flashing. A shingle roof holds up when it’s built as a complete system: drip edge and starter strips at the eaves, underlayment across the deck, careful flashing at every wall and chimney, and balanced attic ventilation so heat doesn’t cook the shingles from below.',
        'As shingle roofing installers and a licensed California contractor since 2020, QRS installs premium architectural shingle systems to the manufacturer’s requirements, with proper ventilation, clean lines and tidy detailing at every edge and penetration. Whether your roof needs a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/), a targeted [shingle roof repair](/residential-roofing/shingle-roofing/repair/) or a simple tune-up, it starts the same way: a roofer-led [free roof evaluation](#roof-check). You see photos of what we found, hear what it means in plain English and get a clear next step. There’s no deposit to book it.',
      ],
    },
    // The page's 3D roof, part by part (components/shingle/Shingle.jsx; the order is the scene's: components/roof3d/system.js). Facts from the overview above
    // and the shingle replacement page; no lifespans or wind ratings.
    system: {
      text: 'Sun, dry Santa Ana winds and winter storms each go after a different part of the roof. Pick a part to see what it stands up to.',
      parts: [
        { title: 'Drip edge and starter strips', against: 'Wind', text: 'Metal along the eaves sends water into the gutter. The sealed starter strip under the first course gives Santa Ana winds nothing to pry at.' },
        { title: 'Underlayment', against: 'Rain', text: 'A water-resistant layer across the whole deck. If rain gets past a shingle, this is what keeps it out of your home.' },
        { title: 'Flashing', against: 'Leaks', text: 'Metal at every wall, chimney, vent and valley. Winter storms find tired flashing first, so ours is fitted new with the roof.' },
        { title: 'Attic ventilation', against: 'Heat', text: 'Cool air comes in low at the eaves and hot air leaves at the ridge, so heat doesn’t cook the shingles from below.' },
        { title: 'Architectural shingles', against: 'Sun', text: 'Two layers bonded together, thicker than a 3-tab shingle. Mineral granules on top shield the asphalt from the sun.' },
      ],
      more: 'More about shingle roofing in Southern California',
      drawn: 'The 3D scenes on this page are illustrations. The projects below are our own jobs.',
    },
    cards: {
      heading: 'Our Shingle Roofing Services',
      intro: 'From one wind-lifted tab to a complete tear-off, choose the service that fits where your shingle roof is today.',
    },
    highlights: {
      heading: 'Why Homeowners Choose Shingle Roofs',
      points: [
        { title: 'Clean lines and plenty of colors', text: 'Architectural shingles add depth and shadow lines, and they come in a wide range of colors that suit Craftsman, ranch and traditional homes alike.' },
        { title: 'Lighter than tile', text: 'Shingles weigh far less than clay or concrete tile, so they suit many roofs that were never framed to carry tile.' },
        { title: 'Commonly fire-rated', text: 'Asphalt shingles are commonly fire-rated, which matters for homes near hillsides and brush, where wildfire embers can travel.' },
      ],
    },
    faqs: [
      { q: 'What’s the difference between architectural and 3-tab shingles?', a: 'A 3-tab shingle is a single flat layer cut into three tabs, which gives the roof a uniform look. Architectural shingles are laminated from more than one layer, so they’re thicker, show more depth and generally handle wind better. They’re the usual choice for new shingle roofs today.' },
      { q: 'Do you install shingle roofs across Los Angeles County and Orange County?', a: 'Yes. If you’re looking for shingle roofers near you, our shingle installers handle comp shingle roof installation, replacement and repair across Los Angeles County, from Santa Monica, Pasadena and Long Beach to the valleys, and composition roofs in Orange County, from Anaheim to Irvine and Newport Beach. Visit our [service area](/service-areas/) page to find your city.' },
      // "asphalt roofer near me" (owner, November 24 2026, from a competitor analysis: a high-value search)
      { q: 'Are you an asphalt roofer near me?', a: 'If you are in Los Angeles or Orange County, likely yes. Our roofers install, replace and repair asphalt shingle roofs from offices in [West Hollywood](/service-areas/la-county/west-hollywood/), [Woodland Hills](/service-areas/la-county/woodland-hills/) and [Vernon](/service-areas/la-county/vernon/). Every asphalt roof starts with a free roof evaluation, and a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) is a full tear-off down to the deck. Our [roof replacement](/roof-replacement/#near-you) page shows the roofs we have replaced near you.' },
      { q: 'Should I choose shingles or tile for my home?', a: 'It comes down to your home’s framing, style and budget. Tile has its own distinct look and is much heavier, while shingles are lighter and usually cost less to install. You can compare the two on our [tile roofing](/residential-roofing/tile-roofing/) page, and we’re glad to talk through the tradeoffs for your home.' },
      { q: 'Can shingles go on a flat or very low-slope roof?', a: 'No. Shingles rely on the roof’s pitch to shed water, so flat and very low-slope areas need a different system. Plenty of homes here pair a shingled main roof with a low-slope section over a porch or addition, and our [flat roofing](/residential-roofing/flat-roofing/) page covers those.' },
      { q: 'How long will a shingle roof last in Southern California?', a: 'There’s no single answer. Shingle quality, installation, attic ventilation and sun exposure all play a part, and a sunny slope in the inland valleys usually ages faster than a shaded one near the coast. Rather than guessing from the roof’s age, a free roof evaluation looks at its actual condition.' },
    ],
  },

  services: [
    {
      slug: 'replacement',
      keyword: 'shingle roof replacement',
      title: 'Shingle Roof Replacement · *TotalShield*',
      navLabel: 'Roof Replacement',
      card: 'A full tear-off and a complete new shingle system, from the deck and underlayment up to the ridge caps, with a written scope and price first.',
      metaTitle: 'Shingle Roof Replacement in Los Angeles & Orange County',
      metaDescription: 'Shingle roof replacement in Los Angeles & Orange County: full tear-off, new underlayment, flashing and balanced ventilation. Book a free roof evaluation.',
      image: '/images/shingle-roof-replacement-tear-off-drone-view.webp',
      cardImage: '/images/shingle-roof-replacement-tear-off-crew-drone-view.webp', // owner, November 10 2026: the card's photo on /roof-replacement/ (and the shingle hub); the page keeps its own hero
      imageAlt: 'Aerial view of a shingle roof tear-off in progress, with crew removing old shingles down to the deck',
      // Supporting section from the Search Console export of November 30 2026 (ServicePage `about`): the searches this page shows for, answered in one place
      about: {
        heading: 'Shingle Roof Replacement in Los Angeles',
        paragraphs: [
          'Shingle roof replacement in Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties starts with a free roof evaluation: a roofer looks at the roof first, and you get a written scope and price before any work. Most home shingle replacements take 3 to 5 days. Want a ballpark first? Our [free online roof estimate](/free-roof-estimate/) measures your roof from satellite imagery.',
          'Our guides walk you through the job: [what’s under your shingles](/blog/whats-under-your-shingles/) and the line items in a quote, [how to prepare your home](/blog/prepare-for-a-roof-replacement/), [what happens on replacement day](/blog/roof-replacement-day-hour-by-hour/), [how to pick a shingle color](/blog/how-to-pick-a-shingle-color/) and the full [roof replacement guide](/blog/roof-replacement-guide/).',
          'See our shingle replacements on real homes in [Los Angeles 90048](/projects/shingle-roof-replacement-los-angeles-90048/), [Burbank](/projects/shingle-roof-replacement-burbank-91501/) and [Ladera Heights](/projects/shingle-roof-replacement-ladera-heights-90056/), or find your city on our [service area map](/service-areas/).',
        ],
      },
      hero: {
        intro: 'Shingle roof replacement, done from the deck up. We take your old roof down to the deck and build a complete new system: underlayment, flashings, balanced attic ventilation and new shingles. That’s our *TotalShield* Shingle System, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. It starts with a free roof evaluation.',
        highlights: ['Full tear-off down to the deck', 'Balanced attic intake and exhaust', 'Your choice of shingle style and color'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Shingle roof replacement',
        lead: 'When the wear is roof-wide, patching becomes a __chase__.',
        text: 'Southern California sun breaks down the asphalt, the granules that shield it wash off, and the shingles turn brittle, then curl or cup at the edges. Once that wear is spread across the whole roof, a full tear-off ends the chase from one leak to the next.',
        heading: 'How we replace a shingle roof',
        image: '/images/shingle-roof-grey-roofing-services-card.webp',
        imageAlt: 'Close-up of a finished grey shingle roof',
        principles: [
          { title: 'Replace it only when it’s worn out.', text: 'A roofer inspects the roof, photographs the wear and tells you plainly whether replacement is the right call. If a repair or a [shingle roof tune-up](/roof-maintenance-plans/#tune-up) would keep it going, we say so.', bullets: ['Granule loss, curling and brittleness', 'Flashings, valleys and penetrations', 'Attic intake and exhaust vents'] },
          { title: 'Down to the deck, photographed while it’s open.', text: 'With your landscaping covered, the old shingles, nails and underlayment come off, and the decking is checked for soft or delaminated spots. Once the new roof is on, the deck is hidden for good, so we photograph it while it’s exposed.' },
          { title: 'Built in layers, with the attic breathing.', text: 'Each new layer laps over the one below so water sheds down the roof, and the attic gets balanced ventilation, intake low at the eaves and exhaust near the ridge, because trapped heat shortens shingle life.', bullets: ['Drip edge and underlayment', 'Starter strips at eaves and rakes', 'Step flashing at walls and chimneys', 'Pipe boots, vents and ridge caps'] },
          { title: 'Your color, your price, in writing.', text: 'You pick the shingle style and color and get a written scope and price for the whole system before work begins. We finish with a clean-up and a sweep for nails, then walk the roof with you, with photos from each stage and our 10-year workmanship warranty (call for details).' },
        ],
      },
      faqs: [
        { q: 'How much does a shingle roof replacement cost?', a: 'It depends on the roof’s size, pitch and number of stories, the shingle line you choose, how many old layers come off and whether any decking or ventilation needs work. Our Instant Quote gives you a quick estimated range from satellite measurements of your roof, and your written scope and price come after a [free roof evaluation](#roof-check), before work begins.' },
        { q: 'How long does a shingle roof replacement take?', a: 'Most home roof replacements take 3 to 5 days, depending on the roof’s size, any decking repairs and the weather.' },
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        { q: 'Can you install new shingles over my old roof?', a: 'We do full tear-offs. Removing the old shingles lets us check the deck, replace worn flashings and give the new shingles a flat, clean surface to lie on. Layering over an old roof hides problems you’d want to know about.' },
        { q: 'What signs mean my shingle roof needs replacing?', a: 'Widespread granule loss, curling or cupping across whole slopes, shingles that crack when lifted and leaks in more than one place all point that way. One or two damaged areas usually call for a repair instead, and the roof evaluation photos show which you’re dealing with.' },
        { q: 'How should I get ready for a roof replacement?', a: 'Move cars out of the driveway, take mirrors and pictures off walls that may shake during tear-off, and cover anything stored in the attic, since dust can sift through the deck. Keep pets and kids clear of the work area, and leave protecting the landscaping and cleaning up to us.' },
        { q: 'What if the decking underneath is soft or damaged?', a: 'Your written scope includes a standard allowance for deck repair, so ordinary soft spots are already covered. If we find damage beyond that allowance, we’ll show you in photos and give you the price before replacing anything further.' },
        { q: 'How do I choose a shingle color?', a: 'Look at the whole house, so the roof works with your stucco, trim and any stone. Lighter blends tend to stay cooler in direct sun, which is worth weighing on hot inland streets in Burbank or Anaheim, while multi-tone blends bring out the depth of architectural shingles. Viewing a full-size sample outside in daylight gives a truer read than a small swatch indoors.' },
        { q: 'What happens if it rains during my roof replacement?', a: 'Rain can push the schedule back. If rain is forecast while part of your roof is open, we protect it with tarps when needed, and the work picks up again once the roof is dry enough to continue. We let you know when the schedule changes.' },
        { q: 'What happens to my old shingles during a roof replacement?', a: 'They come off down to the deck and go straight into a bin or truck, with tarps over your landscaping to catch debris. Nothing is left in the yard, and each day ends with cleanup and a magnetic nail sweep. Taking everything off lets us check the deck and replace damaged sections before the new roof goes on.' },
        { q: 'Is a new shingle roof covered by a warranty?', a: 'Yes. A new shingle roof we install carries our 10-year workmanship warranty (call for details), and the shingles and underlayment carry their manufacturer’s warranty. Both are named in the written scope.' },
      ],
      related: ['/residential-roofing/shingle-roofing/repair/', '/roof-inspection/#shingle-roofs', '/residential-roofing/shingle-roofing/installation/'],
    },

    {
      slug: 'repair',
      keyword: 'shingle roof repair',
      title: 'Shingle Roof Repair',
      navLabel: 'Roof Repairs',
      card: 'Lifted tabs, cracked pipe boots, nail pops and flashing leaks, traced to their source and fixed properly, with photos of the problem and the repair.',
      metaTitle: 'Shingle Roof Repair in Los Angeles',
      metaDescription: 'Shingle roof repair in LA & Orange County: leaks traced to the source, and wind damage, pipe boots and flashing fixed with photos. Book a free roof evaluation.',
      image: '/images/shingle-roof-repair-ridge-finish.webp',
      imageAlt: 'A roofer working near the ridge of a finished shingle roof',
      hero: {
        intro: 'Shingle roof repair that fixes the real source. A cracked pipe boot, a wind-lifted tab, a nail pop or failed flashing: we trace the leak and fix what failed. You get photos of the problem and the fix, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties. No push toward a new roof.',
        highlights: ['Leaks traced to where water gets in', 'Wind-damaged shingles replaced and sealed', 'Before-and-after repair photos'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then four principles, each fact said once
      story: {
        label: 'Shingle roof repair',
        lead: 'A shingle roof rarely leaks where the __stain__ is.',
        text: 'Water slips past a failed seal, runs along the underlayment or a rafter and drips somewhere else, which is why a patch made under the ceiling stain so often misses. So we start where the water gets in, and you see the cause in photos before anything is fixed.',
        heading: 'How we repair a shingle roof',
        principles: [
          { title: 'Find the entry point. Then fix it.', text: 'A roofer works up the roof from the leak, checking the places shingle roofs let water in, and photographs anything that looks wrong.', bullets: ['Pipe boots and vent collars', 'Step, counter and chimney flashing', 'Lifted, creased or missing shingles', 'Nail pops and exposed fasteners'] },
          { title: 'A repair that matches the roof.', text: 'New shingles go in with the courses above lifted carefully, nailed in the manufacturer’s nailing zone and hand-sealed, in the closest available match. Failed flashing is reset or replaced, not covered with another layer of sealant.' },
          { title: 'Repair first. Replace when it’s worn out.', text: 'A cracked pipe boot is not a reason to sell you a new roof. If the wear turns out to be roof-wide, we show you the photos and explain when a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) makes more sense.' },
          { title: 'A written price first. Photos after.', text: 'You get a written scope and price before the work starts, and photos of the finished repair afterward, with what to watch for so a small problem stays small.' },
        ],
      },
      faqs: [
        { q: 'Can you replace just a few shingles?', a: 'Yes. A shingle repair can replace damaged or missing shingles one at a time by lifting the courses above, sliding in new pieces and resealing the tabs. Weathered shingles fade, though, and some shingle lines get discontinued, so new pieces may look slightly different at first. We use the closest available match and tell you what to expect up front.' },
        { q: 'What should I do after Santa Ana winds damage my roof?', a: 'Check from the ground for missing shingles, tabs folded back and shingle pieces in the yard, but stay off the roof. Wind can crease a tab without tearing it off, and a creased shingle is much more likely to tear loose in the next strong gust. A roofer can find those and replace them before the rain arrives.' },
        { q: 'Why does my roof only leak in heavy rain?', a: 'Leaks that show up only in heavy or wind-driven rain often come from flashings, valleys or pipe boots, where water gets past only when there’s a lot of it. If the drip is under a flat section over a porch or addition, our [flat roof repairs](/residential-roofing/flat-roofing/repair/) page explains how those roofs are handled.' },
        { q: 'What’s the difference between a repair and a tune-up?', a: 'A repair fixes a specific problem that’s already leaking or damaged. A [shingle roof tune-up](/roof-maintenance-plans/#tune-up) is one visit that handles several small issues, like loose tabs and dried-out sealant, before they become leaks.' },
        { q: 'Is a nail pop really a problem?', a: 'It can be. A nail that backs out pushes up the shingle above it and leaves a path for water to follow the nail into the deck. We remove or reset the fastener, seal it and replace the shingle if the nail has punched through.' },
      ],
      related: ['/roof-maintenance-plans/#tune-up', '/residential-roofing/shingle-roofing/replacement/', '/roof-inspection/#shingle-roofs'],
    },

    {
      slug: 'installation',
      keyword: 'shingle roof installation',
      title: 'New Shingle Roof Installation · *TotalShield*',
      navLabel: 'New Installations',
      card: 'Shingle roofs for new homes, additions and ADUs, or a switch from wood shakes or tile, built as a complete system with ventilation designed in.',
      metaTitle: 'New Shingle Roof Installation in Los Angeles',
      metaDescription: 'New shingle roof installation for homes, additions and ADUs in Los Angeles & Orange County, built to the manufacturer’s requirements. Request an estimate.',
      image: '/images/shingle-roof-repair-ridge-finish.webp',
      imageAlt: 'Aerial view of a nearly finished light grey shingle roof, with a roofer working near the ridge',
      hero: {
        intro: 'Shingle roof installation, planned from the deck up. A new home, an addition, an ADU or garage, or a switch from wood shakes or tile. We settle the ventilation, flashing and edge details before the first bundle goes on. That’s our *TotalShield* Shingle System, across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties.',
        highlights: ['New homes, additions, ADUs and garages', 'Clean tie-ins to your existing roof', 'Switches from shake and other roof types'],
      },
      // Told the home page's way (owner, October 16 2026; ServiceStory): one statement, one paragraph, then the principles, each fact said once
      story: {
        label: 'Shingle roof installation',
        lead: 'On a new roof, the hardest decisions come before the first __bundle__.',
        text: 'How the attic will breathe, where the water will run and how the roof meets the walls are hard to change later. Settling them first means the shingles go onto a deck that’s ready for them, and the new roof looks like it belongs on your home.',
        heading: 'How we install a new shingle roof',
        image: '/images/shingle-roof-installation-underlayment.webp',
        imageAlt: 'Roofers installing felt underlayment during a shingle roof installation, with materials staged on the roof',
        principles: [
          { title: 'One plan for you and your builder.', text: 'We go over the plans or the existing roof with you or your builder, and the written quote lists the shingle, the underlayment, the ventilation plan and the price, so everyone works from the same page.', bullets: ['Pitch suited to shingles', 'Intake and exhaust vent layout', 'Wall and tie-in flashing details'] },
          { title: 'Tie-ins that send water to the gutter.', text: 'Where an addition meets the existing roof or a stucco wall, the flashing is detailed, including kick-out flashing where a roof edge runs into a wall, so water goes into the gutter instead of behind the wall.' },
          { title: 'Switching from shake or tile.', text: 'A change of roof type changes what the deck needs underneath, and the roof needs enough pitch for shingles to shed water. Very shallow sections, like a porch roof or a patio cover, are better served by a [flat roof installation](/residential-roofing/flat-roofing/installation/).' },
          { title: 'Clean courses, and a clear site for the next trade.', text: 'On a solid deck, the drip edge and underlayment go down first, then starter strips, shingles, step flashing, pipe boots and ridge vents to the manufacturer’s requirements. We clean up as we go and walk the finished roof with you, with photos taken before each layer was covered.' },
        ],
      },
      faqs: [
        { q: 'Do you pull the permits?', a: 'Yes. When your roofing project needs a building permit, we pull it for you.' },
        { q: 'Can the roof on my ADU match my house?', a: 'Usually, yes. We look for the same or a closely matching shingle and color, though a brand-new roof can look a little brighter next to one that’s been weathering for a while. If your main roof is near the end of its life, a [shingle roof replacement](/residential-roofing/shingle-roofing/replacement/) at the same time gives the whole property one consistent look.' },
        { q: 'Can you replace a wood shake roof with shingles?', a: 'We can. Wood shakes are often laid over spaced boards, so solid decking goes on before the underlayment and shingles. You end up with a smoother, more uniform roof, and asphalt shingles are commonly fire-rated.' },
        { q: 'Do you work with builders and contractors?', a: 'We do, on new homes, additions and ADUs across Los Angeles, Orange, Riverside, San Bernardino and Santa Clara Counties, with a written scope and price that builders can plan around. See how we [work with contractors](/contractors/).' },
        { q: 'Should I switch my tile roof to shingles?', a: 'It can make sense if the tile is badly broken or you want a lighter roof, but it changes the character of the house. If you love your tile and the real problem is worn underlayment, a [tile lift & relay](/residential-roofing/tile-roofing/lift-and-relay/) keeps the tiles and renews what’s underneath.' },
        { q: 'Where do the attic vents go on a new shingle roof?', a: 'Intake vents sit low, at the eaves or soffits, and exhaust vents sit high, at or near the ridge. Balancing the two lets hot air escape as cooler air comes in, and we avoid mixing exhaust types on one attic, since that can short-circuit the airflow.' },
      ],
      related: ['/residential-roofing/shingle-roofing/replacement/', '/residential-roofing/flat-roofing/installation/', '/contractors/'],
    },

  ],
};
