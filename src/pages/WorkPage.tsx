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

      <section className="surface-paper pt-12 sm:pt-16 pb-16 sm:pb-20 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                Our Work · Honest Showcase Framework
              </p>
              <h1 className="display-page text-navy">
                Venture Builds &amp; Capability Showcases. Zero Fabricated Claims.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Every showcase below is clearly labeled as an owned Venture Showcase, Internal
                Prototype, or Concept Showcase. Confirmed client case studies are added strictly
                with client permission and verified outcomes.
              </p>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter work showcases by discipline"
            className="mt-12 pt-8 hairline-t flex flex-wrap gap-2"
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
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy text-lime border-navy'
                      : 'bg-canvas text-navy/80 border-hairline hover:border-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Case-Study Showcase List */}
      <section className="bg-canvas py-16 sm:py-24 hairline-b">
        <div className="vayu-container">
          <div className="mb-8 flex items-center justify-between font-mono text-xs text-muted">
            <span>
              Showing {filteredShowcases.length}{' '}
              {filteredShowcases.length === 1 ? 'showcase' : 'showcases'}
            </span>
            <span>All entries explicitly labeled · Ready for client case studies</span>
          </div>

          <div className="hairline-t">
            {filteredShowcases.map((item) => (
              <article
                key={item.id}
                className="py-12 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-10"
              >
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-vayu-teal">{item.index}</span>
                    <span className="bg-navy text-lime font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5">
                      {item.label}
                    </span>
                    <span className="border border-hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {item.category}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy leading-tight">
                    {item.title}
                  </h2>

                  <p className="font-mono text-xs text-muted">{item.sector}</p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to={`/services/${item.relatedServiceSlug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy border-b border-navy/40 pb-0.5 hover:border-navy"
                    >
                      Service Capability
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {item.relatedVentureId && (
                      <Link
                        to={`/ventures#${item.relatedVentureId}`}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-vayu-teal border-b border-vayu-teal/40 pb-0.5 hover:border-vayu-teal"
                      >
                        Venture Profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5 text-sm sm:text-[15px] leading-relaxed">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted mb-1">
                      Challenge
                    </p>
                    <p className="text-navy/85">{item.challenge}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted mb-1">
                      Strategy
                    </p>
                    <p className="text-navy/85">{item.strategy}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted mb-1">
                      Execution
                    </p>
                    <p className="text-navy/85">{item.execution}</p>
                  </div>
                </div>

                <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-hairline pt-6 lg:pt-0 lg:pl-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted mb-3">
                    Deliverables Included
                  </p>
                  <ul className="space-y-2.5 text-sm text-navy/90">
                    {item.deliverables.map((deliv) => (
                      <li key={deliv} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 bg-lime border border-navy shrink-0" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client Case Study Slot CTA */}
      <section className="surface-paper py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-2">
              Build With Us
            </p>
            <h2 className="display-section text-navy">
              Want Your Brand to Be Our Next Flagship Case Study?
            </h2>
          </div>
          <MagneticButton to="/get-a-quote" variant="lime" className="font-semibold px-7 py-4">
            Start a Project Brief
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
