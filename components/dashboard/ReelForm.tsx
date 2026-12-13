'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { acceptFor, uploadMedia } from '@/components/dashboard/upload-media';
import { ErrorText, VoicePicker, card, input, label, primary, useAction } from '@/components/dashboard/reel-ui';
import type { Language, ReelRef, ReelSettings } from '@/lib/reel-types';

export function ReelForm({ settings }: { settings: ReelSettings }) {
  const router = useRouter();
  const { busy, error, setError, run } = useAction();
  const [form, setForm] = useState({ title: '', script: '', addonPrompt: '', lockScript: false });
  const [language, setLanguage] = useState<Language>(settings.default_language);
  const [voice, setVoice] = useState('');
  const [refs, setRefs] = useState<ReelRef[]>([]);
  const [progress, setProgress] = useState('');

  const bind = (key: 'title' | 'script' | 'addonPrompt') => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  async function addImages(files: File[]) {
    setError('');
    if (refs.length + files.length > 6) return setError('At most 6 reference images.');
    try {
      for (const file of files) {
        const url = await uploadMedia('image', file, (p) => setProgress(`Uploading ${file.name}… ${p}%`));
        setRefs((list) => [...list, { url, name: file.name, purpose: 'style' }]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not upload the image.');
    }
    setProgress('');
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (await run('/api/admin/reels', 'POST', { ...form, language, voice, refs })) {
      router.push('/dashboard/reels');
      router.refresh();
    }
  }

  return (
    <form onSubmit={submit} className={card}>
      <label className={label}>
        Title (optional)
        <input className={input} maxLength={90} {...bind('title')} />
      </label>
      <label className={label}>
        Script
        <textarea className={input} required rows={8} {...bind('script')} />
      </label>
      <label className={label}>
        Add-on prompt (optional)
        <textarea className={input} rows={3} placeholder="Mood, audience, offer, anything special" {...bind('addonPrompt')} />
      </label>
      <label className={label}>
        Voiceover language
        <select
          className={input}
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value as Language);
            setVoice('');
          }}
        >
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
      </label>
      <VoicePicker name="voice" language={language} value={voice} onChange={setVoice} fallback={settings[`voice_${language}`]} />
      <label className={label}>
        Reference images (up to 6)
        <input
          type="file"
          multiple
          accept={acceptFor('image')}
          disabled={!!progress}
          onChange={(e) => {
            void addImages(Array.from(e.target.files ?? []));
            e.target.value = '';
          }}
        />
      </label>
      {refs.map((r, i) => (
        <div key={r.url} className="flex flex-wrap items-center gap-gutter-md font-body text-body-md">
          <span>{r.name}</span>
          <select
            className="border-2 border-ink rounded-DEFAULT px-gutter-sm py-1"
            value={r.purpose}
            onChange={(e) =>
              setRefs((list) => list.map((x, j) => (j === i ? { ...x, purpose: e.target.value as ReelRef['purpose'] } : x)))
            }
          >
            <option value="style">Copy this style</option>
            <option value="include">Show this image in the video</option>
          </select>
          <button type="button" className="underline text-crimson cursor-pointer" onClick={() => setRefs((list) => list.filter((_, j) => j !== i))}>
            Remove
          </button>
        </div>
      ))}
      {progress && <p className="font-body text-body-md">{progress}</p>}
      <label className="flex items-center gap-gutter-sm font-body text-body-md">
        <input type="checkbox" checked={form.lockScript} onChange={(e) => setForm((f) => ({ ...f, lockScript: e.target.checked }))} />
        Don&apos;t change my script or hook
      </label>
      <ErrorText error={error} />
      <button type="submit" className={primary} disabled={busy || !!progress}>
        {busy ? 'Saving…' : 'Add to queue'}
      </button>
    </form>
  );
}
