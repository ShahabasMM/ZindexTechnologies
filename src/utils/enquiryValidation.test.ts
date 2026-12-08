import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateReferenceId,
  isValidEmail,
  isValidFutureOrTodayDate,
  isValidPhone,
  validateContactForm,
  validateDemoForm,
} from './enquiryValidation';

test('isValidEmail accepts standard business addresses and rejects malformed strings', () => {
  assert.equal(isValidEmail('founder@zindextech.com'), true);
  assert.equal(isValidEmail('dean.ops@college.edu.in'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
});

test('isValidPhone validates international and formatted numbers', () => {
  assert.equal(isValidPhone('+1 (415) 555-0192'), true);
  assert.equal(isValidPhone('9876543210'), true);
  assert.equal(isValidPhone('123'), false);
  assert.equal(isValidPhone('abc-def-ghij'), false);
});

test('isValidFutureOrTodayDate rejects past dates and accepts today or future dates', () => {
  const ref = new Date('2026-12-06T12:00:00');
  assert.equal(isValidFutureOrTodayDate('2026-12-06', ref), true);
  assert.equal(isValidFutureOrTodayDate('2026-12-20', ref), true);
  assert.equal(isValidFutureOrTodayDate('2026-12-05', ref), false);
  assert.equal(isValidFutureOrTodayDate('invalid', ref), false);
});

test('validateContactForm catches missing required fields and accepts valid payload', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'bad',
    company: '',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Arjun Mehta',
    email: 'arjun@apexcampus.edu',
    company: 'Apex Institute of Technology',
    subject: 'Enterprise ERP Deployment',
    message: 'We would like to discuss migrating 4,200 student records onto Zindex ERP.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateDemoForm catches invalid fields and accepts complete demo booking', () => {
  const ref = new Date('2026-12-06T09:00:00');
  const invalid = validateDemoForm(
    {
      fullName: '',
      workEmail: 'bad-email',
      organization: '',
      phoneNumber: '12',
      product: '',
      preferredDate: '2026-12-01',
      additionalInfo: '',
    },
    ref
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.organization);
  assert.ok(invalid.errors.phoneNumber);
  assert.ok(invalid.errors.product);
  assert.ok(invalid.errors.preferredDate);

  const valid = validateDemoForm(
    {
      fullName: 'Priya Nair',
      workEmail: 'priya@horizoncollege.org',
      organization: 'Horizon College of Engineering',
      phoneNumber: '+91 98450 12345',
      product: 'Zindex ERP',
      preferredDate: '2026-12-15',
      additionalInfo: 'Interested in Attendance and Examination workflows.',
    },
    ref
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateReferenceId produces deterministic formatted IDs', () => {
  const id = generateReferenceId('DEM', 1765036800000);
  assert.match(id, /^ZDX-DEM-[A-Z0-9]{6}$/);
});
