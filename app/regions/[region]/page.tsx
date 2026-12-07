import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RegionLandingPage } from '@/components/RegionLandingPage';
import { pageMetadata } from '@/lib/seo';
import { REGION_PAGES, getRegionPageBySlug } from '@/lib/region-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return REGION_PAGES.map((region) => ({ region: region.slug }));
}

type Props = { params: Promise<{ region: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: slug } = await params;
  const region = getRegionPageBySlug(slug);
  if (!region) return {};

  return pageMetadata({
    title: region.title,
    description: region.description,
    path: region.path,
  });
}

export default async function RegionPage({ params }: Props) {
  const { region: slug } = await params;
  const region = getRegionPageBySlug(slug);
  if (!region) notFound();

  return <RegionLandingPage region={region} />;
}
