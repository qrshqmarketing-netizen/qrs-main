'use client';

import { useState } from 'react';
import Link from 'next/link';
import { COMMERCIAL_SECTIONS } from '@/data/pages/commercialSections';
import { START_PATH } from '@/data/start';
import { trackEvent } from '@/lib/tracking';

// The Commercial page's building planner (owner, December 23 2026): pick the building and it is drawn from the street, with gold rings on the
// parts of the roof we look at first. Every building's words and link stay in the HTML. The button carries the choices to /start/ (buildingFromLink).
const P = COMMERCIAL_SECTIONS.planner;
const Unit = ({ x, y, w = 46, h = 28 }) => (
  <g><rect className="cm-fill" x={x} y={y - h} width={w} height={h} /><path className="cm-thin" d={`M${x + 7} ${y - h + 8}H${x + w - 7}M${x + 7} ${y - h + 14}H${x + w - 7}M${x + 7} ${y - h + 20}H${x + w - 7}`} /></g>
);
const Ring = ({ x, y, r = 25 }) => <circle className="cm-ring" cx={x} cy={y} r={r} />;
const Glass = ({ x, y, w, h, n = 1 }) => <path className="cm-glass" d={`M${x} ${y}H${x + w}V${y + h}H${x}Z${Array.from({ length: n - 1 }, (_, i) => `M${x + ((i + 1) * w) / n} ${y}V${y + h}`).join('')}`} />;
const Dock = ({ x }) => <><rect className="cm-glass" x={x} y="268" width="62" height="72" /><path className="cm-thin" d={`M${x} 282H${x + 62}M${x} 296H${x + 62}M${x} 310H${x + 62}M${x} 324H${x + 62}`} /></>;

const DRAW = {
  office: (
    <>
      <path className="cm-fill" d="M170 128H470V360H170Z" /><path className="cm-roof" d="M160 128H480V112H160Z" />
      {[150, 202, 254].map((y) => <Glass x={190} y={y} w={260} h={34} n={6} key={y} />)}
      <Glass x={284} y={310} w={72} h={50} n={2} /><path className="cm-line" d="M270 304H370" />
      <Unit x={222} y={112} /><Unit x={372} y={112} w={56} h={34} /><path className="cm-line" d="M320 112V96H338V112" />
      <Ring x={245} y={104} /><Ring x={400} y={102} r={30} /><Ring x={474} y={120} r={17} />
    </>
  ),
  retail: (
    <>
      <path className="cm-fill" d="M110 196H530V360H110Z" /><path className="cm-roof" d="M96 214L120 168H520L544 214Z" />
      <path className="cm-thin" d="M108 192H532M150 168L138 214M210 168L202 214M270 168L266 214M330 168V214M390 168L394 214M450 168L458 214" />
      <rect className="cm-fill" x="226" y="180" width="188" height="28" /><path className="cm-thin" d="M250 194H390" />
      <Glass x={140} y={244} w={130} h={116} n={2} /><Glass x={370} y={244} w={130} h={116} n={2} /><Glass x={290} y={252} w={60} h={108} n={2} />
      <path className="cm-line" d="M130 232H510L518 244H122Z" />
      <Unit x={166} y={168} /><path className="cm-line" d="M420 168V158L442 148L464 158V168" />
      <Ring x={189} y={157} /><Ring x={442} y={158} /><Ring x={320} y={194} r={20} />
    </>
  ),
  center: (
    <>
      <path className="cm-fill" d="M40 226H190V360H40ZM190 186H340V360H190ZM340 212H470V360H340ZM470 236H604V360H470Z" />
      <path className="cm-roof" d="M34 226H190V212H34ZM184 186H346V172H184ZM340 212H476V198H340ZM470 236H610V222H470Z" />
      <Glass x={56} y={286} w={118} h={74} n={3} /><Glass x={208} y={266} w={114} h={94} n={3} /><Glass x={356} y={282} w={98} h={78} n={3} /><Glass x={486} y={290} w={102} h={70} n={3} />
      <path className="cm-line" d="M48 276H182M200 256H332M348 272H462M478 280H598" />
      <Unit x={72} y={212} /><Unit x={228} y={172} /><Unit x={382} y={198} w={40} /><Unit x={528} y={222} w={40} h={24} />
      <Ring x={95} y={202} /><Ring x={190} y={204} r={20} /><Ring x={251} y={160} /><Ring x={474} y={220} r={20} />
    </>
  ),
  warehouse: (
    <>
      <path className="cm-fill" d="M30 208H610V360H30Z" /><path className="cm-roof" d="M22 208H618V194H22Z" />
      <path className="cm-thin" d="M130 208V360M230 208V360M430 208V360M530 208V360" />
      <Dock x={148} /><Dock x={250} /><Dock x={340} /><Glass x={48} y={240} w={62} h={30} n={2} /><Glass x={66} y={292} w={32} h={68} />
      {[120, 236, 352].map((x) => <path className="cm-line" d={`M${x} 194V186L${x + 22} 178L${x + 44} 186V194`} key={x} />)}
      <path className="cm-line" d="M560 208V346L548 354M552 208H568" />
      <path className="cm-fill" d="M434 276H516V338H434ZM516 298H544L556 316V338H516Z" /><circle className="cm-fill" cx="456" cy="342" r="11" /><circle className="cm-fill" cx="532" cy="342" r="11" />
      <Ring x={142} y={186} r={24} /><Ring x={374} y={186} r={24} /><Ring x={560} y={206} r={22} />
    </>
  ),
  industrial: (
    <>
      <path className="cm-fill" d="M60 210H580V360H60Z" /><path className="cm-roof" d="M52 210H588V196H52Z" />
      <path className="cm-fill" d="M130 196V96H158V196ZM184 196V116H208V196Z" /><path className="cm-line" d="M124 96H164M179 116H213M144 84C136 72 156 66 146 52M196 104C188 92 208 86 198 72" />
      <path className="cm-line" d="M262 196V168H392V196M276 196V182H378V196M320 168V182" /><Unit x={440} y={184} w={82} h={36} /><path className="cm-line" d="M450 184V196M512 184V196" />
      <Glass x={90} y={236} w={180} h={34} n={6} /><Glass x={330} y={262} w={96} h={98} /><path className="cm-thin" d="M330 280H426M330 298H426M330 316H426M330 334H426" /><Glass x={470} y={290} w={40} h={70} />
      <Ring x={144} y={192} r={24} /><Ring x={196} y={192} r={24} /><Ring x={269} y={190} r={20} /><Ring x={385} y={190} r={20} /><Ring x={450} y={192} r={18} /><Ring x={512} y={192} r={18} />
    </>
  ),
  church: (
    <>
      <path className="cm-fill" d="M116 214L216 118L316 214V360H116Z" /><path className="cm-roof" d="M96 220L216 100L336 220L324 230L216 124L108 230Z" />
      <path className="cm-fill" d="M190 118V62H242V118L216 100Z" /><path className="cm-roof" d="M182 64L216 28L250 64Z" /><path className="cm-line" d="M216 28V8M208 15H224M206 92V80Q216 68 226 80V92" />
      <path className="cm-glass" d="M196 360V308Q216 282 236 308V360M216 296V360" /><circle className="cm-glass" cx="216" cy="210" r="24" /><path className="cm-thin" d="M216 186V234M192 210H240" />
      <path className="cm-glass" d="M140 300V262Q150 248 160 262V300ZM272 300V262Q282 248 292 262V300Z" />
      <path className="cm-fill" d="M316 256H566V360H316Z" /><path className="cm-roof" d="M310 256H574V242H310Z" />
      <Glass x={346} y={286} w={44} h={40} n={2} /><Glass x={410} y={286} w={44} h={40} n={2} /><Glass x={490} y={292} w={48} h={68} n={2} /><path className="cm-line" d="M558 256V348L566 354" /><Unit x={420} y={242} />
      <Ring x={158} y={168} /><Ring x={326} y={238} r={22} /><Ring x={558} y={254} r={20} />
    </>
  ),
  shop: (
    <>
      <path className="cm-fill" d="M170 204H470V360H170Z" /><path className="cm-roof" d="M160 204H480V186H160Z" />
      <rect className="cm-fill" x="236" y="216" width="168" height="26" /><path className="cm-thin" d="M258 229H382" />
      <Glass x={194} y={262} w={128} h={98} /><path className="cm-thin" d="M194 282H322M194 302H322M194 322H322M194 342H322" /><Glass x={346} y={270} w={50} h={56} n={2} /><Glass x={412} y={270} w={36} h={90} />
      <path className="cm-line" d="M218 186V168H256V186M212 168Q237 148 262 168ZM330 186V152M322 152H338" /><path className="cm-line" d="M388 186V178L410 168L432 178V186" />
      <path className="cm-thin" d="M280 195H312M286 190V200M306 190V200" />
      <Ring x={237} y={174} /><Ring x={296} y={195} r={20} /><Ring x={410} y={180} r={24} />
    </>
  ),
};

