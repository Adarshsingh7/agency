'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

// CSS-only, transform-only transition: server HTML is always visible, so first
// paint and LCP never wait on JavaScript.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-enter flex-1 flex flex-col">
      {children}
    </div>
  );
}
