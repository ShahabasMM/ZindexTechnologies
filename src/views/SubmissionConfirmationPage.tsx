'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Download,
  ExternalLink,
} from 'lucide-react';
import { ElevatedButton } from '../components/ElevatedButton';
import type { DemoFormInput } from '../utils/enquiryValidation';
import { buildDemoIcsContent, buildGoogleCalendarUrl } from '../utils/icsCalendar';
import { readConfirmation } from '../utils/confirmation';

function formatPreferredDate(value?: string): string {
  if (!value) return 'To be confirmed';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function SubmissionConfirmationPage() {
  const searchParams = useSearchParams();
  const [stored, setStored] = useState<ReturnType<typeof readConfirmation>>(null);

  useEffect(() => {
    setStored(readConfirmation());
  }, []);

  const queryRef = searchParams.get('ref') ?? '';
  const storedMatches = stored && (!queryRef || stored.referenceId === queryRef);

  const submissionType = storedMatches
    ? stored!.type
    : searchParams.get('type') === 'demo'
      ? 'demo'
      : 'contact';
  const referenceId = queryRef || stored?.referenceId || '';
  const booking = storedMatches ? stored!.booking : undefined;
  const submittedName = (storedMatches ? stored!.submittedName : undefined) ?? booking?.fullName ?? '';
  const isDemo = submissionType === 'demo';

  const handleDownloadIcs = () => {
    if (!booking) return;
    const ics = buildDemoIcsContent({
      referenceId: referenceId || 'ZDX-DEMO',
      fullName: booking.fullName,
      organization: booking.organization,
      product: booking.product,
      preferredDate: booking.preferredDate,
      additionalInfo: booking.additionalInfo,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zindex-demo-${(referenceId || 'schedule').toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const details: Array<{ label: string; value: ReactNode }> = [];

  if (referenceId) {
    details.push({
      label: 'Reference',
      value: <span className="tabular-nums">{referenceId}</span>,
    });
  }

  if (isDemo) {
    details.push({
      label: 'Preferred date',
      value: formatPreferredDate(booking?.preferredDate),
    });
    details.push({ label: 'Product', value: booking?.product || 'Zindex ERP' });
    details.push({ label: 'Organization', value: booking?.organization || '—' });
  } else {
    details.push({ label: 'Response', value: 'Within 1 business day' });
  }

  return (
    <div className="bg-black pb-24 pt-28 text-[#F5F5F5] sm:pt-36">
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div
            role="status"
            data-testid="submission-confirmation-card"
            className="overflow-hidden rounded-[24px] border border-white/10 bg-[#050505] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)]"
          >
            {/* Grid-paper hero */}
            <div className="z-grid-bg border-b border-white/10 px-6 py-10 sm:px-10 sm:py-12">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#80FB7F]/30 bg-[#80FB7F]/10">
                  <Check className="h-4 w-4 text-[#80FB7F]" strokeWidth={2.5} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F5]/40">
                  {isDemo ? 'Demo request' : 'Contact form'}
                </span>
              </div>

              <h1 className="mt-6 font-mono text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl">
                Received. We&apos;ll be in touch.
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#F5F5F5]/55">
                {submittedName ? `${submittedName}, ` : ''}
                {isDemo
                  ? 'we\u2019ll email you to confirm the session.'
                  : 'our team will reply within one business day.'}
              </p>
            </div>

            {/* Detail grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2">
              {details.map((detail, index) => (
                <div
                  key={detail.label}
                  className={[
                    'border-t border-white/10 px-6 py-5 sm:px-8 sm:py-6',
                    index % 2 === 1 ? 'sm:border-l' : '',
                  ].join(' ')}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F5]/35">
                    {detail.label}
                  </dt>
                  <dd className="mt-2 break-words font-mono text-sm text-white sm:text-[15px]">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Calendar links (demo only) */}
            {isDemo && booking && (
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#80FB7F]/80 transition-colors hover:text-[#80FB7F]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download .ics
                </button>
                <a
                  href={buildGoogleCalendarUrl({
                    referenceId: referenceId || 'ZDX-DEMO',
                    fullName: booking.fullName,
                    organization: booking.organization,
                    product: booking.product,
                    preferredDate: booking.preferredDate,
                    additionalInfo: booking.additionalInfo,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#80FB7F]/80 transition-colors hover:text-[#80FB7F]"
                >
                  Google Calendar
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {/* Action */}
            <div className="border-t border-white/10 px-6 py-6 sm:px-8">
              <ElevatedButton
                to="/"
                variant="mint"
                size="md"
                icon={<ArrowLeft className="h-4 w-4" />}
              >
                Back to home
              </ElevatedButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
