import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { InquiryForm } from '../components/ui/InquiryForm';

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? undefined;

  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Get a Quote' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Get a Quote | Project Scope & Retainer Inquiry — VAYU Technology Labs"
        description="Request a tailored project scope or monthly retainer quote from VAYU Technology Labs in NPR or USD across social media, content, branding, digital marketing, web, and AI."
        canonicalPath="/get-a-quote"
        keywords={[
          'digital marketing quote Nepal',
          'branding pricing Kathmandu',
          'website development quote Nepal',
          'VAYU Technology Labs proposal',
        ]}
        schemas={schemas}
      />

      <section className="relative overflow-hidden bg-navy text-canvas pt-12 sm:pt-16 pb-16">
        <img
          src="/images/everest-summit-cta.svg"
          alt="Mount Everest horizon backdrop for project quote inquiry"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0E1A24]/75 to-[#0E1A24]/45"
        />
        <div className="relative z-10 vayu-container max-w-5xl">
          <Breadcrumbs items={breadcrumbs} dark />
          <span className="inline-block rounded-full bg-canvas/10 border border-canvas/20 px-3.5 py-1 text-xs font-semibold text-lime mb-4">
            Tailored Proposal · NPR or USD
          </span>
          <h1 className="display-page text-canvas">
            Scope Your Project With Complete Transparency.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-canvas/80 max-w-2xl leading-relaxed">
            Select the exact capabilities you need, choose your working currency (NPR or USD), and
            outline your goals. We will respond with clear next steps and scope options.
          </p>
        </div>
      </section>

      <section className="surface-paper py-16 sm:py-24">
        <div className="vayu-container max-w-5xl">
          <div className="alpine-card p-6 sm:p-12">
            <InquiryForm
              initialServiceSlug={initialService}
              submitLabel="Request Tailored Quote"
              formId="quote-page-form"
            />
          </div>
        </div>
      </section>
    </>
  );
}
