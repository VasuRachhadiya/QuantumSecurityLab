import { useId, useState } from 'react';
import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

interface TooltipProps {
  text: string;
  label?: string;
  className?: string;
}

export function Tooltip({ text, label = 'More information', className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className={cn('relative inline-flex items-center', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--qsl-text-muted)] transition-colors hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-cyan)] cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="qsl-glass absolute bottom-full left-1/2 z-40 mb-2 w-64 -translate-x-1/2 rounded-xl p-2.5 text-xs leading-relaxed text-[var(--qsl-text-primary)] shadow-xl"
        >
          {text}
        </span>
      )}
    </span>
  );
}
