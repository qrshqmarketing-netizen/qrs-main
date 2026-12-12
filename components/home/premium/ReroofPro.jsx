/* Roof Replacement hub hero, premium version (owner, December 11 2026; rebuilt from QhReroof, same four steps, line and links): a home at
   golden hour (a low sun, warm hills and palms, lit windows) whose hip roof is rebuilt course by course on a 16 s loop: the worn shingles
   (faded, curled and missing tabs, moss) come off from the eave up into the bin at the curb, with tarps over the plants; the bare deck
   shows; new underlayment rolls out course by course and a gold drip edge draws along the eave; new architectural shingles go on from the
   eave up, the hip and ridge caps last, and a glint sweeps the finished roof as the tarps come off. A glass card tracks the four steps.
   Layers lean toward the mouse and it pauses off screen (HomeStreetMotion); reduced motion shows the finished roof. Decorative: the
   replacement pages are the links below. */
import SiteLink from '@/components/ui/SiteLink';
import HomeStreetMotion from '../HomeStreetMotion';
import './PremiumScene.css';
import './ReroofPro.css';

const STEPS = ['Old roof', 'Tear-off to the deck', 'Underlayment & flashings', 'New roof'];
const COURSES = 8;
const EAVE = 206;
const RIDGE = 104;
const CH = (EAVE - RIDGE) / COURSES;
const ROOF = `M60 ${EAVE}L180 ${RIDGE}H380L500 ${EAVE}Z`;

function Palm({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0C2 -26 -2 -52 4 -78" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M4 -78c-10-6-22-6-30 2 9-3 19-3 30-2zM4 -78c8-9 20-11 30-6-10 0-20 2-30 6zM4 -78c-4-11-14-17-24-17 8 4 15 9 24 17zM4 -78c4-12 14-17 25-15-9 3-17 8-25 15zM4 -78c-12 1-21 9-24 19 7-8 15-14 24-19zM4 -78c11 2 19 11 21 21-6-9-13-15-21-21z" fill="currentColor" />
    </g>
  );
}

