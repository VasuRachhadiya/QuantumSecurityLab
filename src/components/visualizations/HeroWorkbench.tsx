import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Play, Radio, Shield, Terminal } from 'lucide-react';
import { BlochSphere } from '@/components/visualizations/BlochSphere';
import { SecretBitGrid } from '@/components/visualizations/SecretBitGrid';
import {
  decapsulateMlKem,
  encapsulateMlKem,
  generateMlKemKeyPair,
  verifySharedSecrets,
} from '@/crypto/mlkem';
import { encryptAes256Gcm, generateAes256Key } from '@/crypto/aes';
import { runBB84Simulation } from '@/simulations/bb84';
import { formatHexPreview } from '@/utils/encoding';
import { cn } from '@/utils/cn';

type BenchMode = 'mlkem' | 'bb84' | 'aes' | 'bloch';

interface MlKemSnapshot {
  durationMs: string;
  pkPreview: string;
  ctPreview: string;
  sharedSecret: Uint8Array;
  matched: boolean;
}

interface Bb84Snapshot {
  eveEnabled: boolean;
  siftedLength: number;
  qberPercent: string;
  bases: string;
  disturbed: number;
}

interface AesSnapshot {
  durationMs: string;
  ivPreview: string;
  ctPreview: string;
  bytesOut: number;
}

const BENCH_TABS: Array<{ id: BenchMode; label: string }> = [
  { id: 'mlkem', label: 'ML-KEM-768' },
  { id: 'bloch', label: 'Qubit Bloch' },
  { id: 'bb84', label: 'BB84 Sim' },
  { id: 'aes', label: 'AES-256-GCM' },
];

