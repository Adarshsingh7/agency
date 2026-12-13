'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { VideoRequest } from '@/lib/video-types';

const input = 'border-2 border-ink rounded-DEFAULT bg-light-surface px-gutter-sm py-1 font-body text-body-md';
const label = 'flex flex-col gap-1 font-label text-label-sm uppercase';

const asText = (n: number | null) => (n === null ? '' : String(n));
const asNumber = (s: string) => (s.trim() === '' ? null : Number(s));

export function VideoResultForm({ video }: { video: VideoRequest }) {
  const router = useRouter();
  const initial = {
    score: asText(video.score),
    views: asText(video.views),
    watchSeconds: asText(video.watchSeconds),
    videoUrl: video.videoUrl,
    notes: video.notes,
  };
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const bind = (key: keyof typeof initial) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setMessage('');
      setForm((f) => ({ ...f, [key]: e.target.value }));
    },
  });

  async function send(method: 'PATCH' | 'DELETE') {
    setBusy(true);
    setMessage('');
    try {
      const res = await fetch(`/api/admin/videos/${video.id}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body:
          method === 'PATCH'
            ? JSON.stringify({
                score: asNumber(form.score),
                views: asNumber(form.views),
                watchSeconds: asNumber(form.watchSeconds),
                videoUrl: form.videoUrl,
                notes: form.notes,
              })
            : undefined,
      });
      if (res.ok) {
        setMessage('Saved.');
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setMessage(data?.error ?? 'Could not save.');
      }
    } catch {
      setMessage('Could not save.');
    }
    setBusy(false);
  }

  return (
    <form
      className="flex flex-col gap-gutter-sm border-t border-ink/30 pt-gutter-sm"
      onSubmit={(e) => {
        e.preventDefault();
        void send('PATCH');
      }}
    >
      <div className="flex flex-wrap gap-gutter-md">
        <label className={label}>
          Score / 10
          <input className={`${input} w-28`} type="number" min={0} max={10} step={0.1} {...bind('score')} />
        </label>
        <label className={label}>
          Views
          <input className={`${input} w-32`} type="number" min={0} step={1} {...bind('views')} />
        </label>
        <label className={label}>
          Avg watch (s)
          <input className={`${input} w-28`} type="number" min={0} step={0.1} {...bind('watchSeconds')} />
        </label>
        <label className={`${label} flex-1 min-w-[220px]`}>
          Video link
          <input className={input} type="url" placeholder="https://" {...bind('videoUrl')} />
        </label>
      </div>
      <label className={label}>
        Rating notes
        <textarea className={input} rows={2} {...bind('notes')} />
      </label>
      <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-lg">
        <button type="submit" disabled={busy} className="underline font-bold hover:text-light-primary disabled:opacity-40 cursor-pointer">
          Save
        </button>
        {video.videoUrl && (
          <a href={video.videoUrl} target="_blank" rel="noreferrer" className="underline">
            Watch
          </a>
        )}
        <button
          type="button"
          disabled={busy}
          className="underline text-crimson disabled:opacity-40 cursor-pointer"
          onClick={() => {
            if (window.confirm(`Delete "${video.title}"? This cannot be undone.`)) void send('DELETE');
          }}
        >
          Delete
        </button>
        {message && <span role="status">{message}</span>}
      </div>
    </form>
  );
}
