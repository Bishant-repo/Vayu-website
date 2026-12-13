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
    <div className="mb-10 sm:mb-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="inline-flex items-center gap-2.5">
          <span
            className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
              dark
                ? 'bg-canvas/10 text-lime border border-canvas/15'
                : 'bg-vayu-teal/12 text-vayu-teal border border-vayu-teal/20'
            }`}
          >
            {index}
          </span>
          <span
            className={`text-sm font-semibold ${
              dark ? 'text-summit-gold' : 'text-digital-blue'
            }`}
          >
            {eyebrow}
          </span>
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
                dark ? 'text-canvas/75' : 'text-muted'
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
