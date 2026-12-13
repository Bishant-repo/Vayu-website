import { ArrowUpRight, Check } from 'lucide-react';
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

      {/* Dark Architectural Ventures Hero */}
      <section className="surface-navy text-canvas pt-12 sm:pt-16 pb-16 sm:pb-24 hairline-dark-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-4">
                VAYU Ventures Studio · Parent Ecosystem Model
              </p>
              <h1 className="display-page text-canvas">
                Independent Nepali Digital Brands &amp; Platforms Built In-House.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-canvas/75">
                Our ventures are strictly separate from client services. They are owned media,
                discovery, automotive, cultural, and lifestyle platforms incubated under the VAYU
                Technology Labs parent ecosystem.
              </p>
            </div>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-12 pt-8 hairline-dark-t flex flex-wrap gap-3">
            {VENTURES.map((venture) => (
              <a
                key={venture.id}
                href={`#${venture.id}`}
                className="border border-canvas/20 px-4 py-2 font-mono text-xs text-canvas/85 hover:border-lime hover:text-lime transition-colors"
              >
                {venture.index} · {venture.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Ecosystem Explanation */}
      <section className="surface-paper py-16 sm:py-20 hairline-b">
        <div className="vayu-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-2">
              Why a Dual Studio Model
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
              Building Our Own Platforms Sharpens Everything We Build for Clients.
            </h2>
          </div>
          <div className="lg:col-span-7 text-sm sm:text-base leading-relaxed text-muted space-y-3">
            <p>
              VAYU Technology Labs operates two distinct wings: our{' '}
              <strong className="font-medium text-navy">Client Services Agency</strong> (serving
              businesses in Nepal and globally) and{' '}
              <strong className="font-medium text-navy">VAYU Ventures</strong> (our portfolio of
              owned consumer platforms and brands).
            </p>
            <p>
              Each venture has its own editorial identity, audience mission, and product roadmap—all
              currently in active architecture and pre-launch development.
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated Sections for All 5 Ventures */}
      <section className="bg-canvas py-12 sm:py-16 hairline-b">
        <div className="vayu-container space-y-10">
          {VENTURES.map((venture, idx) => {
            const isDark = idx % 2 === 1;
            return (
              <Reveal key={venture.id}>
                <article
                  id={venture.id}
                  className={`scroll-mt-24 border p-8 sm:p-12 lg:p-14 ${
                    isDark
                      ? 'surface-navy text-canvas border-navy'
                      : 'surface-paper text-navy border-hairline'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-start justify-between gap-6 pb-8 mb-8 ${
                      isDark ? 'hairline-dark-b' : 'hairline-b'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-5">
                      <div className={isDark ? 'text-canvas' : 'text-navy'}>
                        <VentureMark markKey={venture.markKey} className="h-14 w-14 sm:h-16 sm:w-16" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <span
                            className={`font-mono text-xs uppercase tracking-[0.14em] ${
                              isDark ? 'text-lime' : 'text-vayu-teal font-medium'
                            }`}
                          >
                            Venture {venture.index} / 05
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 border ${
                              isDark
                                ? 'border-canvas/25 text-canvas/80'
                                : 'border-navy/25 text-navy/80'
                            }`}
                          >
                            {venture.category}
                          </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                          {venture.name}
                          {venture.workingNameNote && (
                            <span
                              className={`ml-3 align-middle font-mono text-xs font-normal uppercase tracking-[0.12em] px-2.5 py-1 border ${
                                isDark
                                  ? 'border-lime/40 text-lime'
                                  : 'border-digital-blue/40 text-digital-blue'
                              }`}
                            >
                              {venture.workingNameNote}
                            </span>
                          )}
                        </h2>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 ${
                        venture.status === 'Coming Soon'
                          ? 'bg-lime text-navy font-medium'
                          : isDark
                            ? 'bg-navy-elevated border border-canvas/20 text-lime'
                            : 'bg-navy text-lime'
                      }`}
                    >
                      {venture.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-6 space-y-5">
                      <p
                        className={`font-display text-xl sm:text-2xl leading-snug ${
                          isDark ? 'text-canvas' : 'text-navy'
                        }`}
                      >
                        {venture.tagline}
                      </p>
                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          isDark ? 'text-canvas/75' : 'text-muted'
                        }`}
                      >
                        {venture.mission}
                      </p>
                      <div className="pt-2">
                        <p
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] mb-1 ${
                            isDark ? 'text-canvas/50' : 'text-muted'
                          }`}
                        >
                          Primary Audience
                        </p>
                        <p
                          className={`text-sm ${
                            isDark ? 'text-canvas/90' : 'text-navy/90'
                          }`}
                        >
                          {venture.audience}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <p
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-4 ${
                          isDark ? 'text-canvas/55' : 'text-muted'
                        }`}
                      >
                        Planned Platform Features &amp; Focus
                      </p>
                      <ul className="space-y-3">
                        {venture.keyFeatures.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-3 text-sm sm:text-[15px] ${
                              isDark ? 'text-canvas/85' : 'text-navy/85'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center ${
                                isDark ? 'bg-lime text-navy' : 'bg-navy text-lime'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Partnership / Collaboration CTA */}
      <section className="surface-paper py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-2">
              Venture Partnerships &amp; Early Collaborations
            </p>
            <h2 className="display-section text-navy">
              Interested in Collaborating With a VAYU Venture?
            </h2>
            <p className="mt-3 text-base text-muted max-w-2xl">
              From editorial partnerships and culinary features to automotive previews or co-branded
              drops, reach out to our ventures desk.
            </p>
          </div>
          <MagneticButton to="/contact" variant="lime" className="font-semibold px-7 py-4">
            Connect With Our Team
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
