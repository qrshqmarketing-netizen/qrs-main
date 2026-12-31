import Link from 'next/link';
import { PHONE, TEL } from '@/data/site';
import { startHref } from '@/data/start';
import { CALLOUT_COPY, POST_CALLOUTS } from '@/data/blog/callouts';
import './PostCallout.css';

export const EMERGENCY_PATH = '/roof-repair/emergency/';

// The call-to-action box under an article's intro (data/blog/callouts.js): call, emergency roof repair and a free estimate
// (the step-by-step form with "repair" chosen).
export default function PostCallout({ slug }) {
  const copy = CALLOUT_COPY[POST_CALLOUTS[slug]];
  if (!copy) return null;
  return (
    <aside className="post-callout" aria-labelledby="post-callout-title">
      <p className="pcl-title" id="post-callout-title">
        <span className="pcl-dot" aria-hidden="true" />
        {copy.heading}
      </p>
      <p className="pcl-text">{copy.text}</p>
      <div className="pcl-actions">
        <a className="btn btn-plum" href={TEL}>
          Call {PHONE}
        </a>
        <Link className="btn btn-line" href={copy.page?.href || EMERGENCY_PATH} prefetch={false}>
          {copy.page?.label || 'Emergency roof repair'}
        </Link>
        <Link className="pcl-link" href={startHref(copy.need || 'repair')} prefetch={false}>
          Free Estimate <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </aside>
  );
}
