import { motion } from 'framer-motion';
import { Eye, Radio, ShieldAlert, User, UserCheck } from 'lucide-react';
import type { BB84PhotonEvent } from '@/types/quantum';
import { cn } from '@/utils/cn';

interface BB84ChannelDiagramProps {
  currentEvent: BB84PhotonEvent | null;
  eveEnabled: boolean;
  isRunning: boolean;
  totalVisibleCount: number;
  totalQubits: number;
}

const POLARIZATION_ANGLES: Record<'↑' | '→' | '↗' | '↘', string> = {
  '↑': '0° |0⟩',
  '→': '90° |1⟩',
  '↗': '45° |+⟩',
  '↘': '135° |−⟩',
};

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
    <div className="qsl-code-surface relative overflow-hidden rounded-2xl border border-[var(--qsl-cyan)]/25 p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--qsl-border-subtle)] pb-3">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--qsl-cyan)]">
          <Radio className="h-4 w-4" aria-hidden="true" />
          <span>OPTICAL BENCH // BB84 QUANTUM + CLASSICAL CHANNELS</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-[var(--qsl-text-muted)]">
          {currentEvent && (
            <span className="rounded bg-[var(--qsl-bg-surface)] px-2 py-0.5 text-[var(--qsl-cyan)]">
              State: {POLARIZATION_ANGLES[currentEvent.sentPolarization]}
            </span>
          )}
          <span>
            Photon: {totalVisibleCount}/{totalQubits}
          </span>
        </div>
      </div>

      {/* Participants and Animated Optical Waveguide */}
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
                <div className="font-mono text-[10px] text-[var(--qsl-text-muted)]">
                  PHOTON EMITTER
                </div>
              </div>
            </div>
            {currentEvent && (
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--qsl-cyan)]/45 bg-[var(--qsl-cyan-soft)] font-mono text-lg font-bold text-[var(--qsl-cyan)]">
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

        {/* OPTICAL FIBER WAVEGUIDE + EVE PRISM */}
        <div className="flex flex-col items-center justify-center gap-3 px-2 py-2">
          <div className="relative flex w-full min-w-[230px] items-center justify-center py-4">
            {/* Optical waveguide dual track */}
            <svg
              viewBox="0 0 240 44"
              className="h-11 w-full"
              aria-hidden="true"
            >
              <line
                x1="6"
                y1="22"
                x2="234"
                y2="22"
                stroke="var(--qsl-cyan)"
                strokeOpacity="0.25"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="6"
                y1="22"
                x2="234"
                y2="22"
                stroke="var(--qsl-violet)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle cx="14" cy="22" r="3.5" fill="var(--qsl-cyan)" />
              <circle cx="226" cy="22" r="3.5" fill="var(--qsl-emerald)" />
            </svg>

            {currentEvent && (
              <motion.div
                key={`photon-${currentEvent.index}-${currentEvent.sentPolarization}`}
                initial={{ x: -72, opacity: 0.45, scale: 0.9 }}
                animate={{ x: 72, opacity: 1, scale: 1 }}
                transition={{ duration: isRunning ? 0.45 : 0.25, ease: 'easeOut' }}
                className={cn(
                  'absolute flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-base font-bold shadow-lg',
                  currentEvent.stateDisturbed
                    ? 'border-[var(--qsl-rose)] bg-[var(--qsl-bg-deep)] text-[var(--qsl-rose)]'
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
              initial={{ opacity: 0.85, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'w-full max-w-[245px] rounded-xl border p-2.5 text-center text-xs',
                currentEvent?.stateDisturbed
                  ? 'border-[var(--qsl-rose)]/60 bg-[var(--qsl-rose)]/15'
                  : 'border-[var(--qsl-amber)]/45 bg-[var(--qsl-amber)]/10'
              )}
            >
              <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold text-[var(--qsl-amber)]">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EVE // INTERCEPT-RESEND</span>
              </div>
              {currentEvent && (
                <div className="mt-1 font-mono text-[11px] text-[var(--qsl-text-secondary)]">
                  Basis {basisSymbol(currentEvent.eveBasis)} · Bit {currentEvent.eveMeasuredBit} (
                  {currentEvent.eveResentPolarization})
                  {currentEvent.stateDisturbed && (
                    <span className="ml-1 font-semibold text-[var(--qsl-rose)]">· DISTURBED</span>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="rounded-full border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-emerald)]/10 px-3 py-1 font-mono text-[10px] font-medium text-[var(--qsl-emerald)]">
              EVE IDLE // DIRECT OPTICAL CHANNEL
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
                <div className="font-mono text-[10px] text-[var(--qsl-text-muted)]">
                  BASIS ANALYZER
                </div>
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

      {/* Conjugate Polarization Legend & Classical Channel Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[var(--qsl-text-secondary)]">
            <strong>Classical Reconciliation:</strong> Bases compared publicly; bits never exposed.
          </span>
          <span className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
            +(Z): 0=↑ 1=→ · ×(X): 0=↗ 1=↘
          </span>
        </div>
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
