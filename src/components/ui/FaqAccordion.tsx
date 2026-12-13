import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { FAQItem } from '../../types';

interface FaqAccordionProps {
  faqs: FAQItem[];
  prefix?: string;
}

export function FaqAccordion({ faqs, prefix = 'faq' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${prefix}-panel-${idx}`;

        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'bg-white border-vayu-teal/45 shadow-md shadow-navy/5'
                : 'bg-white/80 border-hairline hover:border-vayu-teal/35'
            }`}
          >
            <button
              type="button"
              id={`${prefix}-trigger-${idx}`}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-5 text-left cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-vayu-teal/12 font-mono text-xs font-semibold text-vayu-teal">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-navy group-hover:text-vayu-teal transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? 'bg-navy text-lime border-navy'
                    : 'border-hairline text-navy group-hover:border-navy'
                }`}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-[4.25rem] pr-6 text-sm sm:text-[15px] leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
