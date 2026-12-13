import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceIndex } from '../components/ui/ServiceIndex';
import { VentureMark } from '../components/ui/VentureMarks';
import { WindCanvas } from '../components/ui/WindCanvas';
import { INSIGHTS } from '../data/insights';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../data/services';
import {
  buildOrganizationSchema,
  buildProfessionalServiceSchema,
  buildWebSiteSchema,
  VAYU_PROCESS,
  WHY_VAYU_PILLARS,
} from '../data/site';
import { VENTURES } from '../data/ventures';
import { WORK_SHOWCASES } from '../data/work';

export default function HomePage() {
  const [activeVentureIdx, setActiveVentureIdx] = useState<number>(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);

  const activeVenture = VENTURES[activeVentureIdx];
  const featuredWork = WORK_SHOWCASES.slice(0, 3);

  const schemas = useMemo(
    () => [buildOrganizationSchema(), buildWebSiteSchema(), buildProfessionalServiceSchema()],
    []
  );

  return (
    <>
      <SEOHead
        title="VAYU Technology Labs | Creative Technology Agency & Digital Presence Agency Nepal"
        description="VAYU Technology Labs is a creative technology agency in Nepal helping businesses build their digital presence through social media, content creation, branding, digital marketing, web development, and AI automation."
        canonicalPath="/"
        keywords={[
          'creative technology agency Nepal',
          'digital presence agency Nepal',
          'digital growth agency Kathmandu',
          'social media management Nepal',
          'branding agency Nepal',
        ]}
        schemas={schemas}
      />

      {/* S1: HERO SECTION — Midnight Navy Architectural Canvas + 60fps WindCanvas */}
      <section className="relative overflow-hidden surface-navy text-canvas hairline-dark-b">
        <WindCanvas />

        <div className="relative z-10 vayu-container pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-24 lg:pb-28">
          {/* Editorial Top Hairline Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 hairline-dark-b font-mono text-[11px] uppercase tracking-[0.16em] text-canvas/65">
            <span>VAYU Technology Labs · Kathmandu, Nepal</span>
            <span className="text-lime">Intelligence in Motion</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-9">
              <h1 className="display-hero text-canvas max-w-[16ch]">
                Your Brand Deserves a Stronger Digital Presence.
              </h1>
            </div>

            <div className="lg:col-span-3 hidden lg:flex flex-col items-end text-right font-mono text-[11px] uppercase tracking-[0.14em] text-canvas/55 space-y-2 pb-2">
              <span>Primary Focus · 70–80%</span>
              <span className="text-canvas/85">Creative · Content · Growth</span>
              <span className="pt-2">Tech Edge · 20–30%</span>
              <span className="text-digital-blue">Web · Software · AI</span>
            </div>
          </div>

          <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 hairline-dark-t grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <p className="lg:col-span-6 text-base sm:text-lg lg:text-[19px] leading-relaxed text-canvas/80 max-w-2xl">
              We help businesses build, manage, and grow their digital presence through creative
              strategy, powerful content, and intelligent technology.
            </p>

            <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-4">
              <MagneticButton
                id="hero-cta-work-together"
                to="/contact"
                variant="lime"
                className="px-7 py-4 font-semibold"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                id="hero-cta-explore-services"
                to="/services"
                variant="outline-light"
                className="px-7 py-4"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Bottom Architectural Index Strip */}
          <div className="mt-14 sm:mt-16 pt-6 hairline-dark-t grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-canvas/45 mb-1">
                Positioning
              </span>
              <span className="text-canvas/90">Creative Technology Agency</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-canvas/45 mb-1">
                Primary Market
              </span>
              <span className="text-canvas/90">Nepal &amp; International</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-canvas/45 mb-1">
                Dual Engine
              </span>
              <span className="text-canvas/90">Client Agency + 5 Ventures</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.16em] text-canvas/45 mb-1">
                Core Discipline
              </span>
              <span className="text-lime">Brand · Content · Tech</span>
            </div>
          </div>
        </div>
      </section>

      {/* S2: COMPANY INTRODUCTION — Dual Model (Client Services + Owned Ventures) */}
      <section className="surface-paper py-20 sm:py-28 lg:py-32 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="01 / 08"
              eyebrow="Who We Are"
              title="Creativity Meets Technology. Growth Meets Possibility."
              description="Based in Kathmandu and built for ambitious brands across Nepal and international markets, VAYU Technology Labs unites creative storytelling with engineering discipline."
              action={
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
                >
                  Our Philosophy
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">
            {/* Left Pillar: Client Agency Practice */}
            <Reveal className="lg:col-span-7 lg:pr-12 lg:border-r lg:border-hairline">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal font-medium">
                  Model 01 · Client Services Agency
                </span>
                <span className="font-mono text-[11px] text-muted">Primary Engine</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-4">
                A Digital Growth Agency Built Around Creative Authority First.
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-muted mb-8">
                We are not a traditional software house dabbling in marketing. Seventy to eighty
                percent of our craft drives what earns market demand first—social media management,
                short-form video &amp; content creation, branding, digital marketing, and lead
                generation. Then our engineering capability amplifies it with custom websites,
                focused software, AI workflow automation, and clean analytics.
              </p>

              {/* Visual 70/30 Architectural Balance Bar */}
              <div className="pt-6 hairline-t">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] mb-2.5">
                  <span className="text-navy font-medium">75% Creative, Content &amp; Growth</span>
                  <span className="text-digital-blue">25% Web, Software &amp; AI</span>
                </div>
                <div className="h-2 w-full bg-hairline/70 flex overflow-hidden">
                  <div className="w-3/4 bg-navy" />
                  <div className="w-1/4 bg-digital-blue" />
                </div>
              </div>
            </Reveal>

            {/* Right Pillar: Owned Digital Ventures */}
            <Reveal delay={0.08} className="lg:col-span-5 lg:pl-12">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-digital-blue">
                  Model 02 · Owned Digital Ventures
                </span>
                <span className="font-mono text-[11px] text-muted">Independent Studio</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-4">
                Independent Nepali Digital Platforms Built Under One Roof.
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-muted mb-6">
                Separate from client engagements, VAYU Technology Labs incubates and operates its
                own digital media networks, culinary and cultural discovery platforms, EV research
                tools, and minimalist apparel under{' '}
                <strong className="font-medium text-navy">Our Ventures</strong>.
              </p>
              <p className="text-sm leading-relaxed text-muted mb-8">
                Building our own audiences keeps our creative instincts sharp, our SEO architecture
                battle-tested, and our product discipline grounded in real Nepali user behavior.
              </p>
              <Link
                to="/ventures"
                className="inline-flex items-center gap-2 text-sm font-medium text-navy border border-navy px-5 py-3 hover:bg-navy hover:text-lime transition-colors"
              >
                Explore All 5 Ventures
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* S3: SERVICES OVERVIEW — 70/30 Hierarchy + Interactive Service Index (01 to 10) */}
      <section id="services-overview" className="bg-canvas py-20 sm:py-28 lg:py-32 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="02 / 08"
              eyebrow="Capabilities & Services"
              title="Creative Momentum at the Front. Intelligent Technology Underneath."
              description="Inspect our ten specialized practices—anchored by five core creative and digital marketing engines, supported by five technology and AI differentiators."
              action={
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
                >
                  Open Services Hub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          {/* Primary Tier (01–05): Visual Dominance */}
          <div className="mb-16 sm:mb-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal font-medium mb-2">
                  Primary Practice · 01 — 05
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                  Creative Strategy, Content, Branding &amp; Growth Marketing
                </h3>
              </div>
              <span className="font-mono text-xs text-muted">
                Click any row to inspect deliverables
              </span>
            </div>

            <ServiceIndex
              services={PRIMARY_SERVICES}
              defaultOpenSlug="social-media-management"
            />
          </div>

          {/* Secondary Tier (06–10): Sleek Tech & AI Differentiator Band */}
          <div className="pt-10 sm:pt-12 hairline-t">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-digital-blue mb-2">
                  Technology &amp; AI Capabilities · 06 — 10
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy">
                  High-Value Engineering, Web Architecture &amp; AI Automation Differentiators
                </h3>
              </div>
              <p className="lg:col-span-4 text-sm text-muted">
                When brand growth demands fast websites, bespoke portals, or workflow automation,
                our engineering lab builds directly alongside your marketing team.
              </p>
            </div>

            <ServiceIndex services={TECHNOLOGY_SERVICES} compact />
          </div>
        </div>
      </section>

      {/* S4: OUR VENTURES — Interactive Editorial Showcase (Dark Architectural Contrast) */}
      <section className="surface-navy text-canvas py-20 sm:py-28 lg:py-32 hairline-dark-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="03 / 08"
              eyebrow="Independent Ecosystem"
              title="Our Ventures: Owned Digital Brands Shaping Contemporary Nepal."
              description="Distinct from our client agency services, VAYU Ventures is our internal studio incubating independent media, culinary, cultural, automotive, and apparel platforms."
              dark
              action={
                <Link
                  to="/ventures"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-lime border-b border-lime/50 pb-1 hover:border-lime"
                >
                  Ventures Deep-Dive
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Interactive Venture Selector Column */}
            <div className="lg:col-span-5 hairline-dark-t">
              {VENTURES.map((venture, idx) => {
                const isActive = idx === activeVentureIdx;
                return (
                  <button
                    key={venture.id}
                    type="button"
                    id={`home-venture-tab-${venture.id}`}
                    onClick={() => setActiveVentureIdx(idx)}
                    className={`w-full text-left py-5 px-4 hairline-dark-b flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive ? 'bg-navy-elevated' : 'hover:bg-navy-elevated/50'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          isActive ? 'text-lime' : 'text-canvas/45'
                        }`}
                      >
                        {venture.index}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-display text-lg sm:text-xl font-semibold ${
                              isActive ? 'text-canvas' : 'text-canvas/75'
                            }`}
                          >
                            {venture.name}
                          </span>
                          {venture.workingNameNote && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-canvas/50 border border-canvas/20 px-1.5 py-0.5">
                              {venture.workingNameNote}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-canvas/55 mt-1 truncate">{venture.category}</p>
                      </div>
                    </div>

                    <span
                      className={`h-2 w-2 shrink-0 transition-colors ${
                        isActive ? 'bg-lime' : 'bg-canvas/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Venture Editorial Spotlight */}
            <div className="lg:col-span-7 border border-canvas/15 bg-navy-elevated/60 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-6 pb-8 hairline-dark-b">
                  <div className="flex items-center gap-5">
                    <div className="text-canvas">
                      <VentureMark markKey={activeVenture.markKey} className="h-14 w-14" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                          Venture {activeVenture.index} / 05
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] border border-canvas/25 px-2 py-0.5 text-canvas/75">
                          {activeVenture.status}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-canvas">
                        {activeVenture.name}
                        {activeVenture.workingNameNote && (
                          <span className="ml-2 font-mono text-xs font-normal text-canvas/55">
                            ({activeVenture.workingNameNote})
                          </span>
                        )}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-8 text-lg sm:text-xl font-display text-canvas/95 leading-snug">
                  {activeVenture.tagline}
                </p>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-canvas/72">
                  {activeVenture.purpose}
                </p>

                <div className="mt-8 pt-6 hairline-dark-t">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-canvas/50 mb-4">
                    Platform Architecture &amp; Key Features
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeVenture.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-canvas/85">
                        <Check className="h-4 w-4 text-lime shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 hairline-dark-t flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-canvas/55">
                  Owned &amp; Operated by VAYU Technology Labs
                </span>
                <Link
                  to={`/ventures#${activeVenture.id}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-lime hover:underline"
                >
                  Inspect Full Venture Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5: FEATURED WORK — Honest Venture & Concept Showcases (Zero Fabrication) */}
      <section className="surface-paper py-20 sm:py-28 lg:py-32 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="04 / 08"
              eyebrow="Work & Capability Showcases"
              title="Structured Thinking, Shown Honestly."
              description="We never publish invented client logos or fabricated metrics. Below are transparent architecture showcases from our owned ventures and repeatable client frameworks."
              action={
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
                >
                  View All Showcases
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="space-y-0 hairline-t">
            {featuredWork.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="py-10 sm:py-12 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-vayu-teal">{item.index}</span>
                      <span className="bg-navy text-lime font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] border border-hairline px-2 py-0.5 text-muted">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-navy leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-muted">{item.sector}</p>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-relaxed">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1.5">
                        Challenge
                      </p>
                      <p className="text-navy/80">{item.challenge}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1.5">
                        Strategy &amp; Execution
                      </p>
                      <p className="text-navy/80">{item.strategy}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-col justify-between h-full">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-2.5">
                        Deliverables
                      </p>
                      <ul className="space-y-1.5 text-xs text-navy/85">
                        {item.deliverables.map((deliv) => (
                          <li key={deliv} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 bg-vayu-teal shrink-0" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/services/${item.relatedServiceSlug}`}
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy hover:text-vayu-teal transition-colors"
                    >
                      Related Capability
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S6: WHY VAYU? — 6 Architectural Pillars with 1px Structural Grid */}
      <section className="bg-canvas py-20 sm:py-28 lg:py-32 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="05 / 08"
              eyebrow="Why VAYU Technology Labs"
              title="Six Disciplines That Separate Momentum From Noise."
              description="We combine editorial taste, commercial marketing rigor, and pragmatic engineering so every touchpoint of your digital presence reinforces the next."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
            {WHY_VAYU_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 0.04}
                className="border-r border-b border-hairline p-8 sm:p-10 bg-canvas hover:bg-canvas-alt/60 transition-colors"
              >
                <span className="font-mono text-xs text-vayu-teal block mb-6">{pillar.index}</span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S7: OUR PROCESS — Interactive 5-Stage Horizontal Timeline */}
      <section className="surface-navy text-canvas py-20 sm:py-28 lg:py-32 hairline-dark-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="06 / 08"
              eyebrow="Execution Methodology"
              title="From Discovery to Compounding Optimization."
              description="Every client engagement follows a transparent five-stage sprint cadence—removing ambiguity and keeping strategy, creative output, and measurable performance tightly coupled."
              dark
            />
          </Reveal>

          {/* Horizontal Interactive Timeline Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-canvas/15">
            {VAYU_PROCESS.map((stage, idx) => {
              const isActive = idx === activeProcessIdx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  id={`process-stage-${stage.number}`}
                  onClick={() => setActiveProcessIdx(idx)}
                  onMouseEnter={() => setActiveProcessIdx(idx)}
                  className={`text-left p-6 sm:p-7 border-r border-b border-canvas/15 transition-colors cursor-pointer flex flex-col justify-between min-h-[210px] ${
                    isActive ? 'bg-navy-elevated' : 'hover:bg-navy-elevated/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-lime' : 'text-canvas/50'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`h-1.5 w-8 transition-colors ${
                        isActive ? 'bg-lime' : 'bg-canvas/15'
                      }`}
                    />
                  </div>
                  <div>
                    <h3
                      className={`font-display text-xl font-semibold mb-2.5 ${
                        isActive ? 'text-canvas' : 'text-canvas/80'
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-canvas/68">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* S8: INSIGHTS PREVIEW — Latest 3 Nepal-Focused Editorial Articles */}
      <section className="surface-paper py-20 sm:py-28 lg:py-32 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="07 / 08"
              eyebrow="Editorial Insights"
              title="Perspectives on Digital Growth, Content & AI in Nepal."
              description="Practical essays from our strategy, creative, and engineering desks—written specifically for founders and marketing leaders building modern brands."
              action={
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-navy border-b border-navy/40 pb-1 hover:border-navy"
                >
                  Read All Insights
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-hairline">
            {INSIGHTS.map((article, idx) => (
              <Reveal
                key={article.slug}
                delay={idx * 0.06}
                className="border-r border-b border-hairline bg-canvas p-8 flex flex-col justify-between group hover:bg-canvas-alt/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-6">
                    <span className="text-vayu-teal font-medium">{article.category}</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy leading-snug mb-4 group-hover:text-digital-blue transition-colors">
                    <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted mb-8">{article.excerpt}</p>
                </div>

                <div className="pt-5 hairline-t flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted">{article.authorLabel}</span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-navy group-hover:text-vayu-teal"
                  >
                    Read Essay
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S9: FINAL CTA — High-Contrast Architectural Closing Band */}
      <section className="bg-canvas py-20 sm:py-28">
        <div className="vayu-container">
          <div className="surface-navy text-canvas p-10 sm:p-14 lg:p-20 border border-navy">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-5">
                  08 / 08 · Start a Conversation
                </p>
                <h2 className="display-page text-canvas">
                  Ready to Build Your Digital Presence?
                </h2>
                <p className="mt-6 text-base sm:text-lg text-canvas/75 max-w-2xl leading-relaxed">
                  Whether you need consistent social media management, scroll-stopping Reels, a
                  sharper brand identity, targeted digital marketing, or an SEO-ready website and AI
                  workflow—let&apos;s map your strongest next step.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
                <MagneticButton
                  id="home-final-cta-start-project"
                  to="/get-a-quote"
                  variant="lime"
                  className="px-8 py-4 font-semibold"
                >
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
