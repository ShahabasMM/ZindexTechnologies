import {listEnquiries} from '@/server/enquiryStore';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  const key = process.env.ENQUIRY_KEY;
  if (!process.env.ZINDEX_ADMIN_URL || process.env.ZINDEX_SERVICE_ID !== 'website') return new Response(null,{status:404});
  const enquiries = key && request.headers.get('authorization') === 'Bearer '+key ? await listEnquiries() : undefined;
  return Response.json({id:'website', version:process.env.ZINDEX_VERSION || 'Online', enquiries},
    {headers:{'Cache-Control':'private, no-store'}});
}
