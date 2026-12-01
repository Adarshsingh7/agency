'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/scribble-data';
import { SketchVisualSlot } from './SketchVisualSlot';
import { DoodlePaperclip, DoodleStar } from './Doodles';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'smm', label: 'SMM' },
  { id: 'marketing', label: 'Digital Marketing' },
  { id: 'video', label: 'Video Editing' },
  { id: 'dev', label: 'Software Dev' },
  { id: 'seo', label: 'SEO' },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]['id'];

export function CasesExplorer() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const filteredCases =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.tags.includes(activeFilter));

  return (
    <>
      {/* Cases Hero & Filter Bar */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-hand text-hand-lg text-light-primary -rotate-1">
            real numbers, zero vanity metrics
          </span>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            filter by craft ✦
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b-2 border-ink pb-gutter-xl">
          <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
            RECENT RECEIPTS{' '}
            <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
              marketing, SEO, video &amp; web case studies
            </span>
          </h1>

          <div
            className="flex flex-wrap gap-gutter-sm"
            role="group"
            aria-label="Filter case studies by service"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full border-2 border-ink font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-ochre text-on-ochre'
                      : 'bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Sketchy Grid */}
      <section
        id="cases-grid"
        className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {filteredCases.map((item) => {
            const cardColors =
              item.variant === 'blush'
                ? 'bg-blush text-on-blush'
                : item.variant === 'periwinkle'
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container-lowest text-light-on-surface';

            return (
              <article
                key={item.id}
                className={`relative h-full ${cardColors} border-2 border-ink sketch-border p-gutter-xl ink-shadow ${item.tilt} flex flex-col justify-between gap-gutter-md`}
              >
                {item.hasPaperclip && (
                  <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-6 -rotate-12 z-10" />
                )}
                {item.hasStar && (
                  <DoodleStar className="w-8 h-8 text-ochre absolute -top-4 -right-3 rotate-12 z-10" />
                )}

                <div className="flex flex-col gap-gutter-md">
                  <Link
                    href={`/cases/${item.slug}`}
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT"
                    aria-label={`Open full case breakdown for ${item.client}`}
                  >
                    <SketchVisualSlot visual={item.visual} heightClass="h-56" />
                  </Link>

                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      {item.servicesLabel}
                    </span>
                    <span className="font-hand text-hand-md text-crimson tabular-nums">
                      {item.metric}
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-md uppercase">
                    <Link
                      href={`/cases/${item.slug}`}
                      className="text-left hover:text-light-primary transition-colors"
                    >
                      {item.headline}
                    </Link>
                  </h2>

                  <p
                    className={`font-body text-body-md text-pretty ${
                      item.variant === 'default'
                        ? 'text-light-on-surface-variant'
                        : ''
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <footer className="pt-gutter-sm border-t-2 border-ink flex items-center justify-between gap-gutter-md flex-wrap">
                  <span className="font-hand text-hand-md text-light-primary">
                    {item.timeframe}
                  </span>
                  <div className="flex items-center gap-gutter-md">
                    <Link
                      href={`/cases/${item.slug}`}
                      className="font-label text-label-lg uppercase text-light-on-surface hover:text-light-primary underline whitespace-nowrap"
                    >
                      Read Breakdown
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(item.primaryService)}&ref=${encodeURIComponent(item.client)}`}
                      className="inline-flex items-center gap-1 font-label text-label-lg uppercase text-light-primary hover:underline whitespace-nowrap"
                    >
                      <span>Build Similar</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
