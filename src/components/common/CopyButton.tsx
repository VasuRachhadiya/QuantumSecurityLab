import { Check, Copy } from 'lucide-react';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/utils/cn';

interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
  disabled?: boolean;
}

export function CopyButton({ value, label = 'Copy', className, disabled }: CopyButtonProps) {
  const { copied, copyError, copyText } = useCopy();

  return (
    <button
      type="button"
      disabled={disabled || !value}
      onClick={() => void copyText(value)}
      title={copyError ?? (copied ? 'Copied to clipboard' : `Copy ${label}`)}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--qsl-text-secondary)] transition-colors hover:border-[var(--qsl-border-hover)] hover:text-[var(--qsl-text-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer',
        copied && 'border-[var(--qsl-emerald)]/50 text-[var(--qsl-emerald)]',
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
