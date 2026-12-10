import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/scribble-data';
import { SketchVisualSlot } from '@/components/SketchVisualSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import {
  ORGANIZATION_ID,
  absoluteUrl,
  breadcrumbSchema,
  entryDates,
  formatDisplayDate,
  pageMetadata,
  webPageSchema,
} from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = CASE_STUDIES.find((c) => c.slug === slug);
  if (!item) return {};
  const dates = entryDates(item);
  return pageMetadata({
    title: item.seoTitle,
    description: item.seoDescription,
    path: `/cases/${item.slug}`,
    type: 'article',
    publishedTime: dates.published,
    modifiedTime: dates.modified,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = CASE_STUDIES.find((c) => c.slug === slug);
  if (!item) notFound();

  const path = `/cases/${item.slug}`;
  const dates = entryDates(item);
  const contactHref = `/contact?service=${encodeURIComponent(item.primaryService)}&ref=${encodeURIComponent(item.client)}`;

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema('WebPage', path, item.seoTitle, item.seoDescription, dates),
          breadcrumbSchema([
            { name: 'Case Studies', path: '/cases' },
            { name: item.client, path },
          ]),
          {
            '@type': 'Article',
            headline: item.headline,
            description: item.seoDescription,
            datePublished: dates.published,
            dateModified: dates.modified,
            author: { '@id': ORGANIZATION_ID },
            publisher: { '@id': ORGANIZATION_ID },
            mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
            inLanguage: 'en',
          },
        ]}
      />

      <article className="max-w-[800px] w-full mx-auto px-gutter-lg pt-gutter-xl pb-section flex flex-col gap-gutter-xl">
        <Breadcrumbs
          items={[{ name: 'Case Studies', path: '/cases' }, { name: item.client }]}
        />

        <header className="flex flex-col gap-gutter-sm border-b-2 border-ink pb-gutter-lg">
          <span className="font-label text-label-sm uppercase text-light-primary">
            {item.servicesLabel} · {item.timeframe}
          </span>
          <h1 className="font-display text-display-lg uppercase text-light-on-surface text-balance">
            {item.headline}
          </h1>
          <p className="font-hand text-hand-md text-crimson">
            <time dateTime={dates.published}>
              {formatDisplayDate(dates.published)}
            </time>
            {dates.modified !== dates.published && (
              <>
                {' '}
                · Updated{' '}
                <time dateTime={dates.modified}>
                  {formatDisplayDate(dates.modified)}
                </time>
              </>
            )}
          </p>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {item.summary}
          </p>
        </header>

        {item.note && (
          <p
            role="note"
            className="bg-light-surface-container-low border-2 border-ink rounded-DEFAULT p-gutter-md font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            <strong className="font-label uppercase text-light-on-surface">
              Please note:{' '}
            </strong>
            {item.note}
          </p>
        )}

        <SketchVisualSlot visual={item.visual} heightClass="h-64" priority />

        {item.links && item.links.length > 0 && (
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md uppercase">
              See it yourself
            </h2>
            <ul className="flex flex-col gap-2">
              {item.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-lg underline hover:text-light-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            {item.demoLogin && (
              <div className="bg-light-surface-container-low border-2 border-ink rounded-DEFAULT p-gutter-md flex flex-col gap-2">
                <p className="font-label text-label-sm uppercase">
                  {item.demoLogin.label}
                </p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-body text-body-md">
                  <dt className="text-light-on-surface-variant">Email</dt>
                  <dd>
                    <code className="font-mono break-all">{item.demoLogin.email}</code>
                  </dd>
                  <dt className="text-light-on-surface-variant">Password</dt>
                  <dd>
                    <code className="font-mono break-all">
                      {item.demoLogin.password}
                    </code>
                  </dd>
                </dl>
              </div>
            )}
          </section>
        )}

        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md uppercase">At a glance</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {item.breakdown.results.map((result) => (
              <div
                key={result.label}
                className="bg-ochre text-on-ochre border-2 border-ink rounded-DEFAULT p-gutter-md flex flex-col gap-1"
              >
                <dt className="font-label text-label-sm uppercase">{result.label}</dt>
                <dd className="font-headline text-headline-md tabular-nums">
                  {result.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md uppercase">The problem</h2>
          <p className="font-body text-body-lg">{item.breakdown.challenge}</p>
        </section>

        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md uppercase">What we shipped</h2>
          <ul className="flex flex-col gap-2">
            {item.breakdown.execution.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <CheckCircle2
                  className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {step}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-gutter-md border-t-2 border-ink flex flex-wrap items-center justify-between gap-gutter-md">
          <Link
            href="/services"
            className="font-label text-label-lg uppercase underline hover:text-light-primary"
          >
            Explore our services
          </Link>
          <Link
            href={contactHref}
            className="inline-flex items-center px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary border-2 border-ink ink-shadow-sm ink-shadow-press font-label text-label-lg uppercase"
          >
            Build Similar
          </Link>
        </div>

        {CASE_STUDIES.some((c) => c.slug !== item.slug) && (
          <aside className="flex flex-col gap-gutter-sm" aria-labelledby="more-cases">
            <h2 id="more-cases" className="font-headline text-headline-md uppercase">
              More case studies
            </h2>
            <ul className="flex flex-col gap-gutter-sm">
              {CASE_STUDIES.filter((c) => c.slug !== item.slug).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/cases/${c.slug}`}
                    className="font-body text-body-lg underline hover:text-light-primary"
                  >
                    {c.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </article>
    </>
  );
}
