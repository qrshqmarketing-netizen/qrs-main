/* Roof Repair hub hero, premium version (owner, December 11 2026; rebuilt from QhLeakTrace, same story, caption and links): a house cut
   away on a rainy night, with lightning now and then. The roof (shingles over the deck), the attic with its trusses and insulation, the
   ceiling and the lit room below (a window with the rain outside, a floor lamp, a bucket). On a 15 s loop water gets in at the chimney's
   step flashing, runs down under the deck and drips through the ceiling, where a stain spreads and drops fall into the bucket; then a gold
   trace runs from the stain back up to where the water gets in, each stop labelled; the flashing is repaired, a "fixed at the source" card
   appears, the drips stop and the stain dries, while it keeps raining outside. Layers lean toward the mouse and it pauses off screen
   (HomeStreetMotion); reduced motion shows the finished frame. Decorative: the repair pages are the links below. */
import SiteLink from '@/components/ui/SiteLink';
import HomeStreetMotion from '../HomeStreetMotion';
import './PremiumScene.css';
import './LeakTracePro.css';

function Tag({ x, y, text, className, dot }) {
  const w = text.length * 6.1 + 24;
  return (
    <g className={`pz-tag ${className}`}>
      {dot && <path d={`M${dot[0]} ${dot[1]}L${dot[2]} ${dot[3]}`} stroke="rgba(243,191,78,.85)" strokeWidth="1.2" strokeDasharray="2 3" />}
      <rect x={x} y={y} width={w} height="22" rx="11" fill="rgba(6,20,40,.88)" stroke="rgba(255,255,255,.18)" />
      <circle cx={x + 11} cy={y + 11} r="3" fill="#f3bf4e" />
      <text x={x + 19} y={y + 15} fill="#fff" style={{ font: '600 10.5px var(--font-text), sans-serif' }}>{text}</text>
    </g>
  );
}

