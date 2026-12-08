import type { Metadata } from 'next';
import { ProductsPage } from '@/views/ProductsPage';

export const metadata: Metadata = {
  title: 'Products & Zindex ERP',
  description:
    'Zindex ERP — an intelligent college management platform with 50+ integrated modules, reporting, library, accounts, attendance, exams, and website CMS.',
};

export default function Page() {
  return <ProductsPage />;
}
