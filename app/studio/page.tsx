import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIO_IMAGES, STUDIO_LEADS } from '@/lib/scribble-data';
import { ScribbleImage } from '@/components/ScribbleImage';
import { DoodlePaperclip } from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, webPageSchema, breadcrumbSchema } from '@/lib/seo';

const TITLE = 'About Our Creative & Engineering Studio | SPPEEDY™';
const DESCRIPTION =
  'Meet the 14 writers, video editors, SEOs and software engineers behind SPPEEDY™, and see how we audit, build and ship campaigns together.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/studio',
});

const PROCESS_STEPS = [
  {
    step: 'step 01',
    title: 'SKETCH & AUDIT',
    description:
      'We tear into your current site, social feeds, and analytics in week one—mapping quick wins before touching a single pixel.',
    tilt: '-rotate-1',
  },
  {
    step: 'step 02',
    title: 'SHOOT & BUILD',
    description:
      'Our editors, designers, and engineers work in parallel weekly sprints so your content and codebase ship together.',
    tilt: 'rotate-1',
  },
  {
    step: 'step 03',
    title: 'SHIP & COMPOUND',
    description:
      'Every campaign feeds back into SEO and paid creative—turning one-off launches into steady organic growth.',
    tilt: '-rotate-1',
  },
];

export default function StudioPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('AboutPage', '/studio', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Studio', path: '/studio' }]),
        ]}
      />
      {/* Studio Hero */}
      <section
        id="studio-hero"
        className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-hand text-hand-lg text-light-primary -rotate-1">
            IT&apos;S A PLEASURE TO MEET YOU!
          </span>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            14 creatives · est. 2021 ✦
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              THE STUDIO{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                meet our creative and engineering team
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We started Sppeedy with two cameras, a shared Figma board, and a
              refusal to make boring corporate decks. Today our writers,
              editors, SEOs, and engineers sit at the same table.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <Link
                href="/cases"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
              >
                See Our Cases
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ScribbleImage
              src={STUDIO_IMAGES.heroDoodle}
              alt="Hand-drawn ink doodle of creative studio teammates representing every discipline"
              priority
              className="w-full rounded-DEFAULT mix-blend-multiply brightness-105 contrast-105"
            />
          </div>
        </div>
      </section>

      {/* Torn-Paper Photo Collage (Blush Band) */}
      <section className="w-full bg-blush text-on-blush border-y-2 border-ink py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-center text-center gap-gutter-xs">
            <h2 className="font-display text-display-lg uppercase text-on-blush">
              DESK SNAPSHOTS
            </h2>
            <span className="font-hand text-hand-md text-light-primary">
              sketchbooks, timelines &amp; late-night edits
            </span>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-center py-gutter-md">
            <div className="relative mx-auto w-full max-w-[300px] -rotate-3">
              <DoodlePaperclip className="w-16 h-10 text-crimson absolute -top-5 -left-4 z-20 -rotate-12" />
              <ScribbleImage
                src={STUDIO_IMAGES.studioDesk}
                alt="Creative director sketching wireframes and doodles in a notebook"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-72 object-cover torn-edge-1 grayscale contrast-125 border-2 border-ink"
              />
            </div>

            <div className="relative mx-auto w-full max-w-[340px] rotate-2">
              <ScribbleImage
                src={STUDIO_IMAGES.studioEditing}
                alt="Video editor cutting reels on dual studio monitors"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-64 object-cover torn-edge-2 grayscale contrast-125 border-2 border-ink"
              />
              <span className="font-hand text-hand-md text-light-primary block text-center pt-gutter-sm">
                cutting 60fps reels
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[300px] -rotate-2">
              <DoodlePaperclip
                outlined
                className="w-16 h-10 text-ochre absolute -bottom-4 -left-4 z-20 rotate-12"
              />
              <ScribbleImage
                src={STUDIO_IMAGES.caseKoda}
                alt="Two creatives filming social media video content in the studio"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-72 object-cover torn-edge-1 grayscale contrast-125 border-2 border-ink"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How We Work + Studio Leads */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div>
            <span className="font-hand text-hand-lg text-light-primary -rotate-1 inline-block">
              order first, chaos later
            </span>
            <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
              HOW WE WORK
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className={`h-full bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow ${item.tilt} flex flex-col gap-gutter-sm`}
            >
              <span className="font-hand text-hand-lg text-light-primary">
                {item.step}
              </span>
              <h3 className="font-headline text-headline-md uppercase">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Team Leads Row */}
        <div className="pt-gutter-lg flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
            STUDIO LEADS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {STUDIO_LEADS.map((lead) => (
              <div
                key={lead.name}
                className={`${lead.bgClass} border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow-sm flex flex-col gap-gutter-xs`}
              >
                <h3 className="font-title text-title-lg">{lead.name}</h3>
                <span className="font-hand text-hand-md text-light-primary">
                  {lead.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
