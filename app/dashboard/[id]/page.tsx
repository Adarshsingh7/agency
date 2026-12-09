import React from 'react';
import { notFound } from 'next/navigation';
import { PostEditor } from '@/components/dashboard/PostEditor';
import { isAdmin } from '@/lib/admin-auth';
import { getPostById } from '@/lib/posts';
import { listAuthorsAdmin } from '@/lib/authors';

type Props = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Props) {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const post = await getPostById(id);
  if (!post) notFound();
  const authors = await listAuthorsAdmin().catch(() => []);
  return <PostEditor initial={post} postId={post.id} authors={authors} />;
}
