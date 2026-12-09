import { useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Lock, ShieldCheck, Unlock } from 'lucide-react';
import { cn } from '@/utils/cn';

const STAGES = [
  {
    id: 'inputs',
    title: '1. Inputs & Unique IV',
    description:
      'Plaintext is encoded to UTF-8 bytes alongside a 256-bit secret key and a fresh random 96-bit Initialization Vector (IV).',
  },
  {
    id: 'encrypt',
    title: '2. AES-256-GCM Sealing',
    description:
      'AES counter blocks mask the plaintext into ciphertext while GHASH computes a 128-bit authentication tag over ciphertext and IV.',
  },
  {
    id: 'transmit',
    title: '3. Transport Package',
    description:
      'The IV (public, never reused with the same key), ciphertext, and authentication tag travel to the recipient.',
  },
  {
    id: 'decrypt',
    title: '4. Verify & Decrypt',
    description:
      'The recipient recomputes the GHASH tag first; if even 1 bit changed or the wrong key is supplied, decryption fails before returning data.',
  },
];

export function EncryptionFlowDiagram({ compact = false }: { compact?: boolean }) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((stage, idx) => {
          const active = idx === activeStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={cn(
                'relative rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                active
                  ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)]/70 shadow-sm'
                  : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/80 hover:border-[var(--qsl-border-hover)]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--qsl-text-primary)]">
                  {stage.title}
                </span>
                {idx === 0 && <KeyRound className="h-4 w-4 text-[var(--qsl-cyan)]" aria-hidden="true" />}
                {idx === 1 && <Lock className="h-4 w-4 text-[var(--qsl-violet)]" aria-hidden="true" />}
                {idx === 2 && <ArrowRight className="h-4 w-4 text-[var(--qsl-cyan)]" aria-hidden="true" />}
                {idx === 3 && (
                  <ShieldCheck className="h-4 w-4 text-[var(--qsl-emerald)]" aria-hidden="true" />
                )}
              </div>
              {!compact && (
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--qsl-text-muted)]">
                  {stage.description}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Visual pipeline SVG */}
      <div className="qsl-code-surface overflow-x-auto rounded-xl p-4">
        <div className="flex min-w-[600px] items-center justify-between gap-3 text-xs">
          <div
            className={cn(
              'flex-1 rounded-lg border p-3 transition-colors',
              activeStage === 0
                ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)]/50'
                : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
            )}
          >
            <div className="font-mono text-[11px] text-[var(--qsl-cyan)]">INPUTS</div>
            <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
              Plaintext + 256-bit Key + 96-bit IV
            </div>
          </div>

          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--qsl-text-muted)]" aria-hidden="true" />

          <div
            className={cn(
              'flex-1 rounded-lg border p-3 transition-colors',
              activeStage === 1
                ? 'border-[var(--qsl-violet)] bg-[var(--qsl-violet-soft)]/50'
                : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
            )}
          >
            <div className="font-mono text-[11px] text-[var(--qsl-violet)]">AES-256-GCM</div>
            <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
              CTR Stream + GHASH Tag
            </div>
          </div>

          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--qsl-text-muted)]" aria-hidden="true" />

          <div
            className={cn(
              'flex-1 rounded-lg border p-3 transition-colors',
              activeStage === 2
                ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)]/50'
                : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
            )}
          >
            <div className="font-mono text-[11px] text-[var(--qsl-cyan)]">OUTPUT</div>
            <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
              IV + Ciphertext + 16B Tag
            </div>
          </div>

          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--qsl-text-muted)]" aria-hidden="true" />

          <div
            className={cn(
              'flex-1 rounded-lg border p-3 transition-colors',
              activeStage === 3
                ? 'border-[var(--qsl-emerald)] bg-[var(--qsl-emerald)]/15'
                : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
            )}
          >
            <div className="flex items-center gap-1 font-mono text-[11px] text-[var(--qsl-emerald)]">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>VERIFIED</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 font-semibold text-[var(--qsl-text-primary)]">
              <Unlock className="h-3.5 w-3.5 text-[var(--qsl-emerald)]" aria-hidden="true" />
              <span>Original Plaintext</span>
            </div>
          </div>
        </div>
        {compact && (
          <p className="mt-3 text-xs text-[var(--qsl-text-secondary)]">
            {STAGES[activeStage]?.description}
          </p>
        )}
      </div>
    </div>
  );
}
