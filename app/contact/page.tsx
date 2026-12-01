import React from 'react';
import type { Metadata } from 'next';
import { STUDIO_IMAGES } from '@/lib/scribble-data';
import { ScribbleImage } from '@/components/ScribbleImage';
import { BriefForm } from '@/components/BriefForm';
import { DoodleArrowUpRight, DoodlePaperclip } from '@/components/Doodles';

export const metadata: Metadata = {
  title: 'Contact — SCRIBBLE™ Creative Studio',
  description:
    'Drop a note or sketch out your next SMM, SEO, video editing, or software engineering project with Scribble Studio.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; ref?: string }>;
}) {
  const params = await searchParams;
  const initialService =
    typeof params?.service === 'string' ? params.service : null;
  const initialReference =
    typeof params?.ref === 'string' ? params.ref : null;

  return (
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
          replies within 24 hours ✦
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Headline, Doodle Illustration & Studio Sticky Note */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              DROP A NOTE
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether you need a full SMM engine, technical SEO, video editing,
              or a custom web app, tell us what you&apos;re building.
            </p>
          </div>

          <div className="w-full max-w-[360px]">
            <ScribbleImage
              src={STUDIO_IMAGES.contactMail}
              alt="Hand-drawn cartoon paper airplane and open envelope with eyes"
              priority
              className="w-full rounded-DEFAULT mix-blend-multiply brightness-105 contrast-105"
            />
          </div>

          {/* Blush Sticky Note Card */}
          <aside className="relative bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-lg ink-shadow -rotate-1 flex flex-col gap-gutter-sm">
            <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-6 -rotate-12" />
            <span className="font-hand text-hand-lg text-light-primary">
              no 40-slide pitch decks, promise.
            </span>
            <p className="font-body text-body-md">
              Prefer a quick email? Write us directly at{' '}
              <a
                href="mailto:hello@scribble.studio"
                className="font-label text-label-lg underline hover:text-light-primary"
              >
                hello@scribble.studio
              </a>{' '}
              or book a 20-minute coffee chat.
            </p>
          </aside>
        </div>

        {/* Right Column: Hand-Drawn Form & Doodle Button */}
        <div className="lg:col-span-7">
          <BriefForm
            key={`${initialService ?? ''}-${initialReference ?? ''}`}
            variant="contact"
            initialService={initialService}
            initialReference={initialReference}
          />
        </div>
      </div>
    </section>
  );
}
