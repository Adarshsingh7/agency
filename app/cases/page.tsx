import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, webPageSchema, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'Case Studies Coming Soon | SPPEEDY™ Studio';
const DESCRIPTION =
  'Case studies from SPPEEDY™, a creative and engineering studio in Kanpur, Uttar Pradesh, are coming soon.';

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
          webPageSchema('WebPage', '/cases', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Case Studies', path: '/cases' }]),
        ]}
      />
      <section className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col items-center text-center gap-gutter-lg">
        <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
          CASE STUDIES COMING SOON
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          We&apos;ll publish client work here once we have results we can show
          and permission to share them.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase"
        >
          Start a Project
        </Link>
      </section>
    </>
  );
}
