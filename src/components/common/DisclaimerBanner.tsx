import React from 'react';
import { AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import { cn } from '@/utils/cn';

interface DisclaimerBannerProps {
  tone?: 'info' | 'warning' | 'security';
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function DisclaimerBanner({
  tone = 'info',
  title,
  children,
  className,
}: DisclaimerBannerProps) {
  const styles = {
    info: {
      container: 'border-[var(--qsl-cyan)]/30 bg-[var(--qsl-cyan-soft)]/50',
      icon: <Info className="h-4 w-4 text-[var(--qsl-cyan)] shrink-0 mt-0.5" aria-hidden="true" />,
      titleColor: 'text-[var(--qsl-cyan)]',
    },
    warning: {
      container: 'border-[var(--qsl-amber)]/35 bg-[var(--qsl-amber)]/10',
      icon: (
        <AlertTriangle className="h-4 w-4 text-[var(--qsl-amber)] shrink-0 mt-0.5" aria-hidden="true" />
      ),
      titleColor: 'text-[var(--qsl-amber)]',
    },
    security: {
      container: 'border-[var(--qsl-emerald)]/35 bg-[var(--qsl-emerald)]/10',
      icon: (
        <ShieldCheck className="h-4 w-4 text-[var(--qsl-emerald)] shrink-0 mt-0.5" aria-hidden="true" />
      ),
      titleColor: 'text-[var(--qsl-emerald)]',
    },
  }[tone];

  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed',
        styles.container,
        className
      )}
    >
      {styles.icon}
      <div className="space-y-0.5">
        <p className={cn('text-xs font-semibold uppercase tracking-wider', styles.titleColor)}>
          {title}
        </p>
        <div className="text-xs sm:text-sm text-[var(--qsl-text-secondary)]">{children}</div>
      </div>
    </div>
  );
}
