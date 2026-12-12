/* Residential hub hero (owner, December 11 2026: "a premium animation", rebuilt from QhHomeStreet): a cinematic dusk street of three homes,
   one per roof type (architectural shingles on a gable, clay tile on a hip, a white flat roof behind a coped parapet), with hills, palms,
   a moon, drifting clouds, warm window light and street lamps. On a 15 s loop the evaluation drone flies in, tilting as it moves, and stops
   over each home: its beam opens, a gold scan grid and scan line sweep the roof, the roof's outline draws itself in gold and a glass callout
   card with the roof type pops above it; once all three are done the outlines glow together and the drone flies off. The layers lean toward
   the mouse (HomeStreetMotion) and everything pauses off screen. Hovering one of the roof-type links under the scene lights up that home.
   Reduced motion shows the finished frame, still. Decorative: the roof types are the links below. Styles in HomeStreetPro.css. */
import SiteLink from '@/components/ui/SiteLink';
import HomeStreetMotion from './HomeStreetMotion';
import './HomeStreetPro.css';

const HOMES = [
  { key: 'shingle', cx: 106, peak: 128, roof: 'M22 192L106 128L190 192Z', edge: 'M22 192L106 128L190 192', box: [22, 128, 168, 64] },
  { key: 'tile', cx: 285, peak: 138, roof: 'M202 184L236 138H334L368 184Z', edge: 'M202 184L236 138H334L368 184', box: [202, 138, 166, 46] },
  { key: 'flat', cx: 465, peak: 150, roof: 'M388 150H542V171H388Z', edge: 'M388 171V162H542V171', box: [388, 150, 154, 21] },
];

const STARS = [[34, 30], [96, 18], [150, 48], [214, 24], [262, 56], [330, 16], [384, 44], [420, 22], [514, 30], [548, 64], [70, 66], [300, 74]];
const CITY = [[18, 252], [40, 248], [58, 254], [132, 244], [150, 249], [176, 246], [248, 240], [266, 244], [300, 236], [346, 241], [372, 238], [430, 232], [452, 236], [498, 238], [530, 234], [548, 240]];

function Palm({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0C2 -26 -2 -52 4 -78" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M4 -78c-10-6-22-6-30 2 9-3 19-3 30-2zM4 -78c8-9 20-11 30-6-10 0-20 2-30 6zM4 -78c-4-11-14-17-24-17 8 4 15 9 24 17zM4 -78c4-12 14-17 25-15-9 3-17 8-25 15zM4 -78c-12 1-21 9-24 19 7-8 15-14 24-19zM4 -78c11 2 19 11 21 21-6-9-13-15-21-21z" fill="currentColor" />
    </g>
  );
}

