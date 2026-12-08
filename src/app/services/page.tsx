import type { Metadata } from 'next';
import { ServicesPage } from '@/views/ServicesPage';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom software, web applications, enterprise systems, AI automation, UI/UX, and technology consulting from Zindex Technologies.',
};

export default function Page() {
  return <ServicesPage />;
}
