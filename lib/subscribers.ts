import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { query } from '@/lib/db';
import { absoluteUrl } from '@/lib/seo';

export interface Subscriber {
  id: number;
  email: string;
  createdAt: string;
  unsubscribedAt: string | null;
}

interface Row {
  id: number;
  email: string;
  created_at: string | Date;
  unsubscribed_at: string | Date | null;
}

const iso = (v: string | Date) => new Date(v).toISOString();

const toSubscriber = (r: Row): Subscriber => ({
  id: r.id,
  email: r.email,
  createdAt: iso(r.created_at),
  unsubscribedAt: r.unsubscribed_at ? iso(r.unsubscribed_at) : null,
});

/**
 * Saves a newsletter sign-up. `created` is true for a new address and for one
 * that had unsubscribed and signed up again, and false when the address is
 * already on the list, so repeat sign-ups never send repeat emails.
 */
export async function addSubscriber(email: string): Promise<{ created: boolean }> {
  const inserted = await query<{ id: number }>(
    'INSERT INTO subscribers (email) VALUES ($1) ON CONFLICT (email) DO NOTHING RETURNING id',
    [email]
  );
  if (inserted.length > 0) return { created: true };

  const resubscribed = await query<{ id: number }>(
    'UPDATE subscribers SET unsubscribed_at = NULL WHERE email = $1 AND unsubscribed_at IS NOT NULL RETURNING id',
    [email]
  );
  return { created: resubscribed.length > 0 };
}

export async function unsubscribeEmail(email: string): Promise<void> {
  await query(
    'UPDATE subscribers SET unsubscribed_at = NOW() WHERE email = $1 AND unsubscribed_at IS NULL',
    [email]
  );
}

export async function listSubscribers(): Promise<Subscriber[]> {
  const rows = await query<Row>(
    'SELECT id, email, created_at, unsubscribed_at FROM subscribers ORDER BY created_at DESC'
  );
  return rows.map(toSubscriber);
}

/**
 * Unsubscribe links are signed so only the person who received the email can
 * use them. The secret falls back to the dashboard secret; with neither set,
 * no link is created and the email tells people to reply instead.
 */
const secret = () =>
  process.env.NEWSLETTER_SECRET ||
  process.env.ADMIN_SESSION_SECRET ||
  (process.env.ADMIN_PASSWORD ? `newsletter:${process.env.ADMIN_PASSWORD}` : '');

export function unsubscribeToken(email: string): string | null {
  const key = secret();
  if (!key) return null;
  return createHmac('sha256', key).update(`unsubscribe:${email}`).digest('base64url');
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  const expected = unsubscribeToken(email);
  if (!expected || !token) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function unsubscribeUrl(email: string): string | null {
  const token = unsubscribeToken(email);
  if (!token) return null;
  return `${absoluteUrl('/unsubscribe')}?e=${encodeURIComponent(email)}&t=${token}`;
}
