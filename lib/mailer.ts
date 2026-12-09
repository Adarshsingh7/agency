import 'server-only';
import nodemailer from 'nodemailer';
import { SITE_EMAIL, SITE_NAME } from '@/lib/seo';

export interface BriefEmailPayload {
  referenceId: string;
  name: string;
  email: string;
  services: string[];
  budget: string;
  notes: string;
  receivedAt: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransport() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST?.trim() || 'smtp.hostinger.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;

  return {
    transporter: nodemailer.createTransport({ host, port, secure, auth: { user, pass } }),
    to: process.env.SMTP_TO?.trim() || SITE_EMAIL || user,
    from: process.env.SMTP_FROM?.trim() || `${SITE_NAME} <${user}>`,
  };
}

/**
 * Tells the studio inbox about a new newsletter sign-up. The address is already
 * saved in the database by then, so this is best-effort and never throws.
 */
export async function sendSubscriberNotification(email: string): Promise<void> {
  const mail = getTransport();
  if (!mail) return;
  try {
    await mail.transporter.sendMail({
      from: mail.from,
      to: mail.to,
      subject: 'New newsletter subscriber',
      text: `New newsletter sign-up: ${email}`,
      html: `<p>New newsletter sign-up: <strong>${escapeHtml(email)}</strong></p>`,
    });
  } catch (error) {
    console.error('[mailer] subscriber notification failed', error);
  }
}

/**
 * Sends the subscriber a short welcome message with a one-click unsubscribe
 * link. Best-effort: the sign-up is already saved, so this never throws.
 */
export async function sendWelcomeEmail(
  email: string,
  unsubscribeUrl: string | null
): Promise<void> {
  const mail = getTransport();
  if (!mail) return;

  const leaveText = unsubscribeUrl
    ? `Unsubscribe any time: ${unsubscribeUrl}`
    : `To unsubscribe, reply to this email.`;
  const leaveHtml = unsubscribeUrl
    ? `<a href="${escapeHtml(unsubscribeUrl)}">Unsubscribe any time</a>`
    : 'To unsubscribe, reply to this email.';

  try {
    await mail.transporter.sendMail({
      from: mail.from,
      to: email,
      replyTo: mail.to,
      subject: `You're on the ${SITE_NAME} list`,
      text: [
        `Thanks for subscribing to the ${SITE_NAME} Sketchbook Dispatch.`,
        '',
        'We will send occasional notes on social media, SEO, video editing and web development. No spam.',
        '',
        leaveText,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <p>Thanks for subscribing to the ${escapeHtml(SITE_NAME)} Sketchbook Dispatch.</p>
          <p>We will send occasional notes on social media, SEO, video editing and web development. No spam.</p>
          <p style="font-size: 12px; color: #555;">${leaveHtml}</p>
        </div>
      `,
      ...(unsubscribeUrl && { headers: { 'List-Unsubscribe': `<${unsubscribeUrl}>` } }),
    });
  } catch (error) {
    console.error('[mailer] welcome email failed', error);
  }
}

/**
 * Sends a contact brief notification via SMTP (configured for Hostinger by default).
 * Returns `{ sent: false }` if SMTP credentials are not configured yet.
 */
export async function sendBriefEmail(
  payload: BriefEmailPayload
): Promise<{ sent: boolean }> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) {
    console.warn('[mailer] SMTP_USER or SMTP_PASS is not set; skipping email.');
    return { sent: false };
  }

  const host = process.env.SMTP_HOST?.trim() || 'smtp.hostinger.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;
  const to = process.env.SMTP_TO?.trim() || SITE_EMAIL || user;
  const from = process.env.SMTP_FROM?.trim() || `${SITE_NAME} <${user}>`;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subject = `New Project Brief [${payload.referenceId}] — ${payload.name}`;
  const text = [
    `Reference: ${payload.referenceId}`,
    `Name / Brand: ${payload.name}`,
    `Email: ${payload.email}`,
    `Services: ${payload.services.join(', ')}`,
    `Budget: ${payload.budget}`,
    `Received: ${payload.receivedAt}`,
    '',
    'Notes:',
    payload.notes || '(none)',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
      <h2>New Project Brief (${escapeHtml(payload.referenceId)})</h2>
      <p><strong>Name / Brand:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Reply-To Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>Services:</strong> ${escapeHtml(payload.services.join(', '))}</p>
      <p><strong>Budget:</strong> ${escapeHtml(payload.budget)}</p>
      <p><strong>Received:</strong> ${escapeHtml(payload.receivedAt)}</p>
      <hr />
      <p><strong>Notes:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(payload.notes || '(none)')}</p>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject,
    text,
    html,
  });

  return { sent: true };
}
