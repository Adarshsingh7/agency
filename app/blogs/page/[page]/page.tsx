import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { BlogListPage } from '@/components/BlogListPage';
import { blogListMetadata, blogListPath } from '@/lib/blog-listing';
import { parsePageNumber } from '@/lib/pagination';

export const revalidate = 300;

// Rendered on first visit, then cached like the rest of the blog.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePageNumber((await params).page);
  return page ? blogListMetadata(page) : {};
}

export default async function BlogsNumberedPage({ params }: Props) {
  const page = parsePageNumber((await params).page);
  if (!page) notFound();
  if (page === 1) permanentRedirect(blogListPath());
  return <BlogListPage page={page} />;
}
