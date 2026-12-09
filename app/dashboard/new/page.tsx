import React from 'react';
import { PostEditor } from '@/components/dashboard/PostEditor';
import { isAdmin } from '@/lib/admin-auth';
import { listAuthorsAdmin } from '@/lib/authors';
import { EMPTY_POST } from '@/lib/post-types';

export const dynamic = 'force-dynamic';

export default async function NewPostPage() {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;
  const authors = await listAuthorsAdmin().catch(() => []);
  return <PostEditor initial={EMPTY_POST} authors={authors} />;
}
