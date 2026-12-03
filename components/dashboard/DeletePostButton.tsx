'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeletePostButton({ id, title }: { id: number; title: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      className="underline text-crimson hover:opacity-70 disabled:opacity-40 cursor-pointer"
      onClick={async () => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
        setBusy(true);
        const res = await fetch(`/api/admin/posts/${id}`, { method: 'DELETE' });
        if (!res.ok) {
          window.alert('Could not delete the post.');
          setBusy(false);
          return;
        }
        router.refresh();
      }}
    >
      Delete
    </button>
  );
}
