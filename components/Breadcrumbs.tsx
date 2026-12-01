import React from 'react';
import Link from 'next/link';

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-gutter-sm font-label text-label-lg text-light-on-surface-variant">
        <li>
          <Link href="/" className="underline hover:text-light-primary">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-gutter-sm">
            <span aria-hidden="true">/</span>
            {item.path ? (
              <Link href={item.path} className="underline hover:text-light-primary">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
