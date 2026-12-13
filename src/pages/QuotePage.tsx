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

      <section className="surface-navy text-canvas pt-12 sm:pt-16 pb-16 hairline-dark-b">
        <div className="vayu-container max-w-5xl">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-4">
            Tailored Proposal · NPR or USD
          </p>
          <h1 className="display-page text-canvas">
            Scope Your Project With Complete Transparency.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-canvas/75 max-w-2xl leading-relaxed">
            Select the exact capabilities you need, choose your working currency (NPR or USD), and
            outline your goals. We will respond with clear next steps and scope options.
          </p>
        </div>
      </section>

      <section className="surface-paper py-16 sm:py-24">
        <div className="vayu-container max-w-5xl">
          <div className="border border-hairline bg-canvas p-6 sm:p-12">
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
