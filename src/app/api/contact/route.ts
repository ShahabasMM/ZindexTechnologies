import { NextResponse } from 'next/server';
import {
  generateReferenceId,
  validateContactForm,
  type ContactFormInput,
} from '@/utils/enquiryValidation';
import { persistEnquiry, type StoredEnquiry } from '@/server/enquiryStore';
import { sendContactEmail } from '@/server/resendEmail';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: Partial<ContactFormInput> = {};
  try {
    body = (await request.json()) as Partial<ContactFormInput>;
  } catch {
    body = {};
  }

  const input: ContactFormInput = {
    name: String(body?.name ?? ''),
    email: String(body?.email ?? ''),
    company: String(body?.company ?? ''),
    subject: String(body?.subject ?? ''),
    message: String(body?.message ?? ''),
  };

  const validation = validateContactForm(input);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId('CON');
  const record: StoredEnquiry = {
    id: referenceId,
    type: 'contact',
    submittedAt: new Date().toISOString(),
    payload: {
      name: input.name.trim(),
      email: input.email.trim(),
      company: input.company.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
    },
  };

  await persistEnquiry(record);
  const emailResult = await sendContactEmail(
    referenceId,
    record.submittedAt,
    record.payload as ContactFormInput
  );

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      emailSent: emailResult.sent,
      message: 'Your inquiry has been received by the Zindex Technologies engineering desk.',
    },
    { status: 201 }
  );
}
