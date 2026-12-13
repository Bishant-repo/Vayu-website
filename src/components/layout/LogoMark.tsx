interface LogoMarkProps {
  variant?: 'header' | 'full-card';
  className?: string;
}

/**
 * Displays the official VAYU logo with strictly preserved original proportions.
 * Never distorts, stretches, or redesigns the mark.
 */
export function LogoMark({ variant = 'header', className = '' }: LogoMarkProps) {
  if (variant === 'full-card') {
    return (
      <div
        className={`inline-flex flex-col items-center justify-center rounded-2xl bg-[#F8F7F3] border border-canvas/20 px-6 pt-5 pb-4 shadow-md ${className}`}
      >
        <img
          src="/brand/vayu-logo-full.png"
          alt="VAYU Technology Labs official logo — Intelligence in Motion"
          width={606}
          height={689}
          className="h-28 w-auto object-contain select-none"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/brand/vayu-mark.png"
        alt="VAYU Technology Labs official emblem"
        width={594}
        height={467}
        className="h-9 sm:h-10 w-auto object-contain shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] sm:text-[18px] font-bold tracking-[-0.03em] text-navy">
          VAYU
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-vayu-teal mt-1">
          Technology Labs
        </span>
      </span>
    </span>
  );
}
