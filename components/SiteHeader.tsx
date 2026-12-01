'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NavUnderline } from './Doodles';

const NAV_ITEMS = [
  { href: '/services', label: 'services' },
  { href: '/cases', label: 'cases' },
  { href: '/studio', label: 'studio' },
  { href: '/blogs', label: 'blogs' },
  { href: '/contact', label: 'contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full border-b-2 border-ink bg-light-surface sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <Link
          href="/"
          aria-label="Scribble Studio home"
          onClick={() => setMobileOpen(false)}
          className="font-headline text-headline-md tracking-tight text-light-on-surface hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
        >
          SCRIBBLE™
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative font-body text-body-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-light-primary font-medium'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <NavUnderline className="absolute -bottom-2 left-0 w-full h-2 text-light-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Start a Project
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-ink bg-light-surface-container-lowest text-light-on-surface ink-shadow-sm"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t-2 border-ink bg-light-surface px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 px-3 rounded-DEFAULT font-body text-body-lg border-2 ${
                    isActive
                      ? 'bg-ochre text-on-ochre border-ink font-bold'
                      : 'border-transparent text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm font-label text-label-lg uppercase whitespace-nowrap"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
