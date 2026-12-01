'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '@/lib/scribble-data';
import { SketchVisualSlot } from './SketchVisualSlot';
import { DoodlePaperclip } from './Doodles';

const TOPIC_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'smm', label: 'SMM' },
  { id: 'seo', label: 'SEO' },
  { id: 'video', label: 'Video' },
  { id: 'dev', label: 'Dev' },
] as const;

type TopicFilter = (typeof TOPIC_OPTIONS)[number]['id'];

export function BlogsExplorer() {
  const [activeTopic, setActiveTopic] = useState<TopicFilter>('all');
  const [openArticle, setOpenArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!openArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [openArticle]);

  const featuredArticle = BLOG_ARTICLES.find((a) => a.featured);
  const gridArticles = BLOG_ARTICLES.filter((a) => !a.featured);

  const showFeatured =
    featuredArticle &&
    (activeTopic === 'all' || featuredArticle.topic.includes(activeTopic));

  const visibleGridArticles =
    activeTopic === 'all'
      ? gridArticles
      : gridArticles.filter((a) => a.topic.includes(activeTopic));

  return (
    <>
      {/* Blog Hero + Category Filter */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-hand text-hand-lg text-light-primary -rotate-1">
            notes from the studio desk!
          </span>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            fresh ink weekly ✦
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b-2 border-ink pb-gutter-xl">
          <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
            THE SKETCHBOOK BLOG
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
                  {featuredArticle.author} · {featuredArticle.readTime}
                </span>
              </div>
              <h2 className="font-headline text-headline-lg uppercase text-on-blush text-balance">
                {featuredArticle.title}
              </h2>
              <p className="font-body text-body-lg text-on-blush text-pretty">
                {featuredArticle.excerpt}
              </p>
              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setOpenArticle(featuredArticle)}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase cursor-pointer"
                >
                  Read Full Essay
                </button>
              </div>
            </div>
          </article>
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
                  <button
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <SketchVisualSlot visual={article.visual} heightClass="h-48" />
                  </button>

                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      {article.categoryLabel}
                    </span>
                    <span className="font-hand text-hand-md text-light-primary">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md uppercase">
                    <button
                      type="button"
                      onClick={() => setOpenArticle(article)}
                      className="text-left hover:text-light-primary transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>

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
                  <span className="font-label text-label-lg uppercase text-light-primary">
                    By {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="inline-flex items-center gap-1 font-label text-label-lg uppercase text-light-on-surface hover:text-light-primary underline cursor-pointer whitespace-nowrap"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Essay Reader Modal */}
      {openArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4"
          onClick={() => setOpenArticle(null)}
        >
          <article
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface border-2 border-ink sketch-border p-gutter-xl ink-shadow flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md border-b-2 border-ink pb-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  {openArticle.categoryLabel} · {openArticle.readTime}
                </span>
                <h2
                  id="blog-modal-title"
                  className="font-headline text-headline-lg uppercase text-light-on-surface"
                >
                  {openArticle.title}
                </h2>
                <span className="font-hand text-hand-md text-crimson">
                  {openArticle.author} — {openArticle.authorRole}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label="Close essay"
                className="w-10 h-10 rounded-full border-2 border-ink bg-light-surface-container-lowest flex items-center justify-center ink-shadow-sm cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {openArticle.content.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-lg text-light-on-surface leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                className="px-gutter-lg py-gutter-sm rounded-full border-2 border-ink bg-light-surface-container-lowest font-label text-label-lg uppercase cursor-pointer"
              >
                Back to Blog
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-gutter-xl py-gutter-sm rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
