'use client';

import React, { useState } from 'react';

export function UnsubscribeButton({ email, token }: { email: string; token: string }) {
  const [state, setState] = useState<'idle' | 'working' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setError(null);
    setState('working');
    try {
      const res = await fetch('/api/newsletter/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Could not unsubscribe. Please try again.');
        setState('idle');
        return;
      }
      setState('done');
    } catch {
      setError('Network error. Please try again.');
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <p role="status" className="font-body text-body-lg">
        Done. {email} will no longer get our newsletter.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-sm items-start">
      <button
        type="button"
        onClick={handleClick}
        disabled={state === 'working'}
        className="inline-flex items-center px-gutter-xl py-gutter-sm rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase cursor-pointer disabled:opacity-60"
      >
        {state === 'working' ? 'Working...' : 'Confirm unsubscribe'}
      </button>
      {error && (
        <span role="alert" className="font-body text-label-sm text-crimson">
          {error}
        </span>
      )}
    </div>
  );
}
