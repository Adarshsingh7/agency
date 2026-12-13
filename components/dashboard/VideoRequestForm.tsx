'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { acceptFor, uploadMedia } from '@/components/dashboard/upload-media';

const input = 'w-full border-2 border-ink rounded-DEFAULT bg-light-surface px-gutter-sm py-gutter-sm font-body text-body-md';
const label = 'flex flex-col gap-1 font-label text-label-lg';
const EMPTY = { title: '', script: '', language: 'English', voice: '', audioUrl: '' };

export function VideoRequestForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [progress, setProgress] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const bind = (key: keyof typeof EMPTY) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  async function addAudio(file: File) {
    setError('');
    setProgress(0);
    try {
      const audioUrl = await uploadMedia('audio', file, setProgress);
      setForm((f) => ({ ...f, audioUrl }));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not upload the audio.');
    }
    setProgress(null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm(EMPTY);
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? 'Could not save the request.');
      }
    } catch {
      setError('Could not save the request.');
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col gap-gutter-md">
      <h2 className="font-headline text-headline-md uppercase">New video request</h2>
      <label className={label}>
        Title
        <input className={input} required {...bind('title')} />
      </label>
      <label className={label}>
        Script
        <textarea className={input} required rows={6} {...bind('script')} />
      </label>
      <div className="grid gap-gutter-md sm:grid-cols-2">
        <label className={label}>
          Language
          <input className={input} required list="video-languages" {...bind('language')} />
          <datalist id="video-languages">
            <option value="English" />
            <option value="Hindi" />
            <option value="Hinglish" />
          </datalist>
        </label>
        <label className={label}>
          Voice
          <input className={input} placeholder="e.g. young, energetic, female" {...bind('voice')} />
        </label>
      </div>
      <label className={label}>
        Audio file (optional if you named a voice)
        <input
          type="file"
          accept={acceptFor('audio')}
          disabled={progress !== null}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void addAudio(file);
            e.target.value = '';
          }}
        />
      </label>
      <label className={label}>
        Or audio link
        <input className={input} type="url" placeholder="https://" {...bind('audioUrl')} />
      </label>
      {progress !== null && <p className="font-body text-body-md">Uploading audio… {progress}%</p>}
      {error && <p role="alert" className="font-body text-body-md text-crimson">{error}</p>}
      <button
        type="submit"
        disabled={busy || progress !== null}
        className="self-start rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase disabled:opacity-50 cursor-pointer"
      >
        {busy ? 'Saving…' : 'Add request'}
      </button>
    </form>
  );
}
