import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { STUDIO_IMAGES } from '@/lib/scribble-data';
import { ScribbleImage } from '@/components/ScribbleImage';
import { BriefForm } from '@/components/BriefForm';
import { ContactBriefForm } from '@/components/ContactBriefForm';
import { DoodleArrowUpRight, DoodlePaperclip } from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import {
  SITE_LOCATION,
  pageMetadata,
  webPageSchema,
  breadcrumbSchema,
} from '@/lib/seo';

const TITLE = 'Contact SPPEEDY™ | Global Creative & Dev Studio';
const DESCRIPTION =
  'Contact SPPEEDY™ for budget-friendly social media, technical SEO, video editing or Next.js development worldwide. We reply within 24 hours.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('ContactPage', '/contact', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Contact', path: '/contact' }]),
        ]}
      />
    <section
      id="contact-form"
      className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm -rotate-1">
          <span className="font-hand text-hand-lg text-light-primary">
            say hello — we don&apos;t bite!
          </span>
          <DoodleArrowUpRight className="w-10 h-6 text-light-primary" />
        </div>
        <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
          replies within 24 hours, all days ✦
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Headline, Doodle Illustration & Studio Sticky Note */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              DROP A NOTE{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                start a project with our remote-first studio
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Based in India, serving clients in the UK, Thailand, UAE, and
              worldwide. Whether you need a full SMM engine, technical SEO,
              video editing, or a custom web app, tell us what you&apos;re
              building.
            </p>
            <address className="not-italic font-body text-body-md text-light-on-surface">
              <strong>Location:</strong> {SITE_LOCATION.label}
              <br />
              <strong>Serving:</strong> UK, Thailand, UAE &amp; worldwide
              <br />
              <strong>Pricing:</strong> budget-friendly, quoted to fit your
              project
              <br />
              <strong>Replies:</strong> within 24 hours, 7 days a week
            </address>
          </div>

          <div className="w-full max-w-[360px]">
            <ScribbleImage
              src={STUDIO_IMAGES.contactMail}
              alt="Hand-drawn cartoon paper airplane and open envelope with eyes"
              sizes="360px"
              priority
              className="w-full rounded-DEFAULT mix-blend-multiply brightness-105 contrast-105"
            />
          </div>

          {/* Blush Sticky Note Card */}
          <aside className="relative bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-lg ink-shadow -rotate-1 flex flex-col gap-gutter-sm">
            <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-6 -rotate-12" />
            <h2 className="font-hand text-hand-lg text-light-primary">
              no 40-slide pitch decks, promise.
            </h2>
            <p className="font-body text-body-md">
              Prefer a quick email? Write us directly at{' '}
              <a
                href="mailto:info@sppeedy.com"
                className="font-label text-label-lg underline hover:text-light-primary"
              >
                info@sppeedy.com
              </a>.
            </p>
          </aside>
        </div>

        {/* Right Column: Hand-Drawn Form & Doodle Button */}
        <div className="lg:col-span-7">
          <Suspense fallback={<BriefForm variant="contact" />}>
            <ContactBriefForm />
          </Suspense>
        </div>
      </div>
    </section>
    </>
  );
}
