import type { VentureItem } from '../../types';

interface VentureMarkProps {
  markKey: VentureItem['markKey'];
  className?: string;
}

export function VentureMark({ markKey, className = 'w-12 h-12' }: VentureMarkProps) {
  switch (markKey) {
    case 'media':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="44" height="44" stroke="currentColor" strokeWidth="1.25" />
          <path d="M16 15L35 24L16 33V15Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="11" cy="11" r="2.2" fill="#D9F36A" />
        </svg>
      );
    case 'plate':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="24" cy="24" r="11.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 3" />
          <path d="M13 24H35" stroke="#D9F36A" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'heritage':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 38H40" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 31H36L32 24H16L12 31Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M17 24L24 11L31 24" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="24" cy="9" r="2.2" fill="#D9F36A" />
          <path d="M18 38V31M30 38V31" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'sawari':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="9" width="42" height="30" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9 28H39" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="15" cy="28" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="33" cy="28" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M22 15L19 22H25L22 27" stroke="#D9F36A" strokeWidth="1.6" />
        </svg>
      );
    case 'clothing':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M15 10L24 15L33 10L41 18L36 24L33 21V38H15V21L12 24L7 18L15 10Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="miter"
          />
          <line x1="20" y1="26" x2="28" y2="26" stroke="#D9F36A" strokeWidth="1.75" />
        </svg>
      );
  }
}
