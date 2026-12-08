import type { Metadata } from 'next';
import { HomePage } from '@/views/HomePage';

export const metadata: Metadata = {
  title: { absolute: 'Zindex Technologies — Engineering What Comes Next' },
};

export default function Page() {
  return <HomePage />;
}
