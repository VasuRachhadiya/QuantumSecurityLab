import { motion } from 'framer-motion';
import { Eye, Radio, ShieldAlert, UserCheck, User } from 'lucide-react';
import type { BB84PhotonEvent } from '@/types/quantum';
import { cn } from '@/utils/cn';

interface BB84ChannelDiagramProps {
  currentEvent: BB84PhotonEvent | null;
  eveEnabled: boolean;
  isRunning: boolean;
  totalVisibleCount: number;
  totalQubits: number;
}

export function BB84ChannelDiagram({
  currentEvent,
  eveEnabled,
  isRunning,
  totalVisibleCount,
  totalQubits,
}: BB84ChannelDiagramProps) {
  const basisSymbol = (b: 'rectilinear' | 'diagonal' | null) =>
    b === 'rectilinear' ? '+ (Z)' : b === 'diagonal' ? '× (X)' : '—';

  return (
    <div className="qsl-code-surface rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-cyan)]">
          <Radio className="h-4 w-4" aria-hidden="true" />
          <span>Simulated Quantum &amp; Classical BB84 Channels</span>
        </div>
        <span className="font-mono text-xs text-[var(--qsl-text-muted)]">
          Photon Progress: {totalVisibleCount} / {totalQubits}
        </span>
      </div>

      {/* Participants and Animated Optical Channel */}
      <div className="relative grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
        {/* ALICE */}
        <div className="rounded-xl border border-[var(--qsl-cyan)]/40 bg-[var(--qsl-bg-surface)] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]">
                <User className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-bold tracking-wider uppercase text-[var(--qsl-cyan)]">
                  Alice
                </div>
                <div className="text-[11px] text-[var(--qsl-text-muted)]">Sender</div>
              </div>
            </div>
            {currentEvent && (
              <span className="rounded-lg border border-[var(--qsl-cyan)]/40 bg-[var(--qsl-cyan-soft)] px-2.5 py-1 font-mono text-base font-bold text-[var(--qsl-cyan)]">
                {currentEvent.sentPolarization}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
            <div className="rounded-lg bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5">
              <span className="text-[var(--qsl-text-muted)]">Bit: </span>
              <span className="font-semibold text-[var(--qsl-text-primary)]">
                {currentEvent ? currentEvent.aliceBit : '—'}
              </span>
            </div>
            <div className="rounded-lg bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5">
              <span className="text-[var(--qsl-text-muted)]">Basis: </span>
              <span className="font-semibold text-[var(--qsl-text-primary)]">
                {currentEvent ? basisSymbol(currentEvent.aliceBasis) : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* CHANNEL & EVE */}
        <div className="flex flex-col items-center justify-center gap-3 px-2 py-2">
          <div className="relative flex w-full min-w-[200px] items-center justify-center">
            <div className="h-0.5 w-full bg-gradient-to-r from-[var(--qsl-cyan)] via-[var(--qsl-violet)] to-[var(--qsl-emerald)] opacity-50" />

            {currentEvent && (
              <motion.div
                key={`photon-${currentEvent.index}-${currentEvent.sentPolarization}`}
                initial={{ x: -64, opacity: 0.4, scale: 0.9 }}
                animate={{ x: 64, opacity: 1, scale: 1 }}
                transition={{ duration: isRunning ? 0.45 : 0.25, ease: 'easeOut' }}
                className={cn(
                  'absolute flex h-9 w-9 items-center justify-center rounded-full border font-mono text-base font-bold shadow-md',
                  currentEvent.stateDisturbed
                    ? 'border-[var(--qsl-rose)] bg-[var(--qsl-rose)]/20 text-[var(--qsl-rose)]'
                    : 'border-[var(--qsl-cyan)] bg-[var(--qsl-bg-deep)] text-[var(--qsl-cyan)]'
                )}
                title="Simulated polarized photon state"
              >
                {currentEvent.eveResentPolarization ?? currentEvent.sentPolarization}
              </motion.div>
            )}
          </div>

          {eveEnabled ? (
            <motion.div
              initial={{ opacity: 0.8, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'w-full max-w-[230px] rounded-xl border p-2.5 text-center text-xs',
                currentEvent?.stateDisturbed
                  ? 'border-[var(--qsl-rose)]/60 bg-[var(--qsl-rose)]/15'
                  : 'border-[var(--qsl-amber)]/45 bg-[var(--qsl-amber)]/10'
              )}
            >
              <div className="flex items-center justify-center gap-1.5 font-semibold text-[var(--qsl-amber)]">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EVE — Intercepting</span>
              </div>
              {currentEvent && (
                <div className="mt-1 font-mono text-[11px] text-[var(--qsl-text-secondary)]">
                  Basis {basisSymbol(currentEvent.eveBasis)} · Bit {currentEvent.eveMeasuredBit}
                  {currentEvent.stateDisturbed && (
                    <span className="ml-1 inline-flex items-center gap-0.5 text-[var(--qsl-rose)] font-semibold">
                      · Disturbed!
                    </span>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="rounded-full border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-emerald)]/10 px-3 py-1 text-[11px] font-medium text-[var(--qsl-emerald)]">
              Eve Idle — Unobserved Quantum Channel
            </div>
          )}
        </div>

        {/* BOB */}
        <div className="rounded-xl border border-[var(--qsl-emerald)]/40 bg-[var(--qsl-bg-surface)] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--qsl-emerald)]/15 text-[var(--qsl-emerald)]">
                <UserCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-bold tracking-wider uppercase text-[var(--qsl-emerald)]">
                  Bob
                </div>
                <div className="text-[11px] text-[var(--qsl-text-muted)]">Receiver</div>
              </div>
            </div>
            {currentEvent && (
              <span
                className={cn(
                  'rounded-lg border px-2 py-0.5 font-mono text-[11px] font-semibold',
                  currentEvent.bitError
                    ? 'border-[var(--qsl-rose)]/50 bg-[var(--qsl-rose)]/15 text-[var(--qsl-rose)]'
                    : currentEvent.basesMatch
                    ? 'border-[var(--qsl-emerald)]/50 bg-[var(--qsl-emerald)]/15 text-[var(--qsl-emerald)]'
                    : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] text-[var(--qsl-text-muted)]'
                )}
              >
                {currentEvent.bitError
                  ? 'BIT ERROR'
                  : currentEvent.basesMatch
                  ? 'BASIS MATCH'
                  : 'DISCARDED'}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
            <div className="rounded-lg bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5">
              <span className="text-[var(--qsl-text-muted)]">Basis: </span>
              <span className="font-semibold text-[var(--qsl-text-primary)]">
                {currentEvent ? basisSymbol(currentEvent.bobBasis) : '—'}
              </span>
            </div>
            <div className="rounded-lg bg-[var(--qsl-bg-elevated)] px-2.5 py-1.5">
              <span className="text-[var(--qsl-text-muted)]">Bit: </span>
              <span className="font-semibold text-[var(--qsl-text-primary)]">
                {currentEvent ? currentEvent.bobMeasuredBit : '—'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Classical Reconciliation Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-4 py-2.5 text-xs">
        <span className="text-[var(--qsl-text-secondary)]">
          <strong>Public Classical Channel:</strong> Alice and Bob share only their basis choices (
          <code>+</code> or <code>×</code>), never the secret bits directly.
        </span>
        {currentEvent?.bitError && (
          <span className="inline-flex items-center gap-1 font-medium text-[var(--qsl-rose)]">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Error injected by mismatched Eve measurement!</span>
          </span>
        )}
      </div>
    </div>
  );
}
