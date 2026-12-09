import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'violet';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--qsl-cyan)] text-[#04101E] font-semibold hover:brightness-110 border border-transparent shadow-sm',
  violet:
    'bg-[var(--qsl-violet)] text-white font-semibold hover:brightness-110 border border-transparent shadow-sm',
  secondary:
    'bg-[var(--qsl-bg-elevated)] text-[var(--qsl-text-primary)] border border-[var(--qsl-border)] hover:border-[var(--qsl-border-hover)]',
  ghost:
    'bg-transparent text-[var(--qsl-text-secondary)] border border-transparent hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]',
  danger:
    'bg-[var(--qsl-rose)]/15 text-[var(--qsl-rose)] border border-[var(--qsl-rose)]/40 hover:bg-[var(--qsl-rose)]/25',
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-5 text-sm sm:text-base rounded-xl gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
}
