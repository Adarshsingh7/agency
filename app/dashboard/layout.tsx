import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { authConfigured, isAdmin } from '@/lib/admin-auth';
import { LoginForm } from '@/components/dashboard/LoginForm';
import { LogoutButton } from '@/components/dashboard/LogoutButton';

export const metadata: Metadata = {
  title: { absolute: 'Dashboard | SPPEEDY™' },
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdmin())) {
    return <LoginForm configured={authConfigured()} />;
  }

  return (
    <div className="flex-1 bg-light-surface-container-low min-h-screen">
      <header className="bg-light-surface border-b-2 border-ink">
        <div className="max-w-[1280px] mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
          <Link
            href="/dashboard"
            className="font-headline text-headline-md tracking-tight hover:text-light-primary"
          >
            SPPEEDY™ <span className="font-hand text-hand-md text-light-primary">dashboard</span>
          </Link>
          <nav className="flex items-center gap-gutter-md font-label text-label-lg uppercase">
            <Link href="/dashboard" className="hover:text-light-primary">
              Posts
            </Link>
            <Link href="/dashboard/videos" className="hover:text-light-primary">
              Videos
            </Link>
            <Link href="/dashboard/authors" className="hover:text-light-primary">
              Authors
            </Link>
            <Link href="/dashboard/subscribers" className="hover:text-light-primary">
              Subscribers
            </Link>
            <Link href="/blogs" target="_blank" className="hover:text-light-primary">
              View blog
            </Link>
            <LogoutButton />
          </nav>
        </div>
      </header>
      <div className="max-w-[1280px] mx-auto px-gutter-lg py-gutter-xl">{children}</div>
    </div>
  );
}
