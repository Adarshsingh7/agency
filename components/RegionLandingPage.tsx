import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import {
  DoodleArrowUpRight,
  DoodlePaperclip,
  DoodleStar,
} from '@/components/Doodles';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  absoluteUrl,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from '@/lib/seo';
import { REGION_PAGES, type RegionPageData } from '@/lib/region-pages';

const ACCENT_CLASSES: Record<RegionPageData['accent'], string> = {
  blush: 'bg-blush text-on-blush',
  periwinkle: 'bg-light-secondary-container text-light-on-secondary-container',
  ochre: 'bg-ochre text-on-ochre',
};

export function RegionLandingPage({ region }: { region: RegionPageData }) {
  const otherRegions = REGION_PAGES.filter((r) => r.slug !== region.slug);

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', region.path, region.title, region.description),
          breadcrumbSchema([
            { name: region.navLabel, path: region.path },
          ]),
          {
            '@type': 'Service',
            '@id': `${absoluteUrl(region.path)}#service`,
            name: `Digital Growth, SEO & Web Engineering for ${region.countryName}`,
            serviceType: 'SEO, Social Media, Video Editing & Web Development',
            description: region.description,
            url: absoluteUrl(region.path),
            provider: { '@id': ORGANIZATION_ID },
            areaServed: region.countryName,
          },
          faqPageSchema(region.path, region.faqs),
        ]}
      />

      {/* Hero */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <Breadcrumbs items={[{ name: region.navLabel }]} />

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm -rotate-1">
            <span className="font-hand text-hand-lg text-light-primary">
              {region.kicker}
            </span>
            <DoodleArrowUpRight className="w-10 h-6 text-light-primary" />
          </div>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            {region.eyebrowRight}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end border-b-2 border-ink pb-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              {region.h1}{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                {region.subheadline}
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {region.heroSummary}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-gutter-md">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* TL;DR + Highlights */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-xl">
        <aside
          className={`relative ${ACCENT_CLASSES[region.accent]} border-2 border-ink sketch-border p-gutter-xl ink-shadow -rotate-1 flex flex-col gap-gutter-sm`}
        >
          <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-8 -rotate-12" />
          <DoodleStar className="w-8 h-8 text-light-primary absolute -bottom-4 -right-3 rotate-12" />
          <span className="font-label text-label-sm uppercase text-light-primary">
            Quick Summary · {region.countryName}
          </span>
          <p className="font-body text-body-lg text-pretty">{region.tldr}</p>
        </aside>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {region.highlights.map((item) => (
            <div
              key={item.label}
              className="bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm flex flex-col gap-gutter-xs"
            >
              <span className="font-label text-label-sm uppercase text-light-primary">
                {item.label}
              </span>
              <span className="font-display text-display-md uppercase text-light-on-surface">
                {item.value}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Market Comparison Table + Recommended Services */}
      <section className="w-full bg-light-surface-container-low border-y-2 border-ink py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
              {region.table.heading}
            </h2>
            <p className="font-hand text-hand-md text-light-primary">
              {region.table.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto bg-light-surface-container-lowest border-2 border-ink sketch-border ink-shadow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-ochre text-on-ochre">
                  {region.table.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="p-gutter-md font-label text-label-lg uppercase"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {region.table.rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-ink/20 last:border-b-0"
                  >
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`p-gutter-md font-body text-body-md ${
                          cellIdx === 0
                            ? 'font-bold text-light-on-surface'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-md">
            {region.priorities.map((priority) => (
              <Link
                key={priority.title}
                href={priority.href}
                className="group bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm ink-shadow-press flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm uppercase group-hover:text-light-primary transition-colors">
                    {priority.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {priority.detail}
                  </p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-light-primary">
                  Explore Service
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faq"
        className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg"
      >
        <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
          {region.countryName} FAQs
        </h2>
        <dl className="flex flex-col gap-gutter-lg">
          {region.faqs.map((faq) => (
            <div
              key={faq.question}
              className="flex flex-col gap-gutter-xs border-b-2 border-ink pb-gutter-md"
            >
              <dt className="font-title text-title-lg">{faq.question}</dt>
              <dd className="font-body text-body-md text-light-on-surface-variant">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Other Regions */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t-2 border-ink pt-gutter-xl">
          <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
            Other Regions We Serve
          </h2>
          <Link
            href="/contact"
            className="font-label text-label-lg uppercase text-light-primary underline"
          >
            Worldwide Inquiries →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {otherRegions.map((other) => (
            <Link
              key={other.slug}
              href={other.path}
              className="group bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm ink-shadow-press flex items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-sm uppercase group-hover:text-light-primary transition-colors">
                  {other.countryName}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {other.kicker}
                </span>
              </div>
              <ArrowRight
                className="w-5 h-5 text-light-primary shrink-0"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
