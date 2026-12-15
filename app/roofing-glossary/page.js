import { QhHero } from '@/components/home/QrsSections';
import { HeroPhoto } from '@/components/templates/qhHeroes';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import SiteLink from '@/components/ui/SiteLink';
import { ArrowRight } from '@/components/ui/icons';
import { HOME } from '@/data/catalog';
import { headingId } from '@/data/blog/posts';
import { GLOSSARY_PAGE as page } from '@/data/pages/glossary';
import { pageMetadata } from '@/lib/pages';
import { pageJsonLd } from '@/lib/structuredData';
import './glossary.css';

// The roofing glossary (copy in data/pages/glossary.js), kept simple (owner, December 15 2026): a plain hero (headline, one line, one button, the photo), a row of jump links to the groups, then each group as hairline rows of term and
// definition, with a link to the page that covers the term. Structured data: a DefinedTermSet of every term, so answer engines can quote a definition.
export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path });

const LINK = { label: 'Roofing Glossary', href: page.path };
const CRUMBS = [HOME, LINK];
const TERMS = page.groups.flatMap((g) => g.terms);

const schema = pageJsonLd({
  path: page.path,
  title: page.metaTitle,
  description: page.metaDescription,
  crumbs: CRUMBS,
  image: page.hero.image,
  terms: TERMS,
});

export default function RoofingGlossaryPage() {
  return (
    <main id="top" className="qh">
      <JsonLd data={schema} />
      <QhHero path="/roofing-glossary/"
        crumbs={CRUMBS}
        title={page.hero.heading}
        text={page.hero.intro}
        actions={[{ label: 'Browse the terms', href: `#${headingId(page.groups[0].title)}`, style: 'gold' }]}
        visual={<HeroPhoto image={page.hero.image} alt={page.hero.imageAlt} />}
      />
      <section className="gl section">
        <div className="qh-wrap">
          <nav className="gl-jump" aria-label="Glossary sections">
            {page.groups.map((g) => (
              <a href={`#${headingId(g.title)}`} key={g.title}>
                {g.title}
              </a>
            ))}
          </nav>
          {page.groups.map((g) => (
            <section className="gl-group" aria-labelledby={headingId(g.title)} key={g.title}>
              <h2 id={headingId(g.title)}>{g.title}</h2>
              <dl>
                {g.terms.map((t) => (
                  <div className="gl-row" id={headingId(t.term)} key={t.term}>
                    <dt>{t.term}</dt>
                    <dd>
                      <Rich text={t.def} />
                      {t.href && (
                        <SiteLink className="gl-more" href={t.href} prefetch={false}>
                          Read more <ArrowRight />
                        </SiteLink>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
