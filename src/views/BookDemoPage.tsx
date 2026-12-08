'use client';

import { useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Calendar } from 'lucide-react';
import { SpotlightCanvas } from '../components/SpotlightCanvas';
import { ElevatedButton } from '../components/ElevatedButton';
import {
  AVAILABLE_PRODUCTS,
  validateDemoForm,
  type DemoFormInput,
  type ValidationErrors,
} from '../utils/enquiryValidation';
import { saveConfirmation } from '../utils/confirmation';

export function BookDemoPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get('product');
  const resolvedProduct = AVAILABLE_PRODUCTS.includes(
    initialProduct as (typeof AVAILABLE_PRODUCTS)[number]
  )
    ? (initialProduct as string)
    : AVAILABLE_PRODUCTS[0];

  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<DemoFormInput>({
    fullName: '',
    workEmail: '',
    organization: '',
    phoneNumber: '',
    product: resolvedProduct,
    preferredDate: '',
    additionalInfo: '',
  });

  const [errors, setErrors] = useState<ValidationErrors<DemoFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (field: keyof DemoFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateDemoForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(data.message || 'Unable to schedule demo. Please review your details.');
        return;
      }

      saveConfirmation({
        type: 'demo',
        referenceId: data.referenceId,
        message: data.message,
        booking: data.booking,
      });
      router.push(`/confirmation?type=demo&ref=${encodeURIComponent(data.referenceId)}`);
    } catch {
      setServerError('Connection issue while scheduling your demo. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-black text-[#F5F5F5] pt-28 sm:pt-36 pb-24">
      <section className="relative px-4 sm:px-6 lg:px-8 overflow-hidden">
        <SpotlightCanvas intensity="subtle" />

        <div className="relative max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-3xl pb-14 border-b border-white/[0.08]">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[#80FB7F] mb-4">
              Book a Demo
            </p>
            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1] text-balance">
              See What Better Technology Looks Like.
            </h1>
            <p className="mt-5 text-lg text-[#F5F5F5]/70 leading-relaxed">
              Discover how Zindex solutions can transform the way your organization works.
            </p>
          </div>

          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Session Overview */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00F9AE]">
                  What to expect
                </p>
                <h2 className="font-mono text-xl font-semibold text-white">
                  45-minute tailored architecture walkthrough.
                </h2>
                <p className="text-sm text-[#F5F5F5]/65 leading-relaxed">
                  No generic slide decks. A Zindex solutions engineer walks through live workflows aligned with your institutional structure.
                </p>
              </div>

              <div className="pt-6 border-t border-white/[0.08] space-y-3 text-sm text-[#F5F5F5]/75">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5]/45">
                  Session Agenda
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#80FB7F]">01.</span>
                    <span>Workflow mapping &amp; institutional goals</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#00F9AE]">02.</span>
                    <span>Live walkthrough of selected product modules</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-[#FB884E]">03.</span>
                    <span>Deployment timeline &amp; data migration Q&amp;A</span>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Booking Form */}
            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-white/12 bg-[#050506] p-6 sm:p-9 space-y-6"
              >
                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#FB884E]/50 bg-[#FB884E]/10 px-4 py-3 text-sm text-[#FEF5F5]"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="demo-full-name"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Full Name <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="demo-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Dr. Kavita Iyer"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-work-email"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Work Email <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="demo-work-email"
                        name="workEmail"
                        type="email"
                        required
                        value={form.workEmail}
                        onChange={(e) => handleChange('workEmail', e.target.value)}
                        placeholder="kavita@institute.edu"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.workEmail && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.workEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="demo-organization"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Organization <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="demo-organization"
                        name="organization"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => handleChange('organization', e.target.value)}
                        placeholder="National Institute of Engineering"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.organization && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.organization}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Phone Number <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="demo-phone"
                        name="phoneNumber"
                        type="tel"
                        required
                        value={form.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        placeholder="+91 98450 12345"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="demo-product"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Product of Interest <span className="text-[#FB884E]">*</span>
                      </label>
                      <select
                        id="demo-product"
                        name="product"
                        value={form.product}
                        onChange={(e) => handleChange('product', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-[#80FB7F] transition-colors"
                      >
                        {AVAILABLE_PRODUCTS.map((productName) => (
                          <option key={productName} value={productName} className="bg-[#0b0b0d]">
                            {productName}
                          </option>
                        ))}
                      </select>
                      {errors.product && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.product}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-date"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Preferred Date <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="demo-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        required
                        value={form.preferredDate}
                        onChange={(e) => handleChange('preferredDate', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-[#80FB7F] transition-colors [color-scheme:dark]"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.preferredDate}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-info"
                      className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                    >
                      Additional Information
                    </label>
                    <textarea
                      id="demo-info"
                      name="additionalInfo"
                      rows={4}
                      value={form.additionalInfo}
                      onChange={(e) => handleChange('additionalInfo', e.target.value)}
                      placeholder="Campus size, priority modules (e.g. Attendance, Fees, Exams), or integration notes..."
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs text-[#F5F5F5]/45">
                      Includes instant calendar invite download after confirmation
                    </span>
                    <ElevatedButton
                      type="submit"
                      variant="mint"
                      size="md"
                      disabled={submitting}
                      icon={<Calendar className="w-4 h-4" />}
                    >
                      {submitting ? 'Scheduling...' : 'Confirm Demo Request'}
                    </ElevatedButton>
                  </div>
                </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
