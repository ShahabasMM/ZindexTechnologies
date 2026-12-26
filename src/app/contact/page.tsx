import { ContactPage } from '@/views/ContactPage';
import { pageMetadata, pageSchema, JsonLd } from '@/lib/seo';

const title = 'Contact Zindex Technologies | Software & ERP Enquiries';
const description = 'Contact Zindex Technologies in Kerala about custom software, web applications, business automation or Zindex ERP for your institution.';
export const metadata = pageMetadata('/contact', title, description);

export default function Page() {
  return (
    <><JsonLd data={pageSchema('/contact', title, description)} />
      <ContactPage />
    </>
  );
}
