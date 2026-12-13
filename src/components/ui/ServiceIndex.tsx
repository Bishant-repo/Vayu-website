import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../../types';

interface ServiceIndexProps {
  services: ServiceItem[];
  defaultOpenSlug?: string;
  compact?: boolean;
}

export function ServiceIndex({
  services,
  defaultOpenSlug,
  compact = false,
}: ServiceIndexProps) {
  const [openSlug, setOpenSlug] = useState<string | null>(defaultOpenSlug ?? null);

  const toggle = (slug: string) => {
    setOpenSlug((current) => (current === slug ? null : slug));
  };

  return (
    <div className="hairline-t">
      {services.map((service) => {
        const isOpen = openSlug === service.slug;
        const isPrimary = service.tier === 'primary';

        return (
          <div
            key={service.slug}
            className={`hairline-b transition-colors duration-200 ${
              isOpen ? 'bg-canvas-alt/70' : 'hover:bg-canvas-alt/40'
            }`}
          >
            <div className="flex flex-col">
              <button
                type="button"
                id={`service-row-${service.slug}`}
                aria-expanded={isOpen}
                aria-controls={`service-panel-${service.slug}`}
                onClick={() => toggle(service.slug)}
                className={`group w-full text-left flex items-center justify-between gap-4 sm:gap-8 px-2 sm:px-4 cursor-pointer transition-colors ${
                  compact ? 'py-5 sm:py-6' : isPrimary ? 'py-7 sm:py-9' : 'py-5 sm:py-6'
                }`}
              >
                <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                  <span
                    className={`font-mono text-xs sm:text-sm shrink-0 transition-colors ${
                      isOpen
                        ? 'text-navy font-medium'
                        : isPrimary
                          ? 'text-vayu-teal'
                          : 'text-digital-blue'
                    }`}
                  >
                    {service.index}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3
                        className={`font-display font-semibold tracking-[-0.025em] text-navy transition-transform duration-200 group-hover:translate-x-1 ${
                          isPrimary && !compact
                            ? 'text-xl sm:text-3xl lg:text-[2.15rem]'
                            : 'text-lg sm:text-2xl'
                        }`}
                      >
                        {service.title}
                      </h3>
                      {isOpen && (
                        <span className="hidden md:inline-block bg-lime text-navy font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5">
                          {service.tier === 'primary' ? 'Core Growth' : 'Tech Differentiator'}
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-[15px] text-muted mt-1.5 max-w-2xl line-clamp-2">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                  <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-muted group-hover:text-navy transition-colors">
                    {isOpen ? 'Close' : 'Inspect'}
                  </span>
                  <span
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border transition-colors duration-200 ${
                      isOpen
                        ? 'bg-navy text-lime border-navy'
                        : 'border-navy/25 text-navy group-hover:bg-lime group-hover:border-lime'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`service-panel-${service.slug}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-2 sm:px-4 pb-8 pt-2 sm:pl-[4.75rem]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 hairline-t">
                        <div className="lg:col-span-5">
                          <p className="text-[15px] sm:text-base leading-relaxed text-navy/85">
                            {service.summary}
                          </p>
                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <Link
                              to={`/services/${service.slug}`}
                              className="inline-flex items-center gap-2 bg-navy text-canvas px-5 py-2.5 text-sm font-medium hover:bg-lime hover:text-navy transition-colors"
                            >
                              Explore {service.shortTitle}
                              <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <Link
                              to={`/get-a-quote?service=${service.slug}`}
                              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-navy border-b border-navy/40 pb-0.5 hover:border-navy"
                            >
                              Request Scope
                            </Link>
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-3">
                            Key Deliverables
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.deliverables.map((item) => (
                              <span
                                key={item}
                                className="inline-block border border-hairline bg-canvas px-3 py-1.5 text-xs sm:text-[13px] text-navy/90"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
