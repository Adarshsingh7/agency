import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  breadcrumbSchema,
  pageMetadata,
  webPageSchema,
} from '@/lib/seo';

const TITLE = 'Terms of Service | SPPEEDY™ Creative Studio';
const DESCRIPTION =
  'Terms of use and general service engagement terms for SPPEEDY™ Creative Studio.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', '/terms', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Terms of Service', path: '/terms' }]),
        ]}
      />
      <article className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg">
        <header className="flex flex-col gap-gutter-sm border-b-2 border-ink pb-gutter-lg">
          <span className="font-label text-label-sm uppercase text-light-primary">
            Legal · Updated December 2026
          </span>
          <h1 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
            TERMS OF SERVICE
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            By accessing this website, you agree to these terms. Client project
            deliverables, timelines, and payment schedules are governed by your
            signed project proposal or statement of work.
          </p>
        </header>

        <section className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface">
          <h2 className="font-headline text-headline-md uppercase">
            1. Scope &amp; Proposals
          </h2>
          <p className="text-light-on-surface-variant">
            Every social media, SEO, digital marketing, video editing, or
            software development engagement is scoped individually in writing
            before work begins.
          </p>

          <h2 className="font-headline text-headline-md uppercase">
            2. Intellectual Property
          </h2>
          <p className="text-light-on-surface-variant">
            Website copy, illustrations, and code on this site belong to{' '}
            {SITE_NAME}. Upon full payment for client engagements, agreed
            deliverables transfer to the client as specified in the project
            agreement.
          </p>

          <h2 className="font-headline text-headline-md uppercase">
            3. Liability
          </h2>
          <p className="text-light-on-surface-variant">
            This website is provided &ldquo;as is&rdquo; for informational
            purposes. Search rankings, ad performance, and social reach depend
            on third-party platforms and market conditions outside our direct
            control.
          </p>

          <h2 className="font-headline text-headline-md uppercase">
            4. Contact
          </h2>
          <p className="text-light-on-surface-variant">
            {SITE_NAME} · {SITE_LOCATION.label} ·{' '}
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="text-light-primary underline"
            >
              {SITE_EMAIL}
            </a>
          </p>
        </section>

        <footer className="pt-gutter-md border-t-2 border-ink">
          <Link
            href="/contact"
            className="font-label text-label-lg uppercase text-light-primary underline"
          >
            Start a project →
          </Link>
        </footer>
      </article>
    </>
  );
}
