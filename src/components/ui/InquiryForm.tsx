import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useMemo, useState } from 'react';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../../data/services';
import { MagneticButton } from './MagneticButton';

type Currency = 'NPR' | 'USD';
type ContactMethod = 'Email' | 'Phone' | 'WhatsApp' | 'Meeting';

const BUDGET_RANGES: Record<Currency, string[]> = {
  NPR: [
    'Under NPR 75,000',
    'NPR 75,000 – 1,50,000',
    'NPR 1,50,000 – 3,50,000',
    'NPR 3,50,000 – 7,50,000',
    'NPR 7,50,000+ / Retainer Partnership',
  ],
  USD: [
    'Under $1,000',
    '$1,000 – $2,500',
    '$2,500 – $6,000',
    '$6,000 – $15,000',
    '$15,000+ / Ongoing Partner',
  ],
};

const CONTACT_METHODS: ContactMethod[] = ['Email', 'Phone', 'WhatsApp', 'Meeting'];

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  services: string[];
  currency: Currency;
  budgetRange: string;
  description: string;
  preferredContact: ContactMethod;
  honeypot: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  services?: string;
  budgetRange?: string;
  description?: string;
}

interface InquiryFormProps {
  initialServiceSlug?: string;
  submitLabel?: string;
  formId?: string;
}

