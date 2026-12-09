import { useState } from 'react';
import { Cpu, Atom, ShieldAlert, ShieldCheck } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ThreatRow {
  primitive: string;
  role: string;
  classicalStatus: string;
  classicalComplexity: string;
  classicalPercent: number;
  quantumStatus: string;
  quantumComplexity: string;
  quantumPercent: number;
  quantumVulnerable: boolean;
}

const THREAT_ROWS: ThreatRow[] = [
  {
    primitive: 'RSA-2048 OAEP',
    role: 'Asymmetric Key Transport',
    classicalStatus: 'Secure (~112-bit classical)',
    classicalComplexity: 'GNFS sub-exponential',
    classicalPercent: 78,
    quantumStatus: 'Broken (Polynomial Time)',
    quantumComplexity: "Shor's Algorithm O((log N)³)",
    quantumPercent: 8,
    quantumVulnerable: true,
  },
  {
    primitive: 'ECDH (P-256 / X25519)',
    role: 'Elliptic-Curve Key Exchange',
    classicalStatus: 'Secure (~128-bit classical)',
    classicalComplexity: 'Pollard rho ~2^128',
    classicalPercent: 84,
    quantumStatus: 'Broken (Polynomial Time)',
    quantumComplexity: "Shor's ECDLP Period Finding",
    quantumPercent: 8,
    quantumVulnerable: true,
  },
  {
    primitive: 'AES-256-GCM',
    role: 'Symmetric AEAD Cipher',
    classicalStatus: '256-bit Brute-Force Margin',
    classicalComplexity: 'Exhaustive search ~2^256',
    classicalPercent: 100,
    quantumStatus: 'Resilient (~128-bit Quantum)',
    quantumComplexity: "Grover's Algorithm ~2^128",
    quantumPercent: 84,
    quantumVulnerable: false,
  },
  {
    primitive: 'SHA-256',
    role: 'Cryptographic Hash',
    classicalStatus: '256-bit Preimage / 128-bit Coll.',
    classicalComplexity: 'Birthday bound ~2^128',
    classicalPercent: 90,
    quantumStatus: 'Resilient (Strong Preimage)',
    quantumComplexity: 'Grover / BHT ~2^128 preimage',
    quantumPercent: 82,
    quantumVulnerable: false,
  },
  {
    primitive: 'ML-KEM-768 (FIPS 203)',
    role: 'Post-Quantum KEM',
    classicalStatus: 'NIST Category 3 Security',
    classicalComplexity: 'Lattice MLWE hardness',
    classicalPercent: 94,
    quantumStatus: 'Quantum-Resistant Standard',
    quantumComplexity: 'No known Shor-style attack',
    quantumPercent: 94,
    quantumVulnerable: false,
  },
];

export function AttackSurfaceToggle() {
  const [attackerModel, setAttackerModel] = useState<'classical' | 'quantum'>('quantum');

  return (
    <div className="qsl-glass relative rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--qsl-cyan)]">
            Interactive Cryptanalysis Model
          </div>
          <h3 className="font-display text-lg font-bold text-[var(--qsl-text-primary)] sm:text-xl">
            Threat Surface Simulator: Classical vs. Fault-Tolerant Quantum Adversary
          </h3>
        </div>

        <div
          role="group"
          aria-label="Select adversary capability"
          className="inline-flex rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] p-1 self-start"
        >
          <button
            type="button"
            onClick={() => setAttackerModel('classical')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              attackerModel === 'classical'
                ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
            )}
          >
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Classical Attacker</span>
          </button>
          <button
            type="button"
            onClick={() => setAttackerModel('quantum')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              attackerModel === 'quantum'
                ? 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)]'
                : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
            )}
          >
            <Atom className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quantum (Shor + Grover)</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {THREAT_ROWS.map((row) => {
          const isBroken = attackerModel === 'quantum' && row.quantumVulnerable;
          const pct = attackerModel === 'classical' ? row.classicalPercent : row.quantumPercent;
          const status = attackerModel === 'classical' ? row.classicalStatus : row.quantumStatus;
          const complexity =
            attackerModel === 'classical' ? row.classicalComplexity : row.quantumComplexity;

          return (
            <div
              key={row.primitive}
              className={cn(
                'rounded-xl border p-3.5 transition-all',
                isBroken
                  ? 'border-[var(--qsl-rose)]/45 bg-[var(--qsl-rose)]/8'
                  : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/85'
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {isBroken ? (
                    <ShieldAlert className="h-4 w-4 text-[var(--qsl-rose)] shrink-0" aria-hidden="true" />
                  ) : (
                    <ShieldCheck
                      className="h-4 w-4 text-[var(--qsl-emerald)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="font-mono text-sm font-bold text-[var(--qsl-text-primary)]">
                    {row.primitive}
                  </span>
                  <span className="rounded bg-[var(--qsl-bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--qsl-text-muted)]">
                    {row.role}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono text-[var(--qsl-text-muted)] hidden sm:inline">
                    {complexity}
                  </span>
                  <span
                    className={cn(
                      'font-semibold',
                      isBroken ? 'text-[var(--qsl-rose)]' : 'text-[var(--qsl-emerald)]'
                    )}
                  >
                    {status}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[var(--qsl-bg-code)]">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500',
                    isBroken
                      ? 'bg-[var(--qsl-rose)]'
                      : row.primitive.startsWith('ML-KEM')
                      ? 'bg-gradient-to-r from-[var(--qsl-cyan)] to-[var(--qsl-violet)]'
                      : 'bg-[var(--qsl-emerald)]'
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
