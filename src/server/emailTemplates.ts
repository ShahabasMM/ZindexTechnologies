import type { ContactFormInput, DemoFormInput } from '../utils/enquiryValidation.ts';

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

const CREAM = {
  page: '#EFE8DE',
  card: '#FEF5F5',
  border: '#D9CFC2',
  divider: '#E4DACC',
  tint: '#F8F1E8',
  ink: '#0B0E14',
  muted: '#6E665B',
  label: '#8A8175',
  link: '#1F6B3F',
  neon: '#80FB7F',
  mint: '#00F9AE',
} as const;

// Everything in the email uses IBM Plex Mono. Clients that support web fonts
// (Apple Mail, iOS Mail) load the real face; Gmail falls back to a system
// monospace, so the stack is chosen to look consistent either way.
const MONO =
  "'IBM Plex Mono', ui-monospace, 'SFMono-Regular', 'SF Mono', Menlo, Consolas, 'Liberation Mono', 'Courier New', monospace";
const SANS = MONO;

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function formatSubmittedAt(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return `${new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date)} IST`;
}

function label(text: string): string {
  return `<div style="font-family:${MONO};font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:${CREAM.label};margin-bottom:6px;">${escapeHtml(text)}</div>`;
}

function value(html: string): string {
  return `<div style="font-family:${SANS};font-size:14px;line-height:1.55;color:${CREAM.ink};word-break:break-word;">${html}</div>`;
}

function mailLink(email: string): string {
  return `<a href="mailto:${escapeHtml(email)}" style="color:${CREAM.link};text-decoration:none;">${escapeHtml(email)}</a>`;
}

function gridCell(cell: { label: string; value: string }, withDivider: boolean): string {
  return `
                <td width="50%" valign="top" style="padding:14px 16px;border-top:1px solid ${CREAM.divider};${withDivider ? `border-left:1px solid ${CREAM.divider};` : ''}">
                  ${label(cell.label)}
                  ${value(cell.value)}
                </td>`;
}

function detailsGrid(
  cells: Array<{ label: string; value: string }>,
  note?: { label: string; body: string }
): string {
  const rows: string[] = [];
  for (let index = 0; index < cells.length; index += 2) {
    const first = cells[index];
    const second = cells[index + 1];
    rows.push(`
              <tr>
                ${gridCell(first, false)}
                ${
                  second
                    ? gridCell(second, true)
                    : `<td width="50%" style="border-top:1px solid ${CREAM.divider};border-left:1px solid ${CREAM.divider};padding:14px 16px;">&nbsp;</td>`
                }
              </tr>`);
  }

  const noteRow = note
    ? `
              <tr>
                <td colspan="2" style="padding:16px;border-top:1px solid ${CREAM.divider};background:${CREAM.tint};">
                  ${label(note.label)}
                  <div style="font-family:${SANS};font-size:14px;line-height:1.7;color:#2A2E35;white-space:pre-wrap;">${note.body}</div>
                </td>
              </tr>`
    : '';

  return `
            <tr>
              <td style="padding:4px 28px 0 28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${CREAM.divider};border-radius:12px;overflow:hidden;background:${CREAM.card};">
                  ${rows.join('')}${noteRow}
                </table>
              </td>
            </tr>`;
}

