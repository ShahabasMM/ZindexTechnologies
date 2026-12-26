import { ServicesPage } from '@/views/ServicesPage';
import { pageMetadata, pageSchema, JsonLd, absoluteUrl, indexable } from '@/lib/seo';

const title = 'Custom Software Development in Kerala | Zindex Technologies';
const description = 'Explore custom software development, web applications, business automation and technology consulting from Zindex Technologies in Kerala, India.';
export const metadata = pageMetadata('/services', title, description);

export default function Page() {
  return <><JsonLd data={pageSchema('/services', title, description)} /><JsonLd data={indexable ? { '@context': 'https://schema.org', '@type': 'Service', '@id': `${absoluteUrl('/services')}#service`, name: 'Custom Software Development', provider: { '@id': `${absoluteUrl('/')}#organization` }, areaServed: 'Kerala, India', serviceType: ['Custom software development', 'Web application development', 'Business automation'] } : null} /><ServicesPage /></>;
}