export function HeroWorkbench() {
  const [mode, setMode] = useState<BenchMode>('mlkem');

  const [mlkemSnap, setMlkemSnap] = useState<MlKemSnapshot>(() => {
    const t0 = performance.now();
    const kp = generateMlKemKeyPair('ML-KEM-768');
    const enc = encapsulateMlKem('ML-KEM-768', kp.publicKey);
    const dec = decapsulateMlKem('ML-KEM-768', enc.ciphertext, kp.secretKey);
    const t1 = performance.now();
    return {
      durationMs: Math.max(0.1, t1 - t0).toFixed(2),
      pkPreview: formatHexPreview(kp.publicKey, 10),
      ctPreview: formatHexPreview(enc.ciphertext, 10),
      sharedSecret: dec.sharedSecret,
      matched: verifySharedSecrets(enc.sharedSecret, dec.sharedSecret),
    };
  });

  const [bb84Snap, setBb84Snap] = useState<Bb84Snapshot>(() => {
    const sim = runBB84Simulation({ qubitCount: 10, eveEnabled: true });
    return {
      eveEnabled: true,
      siftedLength: sim.aliceSiftedKey.length,
      qberPercent: (sim.siftedQber * 100).toFixed(1),
      bases: sim.events
        .slice(0, 10)
        .map((e) => e.sentPolarization)
        .join(' '),
      disturbed: sim.disturbedStatesCount,
    };
  });

  const [aesSnap, setAesSnap] = useState<AesSnapshot | null>(null);

  const runMlKemCheck = () => {
    const t0 = performance.now();
    const kp = generateMlKemKeyPair('ML-KEM-768');
    const enc = encapsulateMlKem('ML-KEM-768', kp.publicKey);
    const dec = decapsulateMlKem('ML-KEM-768', enc.ciphertext, kp.secretKey);
    const t1 = performance.now();
    setMlkemSnap({
      durationMs: Math.max(0.1, t1 - t0).toFixed(2),
      pkPreview: formatHexPreview(kp.publicKey, 10),
      ctPreview: formatHexPreview(enc.ciphertext, 10),
      sharedSecret: dec.sharedSecret,
      matched: verifySharedSecrets(enc.sharedSecret, dec.sharedSecret),
    });
  };

  const runBb84Check = (eve: boolean) => {
    const sim = runBB84Simulation({ qubitCount: 12, eveEnabled: eve });
    setBb84Snap({
      eveEnabled: eve,
      siftedLength: sim.aliceSiftedKey.length,
      qberPercent: (sim.siftedQber * 100).toFixed(1),
      bases: sim.events
        .slice(0, 10)
        .map((e) => e.sentPolarization)
        .join(' '),
      disturbed: sim.disturbedStatesCount,
    });
  };

  const runAesCheck = async () => {
    const t0 = performance.now();
    const key = await generateAes256Key();
    const res = await encryptAes256Gcm('QSL::TelemetryProbe', key.keyBytes);
    const t1 = performance.now();
    setAesSnap({
      durationMs: Math.max(0.1, t1 - t0).toFixed(2),
      ivPreview: `${res.ivHex.slice(0, 12)}…`,
      ctPreview: `${res.ciphertextBase64.slice(0, 20)}…`,
      bytesOut: res.ciphertextByteLength,
    });
  };

  return (
    <div className="qsl-glass relative overflow-hidden rounded-2xl border border-[var(--qsl-cyan)]/35 shadow-2xl">
      {/* Calibration Corner Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2 z-20 h-3 w-3 border-l-2 border-t-2 border-[var(--qsl-cyan)]/75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 z-20 h-3 w-3 border-r-2 border-t-2 border-[var(--qsl-cyan)]/75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 z-20 h-3 w-3 border-b-2 border-l-2 border-[var(--qsl-violet)]/75"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 z-20 h-3 w-3 border-b-2 border-r-2 border-[var(--qsl-violet)]/75"
      />

      {/* Top Terminal Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--qsl-text-secondary)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--qsl-cyan)]" aria-hidden="true" />
          <span className="font-semibold tracking-wider">QSL // PROTOCOL BENCH</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--qsl-emerald)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--qsl-emerald)]" aria-hidden="true" />
          <span>CLIENT CRYPTO ENGINE</span>
        </div>
      </div>

      {/* Mode Switcher with Animated Pill */}
      <div className="flex flex-wrap gap-1 border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/85 px-3 py-2">
        {BENCH_TABS.map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                if (tab.id === 'aes' && !aesSnap) {
                  void runAesCheck();
                }
              }}
              className={cn(
                'relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer',
                active
                  ? 'text-[var(--qsl-cyan)]'
                  : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="hero-bench-pill"
                  className="absolute inset-0 rounded-lg border border-[var(--qsl-cyan)]/40 bg-[var(--qsl-cyan-soft)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Console Body */}
      <div className="p-4 sm:p-5 space-y-4 bg-[var(--qsl-bg-code)]/70">
        {mode === 'bloch' ? (
          <BlochSphere compact />
        ) : (
          <div className="relative overflow-hidden rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3.5">
            <div className="flex items-center justify-between gap-4">
              <svg
                viewBox="0 0 180 110"
                className="h-24 w-40 shrink-0"
                role="img"
                aria-label="Quantum phase and lattice geometry projection"
              >
                <defs>
                  <linearGradient id="qslRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <line x1="10" y1="55" x2="170" y2="55" stroke="#94A3B8" strokeOpacity="0.2" strokeDasharray="3 3" />
                <line x1="90" y1="8" x2="90" y2="102" stroke="#94A3B8" strokeOpacity="0.2" strokeDasharray="3 3" />
                <ellipse cx="90" cy="55" rx="52" ry="18" stroke="url(#qslRingGrad)" strokeWidth="1.5" fill="none" opacity="0.75" />
                <ellipse
                  cx="90"
                  cy="55"
                  rx="52"
                  ry="18"
                  transform="rotate(55 90 55)"
                  stroke="#00D9FF"
                  strokeWidth="1.1"
                  fill="none"
                  opacity="0.45"
                />
                <ellipse
                  cx="90"
                  cy="55"
                  rx="52"
                  ry="18"
                  transform="rotate(-55 90 55)"
                  stroke="#8B5CF6"
                  strokeWidth="1.1"
                  fill="none"
                  opacity="0.45"
                />
                <line x1="90" y1="55" x2="128" y2="29" stroke="#00D9FF" strokeWidth="2" />
                <circle cx="128" cy="29" r="3.5" fill="#00D9FF" />
                <line x1="90" y1="55" x2="58" y2="33" stroke="#8B5CF6" strokeWidth="1.8" />
                <circle cx="58" cy="33" r="3" fill="#8B5CF6" />
                <circle cx="90" cy="55" r="3" fill="#F8FAFC" />
              </svg>

              <div className="min-w-0 flex-1 space-y-1.5 font-mono text-[11px]">
                <div className="text-[10px] uppercase tracking-wider text-[var(--qsl-text-muted)]">
                  {mode === 'mlkem'
                    ? 'Module-Lattice MLWE · Cat 3'
                    : mode === 'bb84'
                    ? 'Conjugate Bases (+ / ×)'
                    : 'Authenticated AEAD Cipher'}
                </div>
                <div className="text-sm font-bold text-[var(--qsl-text-primary)]">
                  {mode === 'mlkem'
                    ? 'ML-KEM-768 Handshake'
                    : mode === 'bb84'
                    ? 'BB84 Polarization Link'
                    : 'AES-256-GCM Seal'}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="rounded border border-[var(--qsl-cyan)]/30 bg-[var(--qsl-cyan-soft)] px-1.5 py-0.5 text-[10px] text-[var(--qsl-cyan)]">
                    {mode === 'mlkem'
                      ? `${mlkemSnap.durationMs} ms`
                      : mode === 'bb84'
                      ? `QBER ${bb84Snap.qberPercent}%`
                      : `${aesSnap?.durationMs ?? '0.4'} ms`}
                  </span>
                  <span className="rounded border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--qsl-text-secondary)]">
                    {mode === 'mlkem'
                      ? '32B Secret'
                      : mode === 'bb84'
                      ? `${bb84Snap.siftedLength} Sifted Bits`
                      : '96-bit Unique IV'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'mlkem' && (
          <div className="space-y-3 font-mono text-xs">
            <div className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-2.5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">ek (1,184 B):</span>
                <span className="text-[var(--qsl-cyan)]">{mlkemSnap.pkPreview}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">ct (1,088 B):</span>
                <span className="text-[var(--qsl-violet)]">{mlkemSnap.ctPreview}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[var(--qsl-border-subtle)] text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Shared Secret (32 B):</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--qsl-emerald)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {mlkemSnap.matched ? 'DECAP MATCHED' : 'MISMATCH'}
                </span>
              </div>
            </div>

            <SecretBitGrid
              bytes={mlkemSnap.sharedSecret}
              label="Derived Shared Secret"
              accent="violet"
            />

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={runMlKemCheck}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--qsl-violet)]/45 bg-[var(--qsl-violet-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--qsl-violet)] hover:brightness-110 cursor-pointer"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Re-Run ML-KEM-768</span>
              </button>
              <Link
                to="/pqc-lab"
                className="inline-flex items-center gap-1 text-[11px] text-[var(--qsl-cyan)] hover:underline"
              >
                <span>Open Full PQC Lab</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {mode === 'bb84' && (
          <div className="space-y-2.5 font-mono text-xs">
            <div className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-2.5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Photons:</span>
                <span className="text-[var(--qsl-cyan)] tracking-wider">{bb84Snap.bases}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Eve Intercept:</span>
                <span
                  className={
                    bb84Snap.eveEnabled ? 'text-[var(--qsl-rose)]' : 'text-[var(--qsl-emerald)]'
                  }
                >
                  {bb84Snap.eveEnabled
                    ? `ON (${bb84Snap.disturbed} states disturbed)`
                    : 'OFF (0 errors)'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => runBb84Check(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--qsl-emerald)]/40 bg-[var(--qsl-emerald)]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--qsl-emerald)] cursor-pointer"
                >
                  <Shield className="h-3 w-3" aria-hidden="true" />
                  <span>Clean Run</span>
                </button>
                <button
                  type="button"
                  onClick={() => runBb84Check(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--qsl-rose)]/40 bg-[var(--qsl-rose)]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--qsl-rose)] cursor-pointer"
                >
                  <Radio className="h-3 w-3" aria-hidden="true" />
                  <span>With Eve</span>
                </button>
              </div>
              <Link
                to="/quantum-lab"
                className="inline-flex items-center gap-1 text-[11px] text-[var(--qsl-cyan)] hover:underline"
              >
                <span>Launch BB84 Lab</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {mode === 'aes' && (
          <div className="space-y-2.5 font-mono text-xs">
            <div className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-2.5 space-y-1.5">
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Fresh 96-bit IV:</span>
                <span className="text-[var(--qsl-cyan)]">{aesSnap?.ivPreview ?? 'Computing…'}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Ciphertext + Tag:</span>
                <span className="text-[var(--qsl-emerald)]">
                  {aesSnap ? `${aesSnap.bytesOut} B (${aesSnap.ctPreview})` : 'Computing…'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => void runAesCheck()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--qsl-cyan)]/45 bg-[var(--qsl-cyan-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--qsl-cyan)] hover:brightness-110 cursor-pointer"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Re-Seal Fresh IV</span>
              </button>
              <Link
                to="/encryption-lab"
                className="inline-flex items-center gap-1 text-[11px] text-[var(--qsl-cyan)] hover:underline"
              >
                <span>Open Encryption Lab</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
