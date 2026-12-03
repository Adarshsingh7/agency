import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'sppeedy_admin';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

const password = () => process.env.ADMIN_PASSWORD ?? '';
const secret = () => process.env.ADMIN_SESSION_SECRET || `session:${password()}`;

export const authConfigured = () => password().length >= 8;

const sign = (payload: string) =>
  createHmac('sha256', secret()).update(payload).digest('base64url');

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkPassword(input: string) {
  // Hash both sides so the comparison is constant-length.
  const h = (v: string) => createHmac('sha256', 'pw').update(v).digest();
  return authConfigured() && timingSafeEqual(h(input), h(password()));
}

export function createSessionToken() {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  const payload = `admin.${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined) {
  if (!token || !authConfigured()) return false;
  const [role, expires, signature] = token.split('.');
  if (role !== 'admin' || !expires || !signature) return false;
  if (!safeEqual(signature, sign(`${role}.${expires}`))) return false;
  return Number(expires) > Date.now();
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'strict' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_SECONDS,
};
