import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Mountain } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MagneticButton } from './MagneticButton';
import { WindCanvas } from './WindCanvas';

interface AltitudeCamp {
  id: string;
  campLabel: string;
  altitude: string;
  title: string;
  tierNote: string;
  summary: string;
  servicePath: string;
  serviceLabel: string;
}

const EVEREST_CAMPS: AltitudeCamp[] = [
  {
    id: 'base-camp',
    campLabel: 'Base Camp',
    altitude: '5,364m',
    title: 'Brand Identity & Social Presence',
    tierNote: 'Primary Creative Engine',
    summary:
      'Build unmistakable visual identity, consistent social media voice, and loyal audience communities across Nepal and global markets.',
    servicePath: '/services/social-media-management',
    serviceLabel: 'Explore Social Media',
  },
  {
    id: 'camp-2',
    campLabel: 'Camp II',
    altitude: '6,400m',
    title: 'Short-Form Video & Storytelling',
    tierNote: 'Primary Creative Engine',
    summary:
      'Command attention in the first two seconds with platform-native Instagram Reels, TikTok storytelling, and clean editorial design.',
    servicePath: '/services/content-creation',
    serviceLabel: 'Explore Content Creation',
  },
  {
    id: 'camp-4',
    campLabel: 'Camp IV',
    altitude: '7,950m',
    title: 'Digital Marketing & Lead Funnels',
    tierNote: 'Primary Growth Engine',
    summary:
      'Pair high-performing creative hooks with disciplined Meta & Google Ads and conversion-focused lead workflows.',
    servicePath: '/services/digital-marketing',
    serviceLabel: 'Explore Digital Marketing',
  },
  {
    id: 'summit',
    campLabel: 'Summit',
    altitude: '8,848m',
    title: 'Web Architecture, Software & AI',
    tierNote: 'Technology Differentiator',
    summary:
      'Multiply your creative momentum with fast SEO-architected websites, practical AI workflow automation, and trustworthy analytics.',
    servicePath: '/services/website-development',
    serviceLabel: 'Explore Tech & AI',
  },
];

export function EverestHero() {
  const [activeCampIdx, setActiveCampIdx] = useState<number>(0);
  const activeCamp = EVEREST_CAMPS[activeCampIdx];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(-normX * 18);
    mouseY.set(-normY * 12);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="section-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-navy text-canvas min-h-[86vh] flex flex-col justify-between"
    >
      {/* Interactive Parallax Mt. Everest Dawn Backdrop */}
      <motion.div
        style={{ x: smoothX, y: smoothY, scale: 1.04 }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/everest-hero-sunrise.svg"
          alt="Mount Everest (Sagarmatha) at golden sunrise with sweeping alpine wind currents"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Soft Readability Gradient Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1622]/90 via-[#0E1A24]/65 to-[#0E1A24]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1A24] via-transparent to-[#0B1622]/45"
      />

      {/* Interactive 60fps Alpine Wind Streamline Canvas */}
      <WindCanvas />

      <div className="relative z-10 vayu-container pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 flex-1 flex flex-col justify-between">
        {/* Top Alpine Location & Elevation Coordinate Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 sm:mb-12 border-b border-canvas/15">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-canvas/85">
            <Mountain className="h-4 w-4 text-summit-gold" />
            <span>VAYU Technology Labs · Kathmandu, Nepal</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-canvas/10 backdrop-blur-md border border-canvas/15 px-3.5 py-1 font-mono text-[11px] text-lime">
            <Compass className="h-3.5 w-3.5 text-summit-gold" />
            <span>27.9881° N · 8,848.86m · Intelligence in Motion</span>
          </div>
        </div>

        {/* Hero Headline + Subcopy + Friendly Tactile CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end my-auto">
          <div className="lg:col-span-8">
            <h1 className="display-hero text-canvas max-w-[16ch]">
              Your Brand Deserves a Stronger Digital Presence.
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-[19px] leading-relaxed text-canvas/85 max-w-2xl">
              We help businesses in Nepal and beyond climb to new heights—combining creative
              strategy, scroll-stopping content, and intelligent technology built for lasting growth.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                id="hero-cta-work-together"
                to="/contact"
                variant="lime"
                className="px-7 py-4 text-[15px] font-semibold shadow-lg shadow-lime/15"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                id="hero-cta-explore-services"
                to="/services"
                variant="outline-light"
                className="px-7 py-4 text-[15px] bg-navy/45 backdrop-blur-md"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Floating Interactive Summit Preview Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#0E1A24]/80 backdrop-blur-md border border-canvas/18 p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-vayu-teal/25 border border-vayu-teal/45 px-3 py-1 text-xs font-medium text-lime">
                  {activeCamp.campLabel} · {activeCamp.altitude}
                </span>
                <span className="text-xs text-canvas/60">{activeCamp.tierNote}</span>
              </div>

              <h2 className="font-display text-xl font-bold text-canvas mb-2">
                {activeCamp.title}
              </h2>
              <p className="text-sm leading-relaxed text-canvas/78 mb-5">
                {activeCamp.summary}
              </p>

              <Link
                to={activeCamp.servicePath}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:text-summit-gold transition-colors"
              >
                {activeCamp.serviceLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Interactive Everest Camp Selector Bar */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-canvas/15">
          <div className="flex items-center justify-between gap-4 mb-3">
            <p className="text-xs font-medium text-canvas/70">
              Interactive Everest Ascent — Select an altitude camp to see how VAYU scales your brand:
            </p>
            <span className="hidden sm:inline font-mono text-[11px] text-summit-gold">
              70–80% Creative &amp; Growth · 20–30% Tech &amp; AI
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Everest brand elevation camps"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {EVEREST_CAMPS.map((camp, idx) => {
              const isActive = idx === activeCampIdx;
              return (
                <button
                  key={camp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`hero-camp-${camp.id}`}
                  onClick={() => setActiveCampIdx(idx)}
                  className={`text-left rounded-xl px-4 py-3 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-canvas text-navy border-canvas shadow-lg'
                      : 'bg-navy/60 backdrop-blur-sm text-canvas/85 border-canvas/18 hover:border-lime/60 hover:bg-navy/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-vayu-teal' : 'text-summit-gold'
                      }`}
                    >
                      {camp.campLabel}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isActive ? 'text-muted' : 'text-canvas/55'
                      }`}
                    >
                      {camp.altitude}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] font-semibold truncate">{camp.title}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
