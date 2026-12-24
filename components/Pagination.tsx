import React from 'react';
import Link from 'next/link';
import { pageWindow } from '@/lib/pagination';

const BASE =
  'inline-flex items-center justify-center min-w-11 h-11 px-gutter-md rounded-full border-2 border-ink font-label text-label-lg';
const IDLE = `${BASE} bg-light-surface text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-150`;

export function Pagination({
  page,
  totalPages,
  hrefFor,
  label,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  label: string;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center justify-center gap-gutter-sm">
        {page > 1 && (
          <li>
            <Link href={hrefFor(page - 1)} rel="prev" className={IDLE}>
              Previous
            </Link>
          </li>
        )}
        {pageWindow(page, totalPages).map((n, i) => (
          <li key={n ?? `gap-${i}`}>
            {n === null ? (
              <span aria-hidden="true" className="px-gutter-xs">…</span>
            ) : n === page ? (
              <span aria-current="page" className={`${BASE} bg-ochre text-on-ochre`}>
                <span className="sr-only">Page </span>
                {n}
              </span>
            ) : (
              <Link href={hrefFor(n)} aria-label={`Page ${n}`} className={IDLE}>
                {n}
              </Link>
            )}
          </li>
        ))}
        {page < totalPages && (
          <li>
            <Link href={hrefFor(page + 1)} rel="next" className={IDLE}>
              Next
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
