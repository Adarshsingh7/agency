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

const TITLE = 'Privacy Policy | SPPEEDY™ Creative Studio';
const DESCRIPTION =
  'How SPPEEDY™ Creative Studio collects, uses and protects contact and project inquiry information.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', '/privacy', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Privacy Policy', path: '/privacy' }]),
        ]}
      />
      <article className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg">
        <header className="flex flex-col gap-gutter-sm border-b-2 border-ink pb-gutter-lg">
          <span className="font-label text-label-sm uppercase text-light-primary">
            Legal · Updated December 2026
          </span>
          <h1 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
            PRIVACY POLICY
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {SITE_NAME} respects your privacy. This policy explains what
            information we collect when you visit our website or contact us, and
            how we handle it.
          </p>
        </header>

        <section className="flex flex-col gap-gutter-md font-body text-body-md text-light-on-surface">
          <h2 className="font-headline text-headline-md uppercase">
            1. Information We Collect
          </h2>
          <p className="text-light-on-surface-variant">
            When you submit a project inquiry or subscribe to updates, we collect
            the details you provide—such as your name, email address, company
            or project brief. We do not sell, rent, or trade your personal
            information to third parties.
          </p>
          <p className="text-light-on-surface-variant">
            If you subscribe to our newsletter, we store your email address and
            the date you signed up in our database, and send you a welcome
            email. Every email includes a link to unsubscribe, after which we
            stop sending updates to that address.
          </p>

          <h2 className="font-headline text-headline-md uppercase">
            2. How We Use Information
          </h2>
          <p className="text-light-on-surface-variant">
            We use your information solely to reply to your inquiry, scope and
            deliver requested creative or engineering services, and send
            occasional updates if you opted in.
          </p>

          <h2 className="font-headline text-headline-md uppercase">
            3. Data Retention &amp; Rights
          </h2>
          <p className="text-light-on-surface-variant">
            You may request access to, correction of, or deletion of your
            contact records at any time by emailing{' '}
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="text-light-primary underline"
            >
              {SITE_EMAIL}
            </a>
            .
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
            Questions? Contact us →
          </Link>
        </footer>
      </article>
    </>
  );
}
