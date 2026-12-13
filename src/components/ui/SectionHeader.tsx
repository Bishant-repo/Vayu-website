import type { ReactNode } from 'react';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  action?: ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  dark = false,
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={`pb-8 sm:pb-10 mb-10 sm:mb-14 ${
        dark ? 'hairline-dark-b' : 'hairline-b'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
          <span className={dark ? 'text-lime' : 'text-vayu-teal font-medium'}>{index}</span>
          <span
            aria-hidden="true"
            className={`h-px w-8 ${dark ? 'bg-canvas/25' : 'bg-navy/25'}`}
          />
          <span className={dark ? 'text-canvas/70' : 'text-muted'}>{eyebrow}</span>
        </div>
        {action && <div>{action}</div>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <h2 className={`display-section ${dark ? 'text-canvas' : 'text-navy'}`}>{title}</h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p
              className={`text-base sm:text-[17px] leading-relaxed ${
                dark ? 'text-canvas/72' : 'text-muted'
              }`}
            >
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
