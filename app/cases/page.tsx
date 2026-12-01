import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CasesExplorer } from '@/components/CasesExplorer';

export const metadata: Metadata = {
  title: 'Cases — SCRIBBLE™ Creative Studio',
  description:
    'Real client outcomes and recent receipts across Social Media, Digital Marketing, Video Editing, Software Engineering, and SEO.',
};

export default async function CasesPage({
  searchParams,
}: {
  searchParams: Promise<{ case?: string }>;
}) {
  const params = await searchParams;
  const initialSlug = typeof params?.case === 'string' ? params.case : null;

  return (
    <>
      <CasesExplorer initialSlug={initialSlug} />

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
