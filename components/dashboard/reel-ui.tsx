'use client';

import React, { useRef, useState } from 'react';
import { VOICES, type Language } from '@/lib/reel-types';

export const input =
  'w-full border-2 border-ink rounded-DEFAULT bg-light-surface px-gutter-sm py-gutter-sm font-body text-body-md';
export const label = 'flex flex-col gap-1 font-label text-label-lg';
export const card = 'bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col gap-gutter-md';
export const primary =
  'self-start rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase disabled:opacity-50 cursor-pointer';
export const plain =
  'self-start underline font-label text-label-lg hover:text-light-primary disabled:opacity-40 cursor-pointer';

/** Calls a dashboard API and tracks the busy and error states. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function run(url: string, method: string, body?: unknown): Promise<Record<string, any> | null> {
    setBusy(true);
    setError('');
    let data = null;
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) data = json;
      else setError(json.error ?? 'Could not save.');
    } catch {
      setError('Could not reach the server.');
    }
    setBusy(false);
    return data;
  }

  return { busy, error, setError, run };
}

export const ErrorText = ({ error }: { error: string }) =>
  error ? (
    <p role="alert" className="font-body text-body-md text-crimson">
      {error}
    </p>
  ) : null;

/** Radio list of voices, each with a stored sample to listen to. */
export function VoicePicker({
  name,
  language,
  value,
  onChange,
  fallback,
}: {
  name: string;
  language: Language;
  value: string;
  onChange: (voice: string) => void;
  /** Adds a "Default" choice that uses this voice. */
  fallback?: string;
}) {
  const player = useRef<HTMLAudioElement | null>(null);
  const play = (voice: string) => {
    player.current?.pause();
    player.current = new Audio(`/voices/${language}-${voice}.wav`);
    void player.current.play();
  };
  const choices = [
    ...(fallback ? [{ value: '', voice: fallback, text: `Default (${fallback})` }] : []),
    ...VOICES[language].map((v) => ({ value: v.id as string, voice: v.id as string, text: `${v.id} · ${v.style}` })),
  ];

  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="font-label text-label-lg">{language === 'hindi' ? 'Hindi' : 'English'} voice</legend>
      <div className="grid gap-gutter-sm sm:grid-cols-2 lg:grid-cols-3">
        {choices.map((c) => (
          <div key={c.value} className="flex items-center justify-between gap-gutter-sm border-2 border-ink rounded-DEFAULT px-gutter-sm py-1">
            <label className="flex items-center gap-gutter-sm font-body text-body-md flex-1">
              <input type="radio" name={name} checked={value === c.value} onChange={() => onChange(c.value)} />
              {c.text}
            </label>
            <button type="button" className={plain} aria-label={`Play ${c.voice}`} onClick={() => play(c.voice)}>
              ▶ Play
            </button>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
