import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../../data/services';
import { SITE_CONFIG } from '../../data/site';
import { VENTURES } from '../../data/ventures';
import { LogoMark } from './LogoMark';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative surface-navy text-canvas">
      {/* Subtle Himalayan Ridge Silhouette Top Transition */}
      <div className="w-full overflow-hidden leading-none bg-canvas" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14"
        >
          <path
            d="M0 72 L180 34 L340 52 L540 16 L710 46 L920 8 L1130 42 L1310 22 L1440 44 L1440 72 Z"
            fill="#0E1A24"
          />
          <path
            d="M540 16 L600 32 L525 36 Z M920 8 L990 28 L905 32 Z"
            fill="#267B73"
            fillOpacity="0.45"
          />
        </svg>
      </div>

      <div className="vayu-container py-14 lg:py-20">
        {/* Top Row: Official Full Logo Lockup + Company Intro + Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 hairline-dark-b">
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" aria-label="VAYU Technology Labs Home" className="inline-block">
              <LogoMark variant="full-card" />
            </Link>
            <p className="text-sm sm:text-[15px] leading-relaxed text-canvas/75 max-w-md">
              {SITE_CONFIG.brandName} is a creative technology agency and digital ventures studio
              based in Nepal—helping ambitious businesses build their digital presence through
              creative strategy, content, marketing, and intelligent technology.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Quick Links */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canvas/50 mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Services Hub', to: '/services' },
                  { label: 'Our Work', to: '/work' },
                  { label: 'Our Ventures', to: '/ventures' },
                  { label: 'Insights', to: '/insights' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Get a Quote', to: '/get-a-quote' },
                  { label: 'Careers', to: '/careers' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-canvas/80 hover:text-lime transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Owned Ventures */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canvas/50 mb-4">
                Our Ventures
              </p>
              <ul className="space-y-2.5 text-sm">
                {VENTURES.map((venture) => (
                  <li key={venture.id}>
                    <Link
                      to={`/ventures#${venture.id}`}
                      className="text-canvas/80 hover:text-lime transition-colors inline-flex items-baseline gap-1.5"
                    >
                      <span>{venture.name}</span>
                      {venture.workingNameNote && (
                        <span className="font-mono text-[10px] text-canvas/45">*</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-canvas/45 leading-relaxed">
                Independent digital brands &amp; platforms incubated by VAYU Technology Labs.
              </p>
            </div>

            {/* Contact Placeholders */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-canvas/50 mb-4">
                Contact Desk
              </p>
              <div className="space-y-3 text-xs leading-relaxed text-canvas/75">
                <p>{SITE_CONFIG.contactPlaceholders.email}</p>
                <p>{SITE_CONFIG.contactPlaceholders.phone}</p>
                <p>{SITE_CONFIG.contactPlaceholders.address}</p>
                <p className="font-mono text-[11px] text-canvas/50 pt-1">
                  {SITE_CONFIG.contactPlaceholders.hours}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {SITE_CONFIG.socialPlaceholders.map((item) => (
                  <Link
                    key={item.label}
                    to="/contact"
                    title={`${item.label}: ${item.handle}`}
                    className="border border-canvas/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-canvas/75 hover:border-lime hover:text-lime transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Complete 10-Service Directory (SEO Internal Linking) */}
        <div className="py-10 hairline-dark-b grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime mb-4">
              Primary Creative &amp; Growth Services
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm">
              {PRIMARY_SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="text-canvas/85 hover:text-lime transition-colors inline-flex items-center gap-1"
                >
                  {service.title}
                  <ArrowUpRight className="h-3 w-3 opacity-50" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-digital-blue mb-4">
              Technology &amp; AI Capabilities
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
              {TECHNOLOGY_SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="text-canvas/70 hover:text-lime transition-colors"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-canvas/55">
          <p>{`© ${CURRENT_YEAR} ${SITE_CONFIG.brandName}. Built in Nepal. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-canvas transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-canvas transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/careers" className="hover:text-canvas transition-colors">
              Careers
            </Link>
            <Link to="/get-a-quote" className="text-lime hover:underline">
              Get a Quote ↗
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
