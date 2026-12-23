'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Two photos of one job from about the same spot: a range input (mouse, touch and arrow keys) moves the line between them
const Shot = ({ photo }) => <span className="jc-shot" style={photo.style}><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1200px) 1300px, 100vw" /></span>;
export default function JobCompare({ jobs, during, after }) {
  const [at, setAt] = useState(0);
  const [cut, setCut] = useState(jobs[0].start);
  const job = jobs[at];
  return (
    <div className="jc">
      {jobs.length > 1 && (
        <div className="cm-steps jc-pick" role="group" aria-label="Jobs">
          {jobs.map((j, i) => <button type="button" aria-pressed={i === at} onClick={() => { setAt(i); setCut(j.start); }} key={j.href}>{j.label}</button>)}
        </div>
      )}
      <div className="jc-frame" style={{ '--cut': `${cut}%` }} key={job.href}>
        <Shot photo={job.after} />
        <div className="jc-top"><Shot photo={job.before} /></div>
        <span className="jc-tag" aria-hidden="true">{during}</span><span className="jc-tag is-after" aria-hidden="true">{after}</span>
        <span className="jc-line" aria-hidden="true"><i /></span>
        <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(+e.target.value)} aria-label={`${job.label}: move between ${during.toLowerCase()} and ${after.toLowerCase()}`} />
      </div>
      {jobs.map((j, i) => <p className="jc-link" hidden={i !== at} key={j.href}><Link className="rs-text-link" href={j.href}>See this project</Link></p>)}
    </div>
  );
}
