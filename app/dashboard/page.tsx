import React from 'react';
import Link from 'next/link';
import { isAdmin } from '@/lib/admin-auth';
import { listPostsAdminPage, type PostSummary } from '@/lib/posts';
import { listAuthorsAdmin } from '@/lib/authors';
import { BLOG_ARTICLES } from '@/lib/scribble-data';
import { formatDisplayDate } from '@/lib/seo';
import { DeletePostButton } from '@/components/dashboard/DeletePostButton';
import { PublishPostButton } from '@/components/dashboard/PublishPostButton';
import { Pagination } from '@/components/Pagination';
import { parsePageNumber } from '@/lib/pagination';

const PAGE_SIZE = 20;

export default async function DashboardHome({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  const { page: pageParam } = await searchParams;
  const requested = parsePageNumber(typeof pageParam === 'string' ? pageParam : undefined) ?? 1;

  let posts: PostSummary[] = [];
  let total = 0;
  let page = 1;
  let totalPages = 1;
  let dbError = '';
  let authorNames = new Map<number, string>();
  try {
    const [list, authors] = await Promise.all([
      listPostsAdminPage(requested, PAGE_SIZE),
      listAuthorsAdmin(),
    ]);
    ({ posts, total, page, totalPages } = list);
    authorNames = new Map(authors.map((a) => [a.id, a.name]));
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Database unavailable.';
  }

  const now = Date.now();
  const statusOf = (p: PostSummary) =>
    p.status === 'draft'
      ? { label: 'Draft', cls: 'bg-light-surface-container-high' }
      : p.publishedAt && new Date(p.publishedAt).getTime() > now
        ? { label: 'Scheduled', cls: 'bg-light-secondary-container' }
        : { label: 'Published', cls: 'bg-ochre' };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <h1 className="font-display text-display-lg uppercase">Blog posts</h1>
        <Link
          href="/dashboard/new"
          className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase"
        >
          + New post
        </Link>
      </div>

      {dbError && (
        <p role="alert" className="border-2 border-crimson bg-blush p-gutter-md font-body text-body-md">
          Could not reach the database: {dbError}
        </p>
      )}

      <div className="overflow-x-auto bg-light-surface border-2 border-ink rounded-DEFAULT">
        <table className="w-full text-left font-body text-body-md">
          <thead>
            <tr className="border-b-2 border-ink font-label text-label-lg uppercase">
              <th className="px-gutter-md py-gutter-sm">Title</th>
              <th className="px-gutter-md py-gutter-sm">Status</th>
              <th className="px-gutter-md py-gutter-sm">Published</th>
              <th className="px-gutter-md py-gutter-sm">Updated</th>
              <th className="px-gutter-md py-gutter-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 && !dbError && (
              <tr>
                <td colSpan={5} className="px-gutter-md py-gutter-xl text-center text-light-on-surface-variant">
                  No posts yet. Write your first one.
                </td>
              </tr>
            )}
            {posts.map((post) => {
              const status = statusOf(post);
              return (
                <tr key={post.id} className="border-t border-ink/30">
                  <td className="px-gutter-md py-gutter-sm">
                    <Link
                      href={`/dashboard/${post.id}`}
                      className="font-bold hover:text-light-primary"
                    >
                      {post.title}
                    </Link>
                    <div className="text-label-sm text-light-on-surface-variant">/blogs/{post.slug}</div>
                    <div className="text-label-sm text-light-on-surface-variant">
                      {post.authorId !== null
                        ? `By ${authorNames.get(post.authorId) ?? 'a deleted author'}`
                        : post.author
                          ? `By ${post.author} (plain text)`
                          : 'No author, shows the studio'}
                      {post.important && (
                        <span className="ml-gutter-sm inline-block rounded-full border-2 border-ink bg-ochre px-gutter-sm font-label uppercase">
                          ★ Important
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-gutter-md py-gutter-sm">
                    <span className={`inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase ${status.cls}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                    {post.publishedAt ? formatDisplayDate(post.publishedAt) : '—'}
                  </td>
                  <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                    {formatDisplayDate(post.updatedAt)}
                  </td>
                  <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                    <span className="flex items-center gap-gutter-md font-label text-label-lg">
                      <Link href={`/dashboard/${post.id}`} className="underline hover:text-light-primary">
                        Edit
                      </Link>
                      {post.status === 'draft' && (
                        <PublishPostButton
                          id={post.id}
                          title={post.title}
                          scheduledFor={
                            post.publishedAt && new Date(post.publishedAt).getTime() > now
                              ? formatDisplayDate(post.publishedAt)
                              : undefined
                          }
                        />
                      )}
                      {post.status === 'published' && (
                        <Link href={`/blogs/${post.slug}`} target="_blank" className="underline hover:text-light-primary">
                          View
                        </Link>
                      )}
                      <DeletePostButton id={post.id} title={post.title} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {total > 0 && (
        <p className="font-body text-body-md text-light-on-surface-variant text-center">
          Showing {(page - 1) * PAGE_SIZE + 1}–{(page - 1) * PAGE_SIZE + posts.length} of {total} posts
        </p>
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        hrefFor={(n) => (n > 1 ? `/dashboard?page=${n}` : '/dashboard')}
        label="Post pages"
      />

      <p className="font-body text-body-md text-light-on-surface-variant">
        The {BLOG_ARTICLES.length} original articles are written in code
        (<code>lib/scribble-data.ts</code>) and keep working alongside posts created here.
      </p>
    </div>
  );
}
