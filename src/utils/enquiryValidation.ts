export interface ContactFormInput {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export interface DemoFormInput {
  fullName: string;
  workEmail: string;
  organization: string;
  phoneNumber: string;
  product: string;
  preferredDate: string;
  additionalInfo: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export const AVAILABLE_PRODUCTS = [
  'Zindex ERP',
  'Custom Software Development',
  'Enterprise Web Platform',
  'AI & Workflow Automation',
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,19}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(phone.trim());
}

export function isValidFutureOrTodayDate(dateStr: string, referenceDate?: Date): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return false;
  }
  const parsed = new Date(`${dateStr.trim()}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return false;
  }
  const today = referenceDate ? new Date(referenceDate) : new Date();
  today.setHours(0, 0, 0, 0);
  return parsed.getTime() >= today.getTime();
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ValidationErrors<ContactFormInput>;
} {
  const errors: ValidationErrors<ContactFormInput> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please provide a valid email address.';
  }
  if (input.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject for your inquiry.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters about your project or inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDemoForm(
  input: DemoFormInput,
  referenceDate?: Date
): {
  valid: boolean;
  errors: ValidationErrors<DemoFormInput>;
} {
  const errors: ValidationErrors<DemoFormInput> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(input.workEmail)) {
    errors.workEmail = 'Please enter a valid work email address.';
  }
  if (input.organization.trim().length < 2) {
    errors.organization = 'Please enter your organization or institution name.';
  }
  if (!isValidPhone(input.phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid phone number (7 to 20 digits).';
  }
  if (!input.product.trim()) {
    errors.product = 'Please select a product of interest.';
  }
  if (!isValidFutureOrTodayDate(input.preferredDate, referenceDate)) {
    errors.preferredDate = 'Please select today or an upcoming date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateReferenceId(prefix: 'CON' | 'DEM', timestampMs = Date.now()): string {
  const base36 = timestampMs.toString(36).toUpperCase().slice(-6);
  return `ZDX-${prefix}-${base36}`;
}
