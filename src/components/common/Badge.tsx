import React from 'react';
import { cn } from '@/utils/cn';

export type BadgeTone = 'neutral' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';

interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-[var(--qsl-bg-elevated)] text-[var(--qsl-text-secondary)] border-[var(--qsl-border)]',
  cyan: 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border-[var(--qsl-cyan)]/35',
  violet: 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)] border-[var(--qsl-violet)]/35',
  emerald: 'bg-[var(--qsl-emerald)]/12 text-[var(--qsl-emerald)] border-[var(--qsl-emerald)]/35',
  amber: 'bg-[var(--qsl-amber)]/12 text-[var(--qsl-amber)] border-[var(--qsl-amber)]/35',
  rose: 'bg-[var(--qsl-rose)]/12 text-[var(--qsl-rose)] border-[var(--qsl-rose)]/35',
};

export function Badge({ tone = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
