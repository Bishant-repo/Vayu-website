import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { InquiryForm } from '../components/ui/InquiryForm';
import { SITE_CONFIG } from '../data/site';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') ?? undefined;

  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Contact' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Contact VAYU Technology Labs | Kathmandu, Nepal"
        description="Start a conversation with VAYU Technology Labs in Kathmandu, Nepal. Discuss social media management, content creation, branding, digital marketing, web development, or AI automation."
        canonicalPath="/contact"
        keywords={[
          'contact VAYU Technology Labs',
          'digital marketing agency Kathmandu contact',
          'creative agency Nepal inquiry',
        ]}
        schemas={schemas}
      />

      <section className="surface-paper pt-12 sm:pt-16 pb-16 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                Contact Desk · Nepal &amp; International
              </p>
              <h1 className="display-page text-navy">
                Let&apos;s Build Momentum Around Your Brand.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-muted">
                Share your goals, timeline, and required services. Our strategy team reviews every
                brief directly—no automated sales scripts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-24">
        <div className="vayu-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Form */}
          <div className="lg:col-span-7 alpine-card p-6 sm:p-10">
            <div className="pb-6 mb-8 hairline-b">
              <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-3">
                Project Inquiry
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                Tell Us About Your Project
              </h2>
            </div>
            <InquiryForm
              initialServiceSlug={initialService}
              submitLabel="Send Inquiry"
              formId="contact-page-form"
            />
          </div>

          {/* Direct Contact Info Panel (Honest Placeholders) */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl surface-navy text-canvas p-8 sm:p-10 shadow-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-3">
                Direct Channels
              </p>
              <h2 className="font-display text-2xl font-semibold mb-6">
                Kathmandu Studio &amp; Global Desk
              </h2>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5 pb-5 hairline-dark-b">
                  <Mail className="h-4 w-4 text-lime shrink-0 mt-1" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50 mb-1">
                      Official Email
                    </span>
                    <span className="text-canvas/90 font-mono text-xs">
                      {SITE_CONFIG.contactPlaceholders.email}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 pb-5 hairline-dark-b">
                  <Phone className="h-4 w-4 text-lime shrink-0 mt-1" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50 mb-1">
                      Phone
                    </span>
                    <span className="text-canvas/90 font-mono text-xs">
                      {SITE_CONFIG.contactPlaceholders.phone}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 pb-5 hairline-dark-b">
                  <MessageSquare className="h-4 w-4 text-lime shrink-0 mt-1" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50 mb-1">
                      WhatsApp Business
                    </span>
                    <span className="text-canvas/90 font-mono text-xs">
                      {SITE_CONFIG.contactPlaceholders.whatsapp}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 pb-5 hairline-dark-b">
                  <MapPin className="h-4 w-4 text-lime shrink-0 mt-1" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50 mb-1">
                      Studio Address
                    </span>
                    <span className="text-canvas/90 font-mono text-xs">
                      {SITE_CONFIG.contactPlaceholders.address}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="h-4 w-4 text-lime shrink-0 mt-1" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50 mb-1">
                      Studio Hours
                    </span>
                    <span className="text-canvas/85 text-xs">
                      {SITE_CONFIG.contactPlaceholders.hours}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-8 pt-6 hairline-dark-t">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-canvas/50 mb-3">
                  Official Social Channels (Handles Pending Confirmation)
                </p>
                <div className="space-y-2">
                  {SITE_CONFIG.socialPlaceholders.map((soc) => (
                    <div
                      key={soc.label}
                      className="flex items-center justify-between text-xs border-b border-canvas/10 pb-2"
                    >
                      <span className="text-canvas/85">{soc.label}</span>
                      <span className="font-mono text-[11px] text-canvas/55">{soc.handle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
