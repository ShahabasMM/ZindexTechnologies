import { ProductsPage } from '@/views/ProductsPage';
import { pageMetadata, pageSchema, JsonLd, absoluteUrl, indexable } from '@/lib/seo';

const title = 'Zindex ERP | College Management Software in Kerala';
const description = 'Zindex ERP brings college admissions, attendance, exams, library, accounts and academic administration into one integrated management platform.';
export const metadata = pageMetadata('/products', title, description);

export default function Page() {
  return <><JsonLd data={pageSchema('/products', title, description)} /><JsonLd data={indexable ? { '@context': 'https://schema.org', '@type': 'SoftwareApplication', '@id': `${absoluteUrl('/products')}#software`, name: 'Zindex ERP', applicationCategory: 'EducationalApplication', description, url: absoluteUrl('/products'), publisher: { '@id': `${absoluteUrl('/')}#organization` } } : null} /><ProductsPage /></>;
}
