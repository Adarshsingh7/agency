import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES } from '@/lib/scribble-data';
import { getAllArticles, getArticleBySlug } from '@/lib/posts';
import { ArticleBody, InlineText } from '@/components/ArticleBody';
import { blocksToText, countWords, stripLinks } from '@/lib/article-content';
import { SketchVisualSlot } from '@/components/SketchVisualSlot';
import { NewsletterStrip } from '@/components/NewsletterStrip';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  authorPath,
  breadcrumbSchema,
  entryDates,
  formatDisplayDate,
  pageMetadata,
  personSchema,
  webPageSchema,
} from '@/lib/seo';
import { AuthorCard } from '@/components/AuthorCard';

// Built-in articles are prerendered; dashboard posts render on first request and
// are refreshed right away when saved (see lib/revalidate.ts).
export const dynamicParams = true;
export const revalidate = 300;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const dates = entryDates(article);
  return pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blogs/${article.slug}`,
    type: 'article',
    authors: [article.authors?.[0]?.name || article.author || SITE_NAME],
    publishedTime: dates.published,
    modifiedTime: dates.modified,
    image: article.imageUrl,
    keywords: article.keywords,
    canonical: article.canonicalUrl,
    noindex: article.noindex,
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const all = await getAllArticles();
  const path = `/blogs/${article.slug}`;
  const dates = entryDates(article);
  const sharesTopic = (other: (typeof all)[number]) =>
    Number(other.topic.some((t) => article.topic.includes(t)));
  const related = all
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => sharesTopic(b) - sharesTopic(a))
    .slice(0, 3);

  // A published author profile wins, then the old plain-text byline, then the studio.
  const profile = article.authors?.[0];
  const byline = profile?.name || article.author || SITE_NAME;
  const imageUrl = article.imageUrl
    ? article.imageUrl.startsWith('/')
      ? absoluteUrl(article.imageUrl)
      : article.imageUrl
    : absoluteUrl(OG_IMAGE.url);

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema(
            'WebPage',
            path,
            article.seoTitle,
            article.seoDescription,
            dates
          ),
          breadcrumbSchema([
            { name: 'Blog', path: '/blogs' },
            { name: article.title, path },
          ]),
          ...(profile ? [personSchema(profile)] : []),
          {
            '@type': 'BlogPosting',
            '@id': `${absoluteUrl(path)}#article`,
            headline: article.title,
            description: article.seoDescription,
            image: imageUrl,
            datePublished: dates.published,
            dateModified: dates.modified,
            articleBody: blocksToText(article.content),
            wordCount: countWords(article.content),
            ...(article.keywords?.length && {
              keywords: article.keywords.join(', '),
            }),
            ...(article.sources?.length && {
              citation: article.sources.map((s) => ({
                '@type': 'CreativeWork',
                name: s.label,
                url: s.url,
                publisher: { '@type': 'Organization', name: s.publisher },
              })),
            }),
            author: profile
              ? { '@id': personSchema(profile)['@id'] }
              : article.author
                ? {
                    '@type': 'Person',
                    name: article.author,
                    worksFor: { '@id': ORGANIZATION_ID },
                  }
                : { '@id': ORGANIZATION_ID },
            publisher: { '@id': ORGANIZATION_ID },
            mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
            inLanguage: 'en',
          },
          ...(article.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  '@id': `${absoluteUrl(path)}#faq`,
                  mainEntity: article.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: stripLinks(f.answer),
                    },
                  })),
                },
              ]
            : []),
        ]}
      />

      <article className="max-w-[800px] w-full mx-auto px-gutter-lg pt-gutter-xl pb-section flex flex-col gap-gutter-lg">
        <Breadcrumbs
          items={[{ name: 'Blog', path: '/blogs' }, { name: article.title }]}
        />

        <header className="flex flex-col gap-gutter-sm border-b-2 border-ink pb-gutter-lg">
          <span className="font-label text-label-sm uppercase text-light-primary">
            {article.categoryLabel} · {article.readTime}
          </span>
          <h1 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
            {article.title}
          </h1>
          <p className="font-hand text-hand-md text-crimson">
            By{' '}
            {profile ? (
              <Link href={authorPath(profile.slug)} rel="author" className="underline hover:text-light-primary">
                {byline}
              </Link>
            ) : (
              byline
            )}{' '}
            ·{' '}
            <time dateTime={dates.published}>
              {formatDisplayDate(dates.published)}
            </time>
            {dates.modified !== dates.published &&
              formatDisplayDate(dates.modified) !==
                formatDisplayDate(dates.published) && (
                <>
                  {' '}
                  · Updated{' '}
                  <time dateTime={dates.modified}>
                    {formatDisplayDate(dates.modified)}
                  </time>
                </>
              )}
          </p>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {article.excerpt}
          </p>
        </header>

        <SketchVisualSlot
          visual={article.visual}
          heightClass="h-64"
          contain={article.featured && typeof (article.visual as { src?: unknown }).src !== 'string'}
          priority
        />

        <aside
          aria-labelledby="quick-answer"
          className="bg-light-secondary-container text-light-on-secondary-container border-2 border-ink sketch-border p-gutter-lg flex flex-col gap-gutter-xs"
        >
          <span
            id="quick-answer"
            className="font-label text-label-sm uppercase text-light-primary"
          >
            Quick Answer (TL;DR)
          </span>
          <p className="font-body text-body-lg text-pretty">
            {article.seoDescription}
          </p>
        </aside>

        {article.keyTakeaways && article.keyTakeaways.length > 0 && (
          <section
            aria-labelledby="key-takeaways"
            className="bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-lg flex flex-col gap-gutter-sm"
          >
            <h2
              id="key-takeaways"
              className="font-headline text-headline-md uppercase"
            >
              Key takeaways
            </h2>
            <ul className="list-disc pl-6 flex flex-col gap-2 font-body text-body-lg leading-relaxed marker:text-crimson">
              {article.keyTakeaways.map((item, i) => (
                <li key={i}>
                  <InlineText text={item} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <ArticleBody blocks={article.content} />

        {article.faqs && article.faqs.length > 0 && (
          <section
            aria-labelledby="article-faq"
            className="flex flex-col gap-gutter-md border-t-2 border-ink pt-gutter-md"
          >
            <h2
              id="article-faq"
              className="font-headline text-headline-md uppercase"
            >
              Frequently asked questions
            </h2>
            <dl className="flex flex-col gap-gutter-md">
              {article.faqs.map((f, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <dt className="font-title text-title-lg text-light-on-surface">
                    {f.question}
                  </dt>
                  <dd className="font-body text-body-lg text-light-on-surface leading-relaxed">
                    <InlineText text={f.answer} />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {article.sources && article.sources.length > 0 && (
          <section
            aria-labelledby="article-sources"
            className="flex flex-col gap-gutter-sm border-t-2 border-ink pt-gutter-md"
          >
            <h2
              id="article-sources"
              className="font-headline text-headline-md uppercase"
            >
              Sources
            </h2>
            <ol className="list-decimal pl-6 flex flex-col gap-2 font-body text-body-md text-light-on-surface marker:text-light-primary">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-light-primary hover:text-light-on-surface"
                  >
                    {s.label}
                  </a>
                  , {s.publisher}. Checked {formatDisplayDate(s.accessedAt)}.
                </li>
              ))}
            </ol>
          </section>
        )}

        {profile ? (
          <aside aria-label="About the author" className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-primary">
              Written by
            </span>
            <AuthorCard author={profile} compact />
          </aside>
        ) : (
          <aside
            aria-label="About the author"
            className="bg-light-surface-container-low border-2 border-ink sketch-border p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-light-primary">
                Written by
              </span>
              <p className="font-headline text-headline-sm uppercase text-light-on-surface">
                {byline}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Remote-first SEO, social media, retention video, and Next.js
                engineering team at {SITE_NAME}, serving clients worldwide.
              </p>
            </div>
            <Link
              href="/studio"
              className="font-label text-label-lg uppercase text-light-primary underline whitespace-nowrap shrink-0"
            >
              Meet the Studio →
            </Link>
          </aside>
        )}

        <div className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
          <Link
            href="/blogs"
            className="font-label text-label-lg uppercase underline hover:text-light-primary"
          >
            Back to Blog
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-gutter-xl py-gutter-sm rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase"
          >
            Start a Project
          </Link>
        </div>

        <aside className="flex flex-col gap-gutter-sm" aria-labelledby="related-notes">
          <h2 id="related-notes" className="font-headline text-headline-md uppercase">
            Keep reading
          </h2>
          <ul className="flex flex-col gap-gutter-sm">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blogs/${item.slug}`}
                  className="font-body text-body-lg underline hover:text-light-primary"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      <NewsletterStrip />
    </>
  );
}
