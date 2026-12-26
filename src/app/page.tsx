import { HomePage } from '@/views/HomePage';
import { SEO, pageMetadata, pageSchema, JsonLd } from '@/lib/seo';

const title = 'Zindex Technologies | Software Development & ERP Solutions';
export const metadata = pageMetadata('/', title, SEO.description);

export default function Page() {
  return <><JsonLd data={pageSchema('/', title, SEO.description)} /><HomePage /></>;
}