export default function LeakTracePro({
  links = [],
  caption = 'We start upslope of the stain and fix the leak at its source.',
  tags = ['Where the water gets in', 'Water runs downhill before it drips', 'Where the stain shows'],
  fixed = 'Fixed at the source',
}) {
  return (
    <HomeStreetMotion className="pz pzr">
      <svg className="pz-svg" viewBox="0 0 560 360" aria-hidden="true">
        <defs>
          <clipPath id="pzrFrame"><rect width="560" height="360" rx="18" /></clipPath>
          <clipPath id="pzrWin"><rect x="92" y="234" width="66" height="44" /></clipPath>
          <linearGradient id="pzrSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#040c1a" />
            <stop offset=".6" stopColor="#0d2240" />
            <stop offset="1" stopColor="#1b365c" />
          </linearGradient>
          <pattern id="pzrRain" width="40" height="60" patternUnits="userSpaceOnUse">
            <path d="M6 0l-6 18M26 22l-6 18M36 40l-6 18M16 46l-4 12" stroke="rgba(170,205,240,.45)" strokeWidth="1.1" strokeLinecap="round" />
          </pattern>
          <pattern id="pzrShingle" width="22" height="6" patternUnits="userSpaceOnUse">
            <rect width="22" height="6" fill="#3e454f" />
            <rect width="11" height="5.4" fill="#4a525c" />
            <path d="M0 5.8H22" stroke="rgba(0,0,0,.5)" />
          </pattern>
          <pattern id="pzrBrick" width="12" height="7" patternUnits="userSpaceOnUse">
            <rect width="12" height="7" fill="#6f4336" />
            <path d="M0 6.5h12M6 0v3.5M0 3.5h12M3 3.5v3.5M9 3.5v3.5" stroke="#b9a896" strokeWidth=".9" />
          </pattern>
          <linearGradient id="pzrDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b0814f" /><stop offset="1" stopColor="#8a5f36" /></linearGradient>
          <linearGradient id="pzrAttic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2230" /><stop offset="1" stopColor="#2c3443" /></linearGradient>
          <linearGradient id="pzrRoom" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9c7a6" /><stop offset=".45" stopColor="#efdfc2" /><stop offset="1" stopColor="#c8b594" /></linearGradient>
          <radialGradient id="pzrLamp"><stop offset="0" stopColor="#ffd27a" stopOpacity=".7" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
          <radialGradient id="pzrStain"><stop offset="0" stopColor="#7a5a35" stopOpacity=".75" /><stop offset=".7" stopColor="#8a6a40" stopOpacity=".45" /><stop offset="1" stopColor="#8a6a40" stopOpacity="0" /></radialGradient>
          <radialGradient id="pzrVignette" cx=".5" cy=".45" r=".75"><stop offset=".6" stopColor="#020a16" stopOpacity="0" /><stop offset="1" stopColor="#020a16" stopOpacity=".55" /></radialGradient>
          <filter id="pzrBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id="pzrSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="8" /></filter>
        </defs>

        <g clipPath="url(#pzrFrame)">
          {/* Storm sky, clouds, lightning, rain */}
          <g className="pz-l0">
            <rect x="-30" y="-20" width="620" height="400" fill="url(#pzrSky)" />
            <g className="pzr-clouds" filter="url(#pzrSoft)" opacity=".8">
              <ellipse cx="120" cy="40" rx="130" ry="26" fill="#22344f" />
              <ellipse cx="420" cy="30" rx="160" ry="30" fill="#1d2e47" />
              <ellipse cx="300" cy="70" rx="110" ry="18" fill="#26395a" />
            </g>
            <g className="pzr-flash">
              <rect x="-30" y="-20" width="620" height="400" fill="#bcd6ff" opacity=".22" />
              <path d="M470 0l-14 34 12 2-20 40 6 2-16 34" fill="none" stroke="#eaf3ff" strokeWidth="2.2" strokeLinejoin="round" filter="url(#pzrBlur)" />
              <path d="M470 0l-14 34 12 2-20 40 6 2-16 34" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
            </g>
          </g>
          <g className="pz-l1">
            <rect className="pzr-rain" x="-60" y="-80" width="700" height="460" fill="url(#pzrRain)" />
          </g>
          <g className="pz-l3">
            <rect x="-30" y="300" width="620" height="80" fill="#0b1626" />
            <rect x="-30" y="300" width="620" height="3" fill="#2c3a4c" />
            <ellipse cx="280" cy="306" rx="230" ry="7" fill="rgba(0,0,0,.45)" />
            <ellipse className="pzr-puddle" cx="120" cy="320" rx="40" ry="4" fill="rgba(140,180,230,.18)" />
            <ellipse className="pzr-puddle" cx="430" cy="330" rx="54" ry="5" fill="rgba(140,180,230,.15)" />
          </g>

          {/* The house, cut away */}
          <g className="pz-l4">
            <rect x="350" y="120" width="38" height="44" fill="url(#pzrBrick)" opacity=".55" />
            {/* attic, trusses, insulation */}
            <path d="M62 195L280 86L498 195V212H62Z" fill="url(#pzrAttic)" />
            <path d="M152 150H408M280 86V212M280 150L200 212M280 150L360 212" stroke="#7b5a3a" strokeWidth="4" strokeLinecap="round" />
            <path d="M62 212V200c10-6 20 6 30 0s20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 20 6 30 0 16 4 16 0V212Z" fill="#d9b06a" />
            <ellipse className="pzr-wet" cx="440" cy="205" rx="22" ry="5" fill="#6d5a3c" />
            {/* the roof: shingles over the deck */}
            <path d="M34 193L280 70L526 193V199L280 76L34 199Z" fill="url(#pzrShingle)" />
            <path d="M34 199L280 76L526 199V209L280 86L34 209Z" fill="url(#pzrDeck)" />
            <path d="M34 199L280 76L526 199" fill="none" stroke="rgba(0,0,0,.35)" />
            <path d="M28 196L280 70L532 196" fill="none" stroke="#2b3139" strokeWidth="3" strokeLinejoin="round" />
            <path d="M272 74l8-5 8 5" fill="none" stroke="#2b3139" strokeWidth="5" strokeLinecap="round" />
            {/* the chimney coming up through the roof, and its step flashing in gold */}
            <path d="M350 40H388V125L350 106Z" fill="url(#pzrBrick)" stroke="rgba(0,0,0,.4)" />
            <rect x="345" y="34" width="48" height="8" rx="1" fill="#bdb6a8" stroke="rgba(0,0,0,.3)" />
            <rect x="358" y="24" width="9" height="11" fill="#4b423b" />
            <rect x="372" y="24" width="9" height="11" fill="#4b423b" />
            <path className="pzr-flashing" d="M350 92V106L388 125V112" fill="none" stroke="#f3bf4e" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
            <path className="pzr-sheen" d="M350 92V106L388 125V112" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" pathLength="1" strokeDasharray=".18 1" />
            {/* walls, ceiling and the room */}
            <rect x="52" y="195" width="10" height="105" fill="#c9c1b3" />
            <rect x="498" y="195" width="10" height="105" fill="#c9c1b3" />
            <rect x="62" y="212" width="436" height="5" fill="#eae4d9" />
            <rect x="62" y="217" width="436" height="77" fill="url(#pzrRoom)" />
            <rect x="62" y="292" width="436" height="8" fill="#7a5638" />
            <circle cx="214" cy="240" r="62" fill="url(#pzrLamp)" />
            <path d="M214 242V292M204 292h20" stroke="#3a3530" strokeWidth="2.5" />
            <path d="M200 242h28l-6-14h-16z" fill="#f5e6c4" stroke="#b9a37a" />
            {/* window with the rain outside */}
            <rect x="88" y="230" width="74" height="52" fill="#f2ebdf" />
            <rect x="92" y="234" width="66" height="44" fill="#0d2240" />
            <g clipPath="url(#pzrWin)">
              <rect className="pzr-rain" x="60" y="200" width="140" height="120" fill="url(#pzrRain)" />
              <rect className="pzr-winflash" x="92" y="234" width="66" height="44" fill="#cfe2ff" opacity="0" />
            </g>
            <path d="M125 234v44M92 256h66" stroke="#f2ebdf" strokeWidth="2.5" />
            {/* bucket */}
            <path d="M424 278h32l-4 16h-24z" fill="#7d8894" stroke="#4f5862" />
            <ellipse cx="440" cy="278" rx="16" ry="3.5" fill="#5f6a76" />
            <ellipse className="pzr-water" cx="440" cy="279" rx="12" ry="2.2" fill="#7cc4ff" />
          </g>

          {/* The leak, the stain and the trace */}
          <g className="pz-l4">
            <g className="pzr-leak">
              <path className="pzr-path" d="M350 106L354 123L440 166V200" pathLength="1" fill="none" stroke="#7cc4ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle className="pzr-drip" cx="440" cy="222" r="3.4" fill="#7cc4ff" />
              <circle className="pzr-drip pzr-drip2" cx="440" cy="222" r="3" fill="#7cc4ff" />
            </g>
            <ellipse className="pzr-stain" cx="440" cy="219" rx="34" ry="7" fill="url(#pzrStain)" />
            <path className="pzr-trace" d="M440 219V166L354 123L350 104" pathLength="1" fill="none" stroke="#f3bf4e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" />
            <circle className="pzr-src" cx="350" cy="102" r="13" fill="none" stroke="#f3bf4e" strokeWidth="2.2" />
            <circle className="pzr-srcdot" cx="350" cy="102" r="4.5" fill="#f3bf4e" />
          </g>

          {/* Labels */}
          <g className="pz-l5">
            <Tag className="pzr-tag3" x={262} y={238} text={tags[2]} dot={[420, 249, 432, 222]} />
            <Tag className="pzr-tag2" x={92} y={160} text={tags[1]} dot={[310, 171, 380, 137]} />
            <Tag className="pzr-tag1" x={150} y={34} text={tags[0]} dot={[300, 45, 344, 104]} />
            <g transform={`translate(${Math.round(546 - (fixed.length * 6.6 + 48))} 62)`}><g className="pz-card pzr-card">
              <rect width={fixed.length * 6.6 + 48} height="32" rx="10" fill="rgba(6,20,40,.9)" stroke="rgba(255,255,255,.18)" />
              <rect width="3" height="32" rx="1.5" fill="#f3bf4e" />
              <circle cx="20" cy="16" r="8.5" fill="#f3bf4e" />
              <path d="M16 16l3 3.2 5.4-6.2" stroke="#0b1b2e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <text x="36" y="20" fill="#fff" style={{ font: '700 11.5px var(--font-text), sans-serif' }}>{fixed}</text>
            </g></g>
          </g>
          <rect width="560" height="360" fill="url(#pzrVignette)" pointerEvents="none" />
        </g>
        <rect x=".5" y=".5" width="559" height="359" rx="17.5" fill="none" stroke="rgba(255,255,255,.14)" />
      </svg>
      {caption && <p className="qh-leak-cap">{caption}</p>}
      {links.length > 0 && (
        <ul className="qh-leak-links">
          {links.map((l) => (
            <li key={l.href}>
              <SiteLink href={l.href}>{l.label}</SiteLink>
            </li>
          ))}
        </ul>
      )}
    </HomeStreetMotion>
  );
}
