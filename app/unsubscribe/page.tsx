import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { UnsubscribeButton } from '@/components/UnsubscribeButton';
import { verifyUnsubscribeToken } from '@/lib/subscribers';
import { SITE_EMAIL } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Unsubscribe | SPPEEDY™' },
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

type Props = { searchParams: Promise<{ e?: string; t?: string }> };

// The button is separate on purpose: mail scanners often open links in
// emails, and opening this page alone must never unsubscribe anyone.
export default async function UnsubscribePage({ searchParams }: Props) {
  const { e = '', t = '' } = await searchParams;
  const email = e.trim().toLowerCase();
  const valid = Boolean(email) && verifyUnsubscribeToken(email, t);

  return (
    <section className="max-w-[640px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-lg uppercase text-light-on-surface">
        UNSUBSCRIBE
      </h1>
      {valid ? (
        <>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Stop sending the Sketchbook Dispatch to <strong>{email}</strong>?
          </p>
          <UnsubscribeButton email={email} token={t} />
        </>
      ) : (
        <p className="font-body text-body-lg text-light-on-surface-variant">
          This unsubscribe link is not valid. Email{' '}
          <a href={`mailto:${SITE_EMAIL}`} className="text-light-primary underline">
            {SITE_EMAIL}
          </a>{' '}
          and we will remove you.
        </p>
      )}
      <Link href="/" className="font-label text-label-lg uppercase underline text-light-primary">
        Back to the site
      </Link>
    </section>
  );
}
