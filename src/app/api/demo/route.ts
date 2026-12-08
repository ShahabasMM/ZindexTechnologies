import { NextResponse } from 'next/server';
import {
  generateReferenceId,
  validateDemoForm,
  type DemoFormInput,
} from '@/utils/enquiryValidation';
import { persistEnquiry, type StoredEnquiry } from '@/server/enquiryStore';
import { sendDemoEmail } from '@/server/resendEmail';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  let body: Partial<DemoFormInput> = {};
  try {
    body = (await request.json()) as Partial<DemoFormInput>;
  } catch {
    body = {};
  }

  const input: DemoFormInput = {
    fullName: String(body?.fullName ?? ''),
    workEmail: String(body?.workEmail ?? ''),
    organization: String(body?.organization ?? ''),
    phoneNumber: String(body?.phoneNumber ?? ''),
    product: String(body?.product ?? ''),
    preferredDate: String(body?.preferredDate ?? ''),
    additionalInfo: String(body?.additionalInfo ?? ''),
  };

  const validation = validateDemoForm(input);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please complete all required demo scheduling fields.',
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const referenceId = generateReferenceId('DEM');
  const record: StoredEnquiry = {
    id: referenceId,
    type: 'demo',
    submittedAt: new Date().toISOString(),
    payload: {
      fullName: input.fullName.trim(),
      workEmail: input.workEmail.trim(),
      organization: input.organization.trim(),
      phoneNumber: input.phoneNumber.trim(),
      product: input.product.trim(),
      preferredDate: input.preferredDate.trim(),
      additionalInfo: input.additionalInfo.trim(),
    },
  };

  await persistEnquiry(record);
  const emailResult = await sendDemoEmail(
    referenceId,
    record.submittedAt,
    record.payload as DemoFormInput
  );

  return NextResponse.json(
    {
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      emailSent: emailResult.sent,
      booking: record.payload,
      message:
        'Your demo request is confirmed. Our product engineering team will reach out with session details.',
    },
    { status: 201 }
  );
}
