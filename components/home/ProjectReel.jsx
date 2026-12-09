import { t } from '@/lib/lang';
import Mark from '@/components/ui/Mark';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import ProjectReelSlider from './ProjectReelSlider';
import './ProjectReel.css';

// "Featured projects" on the home page as a cinematic reel (owner, December 9 2026): the newest project pages as tall photo panels side by
// side on a dark band. The current one is open (full colour, a slow push-in, its number, place, headline, description, work type and photo
// count, and a link to the project); the others are slim desaturated slices with a vertical label. It moves on every 7 seconds (a gold timeline
// under the panels fills as it counts), and a click, tap or the arrow keys open any panel with a fluid expand. On phones the panels stack as a
// vertical accordion. Every project's link is in the HTML. Client side: ProjectReelSlider.jsx; styles: ProjectReel.css.
const workOf = (title = '') => {
  const i = title.lastIndexOf(' in ');
  return i > 0 ? title.slice(0, i) : title;
};

// A project page reduced to what the reel shows (keeps the page payload small)
export const toReel = (p) => ({
  href: p.path || p.href,
  title: p.title,
  label: p.label || p.title,
  place: (p.place || '').replace(/,\s*CA\b/, '').trim(), // "Northeast Los Angeles 90065"
  image: p.image,
  alt: p.imageAlt || p.alt || '',
  photos: Array.isArray(p.photos) ? p.photos.length : p.photos || 0,
  description: p.description || '',
  work: workOf(p.title),
});

// Also on the service and hub pages (StudioProjects passes them here, December 9 2026), with id and allLink as StudioProjects had them.
export default function ProjectReel({ projects, label = 'Featured projects', heading = 'Roofs we have finished, from tear-off to the __last row__', lang = 'en', id, allLink = true }) {
  const T = (x) => t(lang, x);
  if (!projects?.length) return null;
  const labels = {
    view: T('View the project'),
    photos: T('photos'),
    show: T('Show project'),
    prev: T('Previous project'),
    next: T('Next project'),
    pause: T('Pause'),
    play: T('Play'),
    reel: T('Featured projects'),
  };
  return (
    <section className="pr" id={id} aria-labelledby="pr-heading" data-no-reveal="">
      <div className="container">
        <div className="pr-head">
          <div>
            <p className="pr-label">{T(label)}</p>
            <h2 id="pr-heading">
              <Mark text={T(heading)} />
            </h2>
          </div>
          {allLink && (
            <SiteLink className="pr-all" href="/projects/">
              {T('See all projects')} <ArrowRight />
            </SiteLink>
          )}
        </div>
        <ProjectReelSlider projects={projects.map(toReel)} labels={labels} />
      </div>
    </section>
  );
}