function emailShell(options: {
  preheader: string;
  accent: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  grid: string;
  replyLine: string;
  referenceId: string;
  submittedAt: string;
}): string {
  const { preheader, accent, eyebrow, title, subtitle, grid, replyLine, referenceId, submittedAt } =
    options;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');
      body, table, td, div, p, h1, a { font-family: ${MONO}; }
    </style>
  </head>
  <body style="margin:0;padding:0;background:${CREAM.page};font-family:${MONO};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      ${escapeHtml(preheader)}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM.page};padding:36px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${CREAM.card};border:1px solid ${CREAM.border};border-radius:16px;overflow:hidden;">
            <tr>
              <td style="height:4px;background:${accent};font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:22px 28px;border-bottom:1px solid ${CREAM.divider};">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family:${MONO};font-size:11px;letter-spacing:2.4px;font-weight:700;color:${CREAM.ink};">
                      ZINDEX TECHNOLOGIES
                    </td>
                    <td align="right" style="font-family:${MONO};font-size:10px;letter-spacing:1px;color:${CREAM.label};">
                      ${escapeHtml(referenceId)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 28px 20px 28px;">
                <div style="font-family:${MONO};font-size:10px;letter-spacing:2px;text-transform:uppercase;color:${CREAM.muted};">
                  ${escapeHtml(eyebrow)}
                </div>
                <h1 style="margin:10px 0 8px 0;font-family:${MONO};font-size:22px;line-height:1.3;font-weight:600;color:${CREAM.ink};">
                  ${escapeHtml(title)}
                </h1>
                <p style="margin:0;font-family:${SANS};font-size:13px;line-height:1.6;color:${CREAM.muted};">
                  ${escapeHtml(subtitle)}
                </p>
              </td>
            </tr>
            ${grid}
            <tr>
              <td style="padding:20px 28px 24px 28px;">
                <p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${CREAM.muted};">
                  ${escapeHtml(replyLine)}
                </p>
                <p style="margin:8px 0 0 0;font-family:${MONO};font-size:10px;letter-spacing:0.8px;color:${CREAM.label};">
                  Submitted ${escapeHtml(formatSubmittedAt(submittedAt))} &middot; ${escapeHtml(referenceId)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildContactEmail(
  referenceId: string,
  submittedAt: string,
  data: ContactFormInput
): EmailContent {
  const name = data.name.trim() || 'Unnamed visitor';
  const email = data.email.trim();
  const company = data.company.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();
  const when = formatSubmittedAt(submittedAt);

  const cells = [
    { label: 'Name', value: escapeHtml(name) },
    { label: 'Email', value: mailLink(email) },
    { label: 'Company', value: escapeHtml(company || 'Not provided') },
    { label: 'Subject', value: escapeHtml(subject) },
  ];

  const html = emailShell({
    preheader: `New contact enquiry from ${name}${company ? ` at ${company}` : ''}.`,
    accent: CREAM.neon,
    eyebrow: 'Contact enquiry',
    title: `Message from ${name}`,
    subtitle: `${company || 'Company not provided'} · received ${when}`,
    grid: detailsGrid(cells, { label: 'Message', body: escapeHtml(message) }),
    replyLine: `Reply to this email to respond directly to ${name} (${email}).`,
    referenceId,
    submittedAt,
  });

  const text = [
    'ZINDEX TECHNOLOGIES — CONTACT ENQUIRY',
    `Reference: ${referenceId}`,
    `Received:  ${when}`,
    '',
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Company: ${company || 'Not provided'}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
    '',
    `Reply directly to ${email} to respond.`,
  ].join('\n');

  return {
    subject: `Contact enquiry · ${referenceId} — ${subject || name}`,
    html,
    text,
  };
}

export function buildDemoEmail(
  referenceId: string,
  submittedAt: string,
  data: DemoFormInput
): EmailContent {
  const fullName = data.fullName.trim() || 'Unnamed visitor';
  const workEmail = data.workEmail.trim();
  const organization = data.organization.trim() || 'Organization not provided';
  const phoneNumber = data.phoneNumber.trim();
  const product = data.product.trim() || 'Zindex ERP';
  const preferredDate = data.preferredDate.trim();
  const additionalInfo = data.additionalInfo.trim();
  const when = formatSubmittedAt(submittedAt);

  const cells = [
    { label: 'Full name', value: escapeHtml(fullName) },
    { label: 'Work email', value: mailLink(workEmail) },
    { label: 'Organization', value: escapeHtml(organization) },
    { label: 'Phone', value: escapeHtml(phoneNumber || 'Not provided') },
  ];

  const html = emailShell({
    preheader: `${fullName} from ${organization} requested a ${product} demo.`,
    accent: CREAM.mint,
    eyebrow: 'ERP demo request',
    title: `${organization} requested a demo`,
    subtitle: `${product} · preferred date ${preferredDate || 'to be confirmed'} · received ${when}`,
    grid: detailsGrid(
      cells,
      additionalInfo ? { label: 'Additional notes', body: escapeHtml(additionalInfo) } : undefined
    ),
    replyLine: `Reply to this email to respond directly to ${fullName} (${workEmail}).`,
    referenceId,
    submittedAt,
  });

  const text = [
    'ZINDEX TECHNOLOGIES — ERP DEMO REQUEST',
    `Reference:       ${referenceId}`,
    `Received:        ${when}`,
    '',
    `Full name:       ${fullName}`,
    `Work email:      ${workEmail}`,
    `Phone:           ${phoneNumber || 'Not provided'}`,
    `Organization:    ${organization}`,
    `Product:         ${product}`,
    `Preferred date:  ${preferredDate || 'To be confirmed'}`,
    '',
    ...(additionalInfo ? ['Additional notes:', additionalInfo, ''] : []),
    `Reply directly to ${workEmail} to respond.`,
  ].join('\n');

  return {
    subject: `Demo request · ${referenceId} — ${organization}`,
    html,
    text,
  };
}
