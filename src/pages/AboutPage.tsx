import { ArrowUpRight, Mountain } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../components/layout/LogoMark';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ABOUT_PHILOSOPHY, CORE_VALUES, TEAM_PLACEHOLDERS } from '../data/about';
import { buildOrganizationSchema } from '../data/site';

export default function AboutPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'About Us' }],
    []
  );

  const schemas = useMemo(
    () => [buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)],
    [breadcrumbs]
  );

  return (
    <>
      <SEOHead
        title="About VAYU Technology Labs | Creative Technology Agency in Nepal"
        description="Discover the philosophy behind VAYU Technology Labs—Nepal's creative technology agency and digital ventures studio uniting 70/30 creative growth strategy with intelligent technology."
        canonicalPath="/about"
        keywords={[
          'about VAYU Technology Labs',
          'creative technology agency Nepal',
          'digital agency Kathmandu',
          'Intelligence in Motion',
        ]}
        schemas={schemas}
      />

      {/* Everest Alpine Page Header */}
      <section className="relative overflow-hidden bg-navy text-canvas pt-12 sm:pt-16 pb-16 sm:pb-24">
        <img
          src="/images/everest-summit-cta.svg"
          alt="Himalayan peaks above morning clouds representing VAYU Technology Labs in Nepal"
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
                About VAYU Technology Labs
              </span>
              <h1 className="display-page text-canvas">
                Creative Velocity Grounded in Intelligent Technology.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-canvas/80">
                We exist to help ambitious businesses in Nepal and internationally build an
                unmistakable, compounding digital presence—while incubating our own independent
                Nepali digital ventures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meaning & Philosophy of VAYU + Official Full Logo Showcase */}
      <section className="surface-paper py-20 sm:py-24 hairline-b">
        <div className="vayu-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <div className="alpine-card overflow-hidden bg-[#F8F7F3] p-8 sm:p-12 flex flex-col items-center justify-center text-center">
                <LogoMark variant="full-card" className="border-0 bg-transparent shadow-none p-0" />
                <div className="mt-6 pt-5 hairline-t w-full flex items-center justify-between text-xs font-medium text-muted">
                  <span>Official Brand Emblem</span>
                  <span className="text-vayu-teal font-semibold">Intelligence in Motion</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-4">
                01 · The Name &amp; Philosophy
              </span>
              <h2 className="display-section text-navy mb-5">
                {ABOUT_PHILOSOPHY.meaningHeadline}
              </h2>
              <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-navy/80">
                {ABOUT_PHILOSOPHY.meaningParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Kathmandu Studio Visual + Company Story + Vision/Mission */}
      <section className="surface-navy text-canvas py-20 sm:py-28 hairline-dark-b">
        <div className="vayu-container">
          <SectionHeader
            index="02 · Story"
            eyebrow="How We Are Structured"
            title={ABOUT_PHILOSOPHY.storyHeadline}
            dark
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-canvas/82">
              <div className="rounded-3xl overflow-hidden border border-canvas/15 mb-7">
                <img
                  src="/images/studio-kathmandu.svg"
                  alt="VAYU Technology Labs Kathmandu creative studio with Himalayan peaks view"
                  className="w-full h-auto object-cover"
                />
              </div>
              {ABOUT_PHILOSOPHY.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-canvas/15 bg-navy-elevated/85 p-7">
                <span className="inline-block rounded-full bg-lime/15 text-lime text-xs font-semibold px-3 py-1 mb-3">
                  Our Vision
                </span>
                <p className="text-sm sm:text-[15px] leading-relaxed text-canvas/85">
                  {ABOUT_PHILOSOPHY.vision}
                </p>
              </div>
              <div className="rounded-2xl border border-canvas/15 bg-navy-elevated/85 p-7">
                <span className="inline-block rounded-full bg-summit-gold/20 text-summit-gold text-xs font-semibold px-3 py-1 mb-3">
                  Our Mission
                </span>
                <p className="text-sm sm:text-[15px] leading-relaxed text-canvas/85">
                  {ABOUT_PHILOSOPHY.mission}
                </p>
              </div>

              {/* 70/30 Balance Summary */}
              <div className="rounded-2xl border border-vayu-teal/45 bg-vayu-teal/15 p-7">
                <p className="text-xs font-semibold text-lime mb-2">
                  Our 70/30 Strategic Balance
                </p>
                <p className="text-sm leading-relaxed text-canvas/85 mb-4">
                  <strong className="text-canvas">70–80% Creative &amp; Growth:</strong> Social
                  media, short-form content, branding, digital marketing, and lead generation.
                </p>
                <p className="text-sm leading-relaxed text-canvas/80">
                  <strong className="text-canvas">20–30% Technology Edge:</strong> Custom websites,
                  web software, AI automation, and analytics BI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="surface-paper py-20 sm:py-24 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="03 · Principles"
            eyebrow="Core Values"
            title="How We Think, Design, and Deliver."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_VALUES.map((val) => (
              <div key={val.index} className="alpine-card p-8">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-vayu-teal/12 font-mono text-xs font-semibold text-vayu-teal mb-4">
                  {val.index}
                </span>
                <h3 className="font-display text-2xl font-bold text-navy mb-2.5">{val.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team Placeholder Grid (Zero Fabrication) */}
      <section className="bg-canvas py-20 sm:py-24 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="04 · Team"
            eyebrow="Leadership & Practice Leads"
            title="Multidisciplinary Craftspeople Under One Roof."
            description="Official team portraits and biographies will be published here once finalized. No fabricated names or stock avatars are displayed."
            action={
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-vayu-teal hover:text-vayu-teal transition-colors"
              >
                Join Our Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_PLACEHOLDERS.map((slot) => (
              <div key={slot.index} className="alpine-card p-6 flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] rounded-xl border border-dashed border-vayu-teal/35 bg-canvas-alt/70 mb-5 flex flex-col items-center justify-center p-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Portrait Slot · {slot.index}
                    </span>
                    <span className="text-xs font-medium text-vayu-teal mt-1">
                      [Official Team Photo Pending]
                    </span>
                  </div>
                  <span className="inline-block rounded-full bg-vayu-teal/12 px-2.5 py-0.5 text-[11px] font-semibold text-vayu-teal mb-2">
                    {slot.department}
                  </span>
                  <h3 className="font-display text-base font-bold text-navy mb-2">
                    {slot.roleTitle}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted">{slot.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="surface-paper py-16 sm:py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="display-section text-navy">Want to Climb With VAYU?</h2>
            <p className="mt-2 text-base text-muted max-w-xl">
              Explore our client services or share your goals with our studio in Kathmandu.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <MagneticButton to="/contact" variant="lime" className="font-bold">
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/services" variant="outline-dark">
              View Services
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
