import { ArrowUpRight, Check, Mountain } from 'lucide-react';
import { useMemo } from 'react';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { Reveal } from '../components/ui/Reveal';
import { VentureMark } from '../components/ui/VentureMarks';
import { VENTURES } from '../data/ventures';

export default function VenturesPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Our Ventures' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Our Ventures | VAYU Digital Ventures & Nepali Digital Platforms"
        description="Explore VAYU Technology Labs' independent owned ventures: VAYU Media Network, Nepal on a Plate, Nepali Heritage (Working Name), Nepali Sawari, and VAYU Clothing."
        canonicalPath="/ventures"
        keywords={[
          'VAYU digital ventures',
          'Nepali digital platforms',
          'VAYU Media Network',
          'Nepal on a Plate',
          'Nepali Sawari',
          'VAYU Clothing',
        ]}
        schemas={schemas}
      />

      {/* Everest Alpine Ventures Hero */}
      <section className="relative overflow-hidden bg-navy text-canvas pt-12 sm:pt-16 pb-16 sm:pb-24">
        <img
          src="/images/everest-summit-cta.svg"
          alt="Himalayan peaks backdrop representing VAYU Technology Labs independent digital ventures"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0E1A24]/75 to-[#0E1A24]/50"
        />
        <div className="relative z-10 vayu-container">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-canvas/10 border border-canvas/20 px-3.5 py-1 text-xs font-semibold text-lime mb-4">
                <Mountain className="h-3.5 w-3.5 text-summit-gold" />
                VAYU Ventures Studio · Parent Ecosystem
              </span>
              <h1 className="display-page text-canvas">
                Independent Nepali Digital Brands &amp; Platforms Built In-House.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-canvas/80">
                Strictly separate from our client agency practice—five owned media, culinary,
                cultural, EV automotive, and apparel platforms incubated by VAYU Technology Labs.
              </p>
            </div>
          </div>

          <div className="mt-10 pt-7 border-t border-canvas/15 flex flex-wrap gap-2.5">
            {VENTURES.map((venture) => (
              <a
                key={venture.id}
                href={`#${venture.id}`}
                className="rounded-full bg-canvas/10 backdrop-blur-sm border border-canvas/20 px-4 py-2 text-xs font-semibold text-canvas hover:border-lime hover:text-lime transition-colors"
              >
                {venture.index} · {venture.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Visual Sections for All 5 Ventures */}
      <section className="surface-paper py-16 sm:py-24 hairline-b">
        <div className="vayu-container space-y-10">
          {VENTURES.map((venture, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={venture.id}>
                <article
                  id={venture.id}
                  className="scroll-mt-24 alpine-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-5 relative min-h-[260px] bg-navy overflow-hidden ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={venture.image}
                      alt={venture.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-navy/90 text-lime text-xs font-semibold px-3 py-1">
                        {venture.status}
                      </span>
                      {venture.workingNameNote && (
                        <span className="rounded-full bg-white/90 text-navy text-xs font-semibold px-3 py-1">
                          {venture.workingNameNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-4 mb-5">
                        <VentureMark markKey={venture.markKey} className="h-12 w-12 text-navy" />
                        <div>
                          <span className="text-xs font-semibold text-vayu-teal">
                            Venture {venture.index} / 05 · {venture.category}
                          </span>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                            {venture.name}
                            {venture.workingNameNote && (
                              <span className="ml-2 text-sm font-medium text-muted">
                                ({venture.workingNameNote})
                              </span>
                            )}
                          </h2>
                        </div>
                      </div>

                      <p className="font-display text-lg sm:text-xl font-semibold text-navy leading-snug mb-3">
                        {venture.tagline}
                      </p>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-muted mb-6">
                        {venture.mission}
                      </p>

                      <p className="text-xs font-semibold text-digital-blue mb-3">
                        Planned Platform Features
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {venture.keyFeatures.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-navy/85">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-vayu-teal/15 text-vayu-teal">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 hairline-t flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                      <span>
                        <strong className="font-semibold text-navy">Audience:</strong>{' '}
                        {venture.audience}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-3">
              Venture Partnerships
            </span>
            <h2 className="display-section text-navy">
              Interested in Collaborating With a VAYU Venture?
            </h2>
            <p className="mt-2 text-base text-muted max-w-2xl">
              From editorial partnerships and culinary spotlights to EV previews or apparel
              capsules, connect with our studio desk.
            </p>
          </div>
          <MagneticButton to="/contact" variant="lime" className="font-bold px-7 py-4">
            Connect With Our Team
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
