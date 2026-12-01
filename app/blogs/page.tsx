import React from 'react';
import type { Metadata } from 'next';
import { BlogsExplorer } from '@/components/BlogsExplorer';
import { NewsletterStrip } from '@/components/NewsletterStrip';

export const metadata: Metadata = {
  title: 'Blogs — SCRIBBLE™ Creative Studio',
  description:
    'The Sketchbook Blog: essays and field notes on SMM, technical SEO, video editing for retention, and sub-second web engineering.',
};

export default function BlogsPage() {
  return (
    <>
      <BlogsExplorer />
      <NewsletterStrip />
    </>
  );
}
