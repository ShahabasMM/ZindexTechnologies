import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ElevatedVariant = 'yellow' | 'cream' | 'mint';
type ElevatedSize = 'sm' | 'md' | 'lg';

interface ElevatedButtonProps {
  children: ReactNode;
  icon?: ReactNode;
  variant?: ElevatedVariant;
  size?: ElevatedSize;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ElevatedVariant, string> = {
  yellow: 'bg-[#FFE047] hover:bg-[#FFE76E] text-[#0B0E14] [--z-btn-glow:rgba(255,224,71,0.24)]',
  cream: 'bg-[#FEF5F5] hover:bg-white text-[#0B0E14] [--z-btn-glow:rgba(254,245,245,0.16)]',
  mint: 'bg-[#80FB7F] hover:bg-[#9DFF9C] text-[#0B0E14] [--z-btn-glow:rgba(128,251,127,0.24)]',
};

const SIZE_CLASSES: Record<ElevatedSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export function ElevatedButton({
  children,
  icon,
  variant = 'mint',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: ElevatedButtonProps) {
  const classes = [
    'z-elevated-btn whitespace-nowrap shrink-0 cursor-pointer',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    disabled ? 'opacity-60 cursor-not-allowed' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
