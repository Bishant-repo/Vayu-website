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

      <section className="surface-paper pt-12 sm:pt-16 pb-14 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-4">
                VAYU Insights · Editorial Journal
              </span>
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
                  className="w-full rounded-full bg-white border border-hairline pl-11 pr-4 py-3 text-sm text-navy placeholder:text-muted/70 focus:border-vayu-teal focus:outline-none shadow-sm"
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="mt-10 pt-7 hairline-t flex flex-wrap gap-2"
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

      <section className="bg-canvas py-16 sm:py-20">
        <div className="vayu-container">
          {filteredArticles.length === 0 ? (
            <div className="alpine-card p-12 text-center">
              <p className="text-xs font-semibold text-vayu-teal mb-2">No Matching Essays</p>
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
                className="rounded-full bg-navy text-lime px-6 py-2.5 text-sm font-semibold hover:bg-vayu-teal hover:text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="alpine-card overflow-hidden flex flex-col group"
                >
                  <Link
                    to={`/insights/${article.slug}`}
                    className="block aspect-[16/10] bg-navy overflow-hidden"
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-3">
                        <span className="rounded-full bg-vayu-teal/12 text-vayu-teal px-3 py-1">
                          {article.category}
                        </span>
                        <span className="text-muted">{article.readingTime}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-navy leading-snug mb-3 group-hover:text-vayu-teal transition-colors">
                        <Link to={`/insights/${article.slug}`} className="block">
                          {article.title}
                        </Link>
                      </h2>
                      <p className="text-sm leading-relaxed text-muted mb-6">{article.excerpt}</p>
                    </div>

                    <div className="pt-4 hairline-t flex items-center justify-between">
                      <div>
                        <span className="block text-xs font-semibold text-navy">
                          {article.authorLabel}
                        </span>
                        <span className="text-[11px] text-muted">{article.publishedDate}</span>
                      </div>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-vayu-teal"
                      >
                        Read
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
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
