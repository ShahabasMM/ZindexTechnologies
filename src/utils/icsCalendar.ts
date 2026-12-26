export interface CalendarInviteParams {
  referenceId: string;
  fullName: string;
  organization: string;
  product: string;
  preferredDate: string;
  additionalInfo?: string;
}

function formatIcsDate(year: number, month: number, day: number, hour: number, minute: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(minute)}00`;
}

export function buildDemoIcsContent(params: CalendarInviteParams): string {
  const [yStr, mStr, dStr] = params.preferredDate.split('-');
  const year = Number(yStr) || 2026;
  const month = Number(mStr) || 12;
  const day = Number(dStr) || 15;

  const dtStart = formatIcsDate(year, month, day, 10, 0);
  const dtEnd = formatIcsDate(year, month, day, 10, 45);
  const stamp = formatIcsDate(year, month, day, 9, 0);

  const summary = `Zindex Technologies Demo — ${params.product}`;
  const description = [
    `Reference: ${params.referenceId}`,
    `Organization: ${params.organization}`,
    `Attendee: ${params.fullName}`,
    params.additionalInfo ? `Notes: ${params.additionalInfo}` : '',
  ]
    .filter(Boolean)
    .join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Zindex Technologies//Demo Scheduler//EN',
    'BEGIN:VEVENT',
    `UID:${params.referenceId}@zindextechnologies.com`,
    `DTSTAMP:${stamp}Z`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    'ORGANIZER;CN=Zindex Technologies:mailto:zindextechnologies@gmail.com',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildGoogleCalendarUrl(params: CalendarInviteParams): string {
  const [yStr, mStr, dStr] = params.preferredDate.split('-');
  const year = Number(yStr) || 2026;
  const month = Number(mStr) || 12;
  const day = Number(dStr) || 15;

  const start = formatIcsDate(year, month, day, 10, 0);
  const end = formatIcsDate(year, month, day, 10, 45);

  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Zindex Technologies Demo: ${params.product}`,
    dates: `${start}/${end}`,
    details: `Reference ${params.referenceId} for ${params.organization}. ${params.additionalInfo || ''}`.trim(),
    add: 'zindextechnologies@gmail.com',
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}
