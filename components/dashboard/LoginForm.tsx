'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function LoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not sign in.');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.');
      setBusy(false);
    }
  }

  return (
    <div className="flex-1 min-h-screen flex items-center justify-center bg-light-surface-container-low px-gutter-lg">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-light-surface border-2 border-ink sketch-border ink-shadow p-gutter-xl flex flex-col gap-gutter-md"
      >
        <h1 className="font-headline text-headline-lg uppercase">Studio dashboard</h1>
        {!configured && (
          <p className="font-body text-body-md text-crimson">
            Set <code>ADMIN_PASSWORD</code> (8+ characters) in <code>.env.local</code> or
            your Vercel environment variables, then restart.
          </p>
        )}
        <label className="flex flex-col gap-1 font-label text-label-lg">
          Password
          <input
            type="password"
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="sketch-input border-2 border-ink bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md"
          />
        </label>
        {error && (
          <p role="alert" className="font-body text-body-md text-crimson">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !password}
          className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase disabled:opacity-50"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
