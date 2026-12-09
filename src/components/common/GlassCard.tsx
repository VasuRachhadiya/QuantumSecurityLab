import React from 'react';
import { cn } from '@/utils/cn';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: 'none' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  cornerMarks?: boolean;
  techLabel?: string;
}

const ACCENT_CLASSES: Record<NonNullable<GlassCardProps['accent']>, string> = {
  none: '',
  cyan: 'border-[var(--qsl-cyan)]/35 shadow-[inset_0_1px_0_rgba(0,217,255,0.12),0_16px_40px_-20px_var(--qsl-cyan-soft)]',
  violet:
    'border-[var(--qsl-violet)]/38 shadow-[inset_0_1px_0_rgba(139,92,246,0.14),0_16px_40px_-20px_var(--qsl-violet-soft)]',
  emerald: 'border-[var(--qsl-emerald)]/38',
  amber: 'border-[var(--qsl-amber)]/38',
  rose: 'border-[var(--qsl-rose)]/38',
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
  cornerMarks = false,
  techLabel,
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'qsl-glass relative rounded-2xl transition-all duration-200',
        ACCENT_CLASSES[accent],
        PADDING_CLASSES[padding],
        className
      )}
      {...rest}
    >
      {cornerMarks && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[var(--qsl-cyan)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[var(--qsl-cyan)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[var(--qsl-violet)]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[var(--qsl-violet)]/55"
          />
        </>
      )}

      {techLabel && (
        <div className="mb-3 flex items-center justify-between border-b border-[var(--qsl-border-subtle)] pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--qsl-text-muted)]">
          <span>{techLabel}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--qsl-cyan)]" aria-hidden="true" />
        </div>
      )}

      {children}
    </div>
  );
}
