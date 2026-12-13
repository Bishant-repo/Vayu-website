import { ArrowUpRight, Check, Mountain } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { EverestElevationRail } from '../components/ui/EverestElevationRail';
import { EverestHero } from '../components/ui/EverestHero';
import { EverestProcessRidge } from '../components/ui/EverestProcessRidge';
import { MagneticButton } from '../components/ui/MagneticButton';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceIndex } from '../components/ui/ServiceIndex';
import { VentureMark } from '../components/ui/VentureMarks';
import { INSIGHTS } from '../data/insights';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../data/services';
import {
  buildOrganizationSchema,
  buildProfessionalServiceSchema,
  buildWebSiteSchema,
  WHY_VAYU_PILLARS,
} from '../data/site';
import { VENTURES } from '../data/ventures';
import { WORK_SHOWCASES } from '../data/work';

export default function HomePage() {
  const [activeVentureIdx, setActiveVentureIdx] = useState<number>(0);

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

      {/* Interactive Scroll Elevation Rail (Wide Desktop) */}
      <EverestElevationRail />

      {/* S1: INTERACTIVE MT. EVEREST PARALLAX HERO */}
      <EverestHero />

      {/* S2: COMPANY INTRODUCTION — Kathmandu Studio Visual + Dual Engine */}
      <section id="section-intro" className="surface-paper py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Base Camp · 01"
              eyebrow="Who We Are"
              title="Creativity Meets Technology. Growth Meets Possibility."
              description="Rooted in Nepal and built for ambitious brands locally and worldwide, VAYU Technology Labs unites warm creative storytelling with dependable modern technology."
              action={
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-vayu-teal hover:text-vayu-teal transition-colors"
                >
                  Read Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Visual Studio Showcase Frame */}
            <Reveal className="lg:col-span-5 flex flex-col">
              <div className="alpine-card overflow-hidden flex-1 flex flex-col">
                <div className="aspect-[16/11] w-full overflow-hidden bg-navy">
                  <img
                    src="/images/studio-kathmandu.svg"
                    alt="VAYU Technology Labs creative studio in Kathmandu overlooking snow-capped Himalayan peaks"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-vayu-teal mb-2">
                      <Mountain className="h-3.5 w-3.5" />
                      Kathmandu Studio · Built for Global Standards
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy mb-2">
                      A Creative-First Agency With Engineering Depth.
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      We lead with what earns audience trust first—social presence, video
                      storytelling, branding, and performance marketing—backed by clean web and AI
                      systems.
                    </p>
                  </div>

                  {/* Visual 70/30 Balance Bar */}
                  <div className="mt-6 pt-5 hairline-t">
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <span className="text-vayu-teal">75% Creative &amp; Growth</span>
                      <span className="text-digital-blue">25% Web &amp; AI</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-canvas-alt flex overflow-hidden">
                      <div className="w-3/4 bg-vayu-teal rounded-l-full" />
                      <div className="w-1/4 bg-summit-gold rounded-r-full" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Dual Business Model Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              <Reveal delay={0.05} className="alpine-card p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-vayu-teal/12 text-vayu-teal text-xs font-semibold px-3 py-1 mb-4">
                    Model 01 · Client Services Agency
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy mb-3">
                    Helping Businesses Build &amp; Scale Their Digital Presence.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted">
                    From monthly social media management and high-retention Reels to distinctive
                    brand identities, Meta &amp; Google advertising, and SEO-ready websites—we give
                    growing businesses in Nepal and abroad one cohesive growth partner instead of
                    scattered freelancers.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Social Media',
                    'Content & Reels',
                    'Branding',
                    'Digital Marketing',
                    'Lead Generation',
                    'Web & AI',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-navy/85 border border-hairline"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="alpine-card p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-summit-gold/20 text-navy text-xs font-semibold px-3 py-1 mb-4">
                    Model 02 · Owned Digital Ventures
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy mb-3">
                    Incubating Independent Nepali Digital Platforms.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-muted mb-5">
                    Separate from client services, we design and build our own consumer brands and
                    platforms under <strong className="font-semibold text-navy">Our Ventures</strong>
                    —spanning media, culinary discovery, cultural heritage mapping, EV automotive
                    research, and apparel.
                  </p>
                </div>
                <div>
                  <Link
                    to="/ventures"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-vayu-teal hover:text-navy transition-colors"
                  >
                    Explore All 5 Owned Ventures
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* S3: SERVICES OVERVIEW — Friendly 70/30 Interactive Accordion + Visual Split */}
      <section id="services-overview" className="bg-canvas py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Camp II · 02"
              eyebrow="Capabilities & Services"
              title="Creative Momentum First. Intelligent Technology Underneath."
              description="Explore our ten core services—click any capability to inspect deliverables, process, and request a tailored scope."
              action={
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-vayu-teal hover:text-vayu-teal transition-colors"
                >
                  Open Services Hub
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          {/* Primary Tier (01–05) with Visual Showcase Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy">
                  Primary Creative, Content &amp; Growth Services (01–05)
                </h3>
                <span className="rounded-full bg-vayu-teal/12 px-3 py-1 text-xs font-semibold text-vayu-teal">
                  70–80% Focus
                </span>
              </div>
              <ServiceIndex
                services={PRIMARY_SERVICES}
                defaultOpenSlug="social-media-management"
              />
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div className="alpine-card overflow-hidden">
                <div className="aspect-[4/3] bg-navy overflow-hidden">
                  <img
                    src="/images/creative-content.svg"
                    alt="Short-form video, Reels production, and creative studio direction at VAYU"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-vayu-teal mb-1.5">
                    Creative-First Studio
                  </p>
                  <h4 className="font-display text-lg font-bold text-navy mb-2">
                    Content &amp; Marketing Built to Hold Real Attention.
                  </h4>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    From Reels scripting and visual art direction to targeted Meta &amp; Google
                    campaigns, every creative asset works toward measurable inquiries.
                  </p>
                  <Link
                    to="/get-a-quote"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-vayu-teal"
                  >
                    Build a Creative Retainer
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Tier (06–10): Tech & AI Capabilities */}
          <div className="pt-12 hairline-t grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div className="alpine-card overflow-hidden">
                <div className="aspect-[4/3] bg-canvas-alt overflow-hidden">
                  <img
                    src="/images/digital-growth.svg"
                    alt="Modern website architecture, AI workflow automation, and elevation analytics"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-digital-blue mb-1.5">
                    Technology &amp; AI Differentiators
                  </p>
                  <h4 className="font-display text-lg font-bold text-navy mb-2">
                    Clean Engineering When Your Growth Calls for It.
                  </h4>
                  <p className="text-sm text-muted leading-relaxed">
                    Fast SEO-first websites, focused portals, practical AI workflow automation, and
                    dashboards that turn audience demand into smooth operations.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy">
                  Technology, Web &amp; AI Capabilities (06–10)
                </h3>
                <span className="rounded-full bg-digital-blue/12 px-3 py-1 text-xs font-semibold text-digital-blue">
                  20–30% Tech Edge
                </span>
              </div>
              <ServiceIndex services={TECHNOLOGY_SERVICES} compact />
            </div>
          </div>
        </div>
      </section>

      {/* S4: OUR VENTURES — Visual Interactive Showcase with Bespoke Artwork */}
      <section
        id="section-ventures"
        className="surface-navy text-canvas py-20 sm:py-28 hairline-dark-b"
      >
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Camp III · 03"
              eyebrow="Independent Ecosystem"
              title="Our Ventures: Owned Nepali Digital Brands Built In-House."
              description="Strictly separate from client services, VAYU Ventures incubates five independent digital platforms celebrating Nepal's media, cuisine, heritage, EV mobility, and apparel."
              dark
              action={
                <Link
                  to="/ventures"
                  className="inline-flex items-center gap-2 rounded-full border border-canvas/25 bg-canvas/10 px-5 py-2.5 text-sm font-semibold text-lime hover:border-lime transition-colors"
                >
                  Explore All 5 Ventures
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Friendly Interactive Venture Selector Tabs */}
            <div className="lg:col-span-4 space-y-2.5">
              {VENTURES.map((venture, idx) => {
                const isActive = idx === activeVentureIdx;
                return (
                  <button
                    key={venture.id}
                    type="button"
                    id={`home-venture-tab-${venture.id}`}
                    onClick={() => setActiveVentureIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-canvas text-navy border-canvas shadow-xl'
                        : 'bg-navy-elevated/70 text-canvas border-canvas/12 hover:border-lime/45 hover:bg-navy-elevated'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-semibold ${
                          isActive ? 'bg-vayu-teal text-canvas' : 'bg-canvas/10 text-lime'
                        }`}
                      >
                        {venture.index}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-base sm:text-lg font-bold truncate">
                            {venture.name}
                          </span>
                          {venture.workingNameNote && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isActive
                                  ? 'bg-canvas-alt text-muted'
                                  : 'bg-canvas/10 text-canvas/65'
                              }`}
                            >
                              {venture.workingNameNote}
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-xs mt-0.5 truncate ${
                            isActive ? 'text-muted' : 'text-canvas/60'
                          }`}
                        >
                          {venture.category}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Venture Visual Spotlight Card */}
            <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-navy-elevated border border-canvas/15 grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[240px] bg-navy overflow-hidden">
                <img
                  src={activeVenture.image}
                  alt={activeVenture.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-navy/85 backdrop-blur-md border border-canvas/20 px-3 py-1 text-xs font-semibold text-lime">
                    {activeVenture.status}
                  </span>
                </div>
              </div>

              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <VentureMark markKey={activeVenture.markKey} className="h-11 w-11 text-canvas" />
                    <div>
                      <span className="text-xs font-semibold text-summit-gold">
                        Venture {activeVenture.index} of 05 · {activeVenture.category}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-canvas">
                        {activeVenture.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg font-medium text-canvas/95 leading-snug mb-3">
                    {activeVenture.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-canvas/72 mb-6">
                    {activeVenture.purpose}
                  </p>

                  <ul className="space-y-2.5">
                    {activeVenture.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-canvas/85">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/20 text-lime">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 hairline-dark-t flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-canvas/55">Owned by VAYU Technology Labs</span>
                  <Link
                    to={`/ventures#${activeVenture.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:text-summit-gold transition-colors"
                  >
                    View Venture Profile
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S5: FEATURED WORK — Visual Cards with Honest Venture & Concept Labels */}
      <section className="surface-paper py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Camp IV · 04"
              eyebrow="Work & Capability Showcases"
              title="Structured Strategy, Visualized Honestly."
              description="Zero fabricated client logos or invented scores. Explore transparent capability showcases and internal venture builds demonstrating how we think and deliver."
              action={
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-vayu-teal hover:text-vayu-teal transition-colors"
                >
                  All 6 Showcases
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {featuredWork.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="flex">
                <article className="alpine-card overflow-hidden flex flex-col w-full">
                  <div className="aspect-[16/10] bg-navy overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-navy/90 text-lime text-[11px] font-semibold px-3 py-1">
                        {item.label}
                      </span>
                      <span className="rounded-full bg-white/90 text-navy text-[11px] font-semibold px-3 py-1">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-vayu-teal mb-1.5">{item.sector}</p>
                      <h3 className="font-display text-xl font-bold text-navy leading-snug mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted mb-5">{item.strategy}</p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {item.deliverables.slice(0, 3).map((deliv) => (
                          <span
                            key={deliv}
                            className="rounded-lg bg-canvas px-2.5 py-1 text-xs text-navy/85 border border-hairline"
                          >
                            {deliv}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/services/${item.relatedServiceSlug}`}
                      className="pt-4 hairline-t inline-flex items-center justify-between text-sm font-semibold text-navy hover:text-vayu-teal transition-colors"
                    >
                      Inspect Capability
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S6: WHY VAYU? — 6 Warm Alpine Cards */}
      <section className="bg-canvas py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="South Col · 05"
              eyebrow="Why VAYU Technology Labs"
              title="Six Disciplines That Keep Your Brand Moving Upward."
              description="Warm human creativity, disciplined marketing execution, and dependable modern engineering—working together without agency bloat."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_VAYU_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.04} className="flex">
                <div className="alpine-card p-7 sm:p-8 w-full flex flex-col justify-between">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-vayu-teal/12 font-mono text-xs font-semibold text-vayu-teal mb-5">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S7: OUR PROCESS — Interactive Mt. Everest 5-Camp Summit Ridge */}
      <section
        id="section-process"
        className="surface-navy text-canvas py-20 sm:py-28 hairline-dark-b"
      >
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Summit Ascent · 06"
              eyebrow="How We Work"
              title="Five Clear Camps From Discovery to Compounding Growth."
              description="Every client engagement follows a structured alpine sprint cadence—so strategy, creative output, and measurable optimization always move in sync."
              dark
            />
          </Reveal>

          <EverestProcessRidge />
        </div>
      </section>

      {/* S8: INSIGHTS PREVIEW — Visual Editorial Journal Cards */}
      <section id="section-insights" className="surface-paper py-20 sm:py-28 hairline-b">
        <div className="vayu-container">
          <Reveal>
            <SectionHeader
              index="Summit View · 07"
              eyebrow="VAYU Insights"
              title="Practical Essays on Digital Growth, Reels & AI in Nepal."
              description="Clear, jargon-free thinking from our strategy, creative, and engineering teams—written for founders and business leaders across Nepal."
              action={
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-vayu-teal hover:text-vayu-teal transition-colors"
                >
                  Read All Insights
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              }
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {INSIGHTS.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.05} className="flex">
                <article className="alpine-card overflow-hidden flex flex-col w-full group">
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
                      <h3 className="font-display text-xl font-bold text-navy leading-snug mb-3 group-hover:text-vayu-teal transition-colors">
                        <Link to={`/insights/${article.slug}`} className="block">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-muted mb-6">{article.excerpt}</p>
                    </div>

                    <div className="pt-4 hairline-t flex items-center justify-between">
                      <span className="text-xs font-medium text-muted">{article.authorLabel}</span>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-navy group-hover:text-vayu-teal"
                      >
                        Read Article
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* S9: FINAL CTA — Panoramic Everest Above-the-Clouds Banner */}
      <section className="bg-canvas py-16 sm:py-24">
        <div className="vayu-container">
          <div className="relative overflow-hidden rounded-3xl bg-navy text-canvas p-9 sm:p-14 lg:p-20 shadow-2xl">
            <img
              src="/images/everest-summit-cta.svg"
              alt="Panoramic twilight view above the clouds facing the Mount Everest summit ridge"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0E1A24]/70 to-[#0E1A24]/45"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-canvas/12 backdrop-blur-md border border-canvas/20 px-4 py-1.5 text-xs font-semibold text-lime mb-5">
                  <Mountain className="h-3.5 w-3.5 text-summit-gold" />
                  8,848.86m · Ready for Your Next Climb?
                </span>
                <h2 className="display-page text-canvas">
                  Ready to Build Your Digital Presence?
                </h2>
                <p className="mt-5 text-base sm:text-lg text-canvas/82 max-w-2xl leading-relaxed">
                  Whether you need consistent social media management, compelling Reels, a cohesive
                  brand identity, targeted digital marketing, or an SEO-ready website and AI
                  workflow—let&apos;s plan your strongest ascent together.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
                <MagneticButton
                  id="home-final-cta-start-project"
                  to="/get-a-quote"
                  variant="lime"
                  className="px-8 py-4 text-[15px] font-bold shadow-lg shadow-lime/15"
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
