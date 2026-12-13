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
    <div className="space-y-3">
      {services.map((service) => {
        const isOpen = openSlug === service.slug;
        const isPrimary = service.tier === 'primary';

        return (
          <div
            key={service.slug}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? 'bg-white border-vayu-teal/55 shadow-lg shadow-navy/5'
                : 'bg-white/80 border-hairline hover:border-vayu-teal/40 hover:bg-white'
            }`}
          >
            <button
              type="button"
              id={`service-row-${service.slug}`}
              aria-expanded={isOpen}
              aria-controls={`service-panel-${service.slug}`}
              onClick={() => toggle(service.slug)}
              className={`group w-full text-left flex items-center justify-between gap-4 sm:gap-6 px-5 sm:px-7 cursor-pointer ${
                compact ? 'py-5' : isPrimary ? 'py-6 sm:py-7' : 'py-5'
              }`}
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                <span
                  className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-semibold transition-colors ${
                    isOpen
                      ? 'bg-navy text-lime'
                      : isPrimary
                        ? 'bg-vayu-teal/12 text-vayu-teal'
                        : 'bg-digital-blue/12 text-digital-blue'
                  }`}
                >
                  {service.index}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3
                      className={`font-display font-bold text-navy transition-colors group-hover:text-vayu-teal ${
                        isPrimary && !compact
                          ? 'text-lg sm:text-2xl'
                          : 'text-base sm:text-xl'
                      }`}
                    >
                      {service.title}
                    </h3>
                    {isOpen && (
                      <span className="hidden md:inline-block rounded-full bg-lime text-navy text-xs font-semibold px-2.5 py-0.5">
                        {service.tier === 'primary' ? 'Core Growth' : 'Tech Differentiator'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted mt-1 max-w-2xl line-clamp-2">
                    {service.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden md:inline-block text-xs font-semibold text-muted group-hover:text-navy transition-colors">
                  {isOpen ? 'Hide details' : 'View details'}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? 'bg-navy text-lime border-navy'
                      : 'border-hairline text-navy group-hover:bg-lime group-hover:border-lime'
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
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-7 pb-7 pt-1">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pt-5 hairline-t">
                      <div className="lg:col-span-5">
                        <p className="text-sm sm:text-[15px] leading-relaxed text-navy/85">
                          {service.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <Link
                            to={`/services/${service.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-navy text-canvas px-5 py-2.5 text-sm font-semibold hover:bg-vayu-teal transition-colors"
                          >
                            Explore {service.shortTitle}
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                          <Link
                            to={`/get-a-quote?service=${service.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-navy/25 px-4 py-2.5 text-sm font-medium text-navy hover:border-navy transition-colors"
                          >
                            Request Quote
                          </Link>
                        </div>
                      </div>

                      <div className="lg:col-span-7">
                        <p className="text-xs font-semibold text-vayu-teal mb-3">
                          What&apos;s Included
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="inline-block rounded-lg border border-hairline bg-canvas px-3 py-1.5 text-xs sm:text-[13px] text-navy/90"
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
        );
      })}
    </div>
  );
}
