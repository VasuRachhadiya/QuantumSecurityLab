import React from 'react';
import { Badge, type BadgeTone } from '@/components/common/Badge';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowTone?: BadgeTone;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  actions?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowTone = 'cyan',
  title,
  subtitle,
  align = 'left',
  actions,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className={cn('space-y-2', align === 'center' ? 'max-w-2xl' : 'max-w-3xl')}>
        {eyebrow && <Badge tone={eyebrowTone}>{eyebrow}</Badge>}
        <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
