import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'lime' | 'navy' | 'outline-dark' | 'outline-light';

interface MagneticButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  lime: 'bg-lime text-navy border border-lime hover:bg-lime-hover',
  navy: 'bg-navy text-canvas border border-navy hover:bg-navy-elevated',
  'outline-dark':
    'bg-transparent text-navy border border-navy/35 hover:border-navy hover:bg-navy hover:text-canvas',
  'outline-light':
    'bg-transparent text-canvas border border-canvas/30 hover:border-lime hover:text-lime',
};

export function MagneticButton({
  children,
  to,
  href,
  type = 'button',
  onClick,
  variant = 'lime',
  className = '',
  disabled = false,
  id,
  ariaLabel,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.18);
    rawY.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClasses = `group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-display font-semibold tracking-[-0.01em] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <motion.div
      ref={containerRef}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {to ? (
        <Link id={id} to={to} aria-label={ariaLabel} className={baseClasses}>
          {children}
        </Link>
      ) : href ? (
        <a id={id} href={href} aria-label={ariaLabel} className={baseClasses}>
          {children}
        </a>
      ) : (
        <button
          id={id}
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}
