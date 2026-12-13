import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceIndex } from '../components/ui/ServiceIndex';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../data/services';
import { buildProfessionalServiceSchema } from '../data/site';

export default function ServicesHubPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Services' }],
    []
  );

  const schemas = useMemo(
    () => [buildProfessionalServiceSchema(), buildBreadcrumbSchema(breadcrumbs)],
    [breadcrumbs]
  );

  return (
    <>
      <SEOHead
        title="Digital Marketing, Branding, Content & Tech Services in Nepal | VAYU Technology Labs"
        description="Explore VAYU Technology Labs' 10 specialized services in Nepal: Social Media Management, Content Creation, Digital Marketing, Branding, Lead Generation, Website Development, Software, AI Automation, and BI."
        canonicalPath="/services"
        keywords={[
          'digital marketing agency Nepal',
          'social media management Nepal',
          'branding agency Nepal',
          'website development Nepal',
          'AI automation services Nepal',
        ]}
        schemas={schemas}
      />

      <section className="relative overflow-hidden bg-navy text-canvas pt-12 sm:pt-16 pb-16 sm:pb-24">
        <img
          src="/images/everest-summit-cta.svg"
          alt="Himalayan peaks horizon for VAYU Technology Labs services"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0E1A24]/75 to-[#0E1A24]/45"
        />
        <div className="relative z-10 vayu-container">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-canvas/10 border border-canvas/20 px-3.5 py-1 text-xs font-semibold text-lime mb-4">
                Client Services Architecture
              </span>
              <h1 className="display-page text-canvas">
                Ten Capabilities. One Connected Digital Growth System.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-canvas/80">
                Structured around our 70/30 creative-and-technology philosophy: five frontline
                creative &amp; growth disciplines backed by five modern engineering &amp; AI
                capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Services (01-05) */}
      <section className="surface-paper py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="01 — 05"
            eyebrow="Primary Creative & Growth Services (70–80% Focus)"
            title="Build Brand Authority, Audience Momentum, and Qualified Demand."
            description="Every primary practice is engineered to elevate how customers perceive, remember, and inquire with your business in Nepal and international markets."
          />

          <ServiceIndex services={PRIMARY_SERVICES} defaultOpenSlug="social-media-management" />
        </div>
      </section>

      {/* Secondary Technology & AI Services (06-10) */}
      <section className="bg-canvas py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="06 — 10"
            eyebrow="Technology & AI Capabilities (20–30% Differentiator)"
            title="High-Leverage Web Engineering, Automation & Analytics."
            description="We never lead as a generic software outsourcing shop. We deploy modern engineering specifically where it multiplies brand authority, conversion speed, and operational clarity."
          />

          <ServiceIndex services={TECHNOLOGY_SERVICES} compact />
        </div>
      </section>

      {/* Direct Quick-Link Matrix */}
      <section className="surface-paper py-16 sm:py-20">
        <div className="vayu-container">
          <div className="surface-navy text-canvas p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-3">
                Custom Retainers &amp; Integrated Scopes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Not Sure Which Combination Fits Your Stage?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-canvas/75 max-w-2xl">
                Most clients pair 2–3 complementary services—such as Social Media + Content
                Creation + Meta Ads, or Branding + Custom Website + Lead Generation. Share your
                goals and we will recommend a focused roadmap.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <MagneticButton to="/get-a-quote" variant="lime" className="font-semibold">
                Request a Tailored Scope
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 border border-canvas/30 px-6 py-3.5 text-sm text-canvas hover:border-lime hover:text-lime transition-colors"
              >
                See Capability Showcases
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
