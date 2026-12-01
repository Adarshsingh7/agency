import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | SPPEEDY™' },
  description: 'The page you were looking for does not exist.',
};

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/cases', label: 'Case studies' },
  { href: '/blogs', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
  return (
    <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-xl uppercase text-light-on-surface">
        404: PAGE NOT FOUND
      </h1>
      <p className="font-body text-body-lg text-light-on-surface-variant">
        This sketch got crumpled. Try one of these pages instead.
      </p>
      <ul className="flex flex-wrap gap-gutter-md">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-label text-label-lg uppercase underline hover:text-light-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
