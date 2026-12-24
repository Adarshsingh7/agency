import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogListPage } from '@/components/BlogListPage';
import { BLOG_TOPICS, blogListMetadata, findBlogTopic } from '@/lib/blog-listing';

export const revalidate = 300;

export function generateStaticParams() {
  return BLOG_TOPICS.map((t) => ({ topic: t.id }));
}

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = findBlogTopic((await params).topic);
  return topic ? blogListMetadata(1, topic.id) : {};
}

export default async function BlogTopicPage({ params }: Props) {
  const topic = findBlogTopic((await params).topic);
  if (!topic) notFound();
  return <BlogListPage topic={topic.id} />;
}
