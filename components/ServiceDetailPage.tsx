import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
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
import { SERVICE_PAGES, type ServicePageData } from '@/lib/service-pages';

const ACCENT_CLASSES: Record<ServicePageData['accent'], string> = {
  blush: 'bg-blush text-on-blush',
  periwinkle: 'bg-light-secondary-container text-light-on-secondary-container',
  ochre: 'bg-ochre text-on-ochre',
};

export function ServiceDetailPage({ service }: { service: ServicePageData }) {
  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== service.slug);
  const contactHref = `/contact?service=${encodeURIComponent(service.contactServiceParam)}`;

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', service.path, service.title, service.description),
          breadcrumbSchema([
            { name: 'Services', path: '/services' },
            { name: service.navLabel, path: service.path },
          ]),
          {
            '@type': 'Service',
            '@id': `${absoluteUrl(service.path)}#service`,
            name: service.serviceName,
            serviceType: service.serviceType,
            description: service.description,
            url: absoluteUrl(service.path),
            provider: { '@id': ORGANIZATION_ID },
            areaServed: [
              'Worldwide',
              'Thailand',
              'United Kingdom',
              'United Arab Emirates',
              'Singapore',
              'Australia',
            ],
          },
          faqPageSchema(service.path, service.faqs),
        ]}
      />

      {/* Hero */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl flex flex-col gap-gutter-lg">
        <Breadcrumbs
          items={[
            { name: 'Services', path: '/services' },
            { name: service.navLabel },
          ]}
        />

        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm -rotate-1">
            <span className="font-hand text-hand-lg text-light-primary">
              {service.kicker}
            </span>
            <DoodleArrowUpRight className="w-10 h-6 text-light-primary" />
          </div>
          <span className="font-hand text-hand-md text-crimson rotate-2 min-w-0">
            {service.eyebrowRight}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end border-b-2 border-ink pb-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            <h1 className="font-display text-display-xl uppercase text-light-on-surface text-balance">
              {service.h1}{' '}
              <span className="block pt-gutter-sm font-hand text-hand-lg normal-case tracking-normal text-light-primary">
                {service.subheadline}
              </span>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {service.heroSummary}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-gutter-md">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow ink-shadow-press font-label text-label-lg uppercase whitespace-nowrap"
            >
              {service.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* TL;DR Answer Box + Target Metrics */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-xl">
        <aside
          className={`relative ${ACCENT_CLASSES[service.accent]} border-2 border-ink sketch-border p-gutter-xl ink-shadow -rotate-1 flex flex-col gap-gutter-sm`}
        >
          <DoodlePaperclip className="w-12 h-8 text-crimson absolute -top-4 left-8 -rotate-12" />
          <DoodleStar className="w-8 h-8 text-light-primary absolute -bottom-4 -right-3 rotate-12" />
          <span className="font-label text-label-sm uppercase text-light-primary">
            {service.tldrHeading}
          </span>
          <p className="font-body text-body-lg text-pretty">{service.tldr}</p>
        </aside>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {service.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm flex flex-col gap-gutter-xs"
            >
              <span className="font-label text-label-sm uppercase text-light-primary">
                {metric.label}
              </span>
              <span className="font-display text-display-md uppercase text-light-on-surface">
                {metric.value}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {metric.note}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Structured Deliverable / Cadence Table */}
      <section className="w-full bg-light-surface-container-low border-y-2 border-ink py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
              {service.table.heading}
            </h2>
            <p className="font-hand text-hand-md text-light-primary">
              {service.table.subtitle}
            </p>
          </div>

          <div className="overflow-x-auto bg-light-surface-container-lowest border-2 border-ink sketch-border ink-shadow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-ochre text-on-ochre">
                  {service.table.headers.map((header) => (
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
                {service.table.rows.map((row, idx) => (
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

          <div className="flex flex-col gap-gutter-md pt-gutter-md">
            <h3 className="font-headline text-headline-md uppercase text-light-on-surface">
              Included Deliverables
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-gutter-xs">
                  <CheckCircle2
                    className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-md text-light-on-surface">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faq"
        className="max-w-[800px] w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-lg"
      >
        <h2 className="font-headline text-headline-lg uppercase text-light-on-surface">
          Frequently Asked Questions
        </h2>
        <dl className="flex flex-col gap-gutter-lg">
          {service.faqs.map((faq) => (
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

      {/* Cross-links to other niche services */}
      <section className="max-w-[1280px] w-full mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t-2 border-ink pt-gutter-xl">
          <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
            Explore Other Services
          </h2>
          <Link
            href="/services"
            className="font-label text-label-lg uppercase text-light-primary underline"
          >
            All Services →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={other.path}
              className="group bg-light-surface-container-lowest border-2 border-ink sketch-border p-gutter-lg ink-shadow-sm ink-shadow-press flex flex-col justify-between gap-gutter-sm"
            >
              <span className="font-headline text-headline-sm uppercase group-hover:text-light-primary transition-colors">
                {other.navLabel}
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-light-primary">
                View Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
