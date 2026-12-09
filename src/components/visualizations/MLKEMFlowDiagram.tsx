import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import type { MlKemVariant } from '@/types/crypto';
import { ML_KEM_SPECS } from '@/crypto/mlkem';
import { cn } from '@/utils/cn';

interface MLKEMFlowDiagramProps {
  variant: MlKemVariant;
  activeStep: number;
}

export function MLKEMFlowDiagram({ variant, activeStep }: MLKEMFlowDiagramProps) {
  const spec = ML_KEM_SPECS[variant];

  return (
    <div className="qsl-code-surface rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--qsl-violet)]">
          FIPS 203 {variant} Key Encapsulation Pipeline
        </span>
        <span className="font-mono text-xs text-[var(--qsl-text-muted)]">
          NIST Category {spec.nistCategory} · Shared Secret: {spec.sharedSecretBytes} B (256-bit)
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div
          className={cn(
            'rounded-xl border p-4 transition-all',
            activeStep >= 1
              ? 'border-[var(--qsl-violet)] bg-[var(--qsl-violet-soft)]/45'
              : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[var(--qsl-violet)]">
              1. KEYGEN (Alice)
            </span>
            <KeyRound className="h-4 w-4 text-[var(--qsl-violet)]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-xs text-[var(--qsl-text-secondary)]">
            Generates lattice encapsulation key <code>ek</code> ({spec.publicKeyBytes} B) and secret
            decapsulation key <code>dk</code> ({spec.secretKeyBytes} B).
          </p>
        </div>

        <div
          className={cn(
            'rounded-xl border p-4 transition-all',
            activeStep >= 2
              ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)]/45'
              : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[var(--qsl-cyan)]">
              2. ENCAPSULATE (Bob)
            </span>
            <Lock className="h-4 w-4 text-[var(--qsl-cyan)]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-xs text-[var(--qsl-text-secondary)]">
            Uses Alice&apos;s <code>ek</code> to output ciphertext <code>c</code> (
            {spec.ciphertextBytes} B) and Bob&apos;s 32 B shared secret <code>K</code>.
          </p>
        </div>

        <div
          className={cn(
            'rounded-xl border p-4 transition-all',
            activeStep >= 3
              ? 'border-[var(--qsl-emerald)] bg-[var(--qsl-emerald)]/12'
              : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[var(--qsl-emerald)]">
              3. DECAPSULATE (Alice)
            </span>
            <ShieldCheck className="h-4 w-4 text-[var(--qsl-emerald)]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-xs text-[var(--qsl-text-secondary)]">
            Uses <code>(c, dk)</code> to recover <code>K</code>. Tampered ciphertexts silently
            trigger implicit rejection (mismatched pseudorandom output).
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-4 py-2.5 text-xs text-[var(--qsl-text-muted)]">
        <span className="font-mono text-[var(--qsl-text-primary)]">32 B Shared Secret (K)</span>
        <ArrowRight className="h-3.5 w-3.5 text-[var(--qsl-cyan)]" aria-hidden="true" />
        <span>KDF (e.g., HKDF-SHA256)</span>
        <ArrowRight className="h-3.5 w-3.5 text-[var(--qsl-cyan)]" aria-hidden="true" />
        <span className="font-mono text-[var(--qsl-emerald)]">AES-256-GCM / ChaCha20-Poly1305</span>
      </div>
    </div>
  );
}
