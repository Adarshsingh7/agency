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
import { STUDIO_IMAGES } from '@/lib/scribble-data';
import { getImportantArticles } from '@/lib/posts';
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

const TITLE = 'Global SEO, SMM, Video & Next.js Studio | SPPEEDY™';
const DESCRIPTION =
  'Remote-first creative and engineering studio delivering technical SEO, social media, retention video editing, and Next.js web builds worldwide.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/',
});

// Important posts are chosen in the dashboard; saving there refreshes this page at once.
export const revalidate = 300;

export default async function HomePage() {
  const importantPosts = await getImportantArticles(3);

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
              24h replies, all days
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
                Remote-first studio for SEO, SMM, video &amp; Next.js builds worldwide
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              We pair unapologetically human creative—social media, retention
              video editing, and sharp paid campaigns—with fast Next.js
              engineering and technical SEO. Remote-first delivery for startups,
              D2C brands, and businesses worldwide, with budget-friendly
              retainers and 24-hour replies.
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
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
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
              HOW WE CREATE
            </h2>
            <div className="flex items-center gap-gutter-sm flex-wrap justify-center">
              <span className="font-hand text-hand-md text-light-primary">
                BASED IN KANPUR, UTTAR PRADESH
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
                cuts, captions &amp; sound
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
                alt="Iced coffee cup being filmed for a social media video"
                sizes="(max-width: 768px) 300px, 340px"
                className="w-full h-72 object-cover torn-edge-1 grayscale contrast-125 border-2 border-ink"
              />
              <DoodleLoopScribble className="w-14 h-14 text-light-primary absolute -bottom-6 -right-4" />
            </div>
          </div>

          {/* Case studies placeholder */}
          <div id="work" className="pt-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
            <h3 className="font-headline text-headline-lg uppercase text-on-blush">
              CASE STUDIES COMING SOON
            </h3>
            <p className="font-body text-body-md max-w-prose text-pretty">
              We&apos;ll publish client work here once we have results we can
              show and permission to share them.
            </p>
            <Link
              href="/studio"
              className="font-hand text-hand-md text-light-primary hover:underline"
            >
              see how we work →
            </Link>
          </div>
        </div>
      </section>

      {/* Important posts, chosen in the dashboard */}
      {importantPosts.length > 0 && (
        <section
          id="start-here"
          aria-labelledby="start-here-heading"
          className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-hand text-hand-lg text-light-primary -rotate-1 inline-block">
                if you read only a few
              </span>
              <h2
                id="start-here-heading"
                className="font-display text-display-lg uppercase text-light-on-surface text-balance"
              >
                START HERE
              </h2>
            </div>
            <Link
              href="/blogs"
              className="font-label text-label-lg uppercase underline hover:text-light-primary"
            >
              All articles →
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {importantPosts.map((post) => {
              const byline = post.authors?.[0]?.name || post.author;
              return (
                <li key={post.id} className="h-full">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="h-full flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest border-2 border-ink rounded-DEFAULT p-gutter-lg ink-shadow ink-shadow-press"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-primary uppercase">
                        {post.categoryLabel} · {post.readTime}
                      </span>
                      <h3 className="font-title text-title-lg">{post.title}</h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-lg uppercase text-light-primary">
                      {byline && <span>By {byline}</span>}
                      <span className="inline-flex items-center gap-1">
                        Read <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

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
              Tell us which services you need—we&apos;ll reply within 24 hours,
              any day of the week, with a plain-spoken plan and ballpark timeline.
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
