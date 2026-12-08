import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SubmissionConfirmationPage } from '@/views/SubmissionConfirmationPage';

export const metadata: Metadata = {
  title: 'Request Received',
  description: 'Your request has been received by Zindex Technologies.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SubmissionConfirmationPage />
    </Suspense>
  );
}
