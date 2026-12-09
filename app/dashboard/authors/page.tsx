import React from 'react';
import Link from 'next/link';
import { isAdmin } from '@/lib/admin-auth';
import { authorPostCounts, listAuthorsAdmin } from '@/lib/authors';
import { AUTHOR_ROLE_LABEL, type AuthorRecord } from '@/lib/author-types';
import { DeleteAuthorButton } from '@/components/dashboard/DeleteAuthorButton';

export const dynamic = 'force-dynamic';

export default async function AuthorsPage() {
  // Signed-out visitors still get this page rendered, so check on its own.
  if (!(await isAdmin())) return null;

  let authors: AuthorRecord[] = [];
  let counts = new Map<number, number>();
  let dbError = '';
  try {
    [authors, counts] = await Promise.all([listAuthorsAdmin(), authorPostCounts()]);
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Database unavailable.';
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-display text-display-lg uppercase">Authors</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Real people shown on articles, the Studio page and their own profile pages.
          </p>
        </div>
        <Link
          href="/dashboard/authors/new"
          className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase"
        >
          + New author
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
              <th className="px-gutter-md py-gutter-sm">Author</th>
              <th className="px-gutter-md py-gutter-sm">Role</th>
              <th className="px-gutter-md py-gutter-sm">Status</th>
              <th className="px-gutter-md py-gutter-sm">Posts</th>
              <th className="px-gutter-md py-gutter-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {authors.length === 0 && !dbError && (
              <tr>
                <td colSpan={5} className="px-gutter-md py-gutter-xl text-center text-light-on-surface-variant">
                  No authors yet. Add the founder first.
                </td>
              </tr>
            )}
            {authors.map((a) => (
              <tr key={a.id} className="border-t border-ink/30">
                <td className="px-gutter-md py-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    {a.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={a.photoUrl}
                        alt=""
                        className="w-10 h-10 object-cover border-2 border-ink rounded-full"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 border-2 border-ink rounded-full bg-light-surface-container flex items-center justify-center font-label"
                      >
                        {a.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <span>
                      <Link href={`/dashboard/authors/${a.id}`} className="font-bold hover:text-light-primary">
                        {a.name}
                      </Link>
                      <span className="block text-label-sm text-light-on-surface-variant">
                        {a.jobTitle || 'No job title yet'}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-gutter-md py-gutter-sm whitespace-nowrap">{AUTHOR_ROLE_LABEL[a.role]}</td>
                <td className="px-gutter-md py-gutter-sm">
                  <span
                    className={`inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase ${
                      a.status === 'published' ? 'bg-ochre' : 'bg-light-surface-container-high'
                    }`}
                  >
                    {a.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-gutter-md py-gutter-sm">{counts.get(a.id) ?? 0}</td>
                <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                  <span className="flex items-center gap-gutter-md font-label text-label-lg">
                    <Link href={`/dashboard/authors/${a.id}`} className="underline hover:text-light-primary">
                      Edit
                    </Link>
                    {a.status === 'published' && (
                      <Link
                        href={`/authors/${a.slug}`}
                        target="_blank"
                        className="underline hover:text-light-primary"
                      >
                        View
                      </Link>
                    )}
                    <DeleteAuthorButton id={a.id} name={a.name} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
