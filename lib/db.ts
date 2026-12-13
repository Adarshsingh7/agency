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
CREATE TABLE IF NOT EXISTS subscribers (
  id          SERIAL PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE subscribers ADD COLUMN IF NOT EXISTS unsubscribed_at TIMESTAMPTZ;
CREATE TABLE IF NOT EXISTS authors (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  job_title   TEXT NOT NULL DEFAULT '',
  role        TEXT NOT NULL DEFAULT 'contributor',
  bio         TEXT NOT NULL DEFAULT '',
  photo_alt   TEXT NOT NULL DEFAULT '',
  links       TEXT NOT NULL DEFAULT '[]',
  expertise   TEXT NOT NULL DEFAULT '[]',
  sort_order  INTEGER NOT NULL DEFAULT 0,
  status      TEXT NOT NULL DEFAULT 'draft',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS author_photos (
  author_id     INTEGER PRIMARY KEY REFERENCES authors(id) ON DELETE CASCADE,
  content_type  TEXT NOT NULL,
  data_base64   TEXT NOT NULL,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS reel_jobs (
  id             SERIAL PRIMARY KEY,
  title          TEXT NOT NULL,
  script         TEXT NOT NULL,
  addon_prompt   TEXT NOT NULL DEFAULT '',
  language       TEXT NOT NULL,
  voice          TEXT NOT NULL DEFAULT '',
  lock_script    BOOLEAN NOT NULL DEFAULT FALSE,
  refs           TEXT NOT NULL DEFAULT '[]',
  status         TEXT NOT NULL DEFAULT 'pending',
  version        INTEGER NOT NULL DEFAULT 0,
  claimed_by     TEXT,
  lease_until    TIMESTAMPTZ,
  error          TEXT NOT NULL DEFAULT '',
  views          INTEGER,
  watch_seconds  REAL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS reel_versions (
  job_id      INTEGER NOT NULL REFERENCES reel_jobs(id) ON DELETE CASCADE,
  n           INTEGER NOT NULL,
  video_url   TEXT NOT NULL,
  cover_url   TEXT NOT NULL DEFAULT '',
  caption     TEXT NOT NULL,
  storyboard  TEXT NOT NULL,
  voice       TEXT NOT NULL,
  score       REAL,
  notes       TEXT NOT NULL DEFAULT '',
  drive_url   TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (job_id, n)
);
CREATE TABLE IF NOT EXISTS reel_reviews (
  id          SERIAL PRIMARY KEY,
  job_id      INTEGER NOT NULL REFERENCES reel_jobs(id) ON DELETE CASCADE,
  version     INTEGER NOT NULL,
  decision    TEXT NOT NULL,
  categories  TEXT NOT NULL DEFAULT '[]',
  reason      TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS reel_publications (
  id          SERIAL PRIMARY KEY,
  job_id      INTEGER NOT NULL REFERENCES reel_jobs(id) ON DELETE CASCADE,
  version     INTEGER NOT NULL,
  platform    TEXT NOT NULL,
  status      TEXT NOT NULL,
  url         TEXT NOT NULL DEFAULT '',
  error       TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS reel_starts (
  day      TEXT NOT NULL,
  job_id   INTEGER NOT NULL,
  version  INTEGER NOT NULL,
  PRIMARY KEY (day, job_id, version)
);
CREATE TABLE IF NOT EXISTS reel_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS post_images (
  id            TEXT PRIMARY KEY,
  content_type  TEXT NOT NULL,
  data_base64   TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE posts ADD COLUMN IF NOT EXISTS author_id INTEGER;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS important BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS important_order INTEGER NOT NULL DEFAULT 0;
`;

// The connection is kept on globalThis so dev hot reloads reuse it. The schema text
// is remembered too, so new tables or columns are applied without a server restart.
const globalForDb = globalThis as unknown as {
  __dbRunner?: Promise<Runner>;
  __dbExec?: (sql: string) => Promise<void>;
  __dbSchema?: string;
};

/**
 * Applying the schema costs one HTTP round trip per statement, so on serverless it
 * must not run on every cold start. Run it in dev, during `next build`, or when
 * DB_MIGRATE=1 is set; otherwise query() applies it only if a table is missing.
 */
function shouldMigrateOnConnect(): boolean {
  if (process.env.DB_MIGRATE === '1') return true;
  if (process.env.NEXT_PHASE === 'phase-production-build') return true;
  return !process.env.VERCEL && process.env.NODE_ENV !== 'production';
}

function isMissingSchemaError(error: unknown): boolean {
  const e = error as { code?: string; message?: string };
  return (
    e?.code === '42P01' ||
    e?.code === '42703' ||
    /relation .* does not exist|column .* does not exist/i.test(e?.message ?? '')
  );
}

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

  globalForDb.__dbExec = exec;
  if (shouldMigrateOnConnect()) {
    await exec(SCHEMA);
  }
  // In production the schema is applied at build time (or lazily on a missing
  // table, see query()), so cold starts skip ~18 sequential round trips.
  globalForDb.__dbSchema = SCHEMA;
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
  if (globalForDb.__dbSchema !== SCHEMA && globalForDb.__dbExec) {
    await globalForDb.__dbExec(SCHEMA);
    globalForDb.__dbSchema = SCHEMA;
  }
  try {
    return (await run(text, params)) as T[];
  } catch (error) {
    // Fresh database or a newly added column: apply the schema once, then retry.
    if (!isMissingSchemaError(error) || !globalForDb.__dbExec) throw error;
    await globalForDb.__dbExec(SCHEMA);
    return (await run(text, params)) as T[];
  }
}
