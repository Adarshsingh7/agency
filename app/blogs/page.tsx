import React from 'react';
import { BlogListPage } from '@/components/BlogListPage';
import { blogListMetadata } from '@/lib/blog-listing';

export const metadata = blogListMetadata();

// Refreshed immediately on dashboard saves; this is only a safety net.
export const revalidate = 300;

export default function BlogsPage() {
  return <BlogListPage />;
}
