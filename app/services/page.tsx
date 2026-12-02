import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Megaphone,
  Search,
  CheckCircle2,
  PenTool,
  TrendingUp,
  Clapperboard,
  Terminal,
} from 'lucide-react';
import { STUDIO_IMAGES } from '@/lib/scribble-data';
import { ScribbleImage } from '@/components/ScribbleImage';
import {
  DoodleArrowUpRight,
  DoodleSquiggle,
  DoodleStar,
} from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  absoluteUrl,
  breadcrumbSchema,
  pageMetadata,
  webPageSchema,
} from '@/lib/seo';

const SERVICES = [
  {
    anchor: 'social-media',
    name: 'Social Media Management',
    description:
      'Content calendars, Reels and TikTok production, community management and creator partnerships.',
  },
  {
    anchor: 'seo-card',
    name: 'Search Engine Optimization',
    description:
      'Technical site audits, Core Web Vitals, topic and content clusters, schema and local SEO.',
  },
  {
    anchor: 'digital-marketing',
    name: 'Digital Marketing',
    description:
      'Meta, TikTok and Google Search campaigns with weekly creative testing and performance tracking.',
  },
  {
    anchor: 'video-editing',
    name: 'Video Editing',
    description:
      'Short-form retention edits, motion typography, sound design and color grading.',
  },
  {
    anchor: 'software-development',
    name: 'Software Development',
    description:
      'Custom web apps, fast marketing sites and e-commerce builds.',
  },
];

const FAQS = [
  {
    question: 'Where do you work?',
    answer:
      'We are based in Kanpur, Uttar Pradesh, India, and offer our services to clients worldwide.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Our services are a good fit for local businesses, startups and online stores. If you are something else, tell us what you need.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'We aim to be budget-friendly. Every quote is based on your goals and scope, so you can start with only what you need.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on the service and the size of the project. We discuss the timeline with you based on your brief.',
  },
  {
    question: 'Which services do you offer?',
    answer:
      'Social media management, SEO, digital marketing, video editing and software development. Choose one or combine them.',
  },
  {
    question: 'How quickly do you reply?',
    answer: 'We reply within 24 hours, 7 days a week.',
  },
];

