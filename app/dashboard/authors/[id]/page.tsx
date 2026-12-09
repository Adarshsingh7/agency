import React from 'react';
import { notFound } from 'next/navigation';
import { AuthorEditor } from '@/components/dashboard/AuthorEditor';
import { isAdmin } from '@/lib/admin-auth';
import { authorPostCounts, getAuthorById } from '@/lib/authors';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export default async function EditAuthorPage({ params }: Props) {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const author = await getAuthorById(id);
  if (!author) notFound();
  const counts = await authorPostCounts();

  const { id: _id, photoUrl, createdAt: _c, updatedAt: _u, ...input } = author;
  return (
    <AuthorEditor
      initial={input}
      authorId={author.id}
      initialPhotoUrl={photoUrl}
      postCount={counts.get(author.id) ?? 0}
    />
  );
}
