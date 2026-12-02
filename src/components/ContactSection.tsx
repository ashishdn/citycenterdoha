import React, { useState } from 'react';
import { CheckCircle2, MapPin, Phone, Building2 } from 'lucide-react';
import {
  createTicketReference,
  validateContactForm,
  type ContactFormInput,
  type Language,
} from '../utils/directory';
import { getTranslation } from '../data/translations';

interface ContactSectionProps {
  lang: Language;
}

const INITIAL_FORM: ContactFormInput = {
  inquiryType: 'general',
  fullName: '',
  email: '',
  phone: '',
  message: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = getTranslation(lang);
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form, lang);

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setTicketRef(createTicketReference(Date.now()));
      setForm(INITIAL_FORM);
    }, 300);
  };

  const handleResetSuccess = () => {
    setTicketRef(null);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 border-b border-stone-200/80 dark:border-slate-800/80"
    >
      <div className="container-ccd">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Direct Mall Information Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C9933B] dark:text-[#DFB464] mb-3">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181C24] dark:text-[#F4F3EF] tracking-tight text-balance">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-slate-300 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="mt-8 p-6 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A] space-y-5">
              <h3 className="text-base font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                {t.contact.infoTitle}
              </h3>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                    {t.contact.addressLabel}
                  </p>
                  <p className="text-sm text-[#181C24] dark:text-slate-200 mt-0.5">
                    {t.contact.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                    {t.contact.phoneLabel}
                  </p>
                  <p dir="ltr" className="text-sm tabular-nums text-[#181C24] dark:text-slate-200 mt-0.5">
                    {t.contact.phoneValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#263A7C] dark:text-[#DFB464] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-stone-500 dark:text-slate-400">
                    {t.contact.leasingLabel}
                  </p>
                  <p dir="ltr" className="text-sm tabular-nums text-[#181C24] dark:text-slate-200 mt-0.5">
                    {t.contact.leasingValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Functional Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 lg:p-10 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#121A2A]">
              {ticketRef ? (
                <div
                  data-testid="contact-confirmation"
                  className="py-10 text-center max-w-md mx-auto"
                >
                  <CheckCircle2
                    className="w-12 h-12 text-[#263A7C] dark:text-[#DFB464] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#181C24] dark:text-[#F4F3EF]">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                    {t.contact.form.successBody}{' '}
                    <span className="font-semibold tabular-nums text-[#263A7C] dark:text-[#DFB464]">
                      {ticketRef}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-[#263A7C] hover:bg-[#1B2B61] dark:bg-[#C9933B] dark:text-[#0B101B] rounded-md transition-colors cursor-pointer"
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold text-stone-700 dark:text-slate-200 mb-1.5"
                    >
                      {t.contact.form.inquiryType}
                    </label>
                    <select
                      id="contact-type"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          inquiryType: e.target.value as ContactFormInput['inquiryType'],
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-stone-200 dark:border-slate-700 bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none focus:border-[#263A7C] dark:focus:border-[#DFB464] transition-colors"
                    >
                      <option value="general">{t.contact.form.types.general}</option>
                      <option value="leasing">{t.contact.form.types.leasing}</option>
                      <option value="concierge">{t.contact.form.types.concierge}</option>
                      <option value="lost_found">{t.contact.form.types.lost_found}</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-stone-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.contact.form.fullName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.fullName)}
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder={t.contact.form.fullNamePlaceholder}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-stone-200 dark:border-slate-700 focus:border-[#263A7C] dark:focus:border-[#DFB464]'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-stone-700 dark:text-slate-200 mb-1.5"
                      >
                        {t.contact.form.email}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t.contact.form.emailPlaceholder}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-stone-200 dark:border-slate-700 focus:border-[#263A7C] dark:focus:border-[#DFB464]'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-stone-700 dark:text-slate-200 mb-1.5"
                    >
                      {t.contact.form.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      aria-invalid={Boolean(errors.phone)}
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder={t.contact.form.phonePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-stone-200 dark:border-slate-700 focus:border-[#263A7C] dark:focus:border-[#DFB464]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-stone-700 dark:text-slate-200 mb-1.5"
                    >
                      {t.contact.form.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      aria-invalid={Boolean(errors.message)}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder={t.contact.form.messagePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-[#FAF9F6] dark:bg-[#0B101B] text-[#181C24] dark:text-[#F4F3EF] focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-red-600 dark:border-red-400'
                          : 'border-stone-200 dark:border-slate-700 focus:border-[#263A7C] dark:focus:border-[#DFB464]'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#263A7C] hover:bg-[#1B2B61] dark:bg-[#C9933B] dark:text-[#0B101B] dark:hover:bg-[#DFB464] rounded-md transition-colors duration-200 disabled:opacity-60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263A7C] dark:focus-visible:ring-[#DFB464]"
                    >
                      {submitting ? t.contact.form.submitting : t.contact.form.submit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
