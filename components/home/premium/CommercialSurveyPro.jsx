/* Commercial hub hero, premium version (owner, December 11 2026; rebuilt from QhRoofSurvey, same props, card, rows and chips): a commercial
   building at dusk in front of a lit downtown skyline and palms, seen from above the corner (stucco front with a sign band, lit storefront
   bays and a canopy, a side wall with a roll-up door, the lot with stalls and a lamp) and its white flat roof inside a coped parapet, with
   two rooftop units on gold-flashed curbs, a skylight and a drain. On a 15 s loop the drone flies over the roof as a gold scan grid and
   sweep cross it, three findings are pinned in turn with glass labels (the drain, a unit curb, the parapet), the survey card's three lines
   tick off, the parapet outline draws itself in gold, and the loop starts again. Layers lean toward the mouse and it pauses off screen
   (HomeStreetMotion); reduced motion shows the finished frame. Decorative: the building types are the links below. */
import SiteLink from '@/components/ui/SiteLink';
import HomeStreetMotion from '../HomeStreetMotion';
import Drone from './Drone';
import './PremiumScene.css';
import './CommercialSurveyPro.css';

const P = (u, v) => [70 + 330 * u + 90 * v, 196 - 60 * v];
const pt = (u, v) => P(u, v).join(' ');
const quad = (u0, v0, u1, v1) => `M${pt(u0, v0)}L${pt(u1, v0)}L${pt(u1, v1)}L${pt(u0, v1)}Z`;

// an isometric box on the roof: top, front and side faces
function Box({ u, v, w, d, h, top = '#cfd6dd', front = '#9aa3ad', side = '#7d8792', children }) {
  const a = P(u, v), b = P(u + w, v), c = P(u + w, v + d), e = P(u, v + d);
  const up = ([x, y]) => `${x} ${y - h}`;
  return (
    <g>
      <path d={`M${a.join(' ')}L${b.join(' ')}L${up(b)}L${up(a)}Z`} fill={front} />
      <path d={`M${b.join(' ')}L${c.join(' ')}L${up(c)}L${up(b)}Z`} fill={side} />
      <path d={`M${up(a)}L${up(b)}L${up(c)}L${up(e)}Z`} fill={top} />
      <path d={`M${a.join(' ')}L${b.join(' ')}L${c.join(' ')}`} fill="none" stroke="#f3bf4e" strokeWidth="1.6" />
      {children}
    </g>
  );
}

const TOWERS = [[0, 164, 34], [30, 140, 26], [52, 176, 30], [78, 120, 22], [96, 150, 34], [126, 104, 26], [148, 158, 30], [176, 132, 24], [196, 168, 36], [228, 112, 22], [246, 146, 30], [272, 172, 28], [296, 126, 26], [318, 160, 34], [348, 98, 24], [368, 150, 30], [394, 176, 36], [426, 132, 26], [448, 162, 30], [474, 118, 24], [494, 150, 32], [522, 170, 40]];

