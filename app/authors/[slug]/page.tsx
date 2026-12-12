import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getPublishedAuthorBySlug } from '@/lib/authors';
import { getAllArticles } from '@/lib/posts';
import { AuthorAvatar } from '@/components/AuthorCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { AUTHOR_ROLE_LABEL } from '@/lib/author-types';
import {
  absoluteUrl,
  authorPath,
  breadcrumbSchema,
  formatDisplayDate,
  itemListSchema,
  pageMetadata,
  personSchema,
  webPageSchema,
} from '@/lib/seo';

// Authors are created in the dashboard, so pages render on first request and are
// refreshed right away when saved (see lib/revalidate.ts).
export const dynamicParams = true;
export const revalidate = 300;


const TITLE_MIN = 50;
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 155;

/** Picks the richest title variant that fits Google's ~60 character display width. */
function authorMetaTitle(name: string, jobTitle: string): string {
  const candidates = [
    ...(jobTitle
      ? [
          `${name}, ${jobTitle} | SPPEEDY™ Creative Studio`,
          `${name}, ${jobTitle} at SPPEEDY™ Studio`,
          `${name}, ${jobTitle} | SPPEEDY™`,
        ]
      : []),
    `${name} | Team Member at SPPEEDY™ Creative Studio`,
    `${name} | SPPEEDY™ Creative Studio`,
  ];
  const fits = candidates.filter((c) => c.length <= TITLE_MAX);
  return (
    fits.find((c) => c.length >= TITLE_MIN) ??
    [...fits].sort((a, b) => b.length - a.length)[0] ??
    `${name} | SPPEEDY™`.slice(0, TITLE_MAX)
  );
}

/** Starts from the bio and adds facts until the description is 120-155 characters. */
function authorMetaDescription(author: {
  name: string;
  jobTitle: string;
  bio: string;
  expertise: string[];
}): string {
  const sentences = [author.bio.trim()].filter(Boolean);
  const topics = author.expertise.slice(0, 3).join(', ');
  const extras = [
    topics ? `Expertise: ${topics}.` : '',
    `${author.name}${author.jobTitle ? `, ${author.jobTitle},` : ''} works with the SPPEEDY™ remote-first studio on SEO, social media, video and Next.js builds.`,
  ];
  let text = sentences.join(' ');
  for (const extra of extras) {
    if (text.length >= DESC_MIN) break;
    if (extra) text = text ? `${text} ${extra}` : extra;
  }
  if (text.length <= DESC_MAX) return text;
  const cut = text.slice(0, DESC_MAX - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > DESC_MIN ? lastSpace : cut.length).trimEnd().replace(/[,;:.]$/, '')}…`;
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = await getPublishedAuthorBySlug(slug);
  if (!author) return {};
  const title = authorMetaTitle(author.name, author.jobTitle);
  const description = authorMetaDescription(author);
  return pageMetadata({
    title,
    description,
    path: authorPath(author.slug),
    image: author.photoUrl || undefined,
  });
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = await getPublishedAuthorBySlug(slug);
  if (!author) notFound();

  const path = authorPath(author.slug);
  const articles = (await getAllArticles()).filter(
    (a) => a.authors?.[0]?.slug === author.slug && !a.noindex
  );
  const title = `${author.name} | SPPEEDY™`;

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('AboutPage', path, title, author.bio),
          { ...personSchema(author), mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` } },
          breadcrumbSchema([
            { name: 'Studio', path: '/studio' },
            { name: author.name, path },
          ]),
          ...(articles.length
            ? [itemListSchema(articles.map((a) => ({ name: a.title, path: `/blogs/${a.slug}` })))]
            : []),
        ]}
      />

      <div className="max-w-[900px] w-full mx-auto px-gutter-lg pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        <Breadcrumbs items={[{ name: 'Studio', path: '/studio' }, { name: author.name }]} />

        <header className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg border-b-2 border-ink pb-gutter-lg">
          <AuthorAvatar author={author} size={144} />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-primary">
              {AUTHOR_ROLE_LABEL[author.role]} at SPPEEDY™
            </span>
            <h1 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
              {author.name}
            </h1>
            {author.jobTitle && (
              <p className="font-hand text-hand-lg text-light-primary">{author.jobTitle}</p>
            )}
          </div>
        </header>

        <section aria-label="About" className="flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface leading-relaxed text-pretty">
            {author.bio}
          </p>
          {author.expertise.length > 0 && (
            <ul className="flex flex-wrap gap-gutter-sm" aria-label="Areas of expertise">
              {author.expertise.map((item) => (
                <li
                  key={item}
                  className="rounded-full border-2 border-ink bg-light-surface px-gutter-md py-1 font-label text-label-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
          {author.links.length > 0 && (
            <p className="flex flex-wrap items-center gap-gutter-md font-label text-label-lg">
              {author.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="underline text-light-primary hover:text-light-on-surface"
                >
                  {link.label}
                </a>
              ))}
            </p>
          )}
        </section>

        <section aria-labelledby="author-posts" className="flex flex-col gap-gutter-md">
          <h2 id="author-posts" className="font-headline text-headline-md uppercase">
            Articles by {author.name}
          </h2>
          {articles.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant">
              No articles published yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-gutter-md">
              {articles.map((a) => (
                <li key={a.slug} className="border-t-2 border-ink pt-gutter-md flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    {a.categoryLabel} · {formatDisplayDate(a.publishedAt)}
                  </span>
                  <Link
                    href={`/blogs/${a.slug}`}
                    className="font-title text-title-lg underline hover:text-light-primary"
                  >
                    {a.title}
                  </Link>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {a.excerpt}
                  </p>
                  <Link
                    href={`/blogs/${a.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg uppercase text-light-primary"
                  >
                    Read <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="pt-gutter-md border-t-2 border-ink">
          <Link
            href="/studio"
            className="font-label text-label-lg uppercase underline hover:text-light-primary"
          >
            ← Meet the studio
          </Link>
        </div>
      </div>
    </>
  );
}
