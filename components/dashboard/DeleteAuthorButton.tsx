'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeleteAuthorButton({ id, name }: { id: number; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      className="underline text-crimson hover:opacity-70 disabled:opacity-40 cursor-pointer"
      onClick={async () => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
        setBusy(true);
        const res = await fetch(`/api/admin/authors/${id}`, { method: 'DELETE' });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          window.alert(data.error || 'Could not delete the author.');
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
