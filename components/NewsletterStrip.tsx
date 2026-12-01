'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function NewsletterStrip() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Please enter a valid email address.');
      } else {
        setSubscribed(true);
        setEmail('');
      }
    } catch {
      setError('Could not subscribe right now. Try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="w-full bg-ochre text-on-ochre border-t-2 border-ink py-gutter-xl">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col lg:flex-row items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs text-center lg:text-left">
          <span className="font-hand text-hand-lg text-light-primary">
            one short note every friday
          </span>
          <h2 className="font-headline text-headline-lg uppercase text-on-ochre">
            GET THE SKETCHBOOK DISPATCH
          </h2>
        </div>

        <div className="flex flex-col items-center lg:items-end gap-2 w-full lg:w-auto">
          <form
            onSubmit={handleSubmit}
            className="flex flex-wrap items-center justify-center gap-gutter-md w-full lg:w-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              aria-label="Email address for newsletter"
              placeholder="you@yourbrand.com"
              className="w-full sm:w-72 px-gutter-md py-gutter-sm sketch-input bg-light-surface-container-lowest text-light-on-surface border-2 border-ink font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              {submitting ? 'Joining...' : 'Subscribe'}
            </button>
          </form>

          {subscribed && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 font-hand text-hand-md text-light-primary"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              You&apos;re on the list! ✦
            </span>
          )}
          {error && (
            <span role="alert" className="font-body text-label-sm text-crimson">
              {error}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
