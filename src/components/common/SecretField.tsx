import { useState } from 'react';
import { Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { CopyButton } from '@/components/common/CopyButton';
import { cn } from '@/utils/cn';

interface SecretFieldProps {
  label: string;
  value: string;
  warningText?: string;
  byteCount?: number;
  copyLabel?: string;
  defaultRevealed?: boolean;
  multiline?: boolean;
}

export function SecretField({
  label,
  value,
  warningText = 'Sensitive cryptographic secret kept in memory only — never stored or transmitted.',
  byteCount,
  copyLabel = 'Copy Secret',
  defaultRevealed = false,
  multiline = false,
}: SecretFieldProps) {
  const [revealed, setRevealed] = useState(defaultRevealed);

  const maskedPreview =
    value.length > 0
      ? `${'•'.repeat(Math.min(48, Math.max(16, Math.floor(value.length / 2))))}${
          value.length > 48 ? ` (${value.length} chars masked)` : ''
        }`
      : '';

  return (
    <div className="space-y-2 rounded-xl border border-[var(--qsl-amber)]/30 bg-[var(--qsl-bg-code)] p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--qsl-text-secondary)]">
            {label}
          </span>
          {typeof byteCount === 'number' && (
            <span className="rounded bg-[var(--qsl-bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--qsl-text-muted)]">
              {byteCount} B
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--qsl-text-secondary)] hover:border-[var(--qsl-border-hover)] hover:text-[var(--qsl-text-primary)] cursor-pointer"
          >
            {revealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hide</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reveal</span>
              </>
            )}
          </button>
          <CopyButton value={value} label={copyLabel} disabled={!value} />
        </div>
      </div>

      <p className="flex items-start gap-1.5 text-xs text-[var(--qsl-amber)]">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{warningText}</span>
      </p>

      <div
        className={cn(
          'rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)]/80 px-3 py-2 font-mono text-xs text-[var(--qsl-text-primary)] break-all',
          multiline && revealed ? 'max-h-40 overflow-y-auto whitespace-pre-wrap' : 'overflow-x-auto'
        )}
      >
        {value ? (revealed ? value : maskedPreview) : 'Not generated yet.'}
      </div>
    </div>
  );
}
