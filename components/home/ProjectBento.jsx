import Image from 'next/image';
import { t } from '@/lib/lang';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import PhotoLook from './PhotoLook';
import './ProjectBento.css';

// "Featured projects" on the service and hub pages: finished jobs as a bento under one roofline (owner, December 30 2026, in place of the dark reel).
// The best match for the page takes the large photo, a navy cell with its story and two more photos of the same roof; the other jobs are photo cells
// below. Every photo cell looks through its job: move the mouse across it, or swipe (PhotoLook.jsx). Same props as StudioProjects passed to the reel.
const workOf = (title = '') => {
  const i = title.lastIndexOf(' in ');
  return i > 0 ? title.slice(0, i) : title;
};
const placeOf = (place = '') => place.replace(/,\s*CA\b/, '').trim();

// `n` photos spread evenly over a job, without its cover
function spread(p, n, skip = []) {
  const rest = (Array.isArray(p.photos) ? p.photos : []).filter((x) => x.src !== p.image && !skip.includes(x));
  if (rest.length <= n) return rest;
  return Array.from({ length: n }, (_, i) => rest[Math.floor(((i + 0.5) * rest.length) / n)]);
}

export default function ProjectBento({ projects, label = 'Featured projects', heading, lang = 'en', id, allLink = true }) {
  const T = (x) => t(lang, x);
  if (!projects?.length) return null;
  const [lead, ...others] = projects;
  const details = spread(lead, 2);
  const cover = (p) => ({ src: p.image, alt: p.imageAlt || p.alt || '' });
  const slim = (list) => list.map(({ src, alt }) => ({ src, alt })); // only what the browser needs
  const count = Array.isArray(lead.photos) ? lead.photos.length : 0;
  const href = lead.path || lead.href;
  return (
    <section className="pb" id={id} aria-labelledby="pb-heading">
      <div className="container">
        <div className="pb-head">
          <div>
            <p className="pr-label">{T(label)}</p>
            <h2 id="pb-heading"><Mark text={T(heading)} /></h2>
          </div>
          {allLink && <SiteLink className="pb-all" href="/projects/">{T('See all projects')} <ArrowRight /></SiteLink>}
        </div>
        <div className="pb-roof">
          <svg className="pb-ridge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100 58.33 0 100 71.4" /></svg>
          <div className="pb-grid" data-others={Math.min(others.length, 3)}>
            <div className="pb-cell pb-lead">
              <PhotoLook href={href} photos={slim([cover(lead), ...spread(lead, 4, details)])} sizes="(min-width: 901px) 60vw, 100vw" />
            </div>
            <div className={`pb-cell pb-story${details.length < 2 ? ' tall' : ''}`}>
              {lead.place && <p className="pb-place">{placeOf(lead.place)}</p>}
              <h3><SiteLink href={href}>{workOf(lead.title)}</SiteLink></h3>
              {lead.description && <p className="pb-desc">{lead.description}</p>}
              <SiteLink className="pb-go" href={href} aria-label={`${T('View the project')}: ${lead.label || lead.title}`}>
                {T('View the project')}{count > 2 && <small>{count} {T('photos')}</small>} <ArrowRight />
              </SiteLink>
            </div>
            {details.length === 2 && details.map((d) => (
              <div className="pb-cell pb-detail" key={d.src}><Image src={d.src} alt={d.alt} fill sizes="(min-width: 901px) 22vw, 50vw" /></div>
            ))}
            {others.map((p) => (
              <article className="pb-cell pb-job" key={p.path || p.href}>
                <PhotoLook href={p.path || p.href} photos={slim([cover(p), ...spread(p, 4)])} sizes={others.length === 1 ? '(min-width: 901px) 86vw, 100vw' : '(min-width: 901px) 44vw, 100vw'} />
                <div className="pb-tab">
                  <h3><SiteLink href={p.path || p.href}>{workOf(p.title)}</SiteLink></h3>
                  {p.place && <p>{placeOf(p.place)}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
