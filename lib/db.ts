import 'server-only';

/**
 * Postgres access with zero extra setup.
 *
 * - Production (Vercel): set DATABASE_URL (Vercel Storage → Neon Postgres is a
 *   one-click integration that sets it for you). Uses the serverless driver.
 * - Local development: with no DATABASE_URL, an embedded Postgres (PGlite) keeps
 *   its files in ./.data/pglite, so `npm run dev` just works.
 *
 * Vercel's filesystem is read-only/ephemeral, so a SQLite file would lose posts
 * on every deploy. That is why production needs a hosted Postgres.
 */

type Row = Record<string, unknown>;
type Runner = (text: string, params?: unknown[]) => Promise<Row[]>;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS posts (
  id               SERIAL PRIMARY KEY,
  slug             TEXT NOT NULL UNIQUE,
  title            TEXT NOT NULL,
  excerpt          TEXT NOT NULL DEFAULT '',
  seo_title        TEXT NOT NULL DEFAULT '',
  seo_description  TEXT NOT NULL DEFAULT '',
  keywords         TEXT NOT NULL DEFAULT '[]',
  topics           TEXT NOT NULL DEFAULT '[]',
  category_label   TEXT NOT NULL DEFAULT '',
  cover_image_url  TEXT NOT NULL DEFAULT '',
  cover_image_alt  TEXT NOT NULL DEFAULT '',
  body_md          TEXT NOT NULL DEFAULT '',
  key_takeaways    TEXT NOT NULL DEFAULT '[]',
  faqs             TEXT NOT NULL DEFAULT '[]',
  sources          TEXT NOT NULL DEFAULT '[]',
  author_name      TEXT NOT NULL DEFAULT '',
  canonical_url    TEXT NOT NULL DEFAULT '',
  noindex          BOOLEAN NOT NULL DEFAULT FALSE,
  featured         BOOLEAN NOT NULL DEFAULT FALSE,
  status           TEXT NOT NULL DEFAULT 'draft',
  published_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS posts_status_published_idx ON posts (status, published_at DESC);
`;

const globalForDb = globalThis as unknown as { __dbRunner?: Promise<Runner> };

async function createRunner(): Promise<Runner> {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;

  let run: Runner;
  let exec: (sql: string) => Promise<void>;

  if (url) {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(url);
    run = async (text, params = []) =>
      (await sql.query(text, params)) as unknown as Row[];
    exec = async (text) => {
      // The HTTP driver runs one statement per call.
      for (const stmt of text.split(';').map((s) => s.trim()).filter(Boolean)) {
        await sql.query(stmt);
      }
    };
  } else {
    if (process.env.VERCEL) {
      throw new Error(
        'DATABASE_URL is not set. Add a Postgres database (Vercel → Storage → Neon) to this project.'
      );
    }
    const { PGlite } = await import('@electric-sql/pglite');
    const { mkdirSync } = await import('node:fs');
    mkdirSync('./.data', { recursive: true });
    const db = new PGlite('./.data/pglite');
    await db.waitReady;
    run = async (text, params = []) =>
      (await db.query(text, params)).rows as Row[];
    exec = async (text) => {
      await db.exec(text);
    };
  }

  await exec(SCHEMA);
  return run;
}

export async function query<T = Row>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  if (!globalForDb.__dbRunner) {
    globalForDb.__dbRunner = createRunner().catch((error) => {
      globalForDb.__dbRunner = undefined; // retry on the next call
      throw error;
    });
  }
  const run = await globalForDb.__dbRunner;
  return (await run(text, params)) as T[];
}
