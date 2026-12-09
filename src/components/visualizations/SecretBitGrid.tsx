interface SecretBitGridProps {
  bytes: Uint8Array | null;
  label: string;
  accent?: 'cyan' | 'violet' | 'emerald' | 'rose';
}

const COLOR_MAP = {
  cyan: '#00D9FF',
  violet: '#8B5CF6',
  emerald: '#10B981',
  rose: '#F43F5E',
};

/**
 * Renders a deterministic 16x16 visual bit-grid fingerprint of a 32-byte shared secret
 * strictly in memory for quick visual comparison (matching vs tampered secrets).
 */
export function SecretBitGrid({ bytes, label, accent = 'cyan' }: SecretBitGridProps) {
  if (!bytes || bytes.length === 0) {
    return (
      <div className="flex h-28 items-center justify-center rounded-xl border border-dashed border-[var(--qsl-border)] bg-[var(--qsl-bg-code)]/50 p-3 font-mono text-[11px] text-[var(--qsl-text-muted)]">
        {label}: awaiting 256-bit secret
      </div>
    );
  }

  const cells: number[] = [];
  for (let i = 0; i < Math.min(bytes.length, 32); i += 1) {
    const b = bytes[i] ?? 0;
    for (let bit = 7; bit >= 0; bit -= 1) {
      cells.push((b >> bit) & 1);
    }
  }

  const fillColor = COLOR_MAP[accent];

  return (
    <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] p-3 space-y-2">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--qsl-text-muted)]">
        <span>{label}</span>
        <span>256-Bit Visual Matrix</span>
      </div>
      <div className="flex items-center gap-3">
        <svg
          viewBox="0 0 64 64"
          className="h-16 w-16 shrink-0 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-1"
          role="img"
          aria-label={`256-bit visual matrix for ${label}`}
        >
          {cells.map((bit, idx) => {
            const col = idx % 16;
            const row = Math.floor(idx / 16);
            return (
              <rect
                key={idx}
                x={col * 4}
                y={row * 4}
                width="3.2"
                height="3.2"
                rx="0.6"
                fill={bit === 1 ? fillColor : '#94A3B8'}
                fillOpacity={bit === 1 ? 0.92 : 0.14}
              />
            );
          })}
        </svg>
        <p className="text-[11px] leading-relaxed text-[var(--qsl-text-muted)]">
          Each square represents 1 bit of the 32-byte secret. Identical matrices verify exact
          decapsulation; a single bit flip scrambles the pattern via implicit rejection.
        </p>
      </div>
    </div>
  );
}
