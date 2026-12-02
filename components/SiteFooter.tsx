import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="w-full border-t-2 border-ink bg-light-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md flex-wrap justify-center md:justify-start">
          <Link
            href="/"
            className="font-headline text-headline-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            SPPEEDY™
          </Link>
          <span className="font-hand text-hand-md text-light-primary">
            made with ink &amp; caffeine in Kanpur, Uttar Pradesh
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-gutter-md font-body text-body-md text-light-on-surface-variant"
        >
          <Link href="/services" className="hover:text-light-primary transition-colors">
            SMM &amp; SEO Services
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/cases" className="hover:text-light-primary transition-colors">
            Cases
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/studio" className="hover:text-light-primary transition-colors">
            Studio
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/blogs" className="hover:text-light-primary transition-colors">
            Sketchbook Blog
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="/contact" className="hover:text-light-primary transition-colors">
            Contact
          </Link>
        </nav>

        <a
          href="mailto:info@sppeedy.com"
          className="font-label text-label-lg text-light-on-surface hover:text-light-primary underline whitespace-nowrap shrink-0"
        >
          info@sppeedy.com
        </a>
      </div>
    </footer>
  );
}
