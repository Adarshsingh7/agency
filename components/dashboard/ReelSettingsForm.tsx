'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ErrorText, VoicePicker, card, input, label, primary, useAction } from '@/components/dashboard/reel-ui';
import type { Language, ReelSettings } from '@/lib/reel-types';

const FIELDS = [
  ['daily_limit', 'Reels per day'],
  ['brand_handle', 'Instagram handle'],
  ['brand_cta', 'Call to action'],
  ['drive_folder_id', 'Drive folder ID (optional)'],
] as const;

export function ReelSettingsForm({ settings }: { settings: ReelSettings }) {
  const router = useRouter();
  const { busy, error, run } = useAction();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const set = (key: keyof ReelSettings, value: string) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: value }));
  };

  return (
    <form
      className={card}
      onSubmit={async (e) => {
        e.preventDefault();
        if (await run('/api/admin/reels/settings', 'PUT', form)) {
          setSaved(true);
          router.refresh();
        }
      }}
    >
      <label className={label}>
        Default voiceover language
        <select className={input} value={form.default_language} onChange={(e) => set('default_language', e.target.value as Language)}>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>
      </label>
      <VoicePicker name="voice_english" language="english" value={form.voice_english} onChange={(v) => set('voice_english', v)} />
      <VoicePicker name="voice_hindi" language="hindi" value={form.voice_hindi} onChange={(v) => set('voice_hindi', v)} />
      <div className="grid gap-gutter-md sm:grid-cols-2">
        {FIELDS.map(([key, text]) => (
          <label key={key} className={label}>
            {text}
            <input className={input} value={form[key]} onChange={(e) => set(key, e.target.value)} />
          </label>
        ))}
        <label className={label}>
          YouTube visibility
          <select className={input} value={form.youtube_privacy} onChange={(e) => set('youtube_privacy', e.target.value)}>
            <option value="public">Public</option>
            <option value="unlisted">Unlisted</option>
            <option value="private">Private</option>
          </select>
        </label>
      </div>
      <label className={label}>
        Base prompt for Claude
        <textarea className={input} rows={10} value={form.base_prompt} onChange={(e) => set('base_prompt', e.target.value)} />
      </label>
      <ErrorText error={error} />
      {saved && <p role="status">Saved.</p>}
      <button type="submit" className={primary} disabled={busy}>
        Save settings
      </button>
    </form>
  );
}
