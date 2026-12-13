import { ArrowUpRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { INSIGHTS } from '../data/insights';
import type { InsightCategory } from '../types';

const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Digital Marketing',
  'Social Media',
  'Branding',
  'Content Strategy',
  'AI & Automation',
  'Digital Transformation',
];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');
  const [query, setQuery] = useState<string>('');

  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Insights' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INSIGHTS.filter((article) => {
      const categoryMatch =
        selectedCategory === 'All' || article.category === selectedCategory;
      const searchMatch =
        !normalized ||
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.keywords.some((k) => k.toLowerCase().includes(normalized));
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEOHead
        title="Insights & Digital Growth Essays for Nepal | VAYU Technology Labs"
        description="Read original essays on digital marketing in Nepal, social media & Reels strategy, branding, and practical AI workflow automation from VAYU Technology Labs."
        canonicalPath="/insights"
        keywords={[
          'digital marketing blog Nepal',
          'social media strategy Kathmandu',
          'AI automation insights Nepal',
          'VAYU Technology Labs insights',
        ]}
        schemas={schemas}
      />

      <section className="surface-paper pt-12 sm:pt-16 pb-16 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                VAYU Insights · Editorial Journal
              </p>
              <h1 className="display-page text-navy">
                Sharp Thinking on Brand, Content &amp; Intelligent Systems.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <label htmlFor="insights-search" className="sr-only">
                Search insights articles
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="insights-search"
                  type="search"
                  placeholder="Search topics, keywords..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-canvas border border-hairline pl-11 pr-4 py-3 text-sm text-navy placeholder:text-muted/70 focus:border-navy focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="mt-10 pt-8 hairline-t flex flex-wrap gap-2"
          >
            {INSIGHT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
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

      <section className="bg-canvas py-16 sm:py-24">
        <div className="vayu-container">
          {filteredArticles.length === 0 ? (
            <div className="border border-hairline p-12 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted mb-2">
                No Matching Essays
              </p>
              <p className="text-base text-navy mb-6">
                More original essays in this category are on our editorial calendar. Try clearing
                your filter or search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="border border-navy px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-navy hover:bg-navy hover:text-lime transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-hairline">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="border-r border-b border-hairline p-8 flex flex-col justify-between bg-canvas hover:bg-canvas-alt/60 transition-colors group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-6">
                      <span className="text-vayu-teal font-medium">{article.category}</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-navy leading-snug mb-4 group-hover:text-digital-blue transition-colors">
                      <Link to={`/insights/${article.slug}`} className="block">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm leading-relaxed text-muted mb-8">{article.excerpt}</p>
                  </div>

                  <div className="pt-5 hairline-t flex items-center justify-between">
                    <div>
                      <span className="block font-mono text-[11px] text-navy">
                        {article.authorLabel}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {article.publishedDate}
                      </span>
                    </div>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-navy group-hover:text-vayu-teal"
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
