import { CopyButton } from '@/components/common/CopyButton';
import { cn } from '@/utils/cn';

interface CodeBlockProps {
  label: string;
  value: string;
  meta?: string;
  emptyText?: string;
  maxHeightClass?: string;
  className?: string;
}

export function CodeBlock({
  label,
  value,
  meta,
  emptyText = 'Output will appear here.',
  maxHeightClass = 'max-h-36',
  className,
}: CodeBlockProps) {
  return (
    <div className={cn('qsl-code-surface rounded-xl p-3 space-y-2', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--qsl-text-secondary)]">
            {label}
          </span>
          {meta && (
            <span className="rounded bg-[var(--qsl-bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--qsl-text-muted)]">
              {meta}
            </span>
          )}
        </div>
        {value && <CopyButton value={value} label="Copy" />}
      </div>
      <pre
        className={cn(
          'overflow-auto whitespace-pre-wrap break-all font-mono text-xs leading-relaxed text-[var(--qsl-text-primary)]',
          maxHeightClass,
          !value && 'text-[var(--qsl-text-muted)] italic'
        )}
      >
        {value || emptyText}
      </pre>
    </div>
  );
}
