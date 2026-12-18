import Image from 'next/image';
import Breadcrumbs from '@/components/sections/Breadcrumbs';
import FinalCta from '@/components/sections/FinalCta';
import RelatedLinks from '@/components/sections/RelatedLinks';
import LatestArticles from '@/components/sections/LatestArticles';
import SitePoll from '@/components/widgets/SitePoll';
import { SITE_POLLS } from '@/data/welcome';
import { postDate } from '@/components/sections/PostCards';
import JsonLd from '@/components/ui/JsonLd';
import Rich from '@/components/ui/Rich';
import { headingId } from '@/data/blog/posts';
import { visualFor } from '@/data/blog/visuals';
import ReadingProgress from '@/components/blog/ReadingProgress';
import renderSection from '@/components/blog/PostVisuals';
import { BLOG_LINK, blogPath, HOME } from '@/data/catalog';
import { relatedLinks } from '@/data/content';
import { pageJsonLd } from '@/lib/structuredData';
import { articleImageSrc } from '@/lib/articleFormat';
import { authorOf } from '@/data/authors';
import { KEEP_READING } from '@/data/blog/links';
import SiteLink from '@/components/ui/SiteLink';
import { categoryOf } from '@/lib/blogFilters';
import PostCallout from '@/components/blog/PostCallout';
import './BlogPost.css';

const FAQ_HEADING = 'Frequently Asked Questions';