export default function CommercialSurveyPro({
  chips = [],
  card = { title: 'Roofer-led roof survey', text: 'Photos, a written scope and price before any work.' },
  rows = ['Photos of every finding', 'A written scope', 'The price, before any work'],
  findings = ['Roof drain', 'Unit curb flashing', 'Parapet wall'],
}) {
  const pins = [P(0.3, 0.36), P(0.6, 0.24), P(0.97, 0.78)];
  const cardW = Math.round(Math.max(192, card.title.length * 6.5 + 30, ...rows.map((r) => r.length * 5.9 + 52)));
  return (
    <HomeStreetMotion className="pz pzc">
      <svg className="pz-svg" viewBox="0 0 560 360" aria-hidden="true">
        <defs>
          <clipPath id="pzcFrame"><rect width="560" height="360" rx="18" /></clipPath>
          <clipPath id="pzcRoof"><path d={quad(0, 0, 1, 1)} /></clipPath>
          <linearGradient id="pzcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06162c" />
            <stop offset=".45" stopColor="#10305a" />
            <stop offset=".72" stopColor="#2b4677" />
            <stop offset=".88" stopColor="#7a5f74" />
            <stop offset="1" stopColor="#d89a63" />
          </linearGradient>
          <radialGradient id="pzcHorizon" cx=".5" cy="1" r=".8"><stop offset="0" stopColor="#ffb86a" stopOpacity=".5" /><stop offset="1" stopColor="#ffb86a" stopOpacity="0" /></radialGradient>
          <linearGradient id="pzcFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9d1c2" /><stop offset="1" stopColor="#a49c8c" /></linearGradient>
          <linearGradient id="pzcSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a69e8f" /><stop offset="1" stopColor="#7c7568" /></linearGradient>
          <linearGradient id="pzcCap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1f4f6" /><stop offset="1" stopColor="#c3cbd3" /></linearGradient>
          <linearGradient id="pzcShop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0bd" /><stop offset="1" stopColor="#e9a43b" /></linearGradient>
          <linearGradient id="pzcSign" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#173a66" /><stop offset=".5" stopColor="#2b5a92" /><stop offset="1" stopColor="#173a66" /></linearGradient>
          <linearGradient id="pzcBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd27a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></linearGradient>
          <linearGradient id="pzcSweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe29a" stopOpacity="0" /><stop offset=".75" stopColor="#ffe29a" stopOpacity=".85" /><stop offset="1" stopColor="#fff" /></linearGradient>
          <pattern id="pzcGrid" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="skewX(-56)"><path d="M12 0H0V12" fill="none" stroke="#ffd36e" strokeWidth=".9" /></pattern>
          <radialGradient id="pzcGlow"><stop offset="0" stopColor="#ffc766" stopOpacity=".55" /><stop offset="1" stopColor="#ffc766" stopOpacity="0" /></radialGradient>
          <radialGradient id="pzcVignette" cx=".5" cy=".45" r=".75"><stop offset=".6" stopColor="#020a16" stopOpacity="0" /><stop offset="1" stopColor="#020a16" stopOpacity=".55" /></radialGradient>
          <filter id="pzcBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>

        <g clipPath="url(#pzcFrame)">
          <g className="pz-l0">
            <rect x="-30" y="-20" width="620" height="300" fill="url(#pzcSky)" />
            <ellipse cx="280" cy="250" rx="340" ry="70" fill="url(#pzcHorizon)" />
            {[[30, 26], [92, 14], [188, 34], [262, 18], [338, 40], [404, 20], [470, 36], [528, 16], [140, 60]].map(([x, y], i) => (
              <circle key={x} className="pz-twinkle" style={{ animationDelay: `${(i * 0.6) % 4}s` }} cx={x} cy={y} r={i % 3 ? 1.1 : 1.5} fill="#fff" />
            ))}
          </g>
          {/* Downtown skyline with lit windows and two aviation lights */}
          <g className="pz-l1">
            {TOWERS.map(([x, y, w], i) => (
              <g key={x}>
                <rect x={x} y={y} width={w} height={300 - y} fill={i % 2 ? '#1b335a' : '#213d68'} />
                {Array.from({ length: Math.floor((236 - y) / 14) }, (_, r) => (
                  <rect key={r} className={r % 4 === i % 4 ? 'pz-twinkle' : undefined} style={{ animationDelay: `${(i + r) % 4}s` }} x={x + 5} y={y + 8 + r * 14} width={w - 10} height="3" fill="#ffd98c" opacity={(i + r) % 3 ? 0.18 : 0.42} />
                ))}
              </g>
            ))}
            <circle className="pzc-avi" cx="137" cy="102" r="1.8" fill="#ff5a4a" />
            <circle className="pzc-avi pzc-avi2" cx="358" cy="96" r="1.8" fill="#ff5a4a" />
          </g>

          {/* The lot */}
          <g className="pz-l3">
            <rect x="-30" y="282" width="620" height="90" fill="#0f1b2c" />
            <rect x="-30" y="280" width="620" height="5" fill="#5f5e5b" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${40 + i * 62} 300l-22 50`} stroke="rgba(255,255,255,.35)" strokeWidth="2" />)}
            <ellipse cx="236" cy="296" rx="150" ry="9" fill="url(#pzcGlow)" />
            <path d="M28 340V250" stroke="#2a3340" strokeWidth="3" />
            <path d="M22 250h16l-3-6h-10z" fill="#2a3340" />
            <circle cx="30" cy="253" r="18" fill="url(#pzcGlow)" />
            <circle cx="30" cy="252" r="2.6" fill="#fff1c4" />
            <path d="M26 254L4 340H56L34 254Z" fill="#ffd27a" opacity=".07" />
          </g>

          {/* The building */}
          <g className="pz-l4">
            <ellipse cx="290" cy="292" rx="230" ry="8" fill="rgba(0,0,0,.4)" />
            <path d={`M400 196L490 136V236L400 296Z`} fill="url(#pzcSide)" />
            <path d="M424 268V214L466 186V240Z" fill="#5d5a54" />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M424 ${222 + i * 8}L466 ${194 + i * 8}`} stroke="rgba(0,0,0,.25)" />)}
            <rect x="70" y="196" width="330" height="100" fill="url(#pzcFront)" />
            <rect x="66" y="190" width="338" height="9" rx="1.5" fill="#bdb6a8" stroke="rgba(0,0,0,.25)" />
            <rect x="84" y="204" width="302" height="20" rx="2" fill="url(#pzcSign)" />
            <rect className="pzc-sign" x="150" y="209" width="170" height="10" rx="5" fill="#ffe7a6" opacity=".55" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={86 + i * 76} y="234" width="66" height="56" fill="#3c434c" />
                <rect x={89 + i * 76} y="237" width="60" height="53" fill="url(#pzcShop)" opacity={i === 1 ? 1 : 0.9} />
                <path d={`M${119 + i * 76} 237v53M${89 + i * 76} 258h60`} stroke="#3c434c" strokeWidth="2" />
              </g>
            ))}
            <path d="M156 230h84l8 8H148z" fill="#173a66" />
            <ellipse cx="236" cy="300" rx="70" ry="6" fill="url(#pzcGlow)" />

            {/* The roof */}
            <path d={quad(0, 0, 1, 1)} fill="url(#pzcCap)" />
            {[0.14, 0.28, 0.42, 0.56, 0.7, 0.84].map((v) => <path key={v} d={`M${pt(0.01, v)}L${pt(0.99, v)}`} stroke="rgba(80,95,110,.22)" />)}
            <path d={`M${pt(0, 1)}L${pt(1, 1)}L${pt(1, 0)}`} fill="none" stroke="#bdb6a8" strokeWidth="5" strokeLinejoin="round" />
            <path d={`M${pt(0, 0)}L${pt(0, 1)}`} fill="none" stroke="#bdb6a8" strokeWidth="5" />
            <path d={`M${pt(0.03, 0.96)}L${pt(0.97, 0.96)}L${pt(0.97, 0.04)}`} fill="none" stroke="rgba(0,0,0,.12)" strokeWidth="3" />
            <ellipse cx={P(0.3, 0.36)[0]} cy={P(0.3, 0.36)[1]} rx="7" ry="3.2" fill="#3a4250" stroke="#8a949f" strokeWidth="1.5" />
            <Box u={0.52} v={0.3} w={0.12} d={0.26} h={18} />
            <Box u={0.72} v={0.5} w={0.11} d={0.24} h={16} top="#c8d0d8" />
            <Box u={0.18} v={0.62} w={0.09} d={0.2} h={6} top="#8fc0ea" front="#a7b0ba" side="#8b95a0" />
          </g>

          {/* The survey: grid, sweep, findings, outline */}
          <g className="pz-l4">
            <g className="pzc-scan" clipPath="url(#pzcRoof)">
              <path d={quad(0, 0, 1, 1)} fill="rgba(255,205,100,.12)" />
              <path d={quad(0, 0, 1, 1)} fill="url(#pzcGrid)" opacity=".7" />
              <path className="pzc-sweep" d={`M${pt(-0.08, 0)}L${pt(0, 0)}L${pt(0, 1)}L${pt(-0.08, 1)}Z`} fill="url(#pzcSweep)" />
            </g>
            <path className="pzc-edge" d={`M${pt(0, 0)}L${pt(1, 0)}L${pt(1, 1)}L${pt(0, 1)}Z`} pathLength="1" fill="none" stroke="#f3bf4e" strokeWidth="3" strokeLinejoin="round" />
            {pins.map(([x, y], i) => {
              const right = i < 2;
              const lx = right ? x + 18 : x - 18 - (findings[i]?.length || 8) * 6.2 - 22;
              return (
                <g key={i} className={`pz-pin pzc-pin pzc-pin${i + 1}`}>
                  <circle className="pzc-ring" cx={x} cy={y - 14} r="12" fill="none" stroke="#f3bf4e" strokeWidth="2" />
                  <path d={`M${x} ${y}c-7-9-11-13-11-19a11 11 0 0 1 22 0c0 6-4 10-11 19z`} fill="#f3bf4e" stroke="#0b1b2e" strokeWidth="1.5" />
                  <text x={x} y={y - 15} textAnchor="middle" fill="#0b1b2e" style={{ font: '800 11px var(--font-text), sans-serif' }}>{i + 1}</text>
                  {findings[i] && (
                    <g>
                      <rect x={lx} y={y - 34} width={(findings[i].length * 6.2) + 22} height="22" rx="11" fill="rgba(6,20,40,.86)" stroke="rgba(255,255,255,.18)" />
                      <text x={lx + 11} y={y - 19} fill="#fff" style={{ font: '600 10.5px var(--font-text), sans-serif' }}>{findings[i]}</text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          {/* The drone */}
          <g className="pz-l5">
            <g className="pzc-drone">
              <Drone tiltClass="pzc-tilt" beamClass="pzc-beam" beamId="pzcBeam" beamLength={96} />
            </g>
          </g>

          {/* The survey card */}
          <g className="pz-l5">
            <g transform={`translate(${548 - cardW} 238)`}><g className="pz-card pzc-card">
              <rect width={cardW} height="108" rx="12" fill="rgba(6,20,40,.9)" stroke="rgba(255,255,255,.18)" />
              <rect width={cardW} height="3" rx="1.5" fill="#f3bf4e" />
              <text x="14" y="24" fill="#f3bf4e" style={{ font: '700 11.5px var(--font-text), sans-serif' }}>{card.title}</text>
              {rows.map((r, i) => (
                <g key={r} className={`pzc-row pzc-row${i + 1}`}>
                  <circle cx="22" cy={46 + i * 22} r="8" fill="#f3bf4e" />
                  <path d={`M18 ${46 + i * 22}l3 3 5-6`} stroke="#0b1b2e" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="38" y={50 + i * 22} fill="#fff" style={{ font: '500 10.5px var(--font-text), sans-serif' }}>{r}</text>
                </g>
              ))}
            </g></g>
          </g>
          <rect width="560" height="360" fill="url(#pzcVignette)" pointerEvents="none" />
        </g>
        <rect x=".5" y=".5" width="559" height="359" rx="17.5" fill="none" stroke="rgba(255,255,255,.14)" />
      </svg>
      {card.text && <p className="qh-rr-time">{card.text}</p>}
      {chips.length > 0 && (
        <ul className="qh-leak-links">
          {chips.map((c) => (
            <li key={c.href}>
              <SiteLink href={c.href}>{c.label}</SiteLink>
            </li>
          ))}
        </ul>
      )}
    </HomeStreetMotion>
  );
}
