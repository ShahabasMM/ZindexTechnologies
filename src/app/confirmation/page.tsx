import { Suspense } from 'react';
import { SubmissionConfirmationPage } from '@/views/SubmissionConfirmationPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/confirmation', 'Request Received | Zindex Technologies', 'Your request has been received by Zindex Technologies.', false);

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SubmissionConfirmationPage />
    </Suspense>
  );
}