const TITLE = 'SEO, Social Media, Video & Web Services | SPPEEDY™';
const DESCRIPTION =
  'Social media, SEO, digital marketing, video editing and Next.js development from our Kanpur studio, for clients worldwide.';

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', '/services', TITLE, DESCRIPTION),
          breadcrumbSchema([{ name: 'Services', path: '/services' }]),
          ...SERVICES.map((service) => ({
            '@type': 'Service',
            '@id': `${absoluteUrl('/services')}#${service.anchor}`,
            name: service.name,
            serviceType: service.name,
            description: service.description,
            url: `${absoluteUrl('/services')}#${service.anchor}`,
            provider: { '@id': ORGANIZATION_ID },
            areaServed: 'Worldwide',
          })),
        ]}
      />
      {/* Services Hero */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm -rotate-1">
            <span className="font-hand text-hand-lg text-light-primary">
              order first, chaos later!
            </span>
            <DoodleArrowUpRight className="w-10 h-6 text-light-primary" />
          </div>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            pick one or bundle all five ✦
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end border-b-2 border-ink pb-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              SERVICES &amp; CRAFT{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                SMM, SEO, marketing, video editing &amp; software development
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Two flagship growth engines—Social Media and SEO—backed by our
              video, paid ads, and software engineering services, from Kanpur to clients worldwide, at budget-friendly rates.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Sketchy Cards: SMM & SEO */}
      <section
        id="featured-services"
        className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {/* SMM Sketchy Card */}
          <article
            id="social-media"
            className="relative h-full bg-blush text-on-blush border-2 border-ink sketch-border p-gutter-xl ink-shadow -rotate-1 flex flex-col justify-between gap-gutter-lg">
            <DoodleStar className="w-8 h-8 text-ochre absolute -top-4 -right-3 rotate-12" />

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    01 · Flagship Growth
                  </span>
                  <h2 className="font-headline text-headline-lg uppercase text-on-blush">
                    SOCIAL MEDIA (SMM)
                  </h2>
                  <p className="font-hand text-hand-lg text-light-primary -rotate-1">
                    feeds people actually follow
                  </p>
                </div>
                <Megaphone
                  className="w-8 h-8 text-on-blush shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>

              <div className="w-full bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-md">
                <ScribbleImage
                  src={STUDIO_IMAGES.servicesCenter}
                  alt="Hand-drawn studio mascot holding a pencil for social media storytelling"
                  priority
                  className="w-full h-48 object-contain mx-auto mix-blend-multiply brightness-105 contrast-105"
                />
              </div>

              <p className="font-body text-body-md text-on-blush text-pretty">
                We build personality-driven social channels from
                scratch—shooting, scripting, and managing daily community replies
                so your brand sounds like a human, not a press release.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs items-center">
                {[
                  'Monthly Content Calendars',
                  'Reels & TikTok Production',
                  'Community Management',
                  'Creator Partnerships',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <CheckCircle2
                      className="w-5 h-5 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-hand text-hand-md text-light-primary">
                tell us your goals
              </span>
              <Link
                href="/contact?service=SMM"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
              >
                Book SMM Sprint
              </Link>
            </footer>
          </article>

          {/* SEO Sketchy Card */}
          <article
            id="seo-card"
            className="relative h-full bg-light-secondary-container text-light-on-secondary-container border-2 border-ink sketch-border p-gutter-xl ink-shadow rotate-1 flex flex-col justify-between gap-gutter-lg"
          >
            <DoodleSquiggle className="w-12 h-12 text-crimson absolute -top-5 -right-2 rotate-6" />

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    02 · Search Authority
                  </span>
                  <h2 className="font-headline text-headline-lg uppercase text-light-on-secondary-container">
                    SEO &amp; SEARCH
                  </h2>
                  <p className="font-hand text-hand-lg text-light-primary rotate-1">
                    page one, zero keyword stuffing
                  </p>
                </div>
                <Search
                  className="w-8 h-8 text-light-on-secondary-container shrink-0 mt-1"
                  aria-hidden="true"
                />
              </div>

              <div className="w-full h-48 bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    Organic Search Index
                  </span>
                  <span className="font-hand text-hand-md text-crimson">
                    how SEO builds
                  </span>
                </div>
                <div className="flex items-end gap-3 h-24 pt-2" aria-hidden="true">
                  <div className="flex-1 bg-light-surface-container border-2 border-ink rounded-sm h-8" />
                  <div className="flex-1 bg-light-secondary-container border-2 border-ink rounded-sm h-12" />
                  <div className="flex-1 bg-blush border-2 border-ink rounded-sm h-16" />
                  <div className="flex-1 bg-ochre border-2 border-ink rounded-sm h-20" />
                  <div className="flex-1 bg-light-primary border-2 border-ink rounded-sm h-24" />
                </div>
                <span className="font-hand text-hand-md text-light-primary">
                  technical audit + content clusters = compounding traffic
                </span>
              </div>

              <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
                Clean technical foundations paired with editorial topic clusters
                that earn high-intent organic traffic—compounding month after
                month without relying solely on ad spend.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                {[
                  'Technical Site Audits',
                  'Core Web Vitals Speed',
                  'Topic & Content Clusters',
                  'Schema & Local SEO',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-xs">
                    <CheckCircle2
                      className="w-5 h-5 text-light-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-hand text-hand-md text-light-primary">
                starts with a site audit
              </span>
              <Link
                href="/contact?service=SEO"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
              >
                Request SEO Audit
              </Link>
            </footer>
          </article>
        </div>
      </section>

      {/* Supporting Studio Capabilities */}
      <section
        id="supporting-services"
        className="w-full bg-light-surface-container-low border-t-2 border-ink py-section"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <span className="font-hand text-hand-lg text-light-primary -rotate-1 inline-block">
                the rest of the toolkit
              </span>
              <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
                MORE WAYS WE HELP YOU SHIP
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
            >
              <PenTool className="w-4 h-4" aria-hidden="true" />
              <span>Bundle Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {/* Digital Marketing */}
            <Link
              id="digital-marketing"
              href="/contact?service=Digital%20Marketing"
              className="group h-full bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow ink-shadow-press -rotate-1 flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md uppercase group-hover:text-light-primary transition-colors">
                    Digital Marketing
                  </h3>
                  <TrendingUp className="w-6 h-6 shrink-0" aria-hidden="true" />
                </div>
                <p className="font-hand text-hand-md text-light-primary">
                  paid ads that pay back
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Meta, TikTok, and Google Search campaigns with weekly creative
                  testing and clear performance tracking.
                </p>
              </div>
              <span className="font-label text-label-sm uppercase text-light-primary">
                Paid Social · PPC · Funnels
              </span>
            </Link>

            {/* Video Editing */}
            <Link
              id="video-editing"
              href="/contact?service=Video%20Editing"
              className="group h-full bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow ink-shadow-press rotate-1 flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md uppercase group-hover:text-light-primary transition-colors">
                    Video Editing
                  </h3>
                  <Clapperboard className="w-6 h-6 shrink-0" aria-hidden="true" />
                </div>
                <p className="font-hand text-hand-md text-light-primary">
                  cuts with real rhythm
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Short-form retention edits, motion typography, sound design,
                  and color grading for YouTube and Reels.
                </p>
              </div>
              <span className="font-label text-label-sm uppercase text-light-primary">
                Reels · YouTube · Motion
              </span>
            </Link>

            {/* Software Dev */}
            <Link
              id="software-development"
              href="/contact?service=Software%20Dev"
              className="group h-full bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow ink-shadow-press -rotate-1 flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md uppercase group-hover:text-light-primary transition-colors">
                    Software Dev
                  </h3>
                  <Terminal className="w-6 h-6 shrink-0" aria-hidden="true" />
                </div>
                <p className="font-hand text-hand-md text-light-primary">
                  fast, clean code
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Custom web apps, high-speed marketing sites, and e-commerce
                  builds engineered for conversion and speed.
                </p>
              </div>
              <span className="font-label text-label-sm uppercase text-light-primary">
                Next.js · React · APIs
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Common questions: plain answers that search and AI tools can quote */}
      <section
        id="faq"
        className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg"
      >
        <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
          Common questions
        </h2>
        <dl className="flex flex-col gap-gutter-lg">
          {FAQS.map((faq) => (
            <div key={faq.question} className="flex flex-col gap-gutter-xs border-b-2 border-ink pb-gutter-md">
              <dt className="font-title text-title-lg">{faq.question}</dt>
              <dd className="font-body text-body-md text-light-on-surface-variant">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
