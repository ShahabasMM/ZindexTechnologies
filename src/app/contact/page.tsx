import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to Zindex Technologies about custom software, enterprise platforms, AI automation, or Zindex ERP.',
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ContactPage />
    </Suspense>
  );
}
