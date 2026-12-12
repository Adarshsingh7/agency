'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArticleBody } from '@/components/ArticleBody';
import { acceptFor, uploadMedia } from '@/components/dashboard/upload-media';
import type { UploadKind } from '@/lib/cloudinary';
import { parseMarkdownBlocks } from '@/lib/markdown-blocks';
import { scorePost } from '@/lib/seo-score';
import { AUTHOR_ROLE_LABEL, type AuthorRecord } from '@/lib/author-types';
import {
  TOPICS,
  slugify,
  type PostInput,
  type Topic,
} from '@/lib/post-types';

const TOPIC_LABEL: Record<Topic, string> = {
  smm: 'SMM',
  seo: 'SEO',
  video: 'Video',
  dev: 'Dev',
};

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

const toLocalInput = (iso: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export function PostEditor({
  initial,
  postId,
  authors,
}: {
  initial: PostInput;
  postId?: number;
  authors: Pick<AuthorRecord, 'id' | 'name' | 'role' | 'status'>[];
}) {
  const router = useRouter();
  const [post, setPost] = useState<PostInput>(initial);
  const selectedAuthor = authors.find((a) => a.id === post.authorId);
  const [id, setId] = useState<number | undefined>(postId);
  const [slugTouched, setSlugTouched] = useState(Boolean(postId));
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const coverFileRef = useRef<HTMLInputElement>(null);
  const bodyFileRef = useRef<HTMLInputElement>(null);
  const videoFileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<'cover' | 'body' | 'video' | null>(null);
  const [percent, setPercent] = useState(0);
  const [uploadError, setUploadError] = useState<{ target: 'cover' | 'body'; text: string } | null>(null);

  const set = <K extends keyof PostInput>(key: K, value: PostInput[K]) =>
    setPost((p) => ({ ...p, [key]: value }));

  const { checks, score, words } = useMemo(() => scorePost(post), [post]);
  const blocks = useMemo(() => parseMarkdownBlocks(post.bodyMd), [post.bodyMd]);

  /* ---- markdown toolbar ---- */
  function edit(wrapBefore: string, wrapAfter = '', placeholder = 'text', blockStart = false) {
    const el = bodyRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const selected = value.slice(s, e) || placeholder;
    const prefix = blockStart && s > 0 && !value.slice(0, s).endsWith('\n\n')
      ? value.slice(0, s).endsWith('\n') ? '\n' : '\n\n'
      : '';
    const insert = `${prefix}${wrapBefore}${selected}${wrapAfter}`;
    const next = value.slice(0, s) + insert + value.slice(e);
    set('bodyMd', next);
    requestAnimationFrame(() => {
      el.focus();
      const start = s + prefix.length + wrapBefore.length;
      el.setSelectionRange(start, start + selected.length);
    });
  }

  /* ---- media upload ---- */
  async function upload(target: 'cover' | 'body' | 'video', file: File) {
    // Read the cursor before uploading, so the file lands where the writer left it.
    const at = bodyRef.current?.selectionStart;
    const kind: UploadKind = target === 'video' ? 'video' : 'image';
    const errorAt = target === 'cover' ? 'cover' : 'body';
    setUploading(target);
    setPercent(0);
    setUploadError(null);
    try {
      const url = await uploadMedia(kind, file, setPercent);
      if (target === 'cover') set('coverImageUrl', url);
      else insertMedia(url, file.name, at);
    } catch (err) {
      setUploadError({ target: errorAt, text: err instanceof Error ? err.message : 'Could not upload.' });
    } finally {
      setUploading(null);
    }
  }

  function insertMedia(url: string, fileName: string, at?: number) {
    const alt = fileName.replace(/\.[^.]+$/, '').replace(/[-_\[\]]+/g, ' ').trim() || 'Describe this';
    setPost((p) => {
      const pos = Math.min(at ?? p.bodyMd.length, p.bodyMd.length);
      const before = p.bodyMd.slice(0, pos).replace(/\n+$/, '');
      const after = p.bodyMd.slice(pos).replace(/^\n+/, '');
      const bodyMd = [before, `![${alt}](${url})`, after].filter(Boolean).join('\n\n');
      return { ...p, bodyMd };
    });
  }

  const pickFile = (target: 'cover' | 'body' | 'video') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so choosing the same file again still fires.
    e.target.value = '';
    if (file) void upload(target, file);
  };

  /* ---- save ---- */
  async function save(status: PostInput['status']) {
    setBusy(true);
    setMessage(null);
    const payload: PostInput = {
      ...post,
      status,
      publishedAt:
        status === 'published' ? post.publishedAt ?? new Date().toISOString() : post.publishedAt,
    };
    try {
      const res = await fetch(id ? `/api/admin/posts/${id}` : '/api/admin/posts', {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not save.');
      const saved = data.post as PostInput & { id: number };
      setPost({ ...payload, slug: saved.slug, publishedAt: saved.publishedAt, status: saved.status });
      setSlugTouched(true);
      setMessage({
        type: 'ok',
        text: status === 'published' ? 'Published. The live page is refreshed.' : 'Draft saved.',
      });
      if (!id) {
        setId(saved.id);
        router.replace(`/dashboard/${saved.id}`);
      }
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Could not save.' });
    } finally {
      setBusy(false);
    }
  }

  const serpTitle = post.seoTitle || post.title || 'Your title appears here';
  const serpDesc = post.seoDescription || post.excerpt || 'Your meta description appears here.';
  const failing = checks.filter((c) => !c.ok);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <Link href="/dashboard" className="font-label text-label-lg uppercase underline hover:text-light-primary">
            ← Posts
          </Link>
          <h1 className="font-display text-display-lg uppercase">{id ? 'Edit post' : 'New post'}</h1>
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
          {id && post.status === 'published' && (
            <Link
              href={`/blogs/${post.slug}`}
              target="_blank"
              className="underline font-label text-label-lg hover:text-light-primary"
            >
              View live
            </Link>
          )}
          <button
            type="button"
            disabled={busy || uploading !== null}
            onClick={() => save('draft')}
            className="rounded-full border-2 border-ink bg-light-surface px-gutter-lg py-gutter-sm font-label text-label-lg uppercase hover:bg-light-surface-container-high disabled:opacity-50 cursor-pointer"
          >
            Save draft
          </button>
          <button
            type="button"
            disabled={busy || uploading !== null}
            onClick={() => save('published')}
            className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase disabled:opacity-50 cursor-pointer"
          >
            {post.status === 'published' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-gutter-lg items-start">
        <div className="flex flex-col gap-gutter-lg min-w-0">
          <Card title="Content">
            <Field label="Title" counter={`${post.title.length} chars`}>
              <input
                className={inputCls}
                value={post.title}
                maxLength={160}
                onChange={(e) => {
                  set('title', e.target.value);
                  if (!slugTouched) set('slug', slugify(e.target.value));
                }}
              />
            </Field>
            <Field label="URL slug" hint={`${SITE_HOST}/blogs/${post.slug || 'your-slug'}`}>
              <input
                className={inputCls}
                value={post.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set('slug', slugify(e.target.value));
                }}
              />
            </Field>
            <Field
              label="Excerpt / summary"
              hint="Shown on cards and under the title. Lead with the direct answer; AI search tools often quote it."
              counter={`${post.excerpt.length}/500`}
            >
              <textarea
                className={`${inputCls} min-h-24`}
                value={post.excerpt}
                maxLength={500}
                onChange={(e) => set('excerpt', e.target.value)}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <Field label="Category label" hint='Optional, e.g. "SEO · Architecture". Defaults to the topics.'>
                <input
                  className={inputCls}
                  value={post.categoryLabel}
                  onChange={(e) => set('categoryLabel', e.target.value)}
                />
              </Field>
              <fieldset className="flex flex-col gap-1">
                <legend className="font-label text-label-lg">Topics (blog filters)</legend>
                <div className="flex flex-wrap gap-gutter-sm pt-1">
                  {TOPICS.map((t) => {
                    const on = post.topics.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          set('topics', on ? post.topics.filter((x) => x !== t) : [...post.topics, t])
                        }
                        className={`px-gutter-md py-1 rounded-full border-2 border-ink font-label text-label-lg cursor-pointer ${
                          on ? 'bg-ochre text-on-ochre' : 'bg-light-surface'
                        }`}
                      >
                        {TOPIC_LABEL[t]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </Card>

          <Card title="Cover image" hint="Upload an image or paste an image link (https://…). Use a real descriptive alt text.">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <input
                ref={coverFileRef}
                type="file"
                accept={acceptFor('image')}
                className="hidden"
                onChange={pickFile('cover')}
              />
              <SmallButton disabled={uploading !== null} onClick={() => coverFileRef.current?.click()}>
                {uploading === 'cover' ? `Uploading ${percent}%` : post.coverImageUrl ? 'Replace image' : 'Upload image'}
              </SmallButton>
              {post.coverImageUrl && (
                <SmallButton disabled={uploading !== null} onClick={() => set('coverImageUrl', '')}>
                  Remove
                </SmallButton>
              )}
              {uploadError?.target === 'cover' && (
                <span role="alert" className="font-label text-label-sm text-crimson">
                  {uploadError.text}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <Field label="Image URL">
                <input
                  className={inputCls}
                  placeholder="https://images.example.com/cover.jpg"
                  value={post.coverImageUrl}
                  onChange={(e) => set('coverImageUrl', e.target.value)}
                />
              </Field>
              <Field label="Alt text" counter={`${post.coverImageAlt.length}/300`}>
                <input
                  className={inputCls}
                  value={post.coverImageAlt}
                  onChange={(e) => set('coverImageAlt', e.target.value)}
                />
              </Field>
            </div>
            {post.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.coverImageUrl}
                alt={post.coverImageAlt}
                referrerPolicy="no-referrer"
                className="max-h-56 w-auto border-2 border-ink rounded-DEFAULT"
              />
            )}
          </Card>

          <Card title="Article body" hint="Markdown-style. Images, videos, tables, quotes, bold, internal and external links are all supported.">
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <SmallButton onClick={() => edit('## ', '', 'Heading', true)}>H2</SmallButton>
              <SmallButton onClick={() => edit('### ', '', 'Sub-heading', true)}>H3</SmallButton>
              <SmallButton onClick={() => edit('**', '**', 'bold')}>Bold</SmallButton>
              <SmallButton onClick={() => edit('[', '](https://)', 'link text')}>Link</SmallButton>
              <SmallButton onClick={() => edit('[', '](/services)', 'internal link')}>Internal link</SmallButton>
              <SmallButton onClick={() => edit('- ', '', 'List item', true)}>Bullets</SmallButton>
              <SmallButton onClick={() => edit('1. ', '', 'Step', true)}>Numbered</SmallButton>
              <SmallButton onClick={() => edit('> ', '', 'Quote', true)}>Quote</SmallButton>
              <SmallButton onClick={() => edit('![', '](https://image-url "Optional caption")', 'Describe the image', true)}>
                Image link
              </SmallButton>
              <input
                ref={bodyFileRef}
                type="file"
                accept={acceptFor('image')}
                className="hidden"
                onChange={pickFile('body')}
              />
              <SmallButton disabled={uploading !== null} onClick={() => bodyFileRef.current?.click()}>
                {uploading === 'body' ? `Uploading ${percent}%` : 'Upload image'}
              </SmallButton>
              <input
                ref={videoFileRef}
                type="file"
                accept={acceptFor('video')}
                className="hidden"
                onChange={pickFile('video')}
              />
              <SmallButton disabled={uploading !== null} onClick={() => videoFileRef.current?.click()}>
                {uploading === 'video' ? `Uploading ${percent}%` : 'Upload video'}
              </SmallButton>
              <SmallButton
                onClick={() =>
                  edit('| Column A | Column B |\n|---|---|\n| ', ' | Value |\nCaption: Source: …', 'Value', true)
                }
              >
                Table
              </SmallButton>
              <span className="grow" />
              <SmallButton onClick={() => setPreview((p) => !p)}>{preview ? 'Edit' : 'Preview'}</SmallButton>
            </div>
            {uploadError?.target === 'body' && (
              <p role="alert" className="font-label text-label-sm text-crimson">
                {uploadError.text}
              </p>
            )}
            {preview ? (
              <div className="border-2 border-ink rounded-DEFAULT bg-light-background p-gutter-lg">
                {blocks.length ? (
                  <ArticleBody blocks={blocks} />
                ) : (
                  <p className="text-light-on-surface-variant">Nothing to preview yet.</p>
                )}
              </div>
            ) : (
              <textarea
                ref={bodyRef}
                className={`${inputCls} min-h-[420px] font-mono text-sm leading-relaxed`}
                value={post.bodyMd}
                onChange={(e) => set('bodyMd', e.target.value)}
                placeholder={'Start with the answer in the first paragraph.\n\n## First section\nText with a [source](https://example.com) and an [internal link](/services).'}
              />
            )}
            <p className="font-label text-label-sm text-light-on-surface-variant">{words} words</p>
          </Card>

          <Card
            title="GEO · answer-engine blocks"
            hint="Short, self-contained answers help AI search (ChatGPT, Perplexity, Google AI) quote and cite you."
          >
            <ListEditor
              label="Key takeaways"
              items={post.keyTakeaways}
              onChange={(v) => set('keyTakeaways', v)}
              placeholder="One complete, factual sentence"
            />

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg">FAQ (also published as FAQPage schema)</span>
              {post.faqs.map((faq, i) => (
                <div key={i} className="border-2 border-ink rounded-DEFAULT p-gutter-sm flex flex-col gap-gutter-xs">
                  <input
                    className={inputCls}
                    placeholder="Question"
                    value={faq.question}
                    onChange={(e) =>
                      set('faqs', post.faqs.map((f, j) => (j === i ? { ...f, question: e.target.value } : f)))
                    }
                  />
                  <textarea
                    className={`${inputCls} min-h-20`}
                    placeholder="Answer (1–3 sentences, links allowed)"
                    value={faq.answer}
                    onChange={(e) =>
                      set('faqs', post.faqs.map((f, j) => (j === i ? { ...f, answer: e.target.value } : f)))
                    }
                  />
                  <div>
                    <SmallButton onClick={() => set('faqs', post.faqs.filter((_, j) => j !== i))}>Remove</SmallButton>
                  </div>
                </div>
              ))}
              <div>
                <SmallButton onClick={() => set('faqs', [...post.faqs, { question: '', answer: '' }])}>
                  + Add question
                </SmallButton>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg">Sources (cited with schema.org citation)</span>
              {post.sources.map((src, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.2fr_auto] gap-gutter-xs items-center">
                  <input
                    className={inputCls}
                    placeholder="Title of the page"
                    value={src.label}
                    onChange={(e) =>
                      set('sources', post.sources.map((s, j) => (j === i ? { ...s, label: e.target.value } : s)))
                    }
                  />
                  <input
                    className={inputCls}
                    placeholder="Publisher"
                    value={src.publisher}
                    onChange={(e) =>
                      set('sources', post.sources.map((s, j) => (j === i ? { ...s, publisher: e.target.value } : s)))
                    }
                  />
                  <input
                    className={inputCls}
                    placeholder="https://…"
                    value={src.url}
                    onChange={(e) =>
                      set('sources', post.sources.map((s, j) => (j === i ? { ...s, url: e.target.value } : s)))
                    }
                  />
                  <SmallButton onClick={() => set('sources', post.sources.filter((_, j) => j !== i))}>×</SmallButton>
                </div>
              ))}
              <div>
                <SmallButton onClick={() => set('sources', [...post.sources, { label: '', publisher: '', url: '' }])}>
                  + Add source
                </SmallButton>
              </div>
            </div>
          </Card>

          <Card title="SEO">
            <Field label="SEO title" counter={`${(post.seoTitle || post.title).length}/60`} hint="Leave empty to use the post title.">
              <input
                className={inputCls}
                value={post.seoTitle}
                maxLength={120}
                onChange={(e) => set('seoTitle', e.target.value)}
              />
            </Field>
            <Field label="Meta description" counter={`${post.seoDescription.length}/160`}>
              <textarea
                className={`${inputCls} min-h-20`}
                value={post.seoDescription}
                maxLength={320}
                onChange={(e) => set('seoDescription', e.target.value)}
              />
            </Field>
            <Field label="Keywords" hint="Comma separated. The first one is the focus keyword.">
              <input
                className={inputCls}
                value={post.keywords.join(', ')}
                onChange={(e) =>
                  set('keywords', e.target.value.split(',').map((k) => k.trimStart()).slice(0, 20))
                }
                onBlur={() => set('keywords', post.keywords.map((k) => k.trim()).filter(Boolean))}
              />
            </Field>
            <Field label="Canonical URL override" hint="Only if this article was first published elsewhere.">
              <input
                className={inputCls}
                placeholder="https://…"
                value={post.canonicalUrl}
                onChange={(e) => set('canonicalUrl', e.target.value)}
              />
            </Field>
            <label className="flex items-center gap-gutter-sm font-label text-label-lg">
              <input
                type="checkbox"
                checked={post.noindex}
                onChange={(e) => set('noindex', e.target.checked)}
              />
              Hide from search engines (noindex)
            </label>
          </Card>
        </div>

        <aside className="flex flex-col gap-gutter-lg lg:sticky lg:top-gutter-lg">
          <Card title="Publish">
            <Field label="Status">
              <span className="font-body text-body-md">
                {post.status === 'published' ? 'Published' : 'Draft'}
              </span>
            </Field>
            <Field label="Publish date" hint="A future date schedules the post (it appears within 5 minutes of that time).">
              <input
                type="datetime-local"
                className={inputCls}
                value={toLocalInput(post.publishedAt)}
                onChange={(e) =>
                  set('publishedAt', e.target.value ? new Date(e.target.value).toISOString() : null)
                }
              />
            </Field>
            <Field
              label="Author"
              hint={
                authors.length === 0
                  ? 'No authors yet. Add one under Authors first.'
                  : 'Shown as the byline, in the author box and in schema.'
              }
            >
              <select
                className={inputCls}
                value={post.authorId ?? ''}
                onChange={(e) => set('authorId', e.target.value ? Number(e.target.value) : null)}
              >
                <option value="">
                  {post.author ? `Plain-text byline: ${post.author}` : 'The studio (no person)'}
                </option>
                {authors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} · {AUTHOR_ROLE_LABEL[a.role]}
                    {a.status === 'draft' ? ' (draft profile)' : ''}
                  </option>
                ))}
              </select>
              {selectedAuthor?.status === 'draft' && (
                <span className="font-body text-label-sm text-crimson">
                  This profile is a draft, so the article still shows the fallback byline until you
                  publish it.
                </span>
              )}
              <Link
                href="/dashboard/authors/new"
                target="_blank"
                className="font-label text-label-sm underline hover:text-light-primary"
              >
                + Add a new author
              </Link>
            </Field>
            <label className="flex items-center gap-gutter-sm font-label text-label-lg">
              <input
                type="checkbox"
                checked={post.featured}
                onChange={(e) => set('featured', e.target.checked)}
              />
              Featured essay
            </label>
            <label className="flex items-center gap-gutter-sm font-label text-label-lg">
              <input
                type="checkbox"
                checked={post.important}
                onChange={(e) => set('important', e.target.checked)}
              />
              Important post (shown in “Start here”)
            </label>
            {post.important && (
              <Field label="Important order" hint="Lower numbers come first. The homepage shows the first three.">
                <input
                  type="number"
                  className={inputCls}
                  value={post.importantOrder}
                  min={-1000}
                  max={1000}
                  onChange={(e) => set('importantOrder', Number(e.target.value) || 0)}
                />
              </Field>
            )}
          </Card>

          <Card title="Search preview">
            <div className="bg-white border border-ink/30 rounded-DEFAULT p-gutter-md font-sans">
              <div className="text-xs text-[#4d5156] truncate">
                {SITE_HOST} › blogs › {post.slug || 'your-slug'}
              </div>
              <div className="text-[#1a0dab] text-lg leading-snug line-clamp-2">{serpTitle}</div>
              <div className="text-sm text-[#4d5156] line-clamp-3">{serpDesc}</div>
            </div>
          </Card>

          <Card title={`SEO + GEO score: ${score}`}>
            <div className="h-3 border-2 border-ink rounded-full overflow-hidden bg-light-surface-container">
              <div
                className={`h-full ${score >= 80 ? 'bg-light-primary' : score >= 50 ? 'bg-ochre' : 'bg-crimson'}`}
                style={{ width: `${score}%` }}
              />
            </div>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
              {[...failing, ...checks.filter((c) => c.ok)].map((c) => (
                <li key={c.label} className="flex gap-gutter-sm">
                  <span aria-hidden="true">{c.ok ? '✅' : '⬜'}</span>
                  <span>
                    <span className="font-label text-label-sm text-light-primary">{c.group} </span>
                    {c.label}
                    {!c.ok && (
                      <span className="block text-label-sm text-light-on-surface-variant">{c.tip}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function ListEditor({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <span className="font-label text-label-lg">{label}</span>
      {items.map((item, i) => (
        <div key={i} className="flex gap-gutter-xs">
          <input
            className={inputCls}
            placeholder={placeholder}
            value={item}
            onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))}
          />
          <SmallButton onClick={() => onChange(items.filter((_, j) => j !== i))}>×</SmallButton>
        </div>
      ))}
      <div>
        <SmallButton onClick={() => onChange([...items, ''])}>+ Add</SmallButton>
      </div>
    </div>
  );
}
