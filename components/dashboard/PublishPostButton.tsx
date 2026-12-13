'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function PublishPostButton({
  id,
  title,
  scheduledFor,
}: {
  id: number;
  title: string;
  /** Set when the draft carries a future publish date. */
  scheduledFor?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      className="underline font-bold text-light-primary hover:opacity-70 disabled:opacity-40 cursor-pointer"
      onClick={async () => {
        const question = scheduledFor
          ? `Schedule "${title}" to go live on ${scheduledFor}?`
          : `Publish "${title}" now?`;
        if (!window.confirm(question)) return;
        setBusy(true);
        try {
          const res = await fetch(`/api/admin/posts/${id}`, { method: 'PATCH' });
          if (!res.ok) {
            const data = await res.json().catch(() => null);
            window.alert(data?.error ?? 'Could not publish the post.');
          }
        } catch {
          window.alert('Could not publish the post.');
        }
        setBusy(false);
        router.refresh();
      }}
    >
      {busy ? 'Publishing…' : 'Publish'}
    </button>
  );
}
