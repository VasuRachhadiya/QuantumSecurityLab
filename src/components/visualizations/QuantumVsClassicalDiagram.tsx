import { Cpu, Atom, AlertTriangle, ShieldCheck } from 'lucide-react';

export function QuantumVsClassicalDiagram() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="qsl-surface rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-sm font-semibold text-[var(--qsl-text-primary)]">
                Classical Computation
              </h3>
              <p className="text-xs text-[var(--qsl-text-muted)]">Deterministic binary bits (0 or 1)</p>
            </div>
          </div>
          <span className="rounded-full border border-[var(--qsl-border)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--qsl-text-secondary)]">
            0 / 1 Registers
          </span>
        </div>

        <div className="qsl-code-surface rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-[var(--qsl-text-muted)]">State representation:</span>
            <span className="text-[var(--qsl-cyan)]">n bits = 1 definite value</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs">
            {['0', '1', '1', '0'].map((bit, i) => (
              <div
                key={i}
                className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] py-2 text-[var(--qsl-text-primary)]"
              >
                {bit}
              </div>
            ))}
          </div>
          <div className="flex items-start gap-2 rounded-lg border border-[var(--qsl-emerald)]/30 bg-[var(--qsl-emerald)]/10 p-2.5 text-xs text-[var(--qsl-text-secondary)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-emerald)]" aria-hidden="true" />
            <span>
              Factoring 2048-bit RSA integers or solving P-256 discrete logs requires sub-exponential
              or exponential classical operations.
            </span>
          </div>
        </div>
      </div>

      <div className="qsl-surface rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)]">
              <Atom className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-sm font-semibold text-[var(--qsl-text-primary)]">
                Fault-Tolerant Quantum Computation
              </h3>
              <p className="text-xs text-[var(--qsl-text-muted)]">
                Coherent amplitudes &amp; interference
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[var(--qsl-violet)]/35 bg-[var(--qsl-violet-soft)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--qsl-violet)]">
            α|0⟩ + β|1⟩
          </span>
        </div>

        <div className="qsl-code-surface rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-[var(--qsl-text-muted)]">Qubit Hilbert space:</span>
            <span className="text-[var(--qsl-violet)]">2ⁿ complex amplitudes</span>
          </div>
          <svg
            viewBox="0 0 320 68"
            className="h-14 w-full"
            role="img"
            aria-label="Quantum amplitude interference waveform diagram"
          >
            <line
              x1="8"
              y1="34"
              x2="312"
              y2="34"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeDasharray="4 4"
            />
            <path
              d="M8 34 Q 48 6, 88 34 T 168 34 T 248 34 T 312 34"
              fill="none"
              stroke="var(--qsl-violet)"
              strokeWidth="2.2"
            />
            <path
              d="M8 34 Q 48 62, 88 34 T 168 34 T 248 34 T 312 34"
              fill="none"
              stroke="var(--qsl-cyan)"
              strokeWidth="1.6"
              strokeOpacity="0.65"
            />
            <circle cx="88" cy="34" r="3.5" fill="var(--qsl-cyan)" />
            <circle cx="168" cy="34" r="3.5" fill="var(--qsl-violet)" />
            <circle cx="248" cy="34" r="3.5" fill="var(--qsl-cyan)" />
          </svg>
          <div className="flex items-start gap-2 rounded-lg border border-[var(--qsl-amber)]/30 bg-[var(--qsl-amber)]/10 p-2.5 text-xs text-[var(--qsl-text-secondary)]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-amber)]" aria-hidden="true" />
            <span>
              <strong>Shor&apos;s algorithm</strong> exploits Quantum Fourier Transform interference to
              break RSA/ECC; <strong>Grover&apos;s algorithm</strong> halves symmetric bit strength
              asymptotically (AES-256 → ~128-bit resistance).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
