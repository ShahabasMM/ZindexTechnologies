import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BookDemoPage } from '@/views/BookDemoPage';

export const metadata: Metadata = {
  title: 'Book a Demo',
  description:
    'Book a tailored 45-minute Zindex ERP architecture walkthrough with a Zindex solutions engineer.',
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <BookDemoPage />
    </Suspense>
  );
}