// Minutes to read the article, from its own words (about 220 words a minute), shown beside the date
const words = (value) => (typeof value === 'string' ? value.replace(/[*\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length : Array.isArray(value) ? value.reduce((n, v) => n + words(v), 0) : value && typeof value === 'object' ? Object.values(value).reduce((n, v) => n + words(v), 0) : 0);
const readMinutes = (post) => Math.max(1, Math.round(words([post.intro, post.sections, post.faqs, post.closing]) / 220));

// One block of a post section (the block types are listed in data/blog/posts.js)
function Block({ block }) {
  if (typeof block === 'string') {
    return (
      <p>
        <Rich text={block} />
      </p>
    );
  }
  if (block.h3) return <h3>{block.h3}</h3>;
  // QRS's own recommendation (owner, October 29 2026: the articles are written from our point of view)
  if (block.pov) {
    return (
      <aside className="post-pov" aria-label="Our point of view">
        <p className="post-pov-label">Our point of view</p>
        <p>
          <Rich text={block.pov} />
        </p>
      </aside>
    );
  }
  // A picture inside the article (owner, November 23 2026): { img, alt, caption? }, written ![alt](/path "caption") in the dashboard. 16:9 is assumed for the space it
  // keeps while loading; the picture keeps its own shape once it arrives.
  if (block.img) {
    const src = articleImageSrc(block.img);
    if (!src) return null;
    return (
      <figure className="post-figure">
        <Image src={src} alt={block.alt || ''} width={1600} height={900} sizes="(min-width: 840px) 760px, calc(100vw - 32px)" loading="lazy" />
        {block.caption && (
          <figcaption>
            <Rich text={block.caption} />
          </figcaption>
        )}
      </figure>
    );
  }
  if (block.note) {
    return (
      <p className="post-note">
        <Rich text={block.note} />
      </p>
    );
  }
  if (block.list || block.checklist) {
    return (
      <ul className={block.checklist ? 'post-checklist' : undefined}>
        {(block.list || block.checklist).map((item) => (
          <li key={item}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.steps) {
    return (
      <ol className="post-steps">
        {block.steps.map((step) => (
          <li key={step}>
            <Rich text={step} />
          </li>
        ))}
      </ol>
    );
  }
  if (block.table) {
    return (
      <div className="post-table" role="region" aria-label={block.table.head.join(', ')} tabIndex={0}>
        <table>
          <thead>
            <tr>
              {block.table.head.map((cell) => (
                <th scope="col" key={cell}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th scope="row" key={cell}><Rich text={cell} /></th>
                  ) : (
                    <td key={cell}><Rich text={cell} /></td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

function PostSection({ section, id, slug }) {
  const plain = (block, i) => <Block block={block} key={i} />;
  // A section can be shown as a richer component (data/blog/visuals.js); everything else stays plain text
  const spec = slug && visualFor(slug, section.heading);
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{section.heading}</h2>
      {spec ? renderSection(section.blocks, spec, plain, { slug, id }) : section.blocks.map(plain)}
    </section>
  );
}

// One blog post (/blog/<slug>/): thumbnail, byline, intro, table of contents, sections, FAQs and a closing section.
// Content shape: data/blog/posts.js
// "Keep reading" (data/blog/links.js; the articles already shown as related cards are left out of it): live articles by their current title, service pages by their menu name; anything the article's own
// text already links to is left out. posts: the live article list (app/blog/[slug]/page.js).
function keepReading(post, posts = []) {
  const own = JSON.stringify([post.intro, post.sections, post.faqs, post.closing]);
  return (KEEP_READING[post.slug] || [])
    .filter((href) => !own.includes(`(${href})`))
    .map((href) => {
      if (!href.startsWith('/blog/')) return relatedLinks([href])[0];
      const other = posts.find((p) => blogPath(p.slug) === href);
      return other && { href, label: other.title };
    })
    .filter(Boolean);
}

// Related articles shown as cards at the end of an article (owner, November 25 2026, in place of the request form): first the live articles
// this one lists in KEEP_READING (data/blog/links.js), then the ones sharing the most topics with it, newest first on a tie; never itself.
function relatedArticles(post, posts = [], limit = 3) {
  const others = posts.filter((p) => p.slug !== post.slug);
  const listed = (KEEP_READING[post.slug] || [])
    .filter((href) => href.startsWith('/blog/'))
    .map((href) => others.find((p) => blogPath(p.slug) === href))
    .filter(Boolean);
  const topics = post.topics || [];
  const byTopic = others
    .filter((p) => !listed.includes(p))
    .map((p) => ({ p, score: (p.topics || []).filter((t) => topics.includes(t)).length }))
    .sort((a, b) => b.score - a.score || b.p.datePublished.localeCompare(a.p.datePublished))
    .map((x) => x.p);
  return [...listed, ...byTopic].slice(0, limit);
}

// Keep the dashboard title intact, including punctuation and capitalization.
function ArticleHeadline({ title, keyword }) {
  const start = keyword ? title.toLowerCase().indexOf(keyword.toLowerCase()) : -1;
  if (start < 0) return title;
  const end = start + keyword.length;
  return <>{title.slice(0, start)}<strong className="post-keyword">{title.slice(start, end)}</strong>{title.slice(end)}</>;
}

export default function BlogPost({ post, posts }) {
  const related = relatedArticles(post, posts);
  const shown = new Set(related.map((p) => blogPath(p.slug)));
  const more = keepReading(post, posts).filter((l) => !shown.has(l.href)); // the related cards below already link these
  const path = blogPath(post.slug);
  const crumbs = [HOME, BLOG_LINK, { label: post.title, href: path }];
  const faqs = post.faqs || [];
  const category = categoryOf(post); // Residential, Commercial or both (lib/blogFilters.js), above the title with a link to that filter
  const author = authorOf(post); // Tony G., the owner, unless the article names another known author (data/authors.js)
  const schema = pageJsonLd({
    path,
    title: post.metaTitle,
    description: post.metaDescription,
    crumbs,
    faqs,
    image: post.image,
    article: { headline: post.title, datePublished: post.datePublished, dateModified: post.dateModified, author },
  });
  const toc = [...post.sections.map((s) => ({ id: headingId(s.heading), label: s.heading })), ...(faqs.length ? [{ id: headingId(FAQ_HEADING), label: FAQ_HEADING }] : [])];
  return (
    <main id="top">
      <JsonLd data={schema} />
      <ReadingProgress />
      <article className="post">
        <div className="container post-inner">
          <Breadcrumbs items={crumbs} />
          <div className="eyebrow">
            Roofing Blog ·{' '}
            <SiteLink className="post-category" href={category.href}>
              {category.label}
            </SiteLink>
          </div>
          <h1><ArticleHeadline title={post.title} keyword={post.keyword} /></h1>
          <p className="post-meta">
            By{' '}
            <SiteLink className="post-author" href={author.href} rel="author">
              {author.name}
            </SiteLink>
            , {author.role}, Quality Roofing Specialists ·{' '}
            <time dateTime={post.datePublished}>{postDate(post.datePublished)}</time>
            {post.dateModified && post.dateModified !== post.datePublished && (
              <>
                {' '}· Updated <time dateTime={post.dateModified}>{postDate(post.dateModified)}</time>
              </>
            )}{' '}
            · {readMinutes(post)} min read
          </p>
          {post.image && (
            <figure className="post-image">
              <Image src={post.image} alt={post.imageAlt || ''} width={1536} height={1024} sizes="(min-width: 840px) 760px, calc(100vw - 32px)" preload />
            </figure>
          )}
          {(post.intro || []).map((p) => (
            <p className="post-intro" key={p}>
              <Rich text={p} />
            </p>
          ))}
          <PostCallout slug={post.slug} />
          {toc.length > 2 && (
            <nav className="post-toc" aria-labelledby="post-toc-title">
              <h2 id="post-toc-title">Table of Contents</h2>
              <ol>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {post.sections.map((section) => (
            <PostSection section={section} id={headingId(section.heading)} slug={post.slug} key={section.heading} />
          ))}
          {faqs.length > 0 && (
            <section className="post-faqs" aria-labelledby={headingId(FAQ_HEADING)}>
              <h2 id={headingId(FAQ_HEADING)}>{FAQ_HEADING}</h2>
              {faqs.map((faq) => (
                <div className="post-faq" key={faq.q}>
                  <h3>{faq.q}</h3>
                  <p>
                    <Rich text={faq.a} />
                  </p>
                </div>
              ))}
            </section>
          )}
          {post.closing && <PostSection section={post.closing} id={headingId(post.closing.heading)} />}
          {/* The active article poll, if the team has one running (/admin/polls/) */}
          {SITE_POLLS && <SitePoll placement="articles" />}
          {more.length > 0 && (
            <nav className="post-more" aria-labelledby="keep-reading">
              <h2 id="keep-reading">Keep reading</h2>
              <ul>
                {more.map((l) => (
                  <li key={l.href}>
                    <SiteLink href={l.href}>{l.label}</SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {/* Who wrote it (E-E-A-T): the author's name, role and a short bio from the About page, with a link there */}
          <aside className="post-author-box" aria-label="About the author">
            <span className="post-author-mark" aria-hidden="true">{author.name.charAt(0)}</span>
            <div>
              <p className="post-author-name">
                Written by <SiteLink href={author.href} rel="author">{author.name}</SiteLink>, {author.role}
              </p>
              <p>{author.bio}</p>
            </div>
          </aside>
        </div>
      </article>
      <RelatedLinks heading="Related services" links={relatedLinks(post.related)} />
      <LatestArticles posts={related} heading="Related __Articles__" />
      <FinalCta
        heading="Have a Question About Your Roof?"
        text="An article only goes so far. A roofer, not a salesperson, can look at your roof and give you a clear next step with a written scope and price."
      />
    </main>
  );
}
