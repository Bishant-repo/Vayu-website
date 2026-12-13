import { ArrowUpRight, Check } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { MagneticButton } from '../components/ui/MagneticButton';
import { Reveal } from '../components/ui/Reveal';
import { getServiceBySlug, SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/site';
import type { JsonLdObject } from '../types';
import NotFoundPage from './NotFoundPage';

interface ServiceDetailPageProps {
  explicitSlug?: string;
}

export default function ServiceDetailPage({ explicitSlug }: ServiceDetailPageProps) {
  const params = useParams<{ slug: string }>();
  const slug = explicitSlug ?? params.slug ?? '';
  const service = getServiceBySlug(slug);

  const breadcrumbs = useMemo(() => {
    if (!service) return [];
    return [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services' },
      { label: service.title },
    ];
  }, [service]);

  const schemas = useMemo<JsonLdObject[]>(() => {
    if (!service) return [];
    const serviceSchema: JsonLdObject = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.seoDescription,
      url: `${SITE_CONFIG.baseUrl}/services/${service.slug}`,
      provider: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.baseUrl,
      },
      areaServed: [
        { '@type': 'Country', name: 'Nepal' },
        { '@type': 'Place', name: 'International' },
      ],
    };

    const faqSchema: JsonLdObject = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    return [serviceSchema, faqSchema, buildBreadcrumbSchema(breadcrumbs)];
  }, [service, breadcrumbs]);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => SERVICES.find((s) => s.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        keywords={service.keywords}
        schemas={schemas}
      />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-navy text-canvas pt-12 sm:pt-16 pb-16 sm:pb-24">
        <img
          src="/images/everest-summit-cta.svg"
          alt="Mount Everest horizon backdrop for VAYU service capability"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/92 via-[#0E1A24]/78 to-[#0E1A24]/50"
        />
        <div className="relative z-10 vayu-container">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="rounded-full bg-canvas/10 border border-canvas/20 px-3 py-1 font-mono text-xs text-lime">
              Service {service.index} / 10
            </span>
            <span className="text-xs font-semibold text-summit-gold">{service.tierLabel}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="display-page text-canvas">{service.h1}</h1>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <p className="text-base leading-relaxed text-canvas/82">{service.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  id={`service-hero-cta-${service.slug}`}
                  to={`/get-a-quote?service=${service.slug}`}
                  variant="lime"
                  className="font-bold"
                >
                  Request a Proposal
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview & Problems Addressed */}
      <section className="surface-paper py-20 sm:py-24 hairline-b">
        <div className="vayu-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
              01 · Service Overview
            </p>
            <h2 className="display-section text-navy mb-6">
              Built for Measurable Digital Progress.
            </h2>
            <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-navy/80">
              {service.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="border border-hairline bg-canvas p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-digital-blue mb-4">
                02 · Business Problems Addressed
              </p>
              <ul className="space-y-4">
                {service.problemsAddressed.map((problem, idx) => (
                  <li key={problem} className="flex items-start gap-3.5 text-sm sm:text-[15px]">
                    <span className="font-mono text-xs text-vayu-teal mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-navy/85 leading-relaxed">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables Checklist & Key Benefits */}
      <section className="bg-canvas py-20 sm:py-24 hairline-b">
        <div className="vayu-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
              03 · Deliverables Checklist
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-6">
              What You Receive in Practice.
            </h2>
            <ul className="hairline-t">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 hairline-b flex items-start gap-3.5 text-sm sm:text-[15px] text-navy"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-navy text-lime">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-digital-blue mb-4">
              04 · Key Benefits
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-6">
              {`Why Brands Choose VAYU for ${service.shortTitle}.`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-hairline">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="border-r border-b border-hairline p-6 bg-canvas-alt/40"
                >
                  <h3 className="font-display text-lg font-semibold text-navy mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{benefit.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Execution Process */}
      <section className="surface-navy text-canvas py-20 sm:py-24 hairline-dark-b">
        <div className="vayu-container">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-3">
            05 · 5-Step Execution Process
          </p>
          <h2 className="display-section text-canvas mb-12">
            {`How We Execute ${service.title}.`}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-canvas/15">
            {service.process.map((step) => (
              <div
                key={step.number}
                className="border-r border-b border-canvas/15 p-6 bg-navy-elevated/40"
              >
                <span className="font-mono text-xs text-lime block mb-4">{step.number}</span>
                <h3 className="font-display text-lg font-semibold text-canvas mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-[13px] leading-relaxed text-canvas/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion (with FAQPage JSON-LD injected above) */}
      <section className="surface-paper py-20 sm:py-24 hairline-b">
        <div className="vayu-container max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-3">
            06 · Frequently Asked Questions
          </p>
          <h2 className="display-section text-navy mb-10">
            Clarity Before We Start.
          </h2>
          <FaqAccordion faqs={service.faqs} prefix={`faq-${service.slug}`} />
        </div>
      </section>

      {/* Related Services Cross-Links */}
      <section className="bg-canvas py-20 hairline-b">
        <div className="vayu-container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-digital-blue mb-2">
                07 · Connected Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                Services Frequently Paired With {service.shortTitle}
              </h2>
            </div>
            <Link
              to="/services"
              className="font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
            >
              All 10 Services
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-hairline">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group border-r border-b border-hairline p-7 bg-canvas hover:bg-canvas-alt/70 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-vayu-teal block mb-4">{rel.index}</span>
                  <h3 className="font-display text-xl font-semibold text-navy mb-2 group-hover:text-digital-blue transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{rel.tagline}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                  Explore Capability
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Targeted Contact CTA */}
      <section className="surface-paper py-20">
        <div className="vayu-container">
          <div className="surface-navy text-canvas p-10 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-3">
                Next Step · {service.title}
              </p>
              <h2 className="display-section text-canvas">{service.ctaHeadline}</h2>
              <p className="mt-4 text-base text-canvas/75 max-w-2xl">{service.ctaSubtext}</p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
              <MagneticButton
                to={`/get-a-quote?service=${service.slug}`}
                variant="lime"
                className="font-semibold px-7 py-4"
              >
                Start Your Scope
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
