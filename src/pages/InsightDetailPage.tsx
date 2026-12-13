import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { getInsightBySlug, INSIGHTS } from '../data/insights';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/site';
import type { JsonLdObject } from '../types';
import NotFoundPage from './NotFoundPage';

export default function InsightDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = getInsightBySlug(slug);

  const breadcrumbs = useMemo(() => {
    if (!article) return [];
    return [
      { label: 'Home', path: '/' },
      { label: 'Insights', path: '/insights' },
      { label: article.category },
    ];
  }, [article]);

  const schemas = useMemo<JsonLdObject[]>(() => {
    if (!article) return [];
    const articleSchema: JsonLdObject = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      datePublished: article.publishedDate,
      author: {
        '@type': 'Organization',
        name: article.authorLabel,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.baseUrl,
      },
      mainEntityOfPage: `${SITE_CONFIG.baseUrl}/insights/${article.slug}`,
    };
    return [articleSchema, buildBreadcrumbSchema(breadcrumbs)];
  }, [article, breadcrumbs]);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedServices = article.relatedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const otherArticles = INSIGHTS.filter((a) => a.slug !== article.slug);

  return (
    <>
      <SEOHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/insights/${article.slug}`}
        keywords={article.keywords}
        ogType="article"
        schemas={schemas}
      />

      <article>
        {/* Article Header */}
        <header className="surface-paper pt-12 sm:pt-16 pb-14 sm:pb-20 hairline-b">
          <div className="vayu-container max-w-4xl">
            <Breadcrumbs items={breadcrumbs} />
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] mb-5">
              <span className="text-vayu-teal font-medium">{article.category}</span>
              <span className="text-navy/30">·</span>
              <span className="text-muted">{article.readingTime}</span>
              <span className="text-navy/30">·</span>
              <time dateTime={article.publishedDate} className="text-muted">
                {article.publishedDate}
              </time>
            </div>
            <h1 className="display-page text-navy">{article.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{article.excerpt}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-navy">
              By {article.authorLabel}
            </p>
          </div>
        </header>

        {/* Article Body */}
        <div className="bg-canvas py-14 sm:py-18 hairline-b">
          <div className="vayu-container max-w-4xl">
            <div className="rounded-3xl overflow-hidden border border-hairline mb-10 bg-navy shadow-md">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>

            {/* Key Takeaways Box */}
            <aside className="rounded-2xl border-l-4 border-vayu-teal bg-white p-6 sm:p-8 mb-12 shadow-sm">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                Key Takeaways
              </p>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-navy/90 leading-relaxed">
                {article.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 bg-navy shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="space-y-12">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-navy/85">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-3 border-t border-hairline pt-5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[15px] sm:text-base leading-relaxed text-navy/85"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 bg-vayu-teal shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Related Services */}
            <div className="mt-16 pt-10 hairline-t">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted mb-4">
                Related VAYU Capabilities
              </p>
              <div className="flex flex-wrap gap-3">
                {relatedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-2 border border-hairline bg-canvas-alt/50 px-4 py-2.5 text-sm text-navy hover:border-navy hover:bg-navy hover:text-lime transition-colors"
                  >
                    {svc.title}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Continue Reading + CTA */}
      <section className="surface-paper py-16 sm:py-20">
        <div className="vayu-container max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy hover:text-vayu-teal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Insights
            </Link>
            <MagneticButton to="/contact" variant="lime" className="py-2.5 px-5 text-xs font-semibold">
              Discuss Your Strategy
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-hairline">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                to={`/insights/${other.slug}`}
                className="border-r border-b border-hairline bg-canvas p-6 hover:bg-canvas-alt/70 transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-vayu-teal block mb-2">
                  {other.category} · {other.readingTime}
                </span>
                <h3 className="font-display text-lg font-semibold text-navy leading-snug">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
