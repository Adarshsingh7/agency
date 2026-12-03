import React from 'react';
import { notFound } from 'next/navigation';
import { PostEditor } from '@/components/dashboard/PostEditor';
import { getPostById } from '@/lib/posts';

type Props = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Props) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const post = await getPostById(id);
  if (!post) notFound();
  return <PostEditor initial={post} postId={post.id} />;
}