export default function ReroofPro({ links = [], steps = STEPS, time = 'Most home roof replacements take 3 to 5 days.' }) {
  const bands = Array.from({ length: COURSES }, (_, i) => ({ i, y: EAVE - (i + 1) * CH }));
  const cardW = Math.round(Math.max(170, ...steps.map((s) => s.length * 6.2 + 46)));
  return (
    <HomeStreetMotion className="pz pzx">
      <svg className="pz-svg" viewBox="0 0 560 360" aria-hidden="true">
        <defs>
          <clipPath id="pzxFrame"><rect width="560" height="360" rx="18" /></clipPath>
          <clipPath id="pzxRoof"><path d={ROOF} /></clipPath>
          <linearGradient id="pzxSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#173661" />
            <stop offset=".4" stopColor="#3f5f93" />
            <stop offset=".72" stopColor="#c99a7e" />
            <stop offset="1" stopColor="#f3c27f" />
          </linearGradient>
          <radialGradient id="pzxSun"><stop offset="0" stopColor="#fff3cf" /><stop offset=".25" stopColor="#ffd88f" stopOpacity=".9" /><stop offset=".6" stopColor="#ffb866" stopOpacity=".25" /><stop offset="1" stopColor="#ffb866" stopOpacity="0" /></radialGradient>
          <pattern id="pzxOld" width="30" height={CH} patternUnits="userSpaceOnUse">
            <rect width="30" height={CH} fill="#6d6a63" />
            <rect width="15" height={CH - 1} fill="#7a766d" />
            <rect x="20" y="2" width="7" height={CH - 4} fill="#46423c" />
            <circle cx="9" cy={CH - 3} r="2.4" fill="#4f6b3a" opacity=".85" />
            <path d={`M0 ${CH - 0.5}H30`} stroke="rgba(0,0,0,.45)" />
          </pattern>
          <pattern id="pzxNew" width="26" height={CH} patternUnits="userSpaceOnUse">
            <rect width="26" height={CH} fill="#343a42" />
            <rect width="13" height={CH - 1} fill="#40474f" />
            <rect x="13" width="6" height={CH - 1} fill="#3a4048" />
            <path d={`M0 ${CH - 0.5}H26`} stroke="rgba(0,0,0,.6)" strokeWidth="1.2" />
          </pattern>
          <pattern id="pzxDeck" width="80" height="34" patternUnits="userSpaceOnUse">
            <rect width="80" height="34" fill="#c19563" />
            <path d="M0 33.5H80M79.5 0V34" stroke="#8c6438" />
            <path d="M6 8c20 3 40-2 66 2M4 20c24 2 46-3 70 1" stroke="rgba(120,80,40,.35)" fill="none" />
            <path d="M10 33v0M30 33v0M50 33v0M70 33v0" stroke="#6b4a29" strokeWidth="2" strokeLinecap="round" />
          </pattern>
          <pattern id="pzxUnder" width="60" height={CH} patternUnits="userSpaceOnUse">
            <rect width="60" height={CH} fill="#d7dce2" />
            <path d={`M0 ${CH - 0.5}H60`} stroke="#9aa4ae" />
            <path d="M6 5h18M36 5h14" stroke="#6f8fb3" strokeWidth="1.2" opacity=".7" />
          </pattern>
          <linearGradient id="pzxWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe1c8" /><stop offset="1" stopColor="#c9b392" /></linearGradient>
          <linearGradient id="pzxWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe8b5" /><stop offset="1" stopColor="#e7a34a" /></linearGradient>
          <linearGradient id="pzxGlint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="pzxLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3bf4e" stopOpacity="0" /><stop offset=".2" stopColor="#f3bf4e" /><stop offset=".8" stopColor="#ffe29a" /><stop offset="1" stopColor="#f3bf4e" stopOpacity="0" /></linearGradient>
          <radialGradient id="pzxVignette" cx=".5" cy=".45" r=".75"><stop offset=".6" stopColor="#0a0f18" stopOpacity="0" /><stop offset="1" stopColor="#0a0f18" stopOpacity=".5" /></radialGradient>
          <filter id="pzxBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5" /></filter>
        </defs>

        <g clipPath="url(#pzxFrame)">
          <g className="pz-l0">
            <rect x="-30" y="-20" width="620" height="320" fill="url(#pzxSky)" />
            <circle className="pzx-sun" cx="470" cy="150" r="90" fill="url(#pzxSun)" />
            <circle cx="470" cy="150" r="18" fill="#fff4d6" />
            <g opacity=".45" fill="#f6d9b4">
              <ellipse cx="140" cy="66" rx="70" ry="6" />
              <ellipse cx="330" cy="44" rx="90" ry="5" />
            </g>
          </g>
          <g className="pz-l1">
            <path d="M-30 240C60 206 140 214 230 224S400 198 590 214V300H-30Z" fill="#8f6f80" opacity=".75" />
            <path d="M-30 256C70 232 150 236 230 244S380 226 590 238V300H-30Z" fill="#6c566c" />
          </g>
          <g className="pz-l2" style={{ color: '#3a2f45' }}>
            <Palm x={26} y={262} s={1.5} />
            <Palm x={530} y={262} s={1.7} />
          </g>
          <g className="pz-l3">
            <rect x="-30" y="292" width="620" height="16" fill="#4d6b3a" />
            <rect x="-30" y="306" width="620" height="8" fill="#a7a299" />
            <rect x="-30" y="314" width="620" height="60" fill="#3d4148" />
            <path d="M-30 340h620" stroke="#e6d38a" strokeWidth="1.6" strokeDasharray="18 16" opacity=".7" />
            <path d="M360 294h112l26 20H340z" fill="#b9b3a8" />
          </g>

          {/* The house */}
          <g className="pz-l4">
            <ellipse cx="280" cy="296" rx="226" ry="6" fill="rgba(0,0,0,.25)" />
            <rect x="80" y="206" width="400" height="90" fill="url(#pzxWall)" />
            <rect x="80" y="206" width="400" height="6" fill="rgba(0,0,0,.14)" />
            {[110, 270].map((x) => (
              <g key={x}>
                <rect x={x} y="226" width="60" height="40" rx="2" fill="#f6efe2" />
                <rect x={x + 3} y="229" width="54" height="34" fill="url(#pzxWin)" />
                <path d={`M${x + 30} 229v34M${x + 3} 246h54`} stroke="#f6efe2" strokeWidth="2" />
              </g>
            ))}
            <rect x="204" y="232" width="30" height="64" rx="2" fill="#5b3b25" stroke="#f6efe2" strokeWidth="2" />
            <circle cx="229" cy="266" r="1.6" fill="#d6c08a" />
            <rect x="360" y="234" width="104" height="62" fill="#ece5d8" stroke="#bdb3a3" />
            {[244, 254, 264, 274, 284].map((y) => <path key={y} d={`M360 ${y}h104`} stroke="rgba(0,0,0,.12)" />)}

            {/* The roof, course by course */}
            <g clipPath="url(#pzxRoof)">
              <rect x="40" y={RIDGE - 4} width="480" height={EAVE - RIDGE + 8} fill="url(#pzxDeck)" />
              <path d="M260 108l6 9-4 10" fill="none" stroke="#6b4a29" strokeWidth="1.4" opacity=".6" />
              {bands.map(({ i, y }) => (
                <rect key={`u${i}`} className="pzx-under" style={{ '--i': i }} x="40" y={y} width="480" height={CH + 0.4} fill="url(#pzxUnder)" />
              ))}
              {bands.map(({ i, y }) => (
                <rect key={`n${i}`} className="pzx-new" style={{ '--i': i }} x="40" y={y} width="480" height={CH + 0.4} fill="url(#pzxNew)" />
              ))}
              {bands.map(({ i, y }) => (
                <rect key={`o${i}`} className="pzx-old" style={{ '--i': i }} x="40" y={y} width="480" height={CH + 0.4} fill="url(#pzxOld)" />
              ))}
              <rect className="pzx-work" x="40" y={EAVE - 3} width="480" height="4" fill="url(#pzxLine)" filter="url(#pzxBlur)" />
              <path className="pzx-glint" d={`M-60 ${RIDGE - 10}h80l-44 ${EAVE - RIDGE + 20}h-80z`} fill="url(#pzxGlint)" />
            </g>
            <g className="pzx-caps">
              <path d={`M180 ${RIDGE}H380`} stroke="#262b31" strokeWidth="6" strokeLinecap="round" />
              <path d={`M180 ${RIDGE}L60 ${EAVE}M380 ${RIDGE}L500 ${EAVE}`} stroke="#2a2f36" strokeWidth="5" strokeLinecap="round" />
            </g>
            <path className="pzx-drip" d={`M58 ${EAVE + 1}H502`} pathLength="1" stroke="#f3bf4e" strokeWidth="3" strokeLinecap="round" />
            <path d={`M54 ${EAVE + 5}H506`} stroke="#c9c2b6" strokeWidth="5" strokeLinecap="round" />

            {/* Tarps over the plants, the bin at the curb */}
            <g className="pzx-tarps">
              {[[100, 296], [170, 296], [300, 296]].map(([x, y]) => <path key={x} d={`M${x - 26} ${y}c4-18 44-18 52 0z`} fill="#2f6fb5" stroke="#1f4e85" />)}
            </g>
            <g>
              <path d="M490 312l6-34h58l6 34z" fill="#3d6a4f" stroke="#284836" />
              <path d="M494 290h62" stroke="#284836" />
              <g className="pzx-debris">
                <rect className="pzx-bit" x="496" y="204" width="8" height="4" fill="#6d6a63" />
                <rect className="pzx-bit pzx-bit2" x="498" y="204" width="7" height="3" fill="#57534c" />
                <rect className="pzx-bit pzx-bit3" x="494" y="204" width="9" height="4" fill="#7a766d" />
              </g>
            </g>
          </g>

          {/* The step tracker */}
          <g className="pz-l5">
            <rect x="14" y="14" width={cardW} height="104" rx="12" fill="rgba(8,18,34,.86)" stroke="rgba(255,255,255,.16)" />
            <path d="M31 38V96" stroke="rgba(255,255,255,.18)" strokeWidth="2" />
            <path className="pzx-prog" d="M31 38V96" pathLength="1" stroke="#f3bf4e" strokeWidth="2" />
            {steps.map((s, i) => (
              <g key={s} className={`pzx-step pzx-step${i + 1}`}>
                <circle cx="31" cy={38 + i * 19.3} r="6" fill="#0b1b2e" stroke="#f3bf4e" strokeWidth="2" />
                <circle className="pzx-stepdot" cx="31" cy={38 + i * 19.3} r="3" fill="#f3bf4e" />
                <text x="46" y={42 + i * 19.3} fill="#fff" style={{ font: '600 10.5px var(--font-text), sans-serif' }}>{s}</text>
              </g>
            ))}
          </g>
          <rect width="560" height="360" fill="url(#pzxVignette)" pointerEvents="none" />
        </g>
        <rect x=".5" y=".5" width="559" height="359" rx="17.5" fill="none" stroke="rgba(255,255,255,.14)" />
      </svg>
      {time && <p className="qh-rr-time">{time}</p>}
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
