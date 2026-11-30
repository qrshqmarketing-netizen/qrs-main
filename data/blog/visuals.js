// Visuals for blog articles (components/blog/PostVisuals.jsx): where an article's plain structure is shown as a richer component instead.
// Each entry is { article slug: { section heading: { what to restyle: how } } }. The text still comes from the article itself (the dashboard's
// Supabase copy), so editing an article changes the visual too, and a heading that no longer matches simply leaves that section as plain text.
// Nothing here adds facts or numbers; a section only gets a visual where its content suits one.
//
//   steps: 'timeline'       the numbered steps as a vertical timeline (steps that are only a question or a sentence are shown plain)
//   groups: 'timeline'      the "1. Title" / "Step 1: Title" subheading + paragraph groups as a numbered timeline; the h3s stay real headings
//   groups: 'pros' | 'cons' | 'cards'   those groups as a grid of cards with a check, a caution mark, or a number/magnifier
//   checklist: 'tracker'    a checklist you can tick off, with a progress ring (ticks are kept on the device)
//   list: 'flags'           warnings (red flags, mistakes) as cards with a flag mark
//   list: 'facts' | 'facts-numbered'    "**Lead:** text" items as a grid of cards
//   list: 'layers'          "**Cause:** text" items as an interactive cross-section of a tile roof
//   table: 'tabs'           a table whose first column is a choice (roof type) as tabs with bullet lists
//   table: 'versus'         a three-column comparison table (label, A, B) as side-by-side cards
//   table: 'decide'         options as cards to pick from ("Which sounds most like your roof?")
//   table: 'picker'         problem / option / what to know as a picker
//   table: 'document'       the parts of a proposal as a drawn proposal page
//   table: 'cards'          rows to compare as cards with labelled lines
//   table: 'hotspots'       "where / what goes wrong" rows as an interactive picture of a flat commercial roof
export const POST_VISUALS = {
  'commercial-roof-repair-restore-or-replace': {
    'Repair, Restore or Replace: What Each One Means': { table: 'cards' },
    'The Questions That Decide It': { list: 'facts-numbered' },
    'What the Survey Finds, and What Usually Makes Sense': { table: 'decide' },
    'Red Flags Before You Sign': { list: 'flags' },
    'Questions to Ask Any Roofer': { checklist: 'tracker' },
    'How We Help You Decide': { steps: 'timeline' },
  },
  'will-a-roof-patch-match': {
    'Shingle, Tile and Flat: How a Patch Compares': { table: 'cards' },
    'Patch, Redo a Slope or Replace the Roof?': { table: 'decide' },
    'Signs a Patch Is the Wrong Answer': { list: 'flags' },
    'Questions to Ask Before a Partial Repair': { checklist: 'tracker' },
    'How We Handle a Partial Repair': { steps: 'timeline' },
  },
  'protect-your-home-during-a-roof-leak': {
    'A Quick Demo: Protecting the Room Under the Leak': { steps: 'timeline' },
    'Room by Room': { table: 'cards' },
    'A Roof Leak Kit to Keep Ready': { checklist: 'tracker' },
    'What Not to Do': { list: 'flags' },
    'When to Call for Emergency Help': { table: 'decide' },
    'How We Help When It’s Leaking': { list: 'facts-numbered' },
  },
  'whats-under-your-shingles': {
    'The Layers, From the Bottom Up': { list: 'facts-numbered' },
    'The Line Items in Your Quote': { table: 'cards' },
    'Signs a Hidden Layer Has Failed': { table: 'decide' },
    'What a Thin Quote Leaves Out': { list: 'flags' },
    'How to Read the Layers in Your Quote': { checklist: 'tracker' },
    'How We Build a Shingle Roof From the Deck Up': { steps: 'timeline' },
  },
  'roof-replacement-day-hour-by-hour': {
    'Replacement Day, Hour by Hour': { steps: 'timeline' },
    'What You’ll Hear, See and Notice': { table: 'cards' },
    'Days Two to Five': { list: 'facts-numbered' },
    'What If…': { table: 'decide' },
    'Your Replacement Day Checklist': { checklist: 'tracker' },
  },
  'stay-open-during-a-roof-replacement': {
    'What Can Affect Your Business, and How It’s Handled': { table: 'cards' },
    'How a Phased Roof Replacement Works': { steps: 'timeline' },
    'Different Businesses, Different Plans': { table: 'decide' },
    'Questions to Settle Before Work Starts': { checklist: 'tracker' },
    'How to Prepare Your Business': { list: 'facts-numbered' },
  },
  'hoa-roof-repair-who-pays': {
    'It Depends on Your CC&Rs': { table: 'cards' },
    'Where to Look in Your Documents': { list: 'facts-numbered' },
    'What to Do the Day It Leaks': { steps: 'timeline' },
    'The Gray Areas': { table: 'decide' },
    'What Not to Do': { list: 'flags' },
    'Your HOA Roof Leak Checklist': { checklist: 'tracker' },
  },
  'what-voids-a-commercial-roof-warranty': {
    'Two Warranties on One Roof': { table: 'cards' },
    'Common Ways a Commercial Roof Warranty Is Put at Risk': { list: 'facts-numbered' },
    'Voided or Just Not Covered?': { table: 'decide' },
    'How to Keep Your Warranty Valid': { checklist: 'tracker' },
    'How We Help Protect Your Warranty': { steps: 'timeline' },
  },
  'how-to-pick-a-shingle-color': {
    'Seven Rules for Picking a Shingle Color': { list: 'facts-numbered' },
    'The Eleven Cool Roof Colors We Offer': { table: 'cards' },
    'Color Ideas for Your House': { table: 'cards' },
    'Which Way Should You Lean?': { table: 'decide' },
    'How to Check a Sample Before You Decide': { checklist: 'tracker' },
    'How We Help You Choose': { steps: 'timeline' },
  },
  'attic-condensation-before-mold': {
    'Condensation or a Roof Leak?': { table: 'cards' },
    'An Attic Close-Up: What to Look For': { steps: 'timeline' },
    'What Causes Attic Condensation': { list: 'facts-numbered' },
    'Early Signs or Mold Already?': { table: 'decide' },
    'What Not to Do': { list: 'flags' },
    'Your Attic Condensation Checklist': { checklist: 'tracker' },
    'How We Help': { steps: 'timeline' },
  },
  'flat-roof-seams-opening-up': {
    'How a Flat Roof Seam Is Supposed to Hold': { table: 'cards' },
    'Why Roof Seams Open Up': { list: 'facts-numbered' },
    'Signs Your Roof Seams Are Opening Up': { list: 'flags' },
    'How Serious Is an Open Seam?': { table: 'decide' },
    'Questions to Ask Before a Seam Repair': { checklist: 'tracker' },
    'How We Find and Fix Opening Seams': { steps: 'timeline' },
  },
  'keep-critters-out-of-your-roofline': {
    'Where Critters Get Into a Roofline': { list: 'facts-numbered' },
    'Who Is Getting In?': { table: 'cards' },
    'A Quick Demo: Check Your Roofline in Ten Minutes': { steps: 'timeline' },
    'Signs You Already Have Guests': { list: 'flags' },
    'What Fixes Which Opening': { table: 'decide' },
    'Your Roofline Checklist': { checklist: 'tracker' },
    'How We Help Close Up the Roofline': { steps: 'timeline' },
  },
  'yearly-roof-tune-up': {
    'Ride Along: One Visit, Stop by Stop': { steps: 'timeline' },
    'What a Tune-Up Catches': { table: 'cards' },
    'What a Tune-Up Doesn’t Cover': { list: 'flags' },
    'A One-Time Tune-Up or a Yearly Plan?': { table: 'decide' },
    'When to Book a Tune-Up': { checklist: 'tracker' },
  },
  'tree-branches-over-your-roof': {
    'Why Branches Matter to a Roof': { list: 'facts-numbered' },
    'The Yard Walkthrough': { steps: 'timeline' },
    'Which Branches Are a Threat?': { table: 'decide' },
    'Trees That Drop the Most on Roofs': { table: 'cards' },
    'Signs a Branch Has Already Done Damage': { list: 'flags' },
    'Your Walkthrough Checklist': { checklist: 'tracker' },
    'How We Check a Roof Under Trees': { steps: 'timeline' },
  },
  'leaking-skylight-reseal-or-replace': {
    'Is It a Leak or Condensation?': { table: 'cards' },
    'A Skylight, Up Close': { list: 'facts-numbered' },
    'Reseal, Reflash or Replace? Side by Side': { table: 'cards' },
    'Which Sounds Like Your Skylight?': { table: 'decide' },
    'What Not to Do': { list: 'flags' },
    'How We Fix a Leaking Skylight': { steps: 'timeline' },
  },
  'never-pressure-wash-shingles': {
    'What a Pressure Washer Does to Shingles': { table: 'cards' },
    'Signs Your Roof Has Already Been Pressure Washed': { list: 'flags' },
    'What to Do Instead': { checklist: 'tracker' },
    'Already Pressure Washed? What We Check': { steps: 'timeline' },
  },
  'commercial-cool-roof-cooling-costs': {
    'Which Buildings Are Most Likely to Notice It': { table: 'decide' },
    'What Decides How Much a Cool Roof Helps': { list: 'facts-numbered' },
    'Cool Roof Options for Commercial Buildings': { table: 'cards' },
    'What Works Against a Cool Roof': { list: 'flags' },
    'Questions to Ask Before You Choose a Cool Roof': { checklist: 'tracker' },
    'How We Put a Cool Roof on a Commercial Building': { steps: 'timeline' },
  },
  'commercial-roof-lifespan': {
    'What Decides How Long a Commercial Roof Lasts': { list: 'facts-numbered' },
    'How Each System Shows Its Age': { table: 'cards' },
    'Signs a Commercial Roof Is Near the End': { list: 'flags' },
    'How Many Years Does Your Roof Have Left?': { table: 'decide' },
    'How to Make a Commercial Roof Last': { checklist: 'tracker' },
  },
  'tpo-vs-epdm-vs-modified-bitumen': {
    'TPO vs. EPDM vs. Modified Bitumen, Side by Side': { table: 'cards' },
    'Which System Fits Which Building?': { table: 'decide' },
    'Questions to Ask Before You Choose a System': { checklist: 'tracker' },
    'How We Choose a System for Your Roof': { steps: 'timeline' },
  },
  'roof-coating-worth-it': {
    'When a Roof Coating Can Make Sense': { table: 'decide' },
    'When a Roof Coating Doesn’t Work': { list: 'flags' },
    'Questions to Ask Before You Coat': { checklist: 'tracker' },
    'Coating, Repair or Replacement?': { table: 'cards' },
  },
  'commercial-roof-drains-and-scuppers': {
    'The Parts of Each Outlet': { list: 'facts-numbered' },
    'A Checklist for Your Maintenance Staff': { checklist: 'tracker' },
    'Warning Signs to Call a Roofer': { table: 'cards' },
    'What Not to Do': { list: 'flags' },
  },
  'find-a-leak-on-a-commercial-flat-roof': {
    'Why a Flat Roof Leak Is So Hard to Locate': { list: 'facts-numbered' },
    'What the Timing Tells You': { table: 'cards' },
    'Keep a Leak Log Your Roofer Can Use': { steps: 'timeline' },
    'What Not to Do': { list: 'flags' },
    'How Our Roofers Trace a Commercial Flat Roof Leak': { steps: 'timeline' },
  },
  'ponding-water-commercial-flat-roof': {
    'Normal, Watch It or Call a Roofer?': { table: 'decide' },
    'Why Water Ponds on a Commercial Flat Roof': { list: 'facts-numbered' },
    'How to Check for Ponding Safely': { checklist: 'tracker' },
    'What to Do, and What Not to Do': { list: 'flags' },
  },
  'clean-gutters-without-damaging-roof-edge': {
    'How Gutter Cleaning Damages a Roof Edge': { list: 'facts-numbered' },
    'Before You Start': { checklist: 'tracker' },
    'Step by Step, From the Ladder': { steps: 'timeline' },
    'What to Look For at the Roof Edge While You Are Up There': { table: 'cards' },
    'What Not to Do': { list: 'flags' },
  },
  'prepare-for-a-roof-replacement': {
    'A Week Before the Roofers Arrive': { checklist: 'tracker' },
    'Outside the House': { list: 'facts-numbered' },
    'What Happens on Tear-Off Day': { steps: 'timeline' },
    'The Final Walkthrough': { checklist: 'tracker' },
    'Your Before-the-Roofers Checklist': { checklist: 'tracker' },
  },
  'types-of-asphalt-shingles': {
    'The 60-Second Version': { table: 'versus' },
    'Five Ways to Tell Which Shingle Is on Your Roof': { list: 'facts-numbered' },
    'Which Should You Choose?': { table: 'decide' },
  },
  'how-to-trace-a-roof-leak-in-the-attic': {
    'Stop 3: Look Up and Read the Roof Deck': { table: 'cards' },
  },
  'cheapest-roofing-quote': {
    'Where the Low Number Usually Comes From': { list: 'facts-numbered' },
    'The Two Quotes, Line by Line': { table: 'versus' },
    'Red Flags in a Low Quote': { list: 'flags' },
    'How to Compare Roofing Quotes Fairly': { checklist: 'tracker' },
  },
  'new-shingles-over-old-shingles': {
    'Overlay vs. Tear-Off, Side by Side': { table: 'versus' },
    'Questions to Ask a Roofer Who Suggests an Overlay': { checklist: 'tracker' },
    'Why We Tear Off Every Shingle Roof We Replace': { steps: 'timeline' },
  },
  'repair-or-replace-roof-3-question-test': {
    'How to Score the Test': { table: 'decide' },
    'Your Repair-or-Replace Checklist': { checklist: 'tracker' },
    'Answers That Should Make You Pause': { list: 'flags' },
  },
  'how-old-is-my-roof': {
    'Seven Quick Ways to Find Out How Old Your Roof Is': { list: 'facts-numbered' },
    'Signs of Age You Can See, by Roof Type': { table: 'cards' },
    'Age vs. Condition: Which Decides?': { table: 'decide' },
    'What to Gather Before You Call a Roofer': { checklist: 'tracker' },
  },
  'hail-damage-vs-normal-wear': {
    'Hail Damage vs. Normal Wear on Shingles, Up Close': { table: 'cards' },
    'Tile and Flat Roofs: Hail or Wear?': { table: 'cards' },
    'Which Sounds Like Your Roof?': { table: 'decide' },
    'Red Flags After a Hailstorm': { list: 'flags' },
  },
  'small-roof-leak-big-problem': {
    'Nine Signs a Small Leak Is Bigger Than It Looks': { list: 'facts-numbered' },
    'Small Repair or Bigger Problem? Side by Side': { table: 'cards' },
  },
  'first-hour-active-roof-leak': {
    'What Not to Do in the First Hour': { list: 'flags' },
    'Your First-Hour Checklist': { checklist: 'tracker' },
  },
  'sagging-roofline-urgent': {
    'Step 2: Read What Kind of Sag It Is': { table: 'cards' },
    'Step 4: Decide How Fast to Call': { table: 'decide' },
  },
  'moss-on-roof-myth-vs-fact': {
    'Moss, Algae or Lichen? Side by Side': { table: 'cards' },
  },
  'failing-chimney-flashing': {
    'Flashing or the Chimney Itself?': { table: 'cards' },
  },
  'curling-cracked-missing-shingles': {
    'Curling, Cracked and Missing Shingles Side by Side': { table: 'cards' },
    'Repair or Replace? The Questions That Decide It': { table: 'decide' },
  },
  'shingle-granule-loss': {
    'Show: What You Scoop Out of the Gutter': { table: 'cards' },
    'Tell: What the Amount Means': { table: 'decide' },
  },
  'how-to-read-a-ceiling-stain': {
    'Roof Leak, Condensation or Plumbing: Side by Side': { table: 'cards' },
    'Which Sounds Like Your Stain?': { table: 'decide' },
  },
  'asphalt-shingle-vs-tile-roof': {
    'Shingle vs. Tile at a Glance': { table: 'versus' },
    'Which Is Right for Your Home?': { table: 'decide' },
  },
  'tile-lift-and-relay-vs-new-tile-roof': {
    'Lift and Relay vs. New Tile Roof at a Glance': { table: 'versus' },
    'How a Tile Lift and Relay Works': { steps: 'timeline' },
    'Which Does Your Roof Need?': { table: 'decide' },
  },
  'clay-vs-concrete-tile-roof': {
    'Clay vs. Concrete Tile at a Glance': { table: 'versus' },
    'Which Should You Choose?': { table: 'decide' },
  },
  'metal-roof-vs-shingles': {
    'Metal vs. Shingles at a Glance': { table: 'versus' },
  },
  'architectural-vs-3-tab-shingles': {
    'Architectural vs. 3-Tab at a Glance': { table: 'versus' },
  },
  'how-to-choose-a-commercial-roofing-contractor': {
    'What to Verify Before You Hire': { list: 'facts' },
    'Ten Questions to Ask a Commercial Roofing Contractor': { steps: 'timeline' },
    'What a Good Commercial Roofing Proposal Includes': { table: 'document' },
    'Red Flags': { list: 'flags' },
  },
  'commercial-roof-leak-repair': {
    'Where Commercial Roofs Leak': { table: 'hotspots' },
    'What to Do Right Away': { steps: 'timeline' },
    'How a Roofer Traces a Commercial Roof Leak': { list: 'facts-numbered' },
  },
  'commercial-roof-replacement-planning': {
    'Repair, Restore or Replace?': { table: 'decide' },
    'How a Phased Commercial Roof Replacement Works': { steps: 'timeline' },
    'What to Plan Around': { checklist: 'tracker' },
  },
  'tpo-roofing-pros-and-cons': {
    'The Pros of TPO Roofing': { groups: 'pros' },
    'The Cons of TPO Roofing': { groups: 'cons' },
    'TPO vs. Modified Bitumen': { table: 'versus' },
    'Questions to Ask Before Choosing TPO': { steps: 'timeline' },
  },
  'commercial-roof-inspection-checklist': {
    'How Often to Inspect a Commercial Roof': { list: 'facts' },
    'The Commercial Roof Inspection Checklist': { checklist: 'tracker' },
  },
  'roof-leak-source': {
    'Signs of a Roof Leak': { list: 'facts' },
    'The Most Common Causes of a Roof Leak': { groups: 'cards' },
    'What You Can Check Safely': { steps: 'timeline' },
  },
  'roof-maintenance-checklist': {
    'The Roof Maintenance Checklist': { checklist: 'tracker' },
    'What to Look for on Each Roof Type': { table: 'tabs' },
  },
  'roof-restoration-vs-replacement': {
    'Repair, Restoration and Replacement Compared': { table: 'decide' },
    'How to Decide': { steps: 'timeline' },
    'Questions to Ask Any Roofing Contractor': { checklist: 'tracker' },
  },
  'roof-storm-damage-signs': {
    'How Storms Damage Roofs in Southern California': { list: 'facts' },
    'What to Do First After Roof Storm Damage': { steps: 'timeline' },
    'Storm Damage by Roof Type': { table: 'tabs' },
  },
  'temporary-roof-repair-options': {
    'Five Temporary Roof Repair Options': { groups: 'cards' },
    'Which Temporary Fix Fits Which Problem': { table: 'picker' },
    'Mistakes That Make a Leak Worse': { list: 'flags' },
  },
  'roof-insurance-claims-california': {
    'How to File a Roof Insurance Claim in California, Step by Step': { steps: 'timeline' },
    'The Adjuster Visit: What to Expect': { list: 'facts' },
    'Common Mistakes With Roof Insurance Claims': { list: 'flags' },
  },
  'wooden-roof-pros-and-cons': {
    'The Pros of a Wooden Roof': { groups: 'pros' },
    'The Cons of a Wooden Roof': { groups: 'cons' },
    'Wood vs. Shingle vs. Tile': { table: 'cards' },
    'Is a Wooden Roof Right for Your Home?': { checklist: 'tracker' },
    'Alternatives That Still Look Great': { groups: 'cards' },
  },
  'tile-roof-underlayment': {
    '7 Signs Your Tile Roof Underlayment May Need Replacement': { groups: 'timeline' },
    'Why Tile Roofs Can Leak Even When Tiles Look Fine': { list: 'layers' },
    'Can You Replace Underlayment Without Replacing the Tiles?': { steps: 'timeline' },
    'Which Underlayment Is Right for a Tile Roof?': { table: 'cards' },
    'What Happens During Tile Roof Underlayment Replacement?': { groups: 'timeline' },
    'What Affects Replacement Costs?': { list: 'facts' },
    'Preparing Your Tile Roof for Southern California’s Rainy Season': { checklist: 'tracker' },
  },
};

export const visualFor = (slug, heading) => POST_VISUALS[slug]?.[heading] || null;
