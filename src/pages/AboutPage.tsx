import { ArrowUpRight } from 'lucide-react';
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

      {/* Editorial Page Header */}
      <section className="surface-paper pt-12 sm:pt-16 pb-16 sm:pb-24 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                About VAYU Technology Labs
              </p>
              <h1 className="display-page text-navy">
                Creative Velocity Grounded in Intelligent Technology.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-muted">
                We exist to help ambitious businesses in Nepal and internationally build an
                unmistakable, compounding digital presence—while incubating our own independent
                Nepali digital ventures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meaning & Philosophy of VAYU + Official Full Logo Showcase */}
      <section className="bg-canvas py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <div className="border border-hairline bg-[#F8F7F3] p-10 sm:p-14 flex flex-col items-center justify-center text-center">
                <LogoMark variant="full-card" className="border-0 bg-transparent p-0" />
                <div className="mt-8 pt-6 hairline-t w-full flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span>Official Brand Emblem</span>
                  <span className="text-vayu-teal">Intelligence in Motion</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
                01 · The Name &amp; Philosophy
              </p>
              <h2 className="display-section text-navy mb-6">
                {ABOUT_PHILOSOPHY.meaningHeadline}
              </h2>
              <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-navy/80">
                {ABOUT_PHILOSOPHY.meaningParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company Story & 70/30 Creative + Tech Approach */}
      <section className="surface-navy text-canvas py-20 sm:py-28 hairline-dark-b">
        <div className="vayu-container">
          <SectionHeader
            index="02 · Story & Model"
            eyebrow="How We Are Structured"
            title={ABOUT_PHILOSOPHY.storyHeadline}
            dark
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-canvas/80">
              {ABOUT_PHILOSOPHY.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-canvas/15 bg-navy-elevated/70 p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime mb-3">
                  Our Vision
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-canvas/85">
                  {ABOUT_PHILOSOPHY.vision}
                </p>
              </div>
              <div className="border border-canvas/15 bg-navy-elevated/70 p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-digital-blue mb-3">
                  Our Mission
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-canvas/85">
                  {ABOUT_PHILOSOPHY.mission}
                </p>
              </div>
            </div>
          </div>

          {/* 70/30 Strategic Balance Breakdown */}
          <div className="mt-16 pt-12 hairline-dark-t grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 border border-lime/35 p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] mb-4">
                <span className="text-lime">70–80% Strategic Emphasis</span>
                <span className="text-canvas/55">Frontline Market Growth</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-canvas mb-3">
                Creative Strategy, Social Media, Content, Branding &amp; Lead Generation
              </h3>
              <p className="text-sm leading-relaxed text-canvas/75">
                Attention and brand trust drive business velocity. We lead with strong visual
                identities, high-retention short-form video, active social ecosystems, targeted
                Meta &amp; Google advertising, and disciplined conversion pathways.
              </p>
            </div>

            <div className="md:col-span-4 border border-canvas/20 p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] mb-4">
                <span className="text-digital-blue">20–30% Tech Edge</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-canvas mb-3">
                Web, Software, AI &amp; Analytics
              </h3>
              <p className="text-sm leading-relaxed text-canvas/70">
                Fast SEO-architected websites, pragmatic business portals, workflow automations,
                and trustworthy dashboards that turn creative demand into scalable systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="surface-paper py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="03 · Principles"
            eyebrow="Core Values"
            title="How We Think, Design, and Deliver."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-hairline">
            {CORE_VALUES.map((val) => (
              <div key={val.index} className="border-r border-b border-hairline bg-canvas p-8 sm:p-10">
                <span className="font-mono text-xs text-vayu-teal block mb-4">{val.index}</span>
                <h3 className="font-display text-2xl font-semibold text-navy mb-3">{val.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team Placeholder Grid (Zero Fabrication) */}
      <section className="bg-canvas py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <SectionHeader
            index="04 · Studio Roster"
            eyebrow="Leadership & Practice Leads"
            title="Multidisciplinary Craftspeople Under One Roof."
            description="Official team portraits and biographies will be published here once finalized. No fabricated names or stock avatars are displayed."
            action={
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
              >
                Join Our Team
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline">
            {TEAM_PLACEHOLDERS.map((slot) => (
              <div
                key={slot.index}
                className="border-r border-b border-hairline p-7 flex flex-col justify-between bg-canvas"
              >
                <div>
                  <div className="aspect-[4/3] border border-dashed border-navy/25 bg-canvas-alt/70 mb-6 flex flex-col items-center justify-center p-4 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      Portrait Slot · {slot.index}
                    </span>
                    <span className="font-mono text-[10px] text-vayu-teal mt-1">
                      [Official Team Photo Pending]
                    </span>
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-vayu-teal mb-2">
                    {slot.department}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-navy mb-2">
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
      <section className="surface-paper py-20">
        <div className="vayu-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="display-section text-navy">Want to Build With VAYU?</h2>
            <p className="mt-3 text-base text-muted max-w-xl">
              Explore our client services or share your project goals with our team in Kathmandu.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <MagneticButton to="/contact" variant="lime" className="font-semibold">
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
