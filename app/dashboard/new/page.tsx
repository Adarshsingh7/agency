import React from 'react';
import { PostEditor } from '@/components/dashboard/PostEditor';
import { EMPTY_POST } from '@/lib/post-types';

export default function NewPostPage() {
  return <PostEditor initial={EMPTY_POST} />;
}
