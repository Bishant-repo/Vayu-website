import { useMemo } from 'react';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG } from '../data/site';

export default function TermsPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Terms & Conditions' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Terms & Conditions | VAYU Technology Labs"
        description="Terms and Conditions governing use of the VAYU Technology Labs website and agency engagement principles."
        canonicalPath="/terms-and-conditions"
        schemas={schemas}
      />

      <section className="surface-paper pt-12 pb-14 hairline-b">
        <div className="vayu-container max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-3">
            Legal Terms
          </p>
          <h1 className="display-page text-navy">Terms &amp; Conditions</h1>
          <p className="mt-4 font-mono text-xs text-muted">
            Effective Date: December 2026 · Entity: {SITE_CONFIG.brandName} (Nepal)
          </p>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="vayu-container max-w-4xl space-y-10 text-[15px] leading-relaxed text-navy/85">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using this website operated by {SITE_CONFIG.brandName}, you agree to
              comply with these Terms &amp; Conditions and all applicable laws of Nepal.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              2. Scope of Client Engagements
            </h2>
            <p>
              Information presented on this website—including service descriptions, capability
              showcases, and editorial insights—is provided for general informational purposes.
              Specific project scopes, timelines, deliverables, fees, and intellectual property
              transfers are governed exclusively by signed client proposals or Master Services
              Agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              3. Intellectual Property &amp; Owned Ventures
            </h2>
            <p>
              All brand marks, official logos, original editorial content, source code, and venture
              identities (including VAYU Media Network, Nepal on a Plate, Nepali Heritage [working
              name], Nepali Sawari, and VAYU Clothing) published on this website remain the
              intellectual property of {SITE_CONFIG.brandName} unless explicitly stated otherwise.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">
              4. Third-Party Advertising &amp; Platform Policies
            </h2>
            <p>
              Digital marketing and social media services operate alongside third-party platforms
              such as Meta, Google, TikTok, and LinkedIn. While we apply disciplined strategy and
              creative craft, external platform policy changes or auction dynamics remain outside
              any agency&apos;s unilateral control.
            </p>
          </div>

          <div className="pt-6 hairline-t">
            <h2 className="font-display text-2xl font-semibold text-navy mb-3">5. Contact</h2>
            <p>
              Questions regarding these Terms &amp; Conditions may be directed to{' '}
              <span className="font-mono text-xs">{SITE_CONFIG.contactPlaceholders.email}</span>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