export function InquiryForm({
  initialServiceSlug,
  submitLabel = 'Submit Project Brief',
  formId = 'vayu-project-inquiry-form',
}: InquiryFormProps) {
  const validInitialServices = useMemo(() => {
    if (!initialServiceSlug) return [];
    const allSlugs = [...PRIMARY_SERVICES, ...TECHNOLOGY_SERVICES].map((s) => s.slug);
    return allSlugs.includes(initialServiceSlug) ? [initialServiceSlug] : [];
  }, [initialServiceSlug]);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    services: validInitialServices,
    currency: 'NPR',
    budgetRange: BUDGET_RANGES.NPR[1],
    description: '',
    preferredContact: 'WhatsApp',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const toggleService = (slug: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(slug);
      const nextServices = exists
        ? prev.services.filter((item) => item !== slug)
        : [...prev.services, slug];
      return { ...prev, services: nextServices };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const handleCurrencyChange = (nextCurrency: Currency) => {
    setForm((prev) => ({
      ...prev,
      currency: nextCurrency,
      budgetRange: BUDGET_RANGES[nextCurrency][1],
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid work or personal email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Please provide a reachable phone or WhatsApp number.';
    }
    if (form.services.length === 0) {
      nextErrors.services = 'Select at least one service you would like to discuss.';
    }
    if (!form.budgetRange) {
      nextErrors.budgetRange = 'Please select an estimated budget range.';
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      nextErrors.description =
        'Share at least a short brief (20+ characters) on your goals, timeline, or challenges.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot bot guard: silently succeed without processing
    if (form.honeypot.trim().length > 0) {
      setStatus('success');
      setStatusMessage('Thank you. Your inquiry has been received.');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before submitting.');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setStatusMessage('');

    window.setTimeout(() => {
      setStatus('success');
      setStatusMessage(
        `Thank you, ${form.fullName.trim()}. Your project brief (${form.services.length} selected ${
          form.services.length === 1 ? 'service' : 'services'
        }, ${form.budgetRange}) has been validated and captured in the inquiry preview. Connect your preferred form endpoint or CRM webhook before production launch to route submissions live.`
      );
    }, 650);
  };

  const resetForm = () => {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      services: [],
      currency: 'NPR',
      budgetRange: BUDGET_RANGES.NPR[1],
      description: '',
      preferredContact: 'WhatsApp',
      honeypot: '',
    });
    setErrors({});
    setStatus('idle');
    setStatusMessage('');
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-navy bg-canvas p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-lime text-navy">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-vayu-teal mb-2">
              Brief Recorded
            </p>
            <h3 className="font-display text-2xl font-semibold text-navy mb-3">
              We’ve Received Your Project Outline.
            </h3>
            <p className="text-[15px] leading-relaxed text-muted mb-6">{statusMessage}</p>
            <div className="border-t border-hairline pt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={resetForm}
                className="font-mono text-xs uppercase tracking-[0.12em] text-navy border border-navy px-4 py-2.5 hover:bg-navy hover:text-canvas transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
              <span className="font-mono text-xs text-muted">
                Preferred channel: {form.preferredContact}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form id={formId} onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input
          id={`${formId}-website`}
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm((prev) => ({ ...prev, honeypot: e.target.value }))}
        />
      </div>

      {status === 'error' && statusMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-700/40 bg-red-50 px-4 py-3.5 text-sm text-red-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-700" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Contact identity fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-xs font-semibold text-navy mb-2"
          >
            Full Name *
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            className={`w-full rounded-xl bg-canvas border px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-vayu-teal focus:bg-white focus:outline-none transition-colors ${
              errors.fullName ? 'border-red-600' : 'border-hairline'
            }`}
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-semibold text-navy mb-2"
          >
            Email Address *
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={`w-full rounded-xl bg-canvas border px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-vayu-teal focus:bg-white focus:outline-none transition-colors ${
              errors.email ? 'border-red-600' : 'border-hairline'
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-xs font-semibold text-navy mb-2"
          >
            Phone / WhatsApp *
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            required
            placeholder="+977 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            className={`w-full rounded-xl bg-canvas border px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-vayu-teal focus:bg-white focus:outline-none transition-colors ${
              errors.phone ? 'border-red-600' : 'border-hairline'
            }`}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor={`${formId}-company`}
            className="block text-xs font-semibold text-navy mb-2"
          >
            Company / Brand Name
          </label>
          <input
            id={`${formId}-company`}
            type="text"
            placeholder="Optional — business or organization"
            value={form.companyName}
            onChange={(e) => setForm((prev) => ({ ...prev, companyName: e.target.value }))}
            className="w-full rounded-xl bg-canvas border border-hairline px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-vayu-teal focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Multi-select services (all 10) */}
      <fieldset className="pt-2">
        <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy mb-4">
          Services Required (Select all that apply) *
        </legend>

        <div className="space-y-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-vayu-teal mb-2.5">
              Primary Creative & Growth Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PRIMARY_SERVICES.map((service) => {
                const checked = form.services.includes(service.slug);
                return (
                  <label
                    key={service.slug}
                    className={`flex items-center gap-3 border px-3.5 py-3 text-sm cursor-pointer transition-colors ${
                      checked
                        ? 'border-navy bg-navy text-canvas'
                        : 'border-hairline bg-canvas text-navy hover:border-navy/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service.slug)}
                      className="sr-only"
                    />
                    <span
                      className={`h-3.5 w-3.5 shrink-0 border flex items-center justify-center ${
                        checked ? 'border-lime bg-lime text-navy' : 'border-navy/40'
                      }`}
                    >
                      {checked && <span className="h-1.5 w-1.5 bg-navy block" />}
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-digital-blue mb-2.5">
              Technology & AI Capabilities
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TECHNOLOGY_SERVICES.map((service) => {
                const checked = form.services.includes(service.slug);
                return (
                  <label
                    key={service.slug}
                    className={`flex items-center gap-3 border px-3.5 py-3 text-sm cursor-pointer transition-colors ${
                      checked
                        ? 'border-navy bg-navy text-canvas'
                        : 'border-hairline bg-canvas text-navy hover:border-navy/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(service.slug)}
                      className="sr-only"
                    />
                    <span
                      className={`h-3.5 w-3.5 shrink-0 border flex items-center justify-center ${
                        checked ? 'border-lime bg-lime text-navy' : 'border-navy/40'
                      }`}
                    >
                      {checked && <span className="h-1.5 w-1.5 bg-navy block" />}
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {errors.services && <p className="mt-2 text-xs text-red-700">{errors.services}</p>}
      </fieldset>

      {/* Budget Range with NPR / USD Toggle */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <label
            htmlFor={`${formId}-budget`}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy"
          >
            Estimated Budget Range *
          </label>

          <div
            role="group"
            aria-label="Select budget currency"
            className="inline-flex border border-hairline bg-canvas p-0.5"
          >
            {(['NPR', 'USD'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                id={`${formId}-currency-${curr.toLowerCase()}`}
                onClick={() => handleCurrencyChange(curr)}
                className={`px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  form.currency === curr
                    ? 'bg-navy text-lime'
                    : 'text-muted hover:text-navy'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <select
          id={`${formId}-budget`}
          value={form.budgetRange}
          onChange={(e) => setForm((prev) => ({ ...prev, budgetRange: e.target.value }))}
          className="w-full bg-canvas border border-hairline px-4 py-3 text-sm text-navy focus:border-navy focus:outline-none"
        >
          {BUDGET_RANGES[form.currency].map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
        {errors.budgetRange && <p className="mt-1.5 text-xs text-red-700">{errors.budgetRange}</p>}
      </div>

      {/* Preferred Contact Method */}
      <fieldset>
        <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy mb-3">
          Preferred Contact Method
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {CONTACT_METHODS.map((method) => {
            const active = form.preferredContact === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, preferredContact: method }))}
                className={`py-2.5 px-3 text-sm border transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy text-lime border-navy font-medium'
                    : 'bg-canvas text-navy border-hairline hover:border-navy/50'
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Project Description */}
      <div>
        <label
          htmlFor={`${formId}-description`}
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-navy mb-2"
        >
          Project Description & Goals *
        </label>
        <textarea
          id={`${formId}-description`}
          rows={5}
          required
          placeholder="Tell us about your business, current digital channels, key objectives, and target launch timeline..."
          value={form.description}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, description: e.target.value }));
            if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
          }}
          className={`w-full bg-canvas border px-4 py-3 text-sm text-navy placeholder:text-muted/60 focus:border-navy focus:outline-none transition-colors resize-y ${
            errors.description ? 'border-red-600' : 'border-hairline'
          }`}
        />
        {errors.description && <p className="mt-1.5 text-xs text-red-700">{errors.description}</p>}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <MagneticButton
          id={`${formId}-submit`}
          type="submit"
          variant="lime"
          disabled={status === 'submitting'}
          className="px-8 py-4 font-semibold"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Validating Brief...
            </>
          ) : (
            <>
              {submitLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </MagneticButton>

        <p className="font-mono text-[11px] text-muted">
          Protected with honeypot validation · No spam, ever.
        </p>
      </div>
    </form>
  );
}
