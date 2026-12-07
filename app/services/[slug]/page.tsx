import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetailPage } from '@/components/ServiceDetailPage';
import { pageMetadata } from '@/lib/seo';
import { SERVICE_PAGES, getServicePageBySlug } from '@/lib/service-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: service.path,
  });
}

export default async function NicheServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);
  if (!service) notFound();

  return <ServiceDetailPage service={service} />;
}
