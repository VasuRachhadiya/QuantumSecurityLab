import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  FastForward,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  StepForward,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { BB84ChannelDiagram } from '@/components/visualizations/BB84ChannelDiagram';
import { BlochSphere } from '@/components/visualizations/BlochSphere';
import { runBB84Simulation } from '@/simulations/bb84';
import type { BB84SimulationResult } from '@/types/quantum';
import { cn } from '@/utils/cn';

interface TrialRecord {
  runLabel: string;
  qberPercent: number;
  eveActive: boolean;
}

const QUBIT_COUNTS = [12, 16, 24, 32] as const;

export function QuantumLab() {
  const [qubitCount, setQubitCount] = useState<number>(16);
  const [eveEnabled, setEveEnabled] = useState<boolean>(false);
  const [simulation, setSimulation] = useState<BB84SimulationResult>(() =>
    runBB84Simulation({ qubitCount: 16, eveEnabled: false })
  );
  const [visibleCount, setVisibleCount] = useState<number>(16);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [trialHistory, setTrialHistory] = useState<TrialRecord[]>([]);

  const isComplete = visibleCount >= simulation.totalQubits;

  const startNewRun = (nextEve: boolean, nextQubits: number, autoPlay: boolean) => {
    const fresh = runBB84Simulation({ qubitCount: nextQubits, eveEnabled: nextEve });
    setSimulation(fresh);
    setVisibleCount(autoPlay ? 1 : nextQubits);
    setIsPlaying(autoPlay);
    if (!autoPlay) {
      setTrialHistory((prev) => [
        ...prev.slice(-7),
        {
          runLabel: `Run ${prev.length + 1} (${nextEve ? 'Eve' : 'Clean'})`,
          qberPercent: Number((fresh.siftedQber * 100).toFixed(1)),
          eveActive: nextEve,
        },
      ]);
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    if (visibleCount >= simulation.totalQubits) {
      setIsPlaying(false);
      setTrialHistory((prev) => [
        ...prev.slice(-7),
        {
          runLabel: `Run ${prev.length + 1} (${simulation.eveEnabled ? 'Eve' : 'Clean'})`,
          qberPercent: Number((simulation.siftedQber * 100).toFixed(1)),
          eveActive: simulation.eveEnabled,
        },
      ]);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, simulation.totalQubits));
    }, 340);
    return () => window.clearTimeout(timer);
  }, [isPlaying, simulation.eveEnabled, simulation.siftedQber, simulation.totalQubits, visibleCount]);

  const handleTogglePlay = () => {
    if (isComplete) {
      startNewRun(eveEnabled, qubitCount, true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleStep = () => {
    setIsPlaying(false);
    if (isComplete) {
      const fresh = runBB84Simulation({ qubitCount, eveEnabled });
      setSimulation(fresh);
      setVisibleCount(1);
      return;
    }
    const next = Math.min(visibleCount + 1, simulation.totalQubits);
    setVisibleCount(next);
    if (next === simulation.totalQubits) {
      setTrialHistory((prev) => [
        ...prev.slice(-7),
        {
          runLabel: `Run ${prev.length + 1} (${simulation.eveEnabled ? 'Eve' : 'Clean'})`,
          qberPercent: Number((simulation.siftedQber * 100).toFixed(1)),
          eveActive: simulation.eveEnabled,
        },
      ]);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    const fresh = runBB84Simulation({ qubitCount, eveEnabled });
    setSimulation(fresh);
    setVisibleCount(0);
  };

  const handleCompleteNow = () => {
    setIsPlaying(false);
    if (visibleCount < simulation.totalQubits) {
      setVisibleCount(simulation.totalQubits);
      setTrialHistory((prev) => [
        ...prev.slice(-7),
        {
          runLabel: `Run ${prev.length + 1} (${simulation.eveEnabled ? 'Eve' : 'Clean'})`,
          qberPercent: Number((simulation.siftedQber * 100).toFixed(1)),
          eveActive: simulation.eveEnabled,
        },
      ]);
    } else {
      startNewRun(eveEnabled, qubitCount, false);
    }
  };

  const visibleEvents = useMemo(
    () => simulation.events.slice(0, visibleCount),
    [simulation.events, visibleCount]
  );

  const currentEvent =
    visibleCount > 0 ? simulation.events[visibleCount - 1] ?? null : null;

  const visibleSifted = useMemo(
    () => visibleEvents.filter((ev) => ev.basesMatch),
    [visibleEvents]
  );

  const visibleErrors = useMemo(
    () => visibleSifted.filter((ev) => ev.bitError).length,
    [visibleSifted]
  );

  const liveQberPercent =
    visibleSifted.length > 0
      ? Number(((visibleErrors / visibleSifted.length) * 100).toFixed(1))
      : 0;

  const chartData = useMemo(() => {
    if (trialHistory.length > 0) {
      return trialHistory;
    }
    return [
      {
        runLabel: `Current (${simulation.eveEnabled ? 'Eve' : 'Clean'})`,
        qberPercent: liveQberPercent,
        eveActive: simulation.eveEnabled,
      },
    ];
  }, [liveQberPercent, simulation.eveEnabled, trialHistory]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="cyan">BB84 Protocol Simulator</Badge>
          <Badge tone="neutral">Classical Educational Model</Badge>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Quantum Key Distribution Simulator (BB84)
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Observe how Alice and Bob negotiate a shared secret bitstring across two conjugate
          polarization bases (<code>+</code> and <code>×</code>), and test how Eve&apos;s
          intercept-resend attack physically disturbs states and raises the Quantum Bit Error Rate
          (QBER).
        </p>

        <DisclaimerBanner tone="warning" title="Classical Simulation Notice & Probabilistic Security">
          This simulator models BB84 quantum state preparation, conjugate-basis measurement, and
          no-cloning disturbance using your browser&apos;s classical CSPRNG—not physical optical
          photons or quantum hardware. Detecting an eavesdropper is <strong>probabilistic</strong>:
          each sampled sifted bit under full intercept-resend fails with probability 25%, so
          checking <code>m</code> sifted bits detects interception with probability{' '}
          <code>1 − (0.75)^m</code>, assuming an authenticated classical channel and single-photon
          behavior.
        </DisclaimerBanner>
      </section>

      {/* Controls Bar */}
      <GlassCard padding="sm" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={handleTogglePlay}
              icon={
                isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )
              }
            >
              {isPlaying ? 'Pause' : isComplete ? 'Start Animated Run' : 'Resume'}
            </Button>

            <Button
              variant="secondary"
              onClick={handleStep}
              icon={<StepForward className="h-4 w-4" aria-hidden="true" />}
            >
              Step ({visibleCount}/{simulation.totalQubits})
            </Button>

            <Button
              variant="secondary"
              onClick={handleCompleteNow}
              icon={<FastForward className="h-4 w-4" aria-hidden="true" />}
            >
              {isComplete ? 'New Instant Run' : 'Finish Run'}
            </Button>

            <Button
              variant="ghost"
              onClick={handleReset}
              icon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
            >
              Reset
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="bb84-qubits" className="text-xs font-semibold text-[var(--qsl-text-muted)]">
                Qubits:
              </label>
              <select
                id="bb84-qubits"
                value={qubitCount}
                onChange={(e) => {
                  const nextQubits = Number(e.target.value);
                  setQubitCount(nextQubits);
                  startNewRun(eveEnabled, nextQubits, false);
                }}
                className="h-9 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-2.5 font-mono text-xs text-[var(--qsl-text-primary)]"
              >
                {QUBIT_COUNTS.map((count) => (
                  <option key={count} value={count}>
                    {count} states
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={eveEnabled}
              onClick={() => {
                const nextEve = !eveEnabled;
                setEveEnabled(nextEve);
                startNewRun(nextEve, qubitCount, true);
              }}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer',
                eveEnabled
                  ? 'border-[var(--qsl-rose)] bg-[var(--qsl-rose)]/15 text-[var(--qsl-rose)]'
                  : 'border-[var(--qsl-emerald)]/40 bg-[var(--qsl-emerald)]/12 text-[var(--qsl-emerald)]'
              )}
            >
              {eveEnabled ? (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Eve Interception: ON</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  <span>Eve Interception: OFF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Animated Channel & Alice/Eve/Bob Diagram */}
      <BB84ChannelDiagram
        currentEvent={currentEvent}
        eveEnabled={eveEnabled}
        isRunning={isPlaying}
        totalVisibleCount={visibleCount}
        totalQubits={simulation.totalQubits}
      />

      {/* Live Metrics & Channel Verdict */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard padding="sm" className="space-y-1">
          <div className="text-xs text-[var(--qsl-text-muted)]">Matching Bases (Sifted)</div>
          <div className="font-mono text-2xl font-bold text-[var(--qsl-cyan)]">
            {visibleSifted.length} / {visibleCount}
          </div>
          <div className="text-[11px] text-[var(--qsl-text-muted)]">Expected ~50% retained</div>
        </GlassCard>

        <GlassCard padding="sm" className="space-y-1">
          <div className="text-xs text-[var(--qsl-text-muted)]">States Disturbed by Eve</div>
          <div className="font-mono text-2xl font-bold text-[var(--qsl-amber)]">
            {visibleEvents.filter((ev) => ev.stateDisturbed).length}
          </div>
          <div className="text-[11px] text-[var(--qsl-text-muted)]">
            Occurred when Eve basis ≠ Alice basis
          </div>
        </GlassCard>

        <GlassCard padding="sm" className="space-y-1">
          <div className="text-xs text-[var(--qsl-text-muted)]">Sifted QBER</div>
          <div
            className={cn(
              'font-mono text-2xl font-bold',
              liveQberPercent > 0 ? 'text-[var(--qsl-rose)]' : 'text-[var(--qsl-emerald)]'
            )}
          >
            {liveQberPercent}%
          </div>
          <div className="text-[11px] text-[var(--qsl-text-muted)]">
            {visibleErrors} mismatched sifted bit{visibleErrors === 1 ? '' : 's'}
          </div>
        </GlassCard>

        <GlassCard
          padding="sm"
          accent={!isComplete ? 'none' : visibleErrors > 0 ? 'rose' : 'emerald'}
          className="space-y-1.5"
        >
          <div className="text-xs text-[var(--qsl-text-muted)]">Channel Integrity Verdict</div>
          {!isComplete ? (
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--qsl-cyan)]">
              <Radio className="h-4 w-4 animate-pulse" aria-hidden="true" />
              <span>Transmitting…</span>
            </div>
          ) : visibleErrors > 0 ? (
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--qsl-rose)]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Disturbance Detected — Abort Key</span>
            </div>
          ) : simulation.channelStatus === 'inconclusive-small-sample' ? (
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--qsl-amber)]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Small Sample — Check More Bits</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--qsl-emerald)]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Channel Undisturbed (Simulated)</span>
            </div>
          )}
          <div className="text-[11px] text-[var(--qsl-text-muted)]">
            {simulation.checkBitIndices.length} public check bits (
            {(simulation.detectionProbabilityEstimate * 100).toFixed(1)}% theoretical Eve catch rate)
          </div>
        </GlassCard>
      </div>

      {/* Bit & Basis Sequence Grid */}
      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--qsl-text-primary)]">
              Photon-by-Photon Sequence Ledger
            </h2>
            <p className="text-xs text-[var(--qsl-text-muted)]">
              Rectilinear (+) encodes <code>0=↑, 1=→</code> · Diagonal (×) encodes{' '}
              <code>0=↗, 1=↘</code>
            </p>
          </div>
        </div>

        {visibleEvents.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--qsl-border)] p-8 text-center text-sm text-[var(--qsl-text-muted)]">
            Press <strong>Start Animated Run</strong> or <strong>Step</strong> to emit the first
            simulated photon from Alice.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left font-mono text-xs">
              <thead className="border-b border-[var(--qsl-border)] text-[11px] uppercase text-[var(--qsl-text-muted)]">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Alice Bit / Basis</th>
                  <th className="px-3 py-2">Sent Photon</th>
                  <th className="px-3 py-2">Eve Measure / Resend</th>
                  <th className="px-3 py-2">Bob Basis / Bit</th>
                  <th className="px-3 py-2">Basis Match</th>
                  <th className="px-3 py-2">Sifted / Check Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--qsl-border)]">
                {visibleEvents.map((ev) => (
                  <tr
                    key={ev.index}
                    className={cn(
                      ev.bitError
                        ? 'bg-[var(--qsl-rose)]/10'
                        : ev.basesMatch
                        ? 'bg-[var(--qsl-cyan-soft)]/25'
                        : ''
                    )}
                  >
                    <td className="px-3 py-2 text-[var(--qsl-text-muted)]">{ev.index + 1}</td>
                    <td className="px-3 py-2">
                      {ev.aliceBit} · {ev.aliceBasis === 'rectilinear' ? '+' : '×'}
                    </td>
                    <td className="px-3 py-2 text-base font-bold text-[var(--qsl-cyan)]">
                      {ev.sentPolarization}
                    </td>
                    <td className="px-3 py-2">
                      {ev.eveIntercepted ? (
                        <span
                          className={
                            ev.stateDisturbed ? 'text-[var(--qsl-rose)] font-semibold' : ''
                          }
                        >
                          {ev.eveBasis === 'rectilinear' ? '+' : '×'} → {ev.eveMeasuredBit} (
                          {ev.eveResentPolarization})
                          {ev.stateDisturbed ? ' ⚠' : ''}
                        </span>
                      ) : (
                        <span className="text-[var(--qsl-text-muted)]">Bypassed</span>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {ev.bobBasis === 'rectilinear' ? '+' : '×'} → {ev.bobMeasuredBit}
                    </td>
                    <td className="px-3 py-2">
                      {ev.basesMatch ? (
                        <span className="text-[var(--qsl-emerald)] font-semibold">Match</span>
                      ) : (
                        <span className="text-[var(--qsl-text-muted)]">Mismatch</span>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {!ev.basesMatch ? (
                        <span className="text-[var(--qsl-text-muted)]">Discarded</span>
                      ) : ev.bitError ? (
                        <span className="text-[var(--qsl-rose)] font-bold">
                          ERROR ({ev.isCheckBit ? 'Check Bit' : 'Secret Bit'})
                        </span>
                      ) : ev.isCheckBit ? (
                        <span className="text-[var(--qsl-amber)]">Public Check OK</span>
                      ) : (
                        <span className="text-[var(--qsl-cyan)] font-semibold">Kept in Key</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Sifted Key Display & Error Rate Visualization */}
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[var(--qsl-text-primary)]">
            Sifted Key &amp; Error Checking
          </h2>

          <div className="space-y-3 font-mono text-xs">
            <div className="qsl-code-surface rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] uppercase text-[var(--qsl-text-muted)]">
                <span>Alice Sifted Bits ({visibleSifted.length})</span>
                <span>Green = Kept · Amber = Public Check</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visibleSifted.length > 0 ? (
                  visibleSifted.map((e) => (
                    <span
                      key={`alice-${e.index}`}
                      title={`Photon #${e.index + 1}: ${e.isCheckBit ? 'Public check bit' : 'Secret key bit'}`}
                      className={cn(
                        'inline-flex h-6 w-6 items-center justify-center rounded-md border text-xs font-bold',
                        e.isCheckBit
                          ? 'border-[var(--qsl-amber)]/45 bg-[var(--qsl-amber)]/15 text-[var(--qsl-amber)]'
                          : 'border-[var(--qsl-cyan)]/45 bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                      )}
                    >
                      {e.aliceBit}
                    </span>
                  ))
                ) : (
                  <span className="text-[var(--qsl-text-muted)]">Waiting for matching bases...</span>
                )}
              </div>
            </div>

            <div className="qsl-code-surface rounded-xl p-3 space-y-2">
              <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">
                Bob Sifted Bits ({visibleSifted.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visibleSifted.length > 0 ? (
                  visibleSifted.map((e) => (
                    <span
                      key={`bob-${e.index}`}
                      className={cn(
                        'inline-flex h-6 w-6 items-center justify-center rounded-md border text-xs font-bold',
                        e.bitError
                          ? 'border-[var(--qsl-rose)]/60 bg-[var(--qsl-rose)]/20 text-[var(--qsl-rose)]'
                          : 'border-[var(--qsl-emerald)]/45 bg-[var(--qsl-emerald)]/15 text-[var(--qsl-emerald)]'
                      )}
                    >
                      {e.bobMeasuredBit}
                    </span>
                  ))
                ) : (
                  <span className="text-[var(--qsl-text-muted)]">Waiting for matching bases...</span>
                )}
              </div>
            </div>

            <div className="qsl-code-surface rounded-xl p-3 space-y-1.5">
              <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">
                Final Key Bits (After Removing Public Check Sample)
              </div>
              <div className="break-all text-sm tracking-widest text-[var(--qsl-text-primary)]">
                {isComplete
                  ? simulation.finalSharedKey.length > 0
                    ? simulation.finalSharedKey.join('')
                    : 'No non-check bits left'
                  : 'Complete the transmission to finalize error checking'}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[var(--qsl-text-primary)]">
              Error-Rate Visualization (QBER %)
            </h2>
            <p className="text-xs text-[var(--qsl-text-muted)]">
              Dashed line marks the theoretical 25% sifted error rate caused by full intercept-resend
              eavesdropping.
            </p>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 560, height: 240 }}>
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                <XAxis dataKey="runLabel" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis
                  domain={[0, 60]}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  unit="%"
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1020',
                    borderColor: 'rgba(148,163,184,0.25)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <ReferenceLine
                  y={25}
                  stroke="#F43F5E"
                  strokeDasharray="4 4"
                  label={{ value: '25% Expected (Eve)', fill: '#F43F5E', fontSize: 11 }}
                />
                <Bar dataKey="qberPercent" name="Observed Sifted QBER (%)" fill="#00D9FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Interactive Bloch Sphere Reference */}
      <BlochSphere />
    </div>
  );
}
