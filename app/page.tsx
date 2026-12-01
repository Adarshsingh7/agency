import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PenTool,
  Megaphone,
  TrendingUp,
  Search,
  Clapperboard,
  Terminal,
  ArrowRight,
} from 'lucide-react';
import { CASE_STUDIES, STUDIO_IMAGES } from '@/lib/scribble-data';
import { ScribbleImage } from '@/components/ScribbleImage';
import { BriefForm } from '@/components/BriefForm';
import {
  DoodleArrowDownRight,
  DoodleDoubleUnderline,
  DoodleLoopScribble,
  DoodlePaperclip,
  DoodleStar,
} from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, webPageSchema } from '@/lib/seo';

const MARQUEE_ITEMS = [
  'SMM',
  'DIGITAL MARKETING',
  'VIDEO EDITING',
  'SOFTWARE DEV',
  'SEO & SEARCH',
];

const TITLE = 'SMM, SEO, Video & Web Dev Agency | SPPEEDY™';
const DESCRIPTION =
  'Hand-crafted digital growth from one studio: social media management, technical SEO, paid marketing, video editing and fast web development.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', '/', TITLE, DESCRIPTION),
        ]}
      />
      {/* Hero Section */}
      <section className="relative max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-lg">
        {/* Handwritten Margin Note + Doodle Arrow */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm -rotate-2">
            <span className="font-hand text-hand-lg text-light-primary">
              hand-crafted digital growth!
            </span>
            <DoodleArrowDownRight className="w-10 h-7 text-light-primary" />
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="font-hand text-hand-md text-crimson rotate-2 hidden sm:inline">
              order first, chaos later ✦
            </span>
            <span className="font-label text-label-sm uppercase px-gutter-md py-gutter-xs rounded-full bg-ochre text-on-ochre border-2 border-ink -rotate-2">
              Q1 Slots Open
            </span>
          </div>
        </div>

        {/* Wide Hand-Drawn Character Lineup */}
        <div className="relative w-full rounded-md overflow-hidden bg-light-surface">
          <ScribbleImage
            src={STUDIO_IMAGES.heroDoodle}
            alt="Five hand-drawn ink doodle characters representing social media, copywriting, digital marketing, software development, and video editing"
            sizes="(max-width: 1280px) 100vw, 1216px"
            priority
            className="w-full max-h-[380px] object-contain mx-auto mix-blend-multiply brightness-105 contrast-105"
          />
        </div>

        {/* 3-Column Micro Tagline Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-center border-y-2 border-ink py-gutter-md text-center md:text-left">
          <p className="font-label text-label-lg uppercase tracking-wide text-light-on-surface">
            We take full control of your brand
          </p>
          <p className="font-label text-label-lg uppercase tracking-wide text-light-on-surface md:text-center">
            Full-service creative &amp; dev studio
          </p>
          <p className="font-label text-label-lg uppercase tracking-wide text-light-on-surface md:text-right">
            Helping your business grow
          </p>
        </div>

        {/* Giant Condensed Display Headline + CTA Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end pt-gutter-sm">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              SPPEEDY STUDIO{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                Creative agency for SMM, SEO, video &amp; web development
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              We pair unapologetically human creative—social media, video
              editing, and sharp campaigns—with fast software engineering and
              technical SEO.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-gutter-md">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
            >
              <PenTool className="w-4 h-4" aria-hidden="true" />
              <span>Book Discovery Call</span>
            </Link>
            <Link
              href="/cases"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
            >
              <span>See Our Work</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tilted Diagonal Cobalt-Blue Ribbon Ticker */}
      <div className="w-full py-gutter-lg overflow-hidden">
        <div className="bg-light-primary text-light-on-primary border-y-2 border-ink py-gutter-md -rotate-2 scale-105">
          <div className="marquee-track items-center gap-gutter-xl" aria-hidden="true">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <React.Fragment key={`${item}-${idx}`}>
                <span className="font-headline text-headline-md uppercase tracking-wider px-gutter-md whitespace-nowrap">
                  {item}
                </span>
                <span aria-hidden="true" className="text-title-lg">
                  ✦
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section: Loose Off-Grid Around Center Illustration */}
      <section
        id="services"
        className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-xl"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-hand text-hand-lg text-light-primary -rotate-1 inline-block">
              five things we obsess over
            </span>
            <h2 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
              WHAT WE BUILD &amp; GROW
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
            Pick one discipline or hand us the whole sketchbook. Every team
            talks to every other team.
          </p>
        </div>

        {/* Intentionally Off-Grid 3-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-md">
          {/* Left Column: SMM & Digital Marketing */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-xl">
            <Link
              href="/services#social-media"
              className="group bg-light-surface-container-lowest border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press -rotate-1 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors uppercase">
                    Social Media (SMM)
                  </h3>
                  <p className="font-hand text-hand-md text-light-primary">
                    scroll-stopping feeds
                  </p>
                </div>
                <Megaphone
                  className="w-6 h-6 text-light-on-surface shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Content calendars, creator collabs, and daily community
                management that turn passive scrollers into loyal regulars.
              </p>
            </Link>

            <Link
              href="/services#digital-marketing"
              className="group bg-blush text-on-blush border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press rotate-1 lg:translate-x-4 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-headline-md group-hover:text-light-primary transition-colors uppercase">
                    Digital Marketing
                  </h3>
                  <p className="font-hand text-hand-md text-light-primary">
                    paid ads without the fluff
                  </p>
                </div>
                <TrendingUp
                  className="w-6 h-6 text-on-blush shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="font-body text-body-md">
                Meta, TikTok, and Google campaigns tested weekly with creative
                hooks, clean attribution, and zero wasted spend.
              </p>
            </Link>
          </div>

          {/* Center Illustration + SEO Card */}
          <div className="lg:col-span-4 flex flex-col items-center gap-gutter-lg">
            <div className="relative w-full max-w-[340px]">
              <ScribbleImage
                src={STUDIO_IMAGES.servicesCenter}
                alt="Hand-drawn studio mascot surrounded by lavender and pink botanical shapes"
                sizes="340px"
                className="w-full rounded-lg mix-blend-multiply brightness-105 contrast-105"
              />
              <DoodleStar className="w-9 h-9 text-ochre absolute -top-3 -right-2 rotate-12" />
            </div>

            <Link
              href="/services#seo-card"
              className="group w-full bg-light-secondary-container text-light-on-secondary-container border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press -rotate-1 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-headline-md group-hover:text-light-primary transition-colors uppercase">
                    SEO &amp; Search
                  </h3>
                  <p className="font-hand text-hand-md text-light-primary">
                    page one, no tricks
                  </p>
                </div>
                <Search className="w-6 h-6 shrink-0 mt-1" aria-hidden="true" />
              </div>
              <p className="font-body text-body-md">
                Technical site audits, schema architecture, and editorial
                content clusters that compound organic traffic month after
                month.
              </p>
            </Link>
          </div>

          {/* Right Column: Video Editing & Software Dev */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-xl">
            <Link
              href="/services#video-editing"
              className="group bg-light-surface-container-lowest border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press rotate-2 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors uppercase">
                    Video Editing
                  </h3>
                  <p className="font-hand text-hand-md text-light-primary">
                    cuts with real rhythm
                  </p>
                </div>
                <Clapperboard
                  className="w-6 h-6 text-light-on-surface shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Snappy short-form reels, founder documentaries, motion graphics,
                and sound design edited for retention.
              </p>
            </Link>

            <Link
              href="/services#software-development"
              className="group bg-light-surface-container-lowest border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press -rotate-1 lg:-translate-x-3 flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-primary transition-colors uppercase">
                    Software Dev
                  </h3>
                  <p className="font-hand text-hand-md text-light-primary">
                    fast, clean code
                  </p>
                </div>
                <Terminal
                  className="w-6 h-6 text-light-on-surface shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Custom web apps, high-converting storefronts, and internal tools
                built in React, Next.js, and Node—shipped on time.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Torn-Paper Studio Collage & Case Studies */}
      <section
        id="studio"
        className="w-full bg-blush text-on-blush border-y-2 border-ink py-section"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <p className="font-hand text-hand-lg text-light-primary uppercase tracking-wide">
              IT&apos;S A PLEASURE TO MEET YOU!
            </p>
            <h2 className="font-display text-display-lg uppercase text-on-blush text-balance">
              INSIDE THE STUDIO
            </h2>
            <div className="flex items-center gap-gutter-sm flex-wrap justify-center">
              <span className="font-hand text-hand-md text-light-primary">
                14 CREATIVES, 2021–2026
              </span>
              <DoodleDoubleUnderline className="w-24 h-3 text-light-primary" />
            </div>
          </div>

          {/* Rough-Cut Torn Paper Photo Collage with Paperclips */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-center py-gutter-lg">
            {/* Photo 1 with Red Paperclip */}
            <div className="relative mx-auto w-full max-w-[300px] -rotate-3">
              <DoodlePaperclip className="w-16 h-10 text-crimson absolute -top-5 -left-4 z-20 -rotate-12" />
              <ScribbleImage
                src={STUDIO_IMAGES.studioDesk}
                alt="Creative director sketching wireframes and doodles in a notebook"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-72 object-cover torn-edge-1 grayscale contrast-125 border-2 border-ink"
              />
            </div>

            {/* Photo 2 */}
            <div className="relative mx-auto w-full max-w-[340px] rotate-2">
              <ScribbleImage
                src={STUDIO_IMAGES.studioEditing}
                alt="Video editor cutting reels on dual studio monitors"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-64 object-cover torn-edge-2 grayscale contrast-125 border-2 border-ink"
              />
              <span className="font-hand text-hand-md text-light-primary block text-center pt-gutter-sm">
                editing till midnight (sometimes)
              </span>
            </div>

            {/* Photo 3 with Ochre Paperclip + Blue Scribble */}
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
              <DoodleLoopScribble className="w-14 h-14 text-light-primary absolute -bottom-6 -right-4" />
            </div>
          </div>

          {/* Selected Case Studies */}
          <div id="work" className="pt-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h3 className="font-headline text-headline-lg uppercase text-on-blush">
                RECENT RECEIPTS
              </h3>
              <Link
                href="/studio"
                className="font-hand text-hand-md text-light-primary hover:underline"
              >
                real numbers, zero vanity metrics · meet the studio →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {CASE_STUDIES.slice(0, 3).map((cs) => (
                <Link
                  key={cs.id}
                  href={`/cases/${cs.slug}`}
                  className="h-full flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest text-light-on-surface border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-sm text-light-primary uppercase">
                      {cs.servicesLabel}
                    </span>
                    <h4 className="font-title text-title-lg">{cs.shortTitle}</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {cs.shortSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label text-label-lg uppercase text-light-primary">
                    <span>Read {cs.client} case study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Brief / Contact Section */}
      <section
        id="contact"
        className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin py-section"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-hand text-hand-lg text-light-primary -rotate-2 inline-block">
              got a messy brief? even better.
            </span>
            <h2 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
              LET&apos;S SKETCH YOUR NEXT LAUNCH
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Tell us which services you need—we&apos;ll reply within one
              business day with a plain-spoken plan and ballpark timeline.
            </p>
          </div>

          <div className="lg:col-span-7">
            <BriefForm variant="landing" />
          </div>
        </div>
      </section>
    </>
  );
}
