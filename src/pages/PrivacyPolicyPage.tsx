import { useMemo } from 'react';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG } from '../data/site';

export default function PrivacyPolicyPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Privacy Policy | VAYU Technology Labs"
        description="Privacy Policy for VAYU Technology Labs detailing how inquiry data, analytics, and communications are handled responsibly."
        canonicalPath="/privacy-policy"
        schemas={schemas}
      />

      <section className="surface-paper pt-12 pb-14 hairline-b">
        <div className="vayu-container max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-3">
            Legal &amp; Data Governance
          </p>
          <h1 className="display-page text-navy">Privacy Policy</h1>
          <p className="mt-4 font-mono text-xs text-muted">
            Effective Date: December 2026 · Entity: {SITE_CONFIG.brandName} (Nepal)
          </p>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="vayu-container max-w-4xl space-y-10 text-[15px] leading-relaxed text-navy/85">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry or quote request through our website, we collect
              only the information you voluntarily provide—such as your full name, email address,
              phone or WhatsApp number, company name, selected services, budget range, and project
              description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              2. How We Use Your Information
            </h2>
            <p>
              We use submitted inquiry details solely to respond to your request, prepare tailored
              proposals or strategic recommendations, and communicate regarding potential or active
              engagements. We never sell, rent, or trade your personal contact information to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              3. Cookies &amp; Privacy-Respecting Analytics
            </h2>
            <p>
              We may use aggregated website analytics to understand page performance, navigation
              clarity, and search visibility. You may disable cookies in your browser settings at
              any time without losing access to our public site content.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              4. Data Security &amp; Retention
            </h2>
            <p>
              We maintain administrative and technical safeguards to protect client briefs and
              communications against unauthorized access. You may request access to, correction of,
              or deletion of your inquiry data at any time.
            </p>
          </div>

          <div className="pt-6 hairline-t">
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              5. Privacy Contact
            </h2>
            <p>
              For privacy inquiries or data deletion requests, contact {SITE_CONFIG.brandName} at{' '}
              <span className="font-mono text-xs">{SITE_CONFIG.contactPlaceholders.email}</span> or{' '}
              <span className="font-mono text-xs">{SITE_CONFIG.contactPlaceholders.address}</span>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
