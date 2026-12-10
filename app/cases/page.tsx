import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  DoodleArrowUpRight,
  DoodlePaperclip,
  DoodleStar,
} from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import { CasesExplorer } from '@/components/CasesExplorer';
import { CASE_STUDIES } from '@/lib/scribble-data';
import {
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
  itemListSchema,
} from '@/lib/seo';

// With no published case studies the page is a hidden placeholder; as soon as
// one is added it becomes a normal, indexable listing.
const HAS_CASES = CASE_STUDIES.length > 0;

const TITLE = HAS_CASES
  ? 'Case Studies: Web Apps, SEO & Marketing | SPPEEDY™'
  : 'Case Studies Coming Soon | SPPEEDY™ Studio';
const DESCRIPTION = HAS_CASES
  ? 'What we have built and how: case studies from SPPEEDY™, a remote-first creative and engineering studio, with the problem, the work and what we can prove.'
  : 'Case studies from SPPEEDY™, a remote-first creative and engineering studio serving clients worldwide, are coming soon.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/cases',
  noindex: !HAS_CASES,
});

export default function CasesPage() {
  if (HAS_CASES) {
    return (
      <>
        <JsonLd
          graph={[
            webPageSchema('CollectionPage', '/cases', TITLE, DESCRIPTION),
            breadcrumbSchema([{ name: 'Case Studies', path: '/cases' }]),
            itemListSchema(
              CASE_STUDIES.map((c) => ({
                name: c.shortTitle,
                path: `/cases/${c.slug}`,
              }))
            ),
          ]}
        />
        <CasesExplorer />
      </>
    );
  }

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', '/cases', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Case Studies', path: '/cases' }]),
        ]}
      />
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm -rotate-1">
            <span className="font-hand text-hand-lg text-light-primary">
              proof over promises!
            </span>
            <DoodleArrowUpRight className="w-10 h-6 text-light-primary" />
          </div>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            fresh client breakdowns soon ✦
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end border-b-2 border-ink pb-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              CASE STUDIES{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                real metrics &amp; client breakdowns — coming soon
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We&apos;ll publish client work here once we have results we can
              show and permission to share them.
            </p>
          </div>
        </div>

        <article className="relative bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-xl ink-shadow -rotate-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-8 -rotate-12" />
          <DoodleStar className="w-8 h-8 text-ochre absolute -bottom-4 -right-3 rotate-12" />
          <div className="flex flex-col gap-gutter-xs max-w-[680px]">
            <span className="font-label text-label-sm uppercase text-light-primary">
              In Progress · Client Archive
            </span>
            <h2 className="font-headline text-headline-lg uppercase text-on-blush">
              WANT TO BE ONE OF OUR FEATURED BUILDS?
            </h2>
            <p className="font-body text-body-md text-on-blush text-pretty">
              Tell us what you&apos;re launching—SMM, technical SEO, retention
              video editing, or a custom Next.js build—and we&apos;ll reply
              within 24 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap shrink-0"
          >
            Start a Project
          </Link>
        </article>
      </section>
    </>
  );
}
