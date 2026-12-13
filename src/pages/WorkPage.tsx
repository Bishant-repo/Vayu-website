import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { WORK_SHOWCASES } from '../data/work';
import type { WorkCategory } from '../types';

const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Social Media',
  'Content Creation',
  'Branding',
  'Digital Marketing',
  'Websites',
  'Software & AI',
];

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All');

  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Our Work' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  const filteredShowcases = useMemo(() => {
    if (selectedCategory === 'All') return WORK_SHOWCASES;
    return WORK_SHOWCASES.filter(
      (item) =>
        item.category === selectedCategory || item.secondaryCategories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <>
      <SEOHead
        title="Our Work & Capability Showcases | VAYU Technology Labs Nepal"
        description="Explore honest venture builds, internal prototypes, and capability showcases from VAYU Technology Labs across social media, content creation, branding, digital marketing, websites, and AI."
        canonicalPath="/work"
        keywords={[
          'creative agency portfolio Nepal',
          'VAYU Technology Labs work',
          'digital marketing case framework Nepal',
          'branding and web showcase Kathmandu',
        ]}
        schemas={schemas}
      />

      <section className="surface-paper pt-12 sm:pt-16 pb-14 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-4">
                Our Work · Honest Showcase Framework
              </span>
              <h1 className="display-page text-navy">
                Venture Builds &amp; Capability Showcases. Zero Fabricated Claims.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Every entry below is clearly labeled as an owned Venture Showcase, Internal
                Prototype, or Concept Showcase. Client case studies will be added strictly with
                verified outcomes.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter work showcases by discipline"
            className="mt-10 pt-7 hairline-t flex flex-wrap gap-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  id={`work-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy text-lime border-navy'
                      : 'bg-white text-navy/80 border-hairline hover:border-vayu-teal'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20 hairline-b">
        <div className="vayu-container">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
            <span>
              Showing {filteredShowcases.length}{' '}
              {filteredShowcases.length === 1 ? 'showcase' : 'showcases'}
            </span>
            <span>All entries explicitly labeled · Ready for confirmed client work</span>
          </div>

          <div className="space-y-8">
            {filteredShowcases.map((item) => (
              <article
                key={item.id}
                className="alpine-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4 relative min-h-[240px] bg-navy overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-navy/90 text-lime text-[11px] font-semibold px-3 py-1">
                      {item.label}
                    </span>
                    <span className="rounded-full bg-white/90 text-navy text-[11px] font-semibold px-3 py-1">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-vayu-teal mb-1.5">{item.sector}</p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-5">
                      {item.title}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm leading-relaxed mb-6">
                      <div className="rounded-xl bg-canvas p-4 border border-hairline">
                        <p className="text-xs font-semibold text-vayu-teal mb-1.5">Challenge</p>
                        <p className="text-navy/85">{item.challenge}</p>
                      </div>
                      <div className="rounded-xl bg-canvas p-4 border border-hairline">
                        <p className="text-xs font-semibold text-vayu-teal mb-1.5">Strategy</p>
                        <p className="text-navy/85">{item.strategy}</p>
                      </div>
                      <div className="rounded-xl bg-canvas p-4 border border-hairline">
                        <p className="text-xs font-semibold text-vayu-teal mb-1.5">Execution</p>
                        <p className="text-navy/85">{item.execution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 hairline-t flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {item.deliverables.map((deliv) => (
                        <span
                          key={deliv}
                          className="rounded-lg bg-canvas px-3 py-1 text-xs font-medium text-navy border border-hairline"
                        >
                          {deliv}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <Link
                        to={`/services/${item.relatedServiceSlug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-vayu-teal"
                      >
                        Service Capability
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      {item.relatedVentureId && (
                        <Link
                          to={`/ventures#${item.relatedVentureId}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-vayu-teal hover:text-navy"
                        >
                          Venture Profile
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-paper py-16 sm:py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-2">
              Build With Us
            </span>
            <h2 className="display-section text-navy">
              Want Your Brand to Be Our Next Flagship Case Study?
            </h2>
          </div>
          <MagneticButton to="/get-a-quote" variant="lime" className="font-bold px-7 py-4">
            Start a Project Brief
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
