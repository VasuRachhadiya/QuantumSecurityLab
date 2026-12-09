import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import { MLKEMFlowDiagram } from '@/components/visualizations/MLKEMFlowDiagram';
import { PublicPrivateKeyDiagram } from '@/components/visualizations/PublicPrivateKeyDiagram';
import { QuantumVsClassicalDiagram } from '@/components/visualizations/QuantumVsClassicalDiagram';
import type { LessonDiagramType } from '@/types/learning';

export function TopicDiagram({ type }: { type: LessonDiagramType }) {
  switch (type) {
    case 'encryption-concept':
    case 'symmetric-flow':
      return <EncryptionFlowDiagram compact />;
    case 'asymmetric-flow':
      return <PublicPrivateKeyDiagram />;
    case 'classical-vs-quantum':
      return <QuantumVsClassicalDiagram />;
    case 'mlkem-kem':
      return <MLKEMFlowDiagram variant="ML-KEM-768" activeStep={3} />;
    case 'rsa-math':
      return (
        <div className="qsl-code-surface rounded-xl p-4">
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] p-3">
              <div className="font-mono text-[var(--qsl-cyan)]">EASY DIRECTION</div>
              <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
                n = p × q
              </div>
              <p className="mt-1 text-[var(--qsl-text-muted)]">
                Multiplying two 1024-bit primes takes microseconds classically.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--qsl-amber)]/35 bg-[var(--qsl-bg-surface)] p-3">
              <div className="font-mono text-[var(--qsl-amber)]">CLASSICAL HARD</div>
              <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
                Factor(n) → p, q
              </div>
              <p className="mt-1 text-[var(--qsl-text-muted)]">
                General Number Field Sieve takes sub-exponential classical time.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--qsl-rose)]/35 bg-[var(--qsl-bg-surface)] p-3">
              <div className="font-mono text-[var(--qsl-rose)]">QUANTUM RISK</div>
              <div className="mt-1 font-semibold text-[var(--qsl-text-primary)]">
                Shor&apos;s Period Finding
              </div>
              <p className="mt-1 text-[var(--qsl-text-muted)]">
                Breaks factoring in polynomial time on a large fault-tolerant quantum computer.
              </p>
            </div>
          </div>
        </div>
      );
    case 'quantum-encryption-channel':
    case 'bb84-bases':
      return (
        <div className="qsl-code-surface rounded-xl p-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] p-3">
              <div className="font-mono text-[var(--qsl-cyan)]">RECTILINEAR BASIS (+)</div>
              <div className="mt-2 flex items-center gap-4 font-mono text-sm">
                <span>0 → ↑ (0°)</span>
                <span>1 → → (90°)</span>
              </div>
            </div>
            <div className="rounded-lg border border-[var(--qsl-violet)]/35 bg-[var(--qsl-bg-surface)] p-3">
              <div className="font-mono text-[var(--qsl-violet)]">DIAGONAL BASIS (×)</div>
              <div className="mt-2 flex items-center gap-4 font-mono text-sm">
                <span>0 → ↗ (45°)</span>
                <span>1 → ↘ (135°)</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-[var(--qsl-text-muted)]">
            Measuring a photon with the matching basis recovers the exact encoded bit; measuring with
            the conjugate basis collapses to a random 50/50 bit and disturbs the state.
          </p>
        </div>
      );
    case 'superposition':
      return (
        <div className="qsl-code-surface rounded-xl p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs">
          <div className="rounded-lg border border-[var(--qsl-violet)]/40 bg-[var(--qsl-bg-surface)] p-3">
            <div className="font-mono text-[var(--qsl-violet)]">UNMEASURED QUBIT</div>
            <div className="mt-1 font-mono text-sm font-semibold text-[var(--qsl-text-primary)]">
              |+⟩ = (|0⟩ + |1⟩) / √2
            </div>
          </div>
          <div className="font-mono text-[var(--qsl-text-muted)] text-center">
            ── Measure in Z Basis ──▶
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] px-3 py-2 font-mono">
              50% → |0⟩
            </div>
            <div className="rounded-lg border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] px-3 py-2 font-mono">
              50% → |1⟩
            </div>
          </div>
        </div>
      );
    case 'entanglement':
      return (
        <div className="qsl-code-surface rounded-xl p-4 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[var(--qsl-violet)]">
              Bell Pair |Φ⁺⟩ = (|00⟩ + |11⟩) / √2
            </span>
            <span className="rounded bg-[var(--qsl-bg-elevated)] px-2 py-0.5 font-mono text-[var(--qsl-text-muted)]">
              No Faster-Than-Light Signaling
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
              <strong>Node A measures 0</strong> → Node B (same basis) yields <strong>0</strong>
            </div>
            <div className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
              <strong>Node A measures 1</strong> → Node B (same basis) yields <strong>1</strong>
            </div>
          </div>
        </div>
      );
    case 'pqc-transition':
    case 'cybersecurity-evolution':
      return (
        <div className="qsl-code-surface rounded-xl p-4 grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-lg border border-[var(--qsl-rose)]/35 bg-[var(--qsl-bg-surface)] p-3">
            <div className="font-mono text-[var(--qsl-rose)]">PHASE OUT (SOLO)</div>
            <div className="mt-1 font-semibold">RSA / ECDH / ECDSA</div>
            <p className="mt-1 text-[var(--qsl-text-muted)]">
              Vulnerable to Shor&apos;s algorithm &amp; Harvest-Now-Decrypt-Later.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] p-3">
            <div className="font-mono text-[var(--qsl-cyan)]">HYBRID TRANSITION</div>
            <div className="mt-1 font-semibold">X25519 + ML-KEM-768</div>
            <p className="mt-1 text-[var(--qsl-text-muted)]">
              Defense-in-depth combining classical &amp; lattice secrets.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-bg-surface)] p-3">
            <div className="font-mono text-[var(--qsl-emerald)]">NIST PQC SUITE</div>
            <div className="mt-1 font-semibold">ML-KEM · ML-DSA · SLH-DSA</div>
            <p className="mt-1 text-[var(--qsl-text-muted)]">
              Standardized FIPS 203/204/205 paired with AES-256-GCM &amp; SHA-256.
            </p>
          </div>
        </div>
      );
  }
}
