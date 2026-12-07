import React from 'react';
import Link from 'next/link';
import { SITE_EMAIL, SITE_SOCIALS } from '@/lib/seo';

export function SiteFooter() {
  return (
    <footer className="w-full border-t-2 border-ink bg-light-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row items-center justify-between gap-gutter-md">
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
            <Link
              href="/services"
              className="hover:text-light-primary transition-colors"
            >
              SMM &amp; SEO Services
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/cases"
              className="hover:text-light-primary transition-colors"
            >
              Cases
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/studio"
              className="hover:text-light-primary transition-colors"
            >
              Studio
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/blogs"
              className="hover:text-light-primary transition-colors"
            >
              Sketchbook Blog
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/contact"
              className="hover:text-light-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          <a
            href={`mailto:${SITE_EMAIL}`}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary underline whitespace-nowrap shrink-0"
          >
            {SITE_EMAIL}
          </a>
        </div>

        <div className="pt-gutter-md border-t border-ink/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <Link
              href="/privacy"
              className="hover:text-light-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/terms"
              className="hover:text-light-primary transition-colors"
            >
              Terms of Service
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/llms.txt"
              className="hover:text-light-primary transition-colors"
            >
              llms.txt
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/regions/thailand"
              className="hover:text-light-primary transition-colors"
            >
              Thailand
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/regions/uk"
              className="hover:text-light-primary transition-colors"
            >
              UK
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/regions/uae"
              className="hover:text-light-primary transition-colors"
            >
              UAE
            </Link>
          </div>

          <div
            aria-label="Social profiles"
            className="flex flex-wrap items-center justify-center gap-gutter-md"
          >
            {SITE_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-light-primary transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
