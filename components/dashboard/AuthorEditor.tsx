'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { slugify } from '@/lib/post-types';
import {
  AUTHOR_ROLES,
  AUTHOR_ROLE_LABEL,
  PHOTO_UPLOAD_MAX_BYTES,
  type AuthorInput,
} from '@/lib/author-types';

const SITE_HOST = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sppeedy.com').replace(
  /^https?:\/\//,
  ''
);

const inputCls =
  'w-full border-2 border-ink bg-light-surface-container-lowest px-gutter-md py-gutter-sm rounded-DEFAULT font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary';

function Card({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="bg-light-surface border-2 border-ink rounded-DEFAULT p-gutter-lg flex flex-col gap-gutter-md">
      <div>
        <h2 className="font-headline text-headline-md uppercase">{title}</h2>
        {hint && <p className="font-body text-body-md text-light-on-surface-variant">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  counter,
  children,
}: {
  label: string;
  hint?: string;
  counter?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex items-baseline justify-between gap-gutter-sm font-label text-label-lg">
        <span>{label}</span>
        {counter && <span className="font-label text-label-sm text-light-on-surface-variant">{counter}</span>}
      </span>
      {children}
      {hint && <span className="font-body text-label-sm text-light-on-surface-variant">{hint}</span>}
    </label>
  );
}

const SmallButton = ({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type="button"
    {...props}
    className="px-gutter-sm py-1 border-2 border-ink rounded-DEFAULT bg-light-surface font-label text-label-sm uppercase hover:bg-ochre disabled:opacity-50 cursor-pointer"
  >
    {children}
  </button>
);

export function AuthorEditor({
  initial,
  authorId,
  initialPhotoUrl = '',
  postCount = 0,
}: {
  initial: AuthorInput;
  authorId?: number;
  initialPhotoUrl?: string;
  postCount?: number;
}) {
  const router = useRouter();
  const [author, setAuthor] = useState<AuthorInput>(initial);
  const [id, setId] = useState<number | undefined>(authorId);
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const [slugTouched, setSlugTouched] = useState(Boolean(authorId));
  const [busy, setBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof AuthorInput>(key: K, value: AuthorInput[K]) =>
    setAuthor((a) => ({ ...a, [key]: value }));

  async function save(status: AuthorInput['status']) {
    setBusy(true);
    setMessage(null);
    const payload: AuthorInput = { ...author, status };
    try {
      const res = await fetch(id ? `/api/admin/authors/${id}` : '/api/admin/authors', {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not save.');
      const saved = data.author as AuthorInput & { id: number; photoUrl: string };
      setAuthor({ ...payload, slug: saved.slug, status: saved.status });
      setSlugTouched(true);
      setPhotoUrl(saved.photoUrl);
      setMessage({
        type: 'ok',
        text:
          status === 'published'
            ? 'Published. The profile is live on the site.'
            : 'Saved as draft. The profile is hidden from the site.',
      });
      if (!id) {
        setId(saved.id);
        router.replace(`/dashboard/authors/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Could not save.' });
    } finally {
      setBusy(false);
    }
  }

  async function uploadPhoto(file: File) {
    if (!id) return;
    if (file.size > PHOTO_UPLOAD_MAX_BYTES) {
      setMessage({
        type: 'error',
        text: `The photo must be smaller than ${PHOTO_UPLOAD_MAX_BYTES / 1_000_000} MB.`,
      });
      return;
    }
    setPhotoBusy(true);
    setMessage(null);
    try {
      const form = new FormData();
      form.append('photo', file);
      const res = await fetch(`/api/admin/authors/${id}/photo`, { method: 'POST', body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not upload the photo.');
      setPhotoUrl(data.author.photoUrl);
      setMessage({ type: 'ok', text: 'Photo uploaded.' });
      router.refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Could not upload.' });
    } finally {
      setPhotoBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function removePhoto() {
    if (!id || !window.confirm('Remove this photo?')) return;
    setPhotoBusy(true);
    try {
      const res = await fetch(`/api/admin/authors/${id}/photo`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not remove the photo.');
      setPhotoUrl('');
      setMessage({ type: 'ok', text: 'Photo removed.' });
      router.refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Could not remove.' });
    } finally {
      setPhotoBusy(false);
    }
  }

  const bioLength = author.bio.length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <Link
            href="/dashboard/authors"
            className="font-label text-label-lg uppercase underline hover:text-light-primary"
          >
            ← Authors
          </Link>
          <h1 className="font-display text-display-lg uppercase">
            {id ? 'Edit author' : 'New author'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {message && (
            <span
              role="status"
              className={`font-label text-label-lg ${message.type === 'ok' ? 'text-light-primary' : 'text-crimson'}`}
            >
              {message.text}
            </span>
          )}
          {id && author.status === 'published' && (
            <Link
              href={`/authors/${author.slug}`}
              target="_blank"
              className="underline font-label text-label-lg hover:text-light-primary"
            >
              View live
            </Link>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={() => save('draft')}
            className="rounded-full border-2 border-ink bg-light-surface px-gutter-lg py-gutter-sm font-label text-label-lg uppercase hover:bg-light-surface-container-high disabled:opacity-50 cursor-pointer"
          >
            {author.status === 'published' ? 'Unpublish' : 'Save draft'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => save('published')}
            className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase disabled:opacity-50 cursor-pointer"
          >
            {author.status === 'published' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-gutter-lg items-start">
        <div className="flex flex-col gap-gutter-lg min-w-0">
          <Card
            title="Profile"
            hint="Use real details only. This is what readers, Google and AI tools see about the person behind your articles."
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <Field label="Full name" counter={`${author.name.length}/80`}>
                <input
                  className={inputCls}
                  value={author.name}
                  maxLength={80}
                  onChange={(e) => {
                    set('name', e.target.value);
                    if (!slugTouched) set('slug', slugify(e.target.value));
                  }}
                />
              </Field>
              <Field label="Job title" hint='For example "Founder & SEO Lead".'>
                <input
                  className={inputCls}
                  value={author.jobTitle}
                  maxLength={120}
                  onChange={(e) => set('jobTitle', e.target.value)}
                />
              </Field>
            </div>
            <Field label="Profile URL slug" hint={`${SITE_HOST}/authors/${author.slug || 'your-name'}`}>
              <input
                className={inputCls}
                value={author.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set('slug', slugify(e.target.value));
                }}
              />
            </Field>
            <Field
              label="Bio"
              hint="Two or three sentences: real experience, what they work on, tools or platforms they know."
              counter={`${bioLength}/1500`}
            >
              <textarea
                className={`${inputCls} min-h-36`}
                value={author.bio}
                maxLength={1500}
                onChange={(e) => set('bio', e.target.value)}
              />
            </Field>
          </Card>

          <Card
            title="Profile links"
            hint="Start with LinkedIn. These are published as the person's official profiles, so only add accounts that really belong to them."
          >
            {author.links.map((link, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-gutter-xs items-center">
                <input
                  className={inputCls}
                  placeholder="Label, e.g. LinkedIn"
                  value={link.label}
                  onChange={(e) =>
                    set('links', author.links.map((l, j) => (j === i ? { ...l, label: e.target.value } : l)))
                  }
                />
                <input
                  className={inputCls}
                  placeholder="https://www.linkedin.com/in/…"
                  value={link.url}
                  onChange={(e) =>
                    set('links', author.links.map((l, j) => (j === i ? { ...l, url: e.target.value } : l)))
                  }
                />
                <SmallButton onClick={() => set('links', author.links.filter((_, j) => j !== i))}>×</SmallButton>
              </div>
            ))}
            <div>
              <SmallButton onClick={() => set('links', [...author.links, { label: '', url: '' }])}>
                + Add link
              </SmallButton>
            </div>
          </Card>

          <Card title="Expertise" hint="Short topics this person really knows, such as “Technical SEO” or “Reels editing”.">
            <input
              className={inputCls}
              placeholder="Technical SEO, Next.js, Short-form video"
              value={author.expertise.join(', ')}
              onChange={(e) =>
                set('expertise', e.target.value.split(',').map((x) => x.trimStart()).slice(0, 12))
              }
              onBlur={() => set('expertise', author.expertise.map((x) => x.trim()).filter(Boolean))}
            />
          </Card>
        </div>

        <aside className="flex flex-col gap-gutter-lg lg:sticky lg:top-gutter-lg">
          <Card title="Photo" hint={`JPG, PNG or WebP, up to ${PHOTO_UPLOAD_MAX_BYTES / 1_000_000} MB; it is optimized automatically. A square headshot works best.`}>
            {photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoUrl}
                alt={author.photoAlt || `Photo of ${author.name}`}
                className="w-40 h-40 object-cover border-2 border-ink rounded-DEFAULT"
              />
            ) : (
              <div className="w-40 h-40 border-2 border-dashed border-ink rounded-DEFAULT flex items-center justify-center text-center font-body text-body-md text-light-on-surface-variant p-gutter-sm">
                No photo yet
              </div>
            )}
            {id ? (
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  id="author-photo-file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void uploadPhoto(file);
                  }}
                />
                <SmallButton disabled={photoBusy} onClick={() => fileRef.current?.click()}>
                  {photoBusy ? 'Working…' : photoUrl ? 'Replace photo' : 'Upload photo'}
                </SmallButton>
                {photoUrl && (
                  <SmallButton disabled={photoBusy} onClick={removePhoto}>
                    Remove
                  </SmallButton>
                )}
              </div>
            ) : (
              <p className="font-body text-body-md text-light-on-surface-variant">
                Save the profile first, then you can upload a photo.
              </p>
            )}
            <Field label="Photo description" hint={`Defaults to “Photo of ${author.name || 'the author'}”.`}>
              <input
                className={inputCls}
                value={author.photoAlt}
                maxLength={200}
                onChange={(e) => set('photoAlt', e.target.value)}
              />
            </Field>
          </Card>

          <Card title="Role and order">
            <Field label="Role" hint="Founders and co-founders are listed first on the Studio page.">
              <select
                className={inputCls}
                value={author.role}
                onChange={(e) => set('role', e.target.value as AuthorInput['role'])}
              >
                {AUTHOR_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {AUTHOR_ROLE_LABEL[r]}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Order" hint="Lower numbers come first within the same role.">
              <input
                type="number"
                className={inputCls}
                value={author.sortOrder}
                min={-1000}
                max={1000}
                onChange={(e) => set('sortOrder', Number(e.target.value) || 0)}
              />
            </Field>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Status: {author.status === 'published' ? 'Published' : 'Draft (hidden from the site)'}
              {id ? ` · ${postCount} post${postCount === 1 ? '' : 's'}` : ''}
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
