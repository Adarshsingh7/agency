'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '@/lib/scribble-data';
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

export function CasesExplorer({ initialSlug }: { initialSlug?: string | null }) {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(() => {
    if (!initialSlug) return null;
    return CASE_STUDIES.find((c) => c.slug === initialSlug) ?? null;
  });

  useEffect(() => {
    if (!selectedCase) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedCase]);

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
            RECENT RECEIPTS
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
                  <button
                    type="button"
                    onClick={() => setSelectedCase(item)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT"
                    aria-label={`Open full case breakdown for ${item.client}`}
                  >
                    <SketchVisualSlot visual={item.visual} heightClass="h-56" />
                  </button>

                  <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                    <span className="font-label text-label-sm uppercase text-light-primary">
                      {item.servicesLabel}
                    </span>
                    <span className="font-hand text-hand-md text-crimson tabular-nums">
                      {item.metric}
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-md uppercase">
                    <button
                      type="button"
                      onClick={() => setSelectedCase(item)}
                      className="text-left hover:text-light-primary transition-colors cursor-pointer"
                    >
                      {item.headline}
                    </button>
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
                    <button
                      type="button"
                      onClick={() => setSelectedCase(item)}
                      className="font-label text-label-lg uppercase text-light-on-surface hover:text-light-primary underline cursor-pointer whitespace-nowrap"
                    >
                      Read Breakdown
                    </button>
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

      {/* Case Breakdown Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface border-2 border-ink sketch-border p-gutter-xl ink-shadow flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-md border-b-2 border-ink pb-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-primary">
                  {selectedCase.servicesLabel} · {selectedCase.timeframe}
                </span>
                <h3
                  id="case-modal-title"
                  className="font-headline text-headline-lg uppercase text-light-on-surface"
                >
                  {selectedCase.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case breakdown"
                className="w-10 h-10 rounded-full border-2 border-ink bg-light-surface-container-lowest flex items-center justify-center ink-shadow-sm cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {selectedCase.breakdown.results.map((res) => (
                <div
                  key={res.label}
                  className="bg-ochre text-on-ochre border-2 border-ink rounded-DEFAULT p-gutter-md flex flex-col gap-1"
                >
                  <span className="font-label text-label-sm uppercase">
                    {res.label}
                  </span>
                  <span className="font-headline text-headline-md tabular-nums">
                    {res.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-hand text-hand-md text-light-primary">
                the problem
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                {selectedCase.breakdown.challenge}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-hand text-hand-md text-light-primary">
                what we shipped
              </span>
              <ul className="flex flex-col gap-2">
                {selectedCase.breakdown.execution.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-gutter-lg py-gutter-sm rounded-full border-2 border-ink bg-light-surface-container-lowest font-label text-label-lg uppercase cursor-pointer"
              >
                Close
              </button>
              <Link
                href={`/contact?service=${encodeURIComponent(selectedCase.primaryService)}&ref=${encodeURIComponent(selectedCase.client)}`}
                className="inline-flex items-center gap-2 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase"
              >
                <span>Build Similar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
