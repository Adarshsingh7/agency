import React from 'react';
import { isAdmin } from '@/lib/admin-auth';
import { listSubscribers, type Subscriber } from '@/lib/subscribers';
import { formatDisplayDate } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function SubscribersPage() {
  // The layout shows the login form, but Next still renders this page for
  // signed-out visitors, so the page must check on its own before loading data.
  if (!(await isAdmin())) return null;

  let subscribers: Subscriber[] = [];
  let dbError = '';
  try {
    subscribers = await listSubscribers();
  } catch (error) {
    dbError = error instanceof Error ? error.message : 'Database unavailable.';
  }

  const active = subscribers.filter((s) => !s.unsubscribedAt).length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-display text-display-lg uppercase">Subscribers</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {active} subscribed · {subscribers.length - active} unsubscribed
          </p>
        </div>
        <a
          href="/api/admin/subscribers/export"
          className="rounded-full bg-ochre text-on-ochre border-2 border-ink ink-shadow-sm ink-shadow-press px-gutter-lg py-gutter-sm font-label text-label-lg uppercase"
        >
          Download CSV
        </a>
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
              <th className="px-gutter-md py-gutter-sm">Email</th>
              <th className="px-gutter-md py-gutter-sm">Status</th>
              <th className="px-gutter-md py-gutter-sm">Joined</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.length === 0 && !dbError && (
              <tr>
                <td colSpan={3} className="px-gutter-md py-gutter-xl text-center text-light-on-surface-variant">
                  No subscribers yet.
                </td>
              </tr>
            )}
            {subscribers.map((s) => (
              <tr key={s.id} className="border-t border-ink/30">
                <td className="px-gutter-md py-gutter-sm">{s.email}</td>
                <td className="px-gutter-md py-gutter-sm">
                  <span
                    className={`inline-block rounded-full border-2 border-ink px-gutter-sm font-label text-label-sm uppercase ${
                      s.unsubscribedAt ? 'bg-light-surface-container-high' : 'bg-ochre'
                    }`}
                  >
                    {s.unsubscribedAt ? 'Unsubscribed' : 'Subscribed'}
                  </span>
                </td>
                <td className="px-gutter-md py-gutter-sm whitespace-nowrap">
                  {formatDisplayDate(s.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-body text-body-md text-light-on-surface-variant">
        To send a newsletter, download the CSV (skip unsubscribed rows) and import it into a
        sending service such as Brevo, Mailchimp or Resend.
      </p>
    </div>
  );
}
