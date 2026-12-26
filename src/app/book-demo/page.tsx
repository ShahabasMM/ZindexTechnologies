import { BookDemoPage } from '@/views/BookDemoPage';
import { pageMetadata, pageSchema, JsonLd } from '@/lib/seo';

const title = 'Book a Zindex ERP Demo | Zindex Technologies';
const description = 'Schedule a Zindex ERP demo to explore college admissions, attendance, reporting and academic administration workflows with our team.';
export const metadata = pageMetadata('/book-demo', title, description);

export default function Page() {
  return (
    <><JsonLd data={pageSchema('/book-demo', title, description)} />
      <BookDemoPage />
    </>
  );
}