export default function HomeStreetPro({ items = [], caption = 'Shingle, tile and flat roofs, one team', photoLabel = 'Drone photos taken' }) {
  const homes = HOMES.map((h) => ({ ...h, item: items.find((t) => t.href.includes(h.key)) })).filter((h) => h.item);
  const name = (t) => { const n = t.title.replace(/\s*Roofing$/i, '').replace(/^Techos de\s+/i, ''); return n.charAt(0).toUpperCase() + n.slice(1); };
  return (
    <HomeStreetMotion className="hsp">
      <svg className="hsp-svg" viewBox="0 0 560 360" aria-hidden="true">
        <defs>
          <clipPath id="hspFrame"><rect width="560" height="360" rx="18" /></clipPath>
          <linearGradient id="hspSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06162c" />
            <stop offset=".45" stopColor="#10305a" />
            <stop offset=".72" stopColor="#2b4677" />
            <stop offset=".86" stopColor="#7a5f74" />
            <stop offset="1" stopColor="#d89a63" />
          </linearGradient>
          <radialGradient id="hspMoonHalo">
            <stop offset="0" stopColor="#fff6dc" stopOpacity=".55" />
            <stop offset=".35" stopColor="#ffe7b0" stopOpacity=".16" />
            <stop offset="1" stopColor="#ffe7b0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hspHorizon" cx=".5" cy="1" r=".8">
            <stop offset="0" stopColor="#ffb86a" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffb86a" stopOpacity="0" />
          </radialGradient>
          <filter id="hspSoft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
          <filter id="hspGlowF" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
          <pattern id="hspShingle" width="34" height="11" patternUnits="userSpaceOnUse">
            <rect width="34" height="11" fill="#3f4650" />
            <rect width="17" height="10" fill="#4a525d" />
            <rect x="17" width="9" height="10" fill="#444b55" />
            <path d="M0 10.5H34" stroke="rgba(0,0,0,.6)" strokeWidth="1.4" />
            <path d="M8 0V10M25 5V10" stroke="rgba(0,0,0,.3)" strokeWidth="1" />
          </pattern>
          <linearGradient id="hspCap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a4027" />
            <stop offset=".45" stopColor="#d4794f" />
            <stop offset="1" stopColor="#73351f" />
          </linearGradient>
          <pattern id="hspTile" width="14" height="16" patternUnits="userSpaceOnUse">
            <rect width="14" height="16" fill="#7f3c24" />
            <rect x="2" y="-1" width="10" height="15" rx="5" fill="url(#hspCap)" />
            <path d="M0 15.2h14" stroke="rgba(50,16,6,.65)" strokeWidth="1.6" />
          </pattern>
          <pattern id="hspBrick" width="12" height="7" patternUnits="userSpaceOnUse">
            <rect width="12" height="7" fill="#6f4336" />
            <path d="M0 6.5h12M6 0v3.5M0 3.5h12M3 3.5v3.5M9 3.5v3.5" stroke="#b9a896" strokeWidth=".9" />
          </pattern>
          <pattern id="hspGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M10 0H0V10" fill="none" stroke="#ffd36e" strokeWidth=".9" />
          </pattern>
          <linearGradient id="hspWallA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfc7b6" /><stop offset="1" stopColor="#9c9483" /></linearGradient>
          <linearGradient id="hspWallB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2d6bf" /><stop offset="1" stopColor="#b1a283" /></linearGradient>
          <linearGradient id="hspWallC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8dde3" /><stop offset="1" stopColor="#99a2ad" /></linearGradient>
          <linearGradient id="hspWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0bd" /><stop offset="1" stopColor="#f1a93a" /></linearGradient>
          <linearGradient id="hspGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9cc4e6" /><stop offset="1" stopColor="#24466b" /></linearGradient>
          <radialGradient id="hspSpill" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ffc766" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffc766" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hspBeamG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hspBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe29a" stopOpacity="0" />
            <stop offset=".7" stopColor="#ffe29a" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <radialGradient id="hspVignette" cx=".5" cy=".45" r=".75">
            <stop offset=".6" stopColor="#020a16" stopOpacity="0" />
            <stop offset="1" stopColor="#020a16" stopOpacity=".55" />
          </radialGradient>
          {HOMES.map((h) => <clipPath key={h.key} id={`hspClip-${h.key}`}><path d={h.roof} /></clipPath>)}
        </defs>

        <g clipPath="url(#hspFrame)">
          {/* Sky, stars, moon, clouds */}
          <g className="hsp-l hsp-l0">
            <rect x="-30" y="-20" width="620" height="300" fill="url(#hspSky)" />
            <ellipse cx="280" cy="268" rx="340" ry="70" fill="url(#hspHorizon)" />
            {STARS.map(([x, y], i) => <circle key={`${x}-${y}`} className="hsp-star" style={{ animationDelay: `${(i * 0.61) % 4}s` }} cx={x} cy={y} r={i % 3 ? 1.1 : 1.6} fill="#fff" />)}
            <circle className="hsp-halo" cx="474" cy="62" r="60" fill="url(#hspMoonHalo)" />
            <circle cx="474" cy="62" r="15" fill="#fff4d6" />
            <circle cx="469" cy="58" r="3" fill="#ead9b0" opacity=".6" />
            <circle cx="479" cy="67" r="2" fill="#ead9b0" opacity=".5" />
            <g className="hsp-cloud" filter="url(#hspSoft)" opacity=".5">
              <ellipse cx="150" cy="92" rx="70" ry="10" fill="#5d78a3" />
              <ellipse cx="420" cy="112" rx="90" ry="9" fill="#6c7fa3" />
            </g>
          </g>

          {/* Far hills with the city's lights, then palms */}
          <g className="hsp-l hsp-l1">
            <path d="M-30 250C70 214 150 222 240 230S400 204 590 222V280H-30Z" fill="#26467a" />
            {CITY.map(([x, y], i) => <circle key={x} className="hsp-city" style={{ animationDelay: `${(i * 0.37) % 3}s` }} cx={x} cy={y} r=".9" fill="#ffd98c" />)}
            <path d="M-30 262C60 236 120 240 180 248S300 230 360 242S480 228 590 244V280H-30Z" fill="#1a3459" />
          </g>
          <g className="hsp-l hsp-l2" style={{ color: '#0b1d38' }}>
            <Palm x={8} y={262} s={1.55} />
            <Palm x={198} y={262} s={1.75} />
            <Palm x={383} y={262} s={1.45} />
            <Palm x={548} y={262} s={1.65} />
          </g>

          {/* The street */}
          <g className="hsp-l hsp-l3">
            <rect x="-30" y="258" width="620" height="16" fill="#1b3a34" />
            <rect x="-30" y="272" width="620" height="10" fill="#6d6c69" />
            <rect x="-30" y="281" width="620" height="2" fill="#4c4b49" />
            <rect x="-30" y="283" width="620" height="90" fill="#0c1a2c" />
            <path d="M-30 324h620" stroke="#c9b45c" strokeWidth="1.6" strokeDasharray="18 16" opacity=".7" />
            {[106, 285, 465].map((x) => <ellipse key={x} cx={x} cy="279" rx="66" ry="7" fill="url(#hspSpill)" />)}
            <ellipse cx="196" cy="300" rx="26" ry="5" fill="#ffc766" opacity=".18" filter="url(#hspGlowF)" />
            <ellipse cx="376" cy="300" rx="26" ry="5" fill="#ffc766" opacity=".18" filter="url(#hspGlowF)" />
          </g>

          {/* The homes */}
          <g className="hsp-l hsp-l4">
            <g className="hsp-home hsp-home-shingle">
              <ellipse cx="106" cy="272" rx="92" ry="5" fill="rgba(0,0,0,.35)" />
              <rect x="36" y="190" width="140" height="80" fill="url(#hspWallA)" />
              <rect x="36" y="190" width="140" height="5" fill="rgba(0,0,0,.22)" />
              <rect x="146" y="132" width="16" height="42" fill="url(#hspBrick)" />
              <rect x="143" y="128" width="22" height="5" rx="1" fill="#8f887b" />
              <path d="M22 192L106 128L190 192Z" fill="url(#hspShingle)" />
              <path d="M106 128L190 192H106Z" fill="rgba(0,0,0,.16)" />
              <path d="M98 134l8-6 8 6" fill="none" stroke="#2c3138" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18 194h176" stroke="#9aa2ab" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 196v74" stroke="#9aa2ab" strokeWidth="3" />
              <rect x="50" y="208" width="40" height="34" rx="2" fill="#e8e2d6" />
              <rect className="hsp-win" x="53" y="211" width="34" height="28" fill="url(#hspWin)" />
              <path d="M70 211v28M53 225h34" stroke="#e8e2d6" strokeWidth="2" />
              <rect x="124" y="208" width="40" height="34" rx="2" fill="#e8e2d6" />
              <rect x="127" y="211" width="34" height="28" fill="url(#hspGlass)" />
              <path d="M144 211v28M127 225h34" stroke="#e8e2d6" strokeWidth="2" />
              <rect x="94" y="218" width="26" height="52" rx="2" fill="#3f3125" stroke="#e8e2d6" strokeWidth="2" />
              <circle cx="115" cy="246" r="1.6" fill="#d6c08a" />
              <circle cx="125" cy="222" r="2.4" fill="#ffd987" />
              <circle cx="125" cy="222" r="9" fill="url(#hspSpill)" />
            </g>

            <g className="hsp-home hsp-home-tile">
              <ellipse cx="285" cy="272" rx="94" ry="5" fill="rgba(0,0,0,.35)" />
              <rect x="214" y="182" width="142" height="88" fill="url(#hspWallB)" />
              <rect x="214" y="182" width="142" height="5" fill="rgba(0,0,0,.2)" />
              <path d="M202 184L236 138H334L368 184Z" fill="url(#hspTile)" />
              <path d="M334 138L368 184H334Z" fill="rgba(0,0,0,.14)" />
              <path d="M234 138h102" stroke="#5f2d1a" strokeWidth="5" strokeLinecap="round" />
              <path d="M202 184h166" stroke="rgba(50,16,6,.55)" strokeWidth="2" />
              {[232, 318].map((x) => (
                <g key={x}>
                  <path d={`M${x - 3} 246v-26a13 13 0 0 1 26 0v26z`} fill="#f2e9d8" />
                  <path className="hsp-win" d={`M${x} 244v-24a10 10 0 0 1 20 0v24z`} fill="url(#hspWin)" />
                  <path d={`M${x + 10} 210v34`} stroke="#f2e9d8" strokeWidth="1.6" />
                </g>
              ))}
              <path d="M270 270v-36a15 15 0 0 1 30 0v36z" fill="#4f3322" stroke="#f2e9d8" strokeWidth="2" />
              <circle cx="294" cy="250" r="1.6" fill="#d6c08a" />
              <circle cx="262" cy="232" r="2.4" fill="#ffd987" />
              <circle cx="262" cy="232" r="9" fill="url(#hspSpill)" />
            </g>

            <g className="hsp-home hsp-home-flat">
              <ellipse cx="468" cy="272" rx="94" ry="5" fill="rgba(0,0,0,.35)" />
              <rect x="392" y="170" width="146" height="100" fill="url(#hspWallC)" />
              <rect x="486" y="200" width="60" height="70" fill="#7a5c3e" />
              {[206, 214, 222, 230, 238, 246, 254, 262].map((y) => <path key={y} d={`M486 ${y}h60`} stroke="rgba(0,0,0,.2)" />)}
              <rect x="388" y="162" width="154" height="9" rx="2" fill="#8f887b" stroke="rgba(0,0,0,.3)" />
              <rect x="392" y="158" width="146" height="5" rx="1" fill="#e9eef3" />
              <rect x="482" y="193" width="68" height="8" rx="2" fill="#8f887b" stroke="rgba(0,0,0,.3)" />
              <rect x="404" y="186" width="70" height="56" rx="2" fill="#4c535c" />
              <rect className="hsp-win" x="407" y="189" width="64" height="50" fill="url(#hspWin)" />
              <path d="M439 189v50M407 214h64" stroke="#4c535c" strokeWidth="2" />
              <rect x="500" y="216" width="28" height="54" fill="url(#hspGlass)" stroke="#4c535c" strokeWidth="2" />
              <rect x="430" y="150" width="22" height="9" rx="1" fill="#7c858f" />
              <path d="M433 153h16M433 156h16" stroke="#5b636c" strokeWidth="1" />
            </g>

            {/* A tree and two street lamps */}
            <g>
              <path d="M378 272V252" stroke="#4a3122" strokeWidth="4" />
              <circle cx="378" cy="242" r="14" fill="#1f4a32" />
              <circle cx="373" cy="237" r="7" fill="#2f6a45" />
            </g>
            {[196, 560 - 8].map((x) => (
              <g key={x}>
                <path d={`M${x} 280V214`} stroke="#2a3340" strokeWidth="3" />
                <path d={`M${x - 7} 214h14l-3-6h-8z`} fill="#2a3340" />
                <circle className="hsp-lamp" cx={x} cy="217" r="14" fill="url(#hspSpill)" />
                <circle cx={x} cy="216" r="2.6" fill="#fff1c4" />
                <path d={`M${x - 4} 218L${x - 26} 280H${x + 26}L${x + 4} 218Z`} fill="#ffd27a" opacity=".07" />
              </g>
            ))}
          </g>

          {/* Scan, outline and callout for each home */}
          {homes.map((h, i) => {
            const [bx, by, bw, bh] = h.box;
            return (
              <g key={h.key} className={`hsp-l hsp-l4 hsp-mark hsp-mark${i + 1} hsp-mark-${h.key}`}>
                <g className="hsp-scan" clipPath={`url(#hspClip-${h.key})`}>
                  <rect x={bx} y={by} width={bw} height={bh} fill="rgba(255,205,100,.22)" />
                  <rect x={bx} y={by} width={bw} height={bh} fill="url(#hspGrid)" opacity=".85" />
                  <rect className="hsp-bar" style={{ '--h': `${bh}px` }} x={bx} y={by - 10} width={bw} height="12" fill="url(#hspBar)" />
                </g>
                <path className="hsp-hi" d={h.edge} fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" filter="url(#hspGlowF)" />
                <path className="hsp-edge" d={h.edge} pathLength="1" fill="none" stroke="#f3bf4e" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
                <g className="hsp-card">
                  <path d={`M${h.cx} 118V${h.peak - 4}`} stroke="rgba(243,191,78,.8)" strokeWidth="1.2" strokeDasharray="2 3" />
                  <circle cx={h.cx} cy={h.peak - 2} r="2.6" fill="#f3bf4e" />
                  <rect x={h.cx - 68} y="80" width="136" height="38" rx="10" fill="rgba(6,20,40,.86)" stroke="rgba(255,255,255,.18)" />
                  <rect x={h.cx - 68} y="80" width="3" height="38" rx="1.5" fill="#f3bf4e" />
                  <circle cx={h.cx - 48} cy="99" r="9" fill="#f3bf4e" />
                  <path d={`M${h.cx - 52.5} 99l3 3.2 5.6-6.4`} stroke="#0b1b2e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <text x={h.cx - 34} y="96" fill="#fff" style={{ font: '700 11.5px var(--font-text), sans-serif' }}>{name(h.item)}</text>
                  <text x={h.cx - 34} y="109" fill="rgba(255,226,160,.85)" style={{ font: '500 8.5px var(--font-text), sans-serif', letterSpacing: '.04em' }}>{photoLabel}</text>
                </g>
              </g>
            );
          })}

          {/* The drone */}
          <g className="hsp-l hsp-l5">
            <g className="hsp-drone">
              <g className="hsp-bob">
                <path className="hsp-beam" d="M-5 20L-48 104H48L5 20Z" fill="url(#hspBeamG)" />
                <g className="hsp-tilt">
                  <ellipse cx="0" cy="10" rx="34" ry="10" fill="rgba(160,200,255,.06)" />
                  <path d="M-30 4L30 9M-30 9L30 4" stroke="#9aa6b3" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="-16" y="2" width="32" height="12" rx="5" fill="#d9e4ef" stroke="#7d8894" />
                  <rect x="-10" y="4" width="20" height="3" rx="1.5" fill="#9fb3c8" />
                  <rect x="-6" y="14" width="12" height="6" rx="2" fill="#3f474f" />
                  <circle cx="0" cy="20" r="4" fill="#141920" stroke="#7d8894" />
                  <circle cx="0" cy="20" r="1.6" fill="#7cc4ff" />
                  <circle className="hsp-nav" cx="-14" cy="8" r="1.7" fill="#ff5a5a" />
                  <circle className="hsp-nav hsp-nav2" cx="14" cy="8" r="1.7" fill="#5aff7a" />
                  <ellipse className="hsp-prop" cx="-30" cy="4" rx="12" ry="2.4" fill="#b7cbe0" opacity=".85" />
                  <ellipse className="hsp-prop" cx="30" cy="4" rx="12" ry="2.4" fill="#b7cbe0" opacity=".85" />
                </g>
              </g>
            </g>
          </g>

          <rect width="560" height="360" fill="url(#hspVignette)" pointerEvents="none" />
        </g>
        <rect x=".5" y=".5" width="559" height="359" rx="17.5" fill="none" stroke="rgba(255,255,255,.14)" />
      </svg>
      {caption && <p className="qh-rr-time">{caption}</p>}
      {homes.length > 0 && (
        <ul className="qh-leak-links hsp-links">
          {homes.map((h) => (
            <li key={h.item.href} data-k={h.key}>
              <SiteLink href={h.item.href}>{h.item.title}</SiteLink>
            </li>
          ))}
        </ul>
      )}
    </HomeStreetMotion>
  );
}
