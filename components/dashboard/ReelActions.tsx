'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ErrorText, card, input, label, plain, primary, useAction } from '@/components/dashboard/reel-ui';
import { PLATFORMS, REJECT_CATEGORIES, type ReelDetail } from '@/lib/reel-types';

export function ReelActions({ reel, ready }: { reel: ReelDetail; ready: Record<string, boolean> }) {
  const router = useRouter();
  const { busy, error, run } = useAction();
  const [discarding, setDiscarding] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [reason, setReason] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [views, setViews] = useState(reel.views?.toString() ?? '');
  const [watch, setWatch] = useState(reel.watchSeconds?.toString() ?? '');

  const latest = reel.versions[0];
  const sent = new Set(
    reel.publications.filter((p) => p.version === reel.version && p.status !== 'failed').map((p) => p.platform)
  );

  const patch = async (action: string, extra: object = {}) => {
    const ok = await run(`/api/admin/reels/${reel.id}`, 'PATCH', { action, ...extra });
    if (ok) router.refresh();
    return ok;
  };
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="flex flex-col gap-gutter-md">
      <ErrorText error={error} />
      <div className="flex flex-wrap items-center gap-gutter-md">
        {reel.status === 'review' && (
          <button type="button" className={primary} disabled={busy} onClick={() => patch('approve')}>
            Approve
          </button>
        )}
        {['review', 'approved'].includes(reel.status) && sent.size === 0 && (
          <button type="button" className={`${plain} text-crimson`} onClick={() => setDiscarding((v) => !v)}>
            Discard
          </button>
        )}
        {['failed', 'needs_attention', 'processing'].includes(reel.status) && (
          <button type="button" className={plain} disabled={busy} onClick={() => patch('requeue')}>
            Put back in the queue
          </button>
        )}
        {latest && !latest.driveUrl && ready.drive && (
          <button type="button" className={plain} disabled={busy} onClick={() => patch('drive')}>
            Copy to Drive
          </button>
        )}
        {reel.status === 'pending' && !reel.version && (
          <button
            type="button"
            className={`${plain} text-crimson`}
            disabled={busy}
            onClick={async () => {
              if (!window.confirm('Delete this reel request?')) return;
              if (await run(`/api/admin/reels/${reel.id}`, 'DELETE')) {
                router.push('/dashboard/reels');
                router.refresh();
              }
            }}
          >
            Delete
          </button>
        )}
      </div>

      {discarding && (
        <form
          className={card}
          onSubmit={async (e) => {
            e.preventDefault();
            if (await patch('reject', { categories, reason })) setDiscarding(false);
          }}
        >
          <h3 className="font-headline text-headline-md uppercase">What was wrong?</h3>
          <div className="flex flex-wrap gap-gutter-md font-body text-body-md">
            {REJECT_CATEGORIES.map((c) => (
              <label key={c} className="flex items-center gap-1">
                <input type="checkbox" checked={categories.includes(c)} onChange={() => setCategories((l) => toggle(l, c))} />
                {c}
              </label>
            ))}
          </div>
          <label className={label}>
            Reason
            <textarea className={input} required rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
          </label>
          <button type="submit" className={primary} disabled={busy}>
            Discard and redo
          </button>
        </form>
      )}

      {reel.status === 'approved' && (
        <form
          className={card}
          onSubmit={(e) => {
            e.preventDefault();
            if (!platforms.length) return;
            if (window.confirm(`Publish this reel to ${platforms.join(', ')} now?`)) void patch('publish', { platforms });
          }}
        >
          <h3 className="font-headline text-headline-md uppercase">Publish with this caption</h3>
          <div className="flex flex-wrap gap-gutter-md font-body text-body-md">
            {PLATFORMS.map((p) => (
              <label key={p} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  disabled={!ready[p] || sent.has(p)}
                  checked={platforms.includes(p)}
                  onChange={() => setPlatforms((l) => toggle(l, p))}
                />
                {p}
                {!ready[p] ? ' (not connected)' : sent.has(p) ? ' (sent)' : ''}
              </label>
            ))}
          </div>
          <button type="submit" className={primary} disabled={busy || !platforms.length}>
            Publish
          </button>
        </form>
      )}

      {latest && (
        <form
          className="flex flex-wrap items-end gap-gutter-md"
          onSubmit={(e) => {
            e.preventDefault();
            void patch('metrics', { views, watchSeconds: watch });
          }}
        >
          <label className={label}>
            Views
            <input className={input} type="number" min={0} value={views} onChange={(e) => setViews(e.target.value)} />
          </label>
          <label className={label}>
            Avg watch (s)
            <input className={input} type="number" min={0} step={0.1} value={watch} onChange={(e) => setWatch(e.target.value)} />
          </label>
          <button type="submit" className={plain} disabled={busy}>
            Save results
          </button>
        </form>
      )}
    </div>
  );
}