export default function BuildingPlanner() {
  const [id, setId] = useState('office');
  const [touched, setTouched] = useState(false);
  const [keep, setKeep] = useState([]);
  const pick = (next) => {
    setId(next);
    setTouched(true);
    trackEvent('building_planner', { building: next });
  };
  const toggle = (k) => {
    setKeep(keep.includes(k) ? keep.filter((x) => x !== k) : [...keep, k]);
    setTouched(true);
  };
  const query = new URLSearchParams({ need: 'inspection', property: 'commercial', ...(touched && { building: id }), ...(keep.length && { keep: P.keep.filter((k) => keep.includes(k.id)).map((k) => k.id).join(',') }) });

  return (
    <section className="rs rs-planner cm-planner own-band" aria-labelledby="cm-h">
      <div className="container">
        <p className="st-label">{P.label}</p>
        <h2 id="cm-h">{P.heading}</h2>
        <p>{P.text}</p>
        <div className="cm-pick" role="group" aria-label={P.heading}>
          {P.buildings.map((b) => <button type="button" aria-pressed={id === b.id} onClick={() => pick(b.id)} key={b.id}>{b.label}</button>)}
        </div>
        <div className="cm-board">
          <svg viewBox="0 0 640 376" aria-hidden="true">
            <path className="cm-ground" d="M0 360H640" />
            <g key={id} className="cm-building">{DRAW[id]}</g>
          </svg>
          <div className="cm-side">
            <div aria-live="polite">
              {P.buildings.map((b) => (
                <div className="cm-words" hidden={b.id !== id} key={b.id}>
                  <h3>{P.first}</h3><p>{b.first}</p>
                  <h3>{P.plan}</h3><p>{b.plan}</p>
                  <Link className="cm-link" href={b.href}>{b.link}</Link>
                </div>
              ))}
            </div>
            <fieldset className="rp-material">
              <legend>{P.keepLabel}</legend>
              {P.keep.map((k) => <button type="button" aria-pressed={keep.includes(k.id)} onClick={() => toggle(k.id)} key={k.id}>{k.label}</button>)}
            </fieldset>
          </div>
        </div>
      </div>
      <Link className="rp-go" href={`${START_PATH}?${query}`} prefetch={false}>{P.button}</Link>
    </section>
  );
}
