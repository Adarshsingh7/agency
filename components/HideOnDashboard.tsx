'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

/** The dashboard is an internal tool, so it hides the public header and footer. */
export function HideOnDashboard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/dashboard')) return null;
  return <>{children}</>;
}
