import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CasesExplorer } from '@/components/CasesExplorer';
import { CASE_STUDIES } from '@/lib/scribble-data';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, webPageSchema, breadcrumbSchema, itemListSchema } from '@/lib/seo';

const TITLE = 'Marketing, SEO & Web Case Studies | SPPEEDY™';
const DESCRIPTION =
  'See client results across social media, paid ads, video editing, software development and SEO, with the problem, the work and the numbers.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/cases',
});

export default function CasesPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('CollectionPage', '/cases', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Case Studies', path: '/cases' }]),
          itemListSchema(
            CASE_STUDIES.map((c) => ({ name: c.shortTitle, path: `/cases/${c.slug}` }))
          ),
        ]}
      />
      <CasesExplorer />

      {/* Bottom CTA Strip */}
      <section className="w-full bg-ochre text-on-ochre border-t-2 border-ink py-gutter-xl">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs text-center md:text-left">
            <span className="font-hand text-hand-lg text-light-primary">
              ready to be our next receipt?
            </span>
            <h2 className="font-headline text-headline-lg uppercase text-on-ochre">
              LET&apos;S SKETCH YOUR CAMPAIGN
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
