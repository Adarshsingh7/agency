'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="uppercase hover:text-light-primary cursor-pointer"
      onClick={async () => {
        await fetch('/api/admin/session', { method: 'DELETE' });
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
