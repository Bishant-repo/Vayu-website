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
    <div className="hairline-t">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${prefix}-panel-${idx}`;

        return (
          <div key={item.question} className="hairline-b">
            <button
              type="button"
              id={`${prefix}-trigger-${idx}`}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs text-vayu-teal shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg sm:text-xl font-medium text-navy group-hover:text-digital-blue transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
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
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-9 sm:pl-11 pr-4 sm:pr-12 text-[15px] sm:text-base leading-relaxed text-muted">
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
