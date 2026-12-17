// Decorative examples only. The actual controls live in InstantQuote.
function Address() {
  return (
    <>
      <text x="16" y="56">Property address</text>
      <rect x="16" y="66" width="228" height="37" rx="7" fill="#fff" stroke="#c0943e" />
      <g fill="none" stroke="#806022" strokeWidth="2">
        <path d="M35 94Q20 77 35 76Q50 77 35 94Z" />
        <circle cx="35" cy="82" r="2" />
      </g>
      <text x="52" y="89">123 Main St, CA</text>
    </>
  );
}

function Roof() {
  return (
    <>
      <path fill="#a5b59d" d="M0 28H260V124H0Z" />
      <path stroke="#ddd9cf" strokeWidth="22" d="M0 108H260M131 108V70" />
      <path stroke="#788c73" d="M48 28V96M208 28V96" />
      <g fill="#607f66">
        <circle cx="28" cy="50" r="21" /><circle cx="49" cy="78" r="13" />
        <circle cx="226" cy="69" r="20" /><circle cx="194" cy="42" r="9" />
      </g>
      <g stroke="#ffdb78" strokeWidth="2" fill="#394756">
        <path d="M74 37H182V74H148V92H112V74H74Z" />
        <path d="M74 37L93 55L74 74M93 55H163L182 37M163 55L182 74M112 74L130 55L148 74M130 55V92" fill="none" />
      </g>
      <rect x="74" y="99" width="112" height="21" rx="10" fill="#17263a" />
      <text x="130" y="114" textAnchor="middle" fill="white">1,800 sq ft</text>
    </>
  );
}

function Contact() {
  return (
    <>
      <circle cx="38" cy="74" r="21" fill="#ebdfc4" />
      <circle cx="38" cy="68" r="6" />
      <path d="M27 85C27 72 49 72 49 85Z" />
      <text x="72" y="65">Alex Smith</text>
      <text x="72" y="93">(310) 555-0123</text>
      <path stroke="#d7d2c9" d="M72 74H240" />
      {[61, 89].map(y => (
        <path key={y} transform={`translate(222 ${y})`} d="M0 0l4 4 8-9" fill="none" stroke="#267457" strokeWidth="2.5" />
      ))}
    </>
  );
}

function Range() {
  return (
    <>
      <text x="130" y="52" textAnchor="middle">Shingle replacement</text>
      <text x="130" y="81" textAnchor="middle" fontSize="21">$••,••• – $••,•••</text>
      <path stroke="#dedbd5" strokeWidth="5" strokeLinecap="round" d="M22 101H238" />
      <path stroke="#bd9036" strokeWidth="5" d="M64 101H196" />
      <circle cx="64" cy="101" r="5" /><circle cx="196" cy="101" r="5" />
    </>
  );
}

const screens = [Address, Roof, Range, Contact]; // the order of the estimator since December 17 2026: the price shows before the contact form

export default function StepPreview({ index }) {
  const Screen = screens[index];
  if (!Screen) return null;
  return (
    <svg className="fre-preview" aria-hidden="true" viewBox="0 0 260 124" fill="#17263a" fontSize="14" fontWeight="600">
      <rect width="260" height="124" fill="#f7f5ef" />
      <rect width="260" height="28" />
      <circle cx="15" cy="14" r="3" fill="#e2bc72" />
      <text x="26" y="18" fill="white" fontSize="11" letterSpacing="1">EXAMPLE</text>
      {screens.map((Part, i) => (
        <rect key={i} x={184 + i * 16} y="12" width="12" height="4" rx="2" fill={Part === Screen ? '#f1ca7b' : '#647085'} />
      ))}
      <Screen />
    </svg>
  );
}
