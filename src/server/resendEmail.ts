import { buildContactEmail, buildDemoEmail } from './emailTemplates.ts';
import type { ContactFormInput, DemoFormInput } from '../utils/enquiryValidation.ts';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO = 'zindextechnology@gmail.com';
const DEFAULT_FROM = 'Zindex Technologies <onboarding@resend.dev>';

export interface EmailResult {
  sent: boolean;
  id?: string;
  skipped?: boolean;
  error?: string;
}

function getApiKey(): string | undefined {
  const key =
    process.env.RESEND_API_KEY ||
    process.env.resend_key ||
    process.env.RESEND_KEY ||
    process.env.resend_api_key;
  const trimmed = key?.trim();
  return trimmed ? trimmed.replace(/^['"]|['"]$/g, '') : undefined;
}

function getRecipients(): string[] {
  const raw =
    process.env.ENQUIRY_TO_EMAIL ||
    process.env.CONTACT_TO_EMAIL ||
    DEFAULT_TO;
  return raw
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

function getSender(): string {
  return (
    process.env.ENQUIRY_FROM_EMAIL ||
    process.env.RESEND_FROM_EMAIL ||
    DEFAULT_FROM
  ).trim();
}

async function sendViaResend(content: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<EmailResult> {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn(
      '[email] Resend API key missing. Add resend_key to .env.local to enable enquiry emails.'
    );
    return { sent: false, skipped: true, error: 'missing_api_key' };
  }

  const payload: Record<string, unknown> = {
    from: getSender(),
    to: getRecipients(),
    subject: content.subject,
    html: content.html,
    text: content.text,
  };
  if (content.replyTo) payload.reply_to = content.replyTo;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error(
        `[email] Resend rejected the request (${response.status}): ${detail.slice(0, 300)}`
      );
      return { sent: false, error: `resend_${response.status}` };
    }

    const data = (await response.json().catch(() => ({}))) as { id?: string };
    console.log(`[email] Sent enquiry email${data.id ? ` (${data.id})` : ''}.`);
    return { sent: true, id: data.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[email] Failed to send enquiry email: ${message}`);
    return { sent: false, error: 'send_failed' };
  }
}

export function sendContactEmail(
  referenceId: string,
  submittedAt: string,
  data: ContactFormInput
): Promise<EmailResult> {
  return sendViaResend({
    ...buildContactEmail(referenceId, submittedAt, data),
    replyTo: data.email.trim() || undefined,
  });
}

export function sendDemoEmail(
  referenceId: string,
  submittedAt: string,
  data: DemoFormInput
): Promise<EmailResult> {
  return sendViaResend({
    ...buildDemoEmail(referenceId, submittedAt, data),
    replyTo: data.workEmail.trim() || undefined,
  });
}
