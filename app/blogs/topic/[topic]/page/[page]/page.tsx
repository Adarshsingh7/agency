import React from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { BlogListPage } from '@/components/BlogListPage';
import { blogListMetadata, blogListPath, findBlogTopic } from '@/lib/blog-listing';
import { parsePageNumber } from '@/lib/pagination';

export const revalidate = 300;

// Rendered on first visit, then cached like the rest of the blog.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ topic: string; page: string }> };

async function read(params: Props['params']) {
  const p = await params;
  return { topic: findBlogTopic(p.topic), page: parsePageNumber(p.page) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, page } = await read(params);
  return topic && page ? blogListMetadata(page, topic.id) : {};
}

export default async function BlogTopicNumberedPage({ params }: Props) {
  const { topic, page } = await read(params);
  if (!topic || !page) notFound();
  if (page === 1) permanentRedirect(blogListPath(1, topic.id));
  return <BlogListPage page={page} topic={topic.id} />;
}
