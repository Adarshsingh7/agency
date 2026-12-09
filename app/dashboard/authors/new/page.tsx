import React from 'react';
import { AuthorEditor } from '@/components/dashboard/AuthorEditor';
import { isAdmin } from '@/lib/admin-auth';
import { EMPTY_AUTHOR } from '@/lib/author-types';

export default async function NewAuthorPage() {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;
  return <AuthorEditor initial={EMPTY_AUTHOR} />;
}
