'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogArticle } from '@/lib/scribble-data';
import { SketchVisualSlot } from './SketchVisualSlot';
import { DoodlePaperclip } from './Doodles';
import { AuthorAvatar } from './AuthorCard';

const TOPIC_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'smm', label: 'SMM' },
  { id: 'seo', label: 'SEO' },
  { id: 'video', label: 'Video' },
  { id: 'dev', label: 'Dev' },
] as const;

type TopicFilter = (typeof TOPIC_OPTIONS)[number]['id'];

export function BlogsExplorer({ articles }: { articles: BlogArticle[] }) {
  const [activeTopic, setActiveTopic] = useState<TopicFilter>('all');
  const featuredArticle = articles.find((a) => a.featured);
  // Any other featured article still shows up in the grid.
  const gridArticles = articles.filter((a) => a !== featuredArticle);

  const showFeatured =
    featuredArticle &&
    (activeTopic === 'all' || featuredArticle.topic.includes(activeTopic));

  const visibleGridArticles =
    activeTopic === 'all'
      ? gridArticles
      : gridArticles.filter((a) => a.topic.includes(activeTopic));

  // Pinned posts get their own "Start here" row. They stay in the grid too,
  // and the featured essay is not repeated here.
  const importantArticles = articles
    .filter((a) => a.important && !a.noindex && a !== featuredArticle)
    .sort(
      (a, b) =>
        (a.importantOrder ?? 0) - (b.importantOrder ?? 0) ||
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 3);

  return (
    <>
      {/* Blog Hero + Category Filter */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-hand text-hand-lg text-light-primary -rotate-1">
            notes from the studio desk!
          </span>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            filter by topic ✦
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b-2 border-ink pb-gutter-xl">
          <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
            THE SKETCHBOOK BLOG{' '}
            <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
              SEO, social media, video &amp; web dev notes
            </span>
          </h1>

          <div
            className="flex flex-wrap gap-gutter-sm"
            role="group"
            aria-label="Filter articles by topic"
          >
            {TOPIC_OPTIONS.map((topic) => {
              const active = activeTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full border-2 border-ink font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-ochre text-on-ochre'
                      : 'bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Lead Article */}
      {showFeatured && featuredArticle && (
        <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-gutter-xl">
          <article className="relative bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-xl ink-shadow -rotate-1 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-8 -rotate-12 z-10" />

            <div className="lg:col-span-5 bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-md">
              <SketchVisualSlot
                visual={featuredArticle.visual}
                heightClass="h-60"
                contain
                priority
              />
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-crimson">
                  Featured Essay
                </span>
                <span aria-hidden="true" className="text-on-blush/50">
                  ·
                </span>
                <span className="font-hand text-hand-md text-light-primary">
                  {featuredArticle.readTime}
                </span>
                {(featuredArticle.authors?.[0]?.name || featuredArticle.author) && (
                  <>
                    <span aria-hidden="true" className="text-on-blush/50">
                      ·
                    </span>
                    <span className="font-hand text-hand-md text-light-primary">
                      By {featuredArticle.authors?.[0]?.name || featuredArticle.author}
                    </span>
                  </>
                )}
              </div>
              <h2 className="font-headline text-headline-lg uppercase text-on-blush text-balance">
                {featuredArticle.title}
              </h2>
              <p className="font-body text-body-lg text-on-blush text-pretty">
                {featuredArticle.excerpt}
              </p>
              <div className="pt-gutter-xs">
                <Link
                  href={`/blogs/${featuredArticle.slug}`}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase"
                >
                  Read Full Essay
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Important posts */}
      {activeTopic === 'all' && importantArticles.length > 0 && (
        <section
          aria-labelledby="start-here"
          className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-gutter-xl flex flex-col gap-gutter-md"
        >
          <h2 id="start-here" className="font-headline text-headline-lg uppercase text-light-on-surface">
            Start here
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {importantArticles.map((article) => (
              <li key={article.id} className="h-full">
                <Link
                  href={`/blogs/${article.slug}`}
                  className="h-full flex flex-col justify-between gap-gutter-md bg-ochre text-on-ochre border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-sm uppercase">
                      ★ Important · {article.categoryLabel}
                    </span>
                    <h3 className="font-title text-title-lg">{article.title}</h3>
                    <p className="font-body text-body-md text-pretty">{article.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-lg uppercase">
                    <span>Read now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Loose Off-Grid Article Grid */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {visibleGridArticles.map((article) => {
            const cardColors =
              article.variant === 'periwinkle'
                ? 'bg-light-secondary-container text-light-on-secondary-container'
                : 'bg-light-surface-container-lowest text-light-on-surface';

            return (
              <article
                key={article.id}
                className={`h-full ${cardColors} border-2 border-ink sketch-border p-gutter-lg ink-shadow ${article.tilt} flex flex-col justify-between gap-gutter-md`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <Link
                    href={`/blogs/${article.slug}`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <SketchVisualSlot visual={article.visual} heightClass="h-48" />
                  </Link>

                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      {article.categoryLabel}
                    </span>
                    <span className="font-hand text-hand-md text-light-primary">
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-md uppercase">
                    <Link
                      href={`/blogs/${article.slug}`}
                      className="text-left hover:text-light-primary transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p
                    className={`font-body text-body-md text-pretty ${
                      article.variant === 'default'
                        ? 'text-light-on-surface-variant'
                        : ''
                    }`}
                  >
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-gutter-sm border-t-2 border-ink flex items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-lg uppercase text-light-primary flex items-center gap-gutter-xs min-w-0">
                    {article.authors?.[0] && (
                      <AuthorAvatar author={article.authors[0]} size={28} />
                    )}
                    <span className="truncate">
                      {article.authors?.[0]
                        ? `By ${article.authors[0].name}`
                        : article.author
                          ? `By ${article.author}`
                          : 'Studio note'}
                    </span>
                  </span>
                  <Link
                    href={`/blogs/${article.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg uppercase text-light-on-surface hover:text-light-primary underline whitespace-nowrap"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
