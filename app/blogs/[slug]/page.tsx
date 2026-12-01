import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES } from '@/lib/scribble-data';
import { SketchVisualSlot } from '@/components/SketchVisualSlot';
import { NewsletterStrip } from '@/components/NewsletterStrip';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  OG_IMAGE,
  absoluteUrl,
  breadcrumbSchema,
  pageMetadata,
  webPageSchema,
} from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blogs/${article.slug}`,
    type: 'article',
    authors: [article.author],
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const path = `/blogs/${article.slug}`;
  const sharesTopic = (other: (typeof BLOG_ARTICLES)[number]) =>
    Number(other.topic.some((t) => article.topic.includes(t)));
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => sharesTopic(b) - sharesTopic(a))
    .slice(0, 3);

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', path, article.seoTitle, article.seoDescription),
          breadcrumbSchema([
            { name: 'Blog', path: '/blogs' },
            { name: article.title, path },
          ]),
          {
            '@type': 'BlogPosting',
            '@id': `${absoluteUrl(path)}#article`,
            headline: article.title,
            description: article.seoDescription,
            image: absoluteUrl(OG_IMAGE.url),
            articleBody: article.content.join('\n\n'),
            author: {
              '@type': 'Person',
              name: article.author,
              jobTitle: article.authorRole,
            },
            publisher: { '@id': ORGANIZATION_ID },
            mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
            inLanguage: 'en',
          },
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
            {article.author} — {article.authorRole}
          </p>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {article.excerpt}
          </p>
        </header>

        <SketchVisualSlot
          visual={article.visual}
          heightClass="h-64"
          contain={article.featured}
          priority
        />

        <div className="flex flex-col gap-gutter-md">
          {article.content.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-lg text-light-on-surface leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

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
