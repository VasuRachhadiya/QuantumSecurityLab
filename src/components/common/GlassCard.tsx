import React from 'react';
import { cn } from '@/utils/cn';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: 'none' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const ACCENT_CLASSES: Record<NonNullable<GlassCardProps['accent']>, string> = {
  none: '',
  cyan: 'border-[var(--qsl-cyan)]/30 shadow-[0_0_24px_-12px_var(--qsl-cyan-soft)]',
  violet: 'border-[var(--qsl-violet)]/35 shadow-[0_0_24px_-12px_var(--qsl-violet-soft)]',
  emerald: 'border-[var(--qsl-emerald)]/35',
  amber: 'border-[var(--qsl-amber)]/35',
  rose: 'border-[var(--qsl-rose)]/35',
};

const PADDING_CLASSES: Record<NonNullable<GlassCardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
};

export function GlassCard({
  accent = 'none',
  padding = 'md',
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'qsl-glass rounded-2xl transition-colors duration-200',
        ACCENT_CLASSES[accent],
        PADDING_CLASSES[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
