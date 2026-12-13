import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PRIMARY_SERVICES, TECHNOLOGY_SERVICES } from '../../data/services';
import { MagneticButton } from '../ui/MagneticButton';
import { LogoMark } from './LogoMark';

export function Header() {
  const location = useLocation();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesOpenPath === location.pathname;
  const mobileOpen = mobileOpenPath === location.pathname;

  const setServicesOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((curr) => {
      const wasOpen = curr === location.pathname;
      const next = typeof value === 'function' ? value(wasOpen) : value;
      return next ? location.pathname : null;
    });
  };

  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((curr) => {
      const wasOpen = curr === location.pathname;
      const next = typeof value === 'function' ? value(wasOpen) : value;
      return next ? location.pathname : null;
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpenPath(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpenPath(null);
        setMobileOpenPath(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-vayu-teal/12 text-vayu-teal font-semibold'
        : 'text-navy/80 hover:text-navy hover:bg-canvas-alt/80'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-canvas/95 backdrop-blur-md hairline-b">
      <div className="vayu-container">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link
            to="/"
            id="header-logo-link"
            aria-label="VAYU Technology Labs Home"
            className="shrink-0"
          >
            <LogoMark variant="header" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1.5">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Services Mega-Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                id="nav-services-dropdown-trigger"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium cursor-pointer transition-colors ${
                  location.pathname.startsWith('/services')
                    ? 'bg-vayu-teal/12 text-vayu-teal font-semibold'
                    : 'text-navy/80 hover:text-navy hover:bg-canvas-alt/80'
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[730px] rounded-2xl overflow-hidden bg-white border border-hairline shadow-[0_24px_60px_-18px_rgba(14,26,36,0.22)]"
                  >
                    <div className="grid grid-cols-12">
                      {/* 70% Primary Creative & Growth */}
                      <div className="col-span-7 p-6 border-r border-hairline">
                        <div className="flex items-center justify-between mb-4 pb-2 hairline-b">
                          <span className="text-xs font-semibold text-vayu-teal">
                            01–05 · Primary Creative &amp; Growth
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {PRIMARY_SERVICES.map((service) => (
                            <li key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                className="group flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-canvas-alt/80 transition-colors"
                              >
                                <span className="flex items-center gap-3">
                                  <span className="font-mono text-[11px] text-vayu-teal">
                                    {service.index}
                                  </span>
                                  <span className="text-sm font-semibold text-navy">
                                    {service.title}
                                  </span>
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 30% Technology & AI Capabilities */}
                      <div className="col-span-5 p-6 bg-canvas/70 flex flex-col justify-between">
                        <div>
                          <div className="mb-4 pb-2 hairline-b">
                            <span className="text-xs font-semibold text-digital-blue">
                              06–10 · Technology &amp; AI
                            </span>
                          </div>
                          <ul className="space-y-1">
                            {TECHNOLOGY_SERVICES.map((service) => (
                              <li key={service.slug}>
                                <Link
                                  to={`/services/${service.slug}`}
                                  className="group flex items-center justify-between rounded-xl px-2.5 py-2 hover:bg-white transition-colors"
                                >
                                  <span className="text-[13px] font-medium text-navy/85 group-hover:text-navy">
                                    {service.title}
                                  </span>
                                  <ArrowUpRight className="h-3 w-3 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Link
                          to="/services"
                          className="mt-5 pt-3 hairline-t flex items-center justify-between text-xs font-semibold text-navy hover:text-vayu-teal transition-colors"
                        >
                          View All 10 Services
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/work" className={navLinkClass}>
              Our Work
            </NavLink>
            <NavLink to="/ventures" className={navLinkClass}>
              Our Ventures
            </NavLink>
            <NavLink to="/insights" className={navLinkClass}>
              Insights
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Magnetic CTA */}
          <div className="hidden lg:block shrink-0">
            <MagneticButton
              id="header-cta-lets-talk"
              to="/contact"
              variant="lime"
              className="px-5 py-2.5 text-[13px] font-semibold"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            id="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex h-10 w-10 items-center justify-center border border-navy/25 text-navy cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-canvas hairline-t"
          >
            <nav aria-label="Mobile navigation" className="vayu-container py-6 space-y-1">
              <Link to="/" className="block py-3 text-base font-medium text-navy hairline-b">
                Home
              </Link>
              <Link to="/about" className="block py-3 text-base font-medium text-navy hairline-b">
                About Us
              </Link>

              <div className="hairline-b">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full py-3 flex items-center justify-between text-base font-medium text-navy cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pb-4 pl-3 space-y-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-vayu-teal mb-2">
                        Primary Creative & Growth
                      </p>
                      <div className="space-y-1.5">
                        {PRIMARY_SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="block py-1 text-sm text-navy/85"
                          >
                            {s.index} · {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-digital-blue mb-2">
                        Technology & AI
                      </p>
                      <div className="space-y-1.5">
                        {TECHNOLOGY_SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="block py-1 text-sm text-navy/80"
                          >
                            {s.index} · {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-navy underline"
                    >
                      View Services Hub
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/work" className="block py-3 text-base font-medium text-navy hairline-b">
                Our Work
              </Link>
              <Link
                to="/ventures"
                className="block py-3 text-base font-medium text-navy hairline-b"
              >
                Our Ventures
              </Link>
              <Link
                to="/insights"
                className="block py-3 text-base font-medium text-navy hairline-b"
              >
                Insights
              </Link>
              <Link
                to="/contact"
                className="block py-3 text-base font-medium text-navy hairline-b"
              >
                Contact
              </Link>

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-lime text-navy py-3.5 text-sm font-semibold"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
