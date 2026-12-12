/* The evaluation drone shared by the premium hero scenes: body, arms, spinning props, nav lights and a gimbal camera, drawn around 0,0.
   The parent moves it; `tilt` and `beam` take class names so each scene can time them. */
export default function Drone({ tiltClass = '', beamClass = '', beamId, beamLength = 100 }) {
  return (
    <g className="pz-bob">
      {beamId && <path className={beamClass} d={`M-5 20L-48 ${20 + beamLength}H48L5 20Z`} fill={`url(#${beamId})`} />}
      <g className={`pz-tilt ${tiltClass}`}>
        <ellipse cx="0" cy="10" rx="34" ry="10" fill="rgba(160,200,255,.06)" />
        <path d="M-30 4L30 9M-30 9L30 4" stroke="#9aa6b3" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="-16" y="2" width="32" height="12" rx="5" fill="#d9e4ef" stroke="#7d8894" />
        <rect x="-10" y="4" width="20" height="3" rx="1.5" fill="#9fb3c8" />
        <rect x="-6" y="14" width="12" height="6" rx="2" fill="#3f474f" />
        <circle cx="0" cy="20" r="4" fill="#141920" stroke="#7d8894" />
        <circle cx="0" cy="20" r="1.6" fill="#7cc4ff" />
        <circle className="pz-nav" cx="-14" cy="8" r="1.7" fill="#ff5a5a" />
        <circle className="pz-nav pz-nav2" cx="14" cy="8" r="1.7" fill="#5aff7a" />
        <ellipse className="pz-prop" cx="-30" cy="4" rx="12" ry="2.4" fill="#b7cbe0" opacity=".85" />
        <ellipse className="pz-prop" cx="30" cy="4" rx="12" ry="2.4" fill="#b7cbe0" opacity=".85" />
      </g>
    </g>
  );
}
