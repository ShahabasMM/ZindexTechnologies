'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { SpotlightCanvas } from '../components/SpotlightCanvas';
import { ElevatedButton } from '../components/ElevatedButton';
import {
  validateContactForm,
  type ContactFormInput,
  type ValidationErrors,
} from '../utils/enquiryValidation';
import { saveConfirmation } from '../utils/confirmation';

export function ContactPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const presetSubject = searchParams.get('subject') ?? '';

  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    company: '',
    subject: presetSubject,
    message: '',
  });

  useEffect(() => {
    if (presetSubject) {
      setForm((prev) => ({ ...prev, subject: presetSubject }));
    }
  }, [presetSubject]);

  const [errors, setErrors] = useState<ValidationErrors<ContactFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(data.message || 'Unable to submit your message. Please try again.');
        return;
      }

      const submittedName = form.name.trim();
      setForm({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
      });
      saveConfirmation({
        type: 'contact',
        referenceId: data.referenceId,
        message: data.message,
        submittedName,
      });
      router.push(`/confirmation?type=contact&ref=${encodeURIComponent(data.referenceId)}`);
    } catch {
      setServerError('Network error while connecting to Zindex Technologies. Please try again.');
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
              Contact
            </p>
            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1] text-balance">
              Let&apos;s Build Something Great.
            </h1>
            <p className="mt-5 text-lg text-[#F5F5F5]/70 leading-relaxed">
              Have an idea, a challenge, or a project in mind? Let&apos;s talk.
            </p>
          </div>

          {/* Two-Column Layout */}
          <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Information */}
            <aside className="lg:col-span-5 space-y-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[#80FB7F]">
                  <Mail className="w-4 h-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">Email</h2>
                </div>
                <a
                  href="mailto:zindextechnology@gmail.com"
                  className="block text-lg font-medium text-white hover:text-[#80FB7F] transition-colors"
                >
                  zindextechnology@gmail.com
                </a>
                <p className="text-sm text-[#F5F5F5]/60">
                  Direct engineering &amp; partnerships inbox. Responses within 1 business day.
                </p>
              </div>

              <div className="pt-8 border-t border-white/[0.08] space-y-2">
                <div className="flex items-center gap-2.5 text-[#00F9AE]">
                  <MapPin className="w-4 h-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">Location</h2>
                </div>
                <p className="text-lg font-medium text-white">Kerala, India</p>
                <p className="text-sm text-[#F5F5F5]/60">
                  Serving academic institutions and enterprise clients globally.
                </p>
              </div>

              <div className="pt-8 border-t border-white/[0.08] space-y-2">
                <div className="flex items-center gap-2.5 text-[#FB884E]">
                  <MessageSquare className="w-4 h-4" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em]">
                    Business Enquiries
                  </h2>
                </div>
                <p className="text-sm text-[#F5F5F5]/70 leading-relaxed">
                  Reach out for custom software architecture, enterprise web systems, AI workflow automation, or institutional Zindex ERP deployments.
                </p>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="lg:col-span-7">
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
                        htmlFor="contact-name"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Name <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Email <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="aarav@organization.com"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Company
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Organization or Institution"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                      >
                        Subject <span className="text-[#FB884E]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="Custom Software Inquiry"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-[#FB884E]">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs text-[#F5F5F5]/80 mb-2"
                    >
                      Message <span className="text-[#FB884E]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your project scope, goals, or timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#80FB7F] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#FB884E]">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#F5F5F5]/45">
                      Protected inquiry submission · Direct to Zindex engineering
                    </span>
                    <ElevatedButton
                      type="submit"
                      variant="mint"
                      size="md"
                      disabled={submitting}
                      icon={<Send className="w-4 h-4" />}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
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
