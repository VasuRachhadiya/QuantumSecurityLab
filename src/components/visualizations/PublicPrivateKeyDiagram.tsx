import { useState } from 'react';
import { ArrowRight, Key, Lock, ShieldCheck, Unlock } from 'lucide-react';
import { cn } from '@/utils/cn';

export function PublicPrivateKeyDiagram() {
  const [mode, setMode] = useState<'encryption' | 'signature'>('encryption');

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-1">
        <button
          type="button"
          onClick={() => setMode('encryption')}
          className={cn(
            'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
            mode === 'encryption'
              ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
              : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
          )}
        >
          Public-Key Encryption (Confidentiality)
        </button>
        <button
          type="button"
          onClick={() => setMode('signature')}
          className={cn(
            'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
            mode === 'signature'
              ? 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)]'
              : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
          )}
        >
          Digital Signature (Authenticity)
        </button>
      </div>

      <div className="qsl-code-surface rounded-xl p-4 sm:p-5">
        {mode === 'encryption' ? (
          <div className="grid gap-4 md:grid-cols-3 md:items-center">
            <div className="rounded-xl border border-[var(--qsl-cyan)]/35 bg-[var(--qsl-bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-cyan)]">
                <Key className="h-4 w-4" aria-hidden="true" />
                <span>Sender (Bob)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                Uses <strong>Alice&apos;s Public Key</strong> (e.g., RSA-OAEP or ML-KEM) to lock a
                secret or small message. Even Bob cannot reverse it once encrypted.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 text-center">
              <div className="flex items-center gap-2 rounded-full border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] px-3 py-1.5 text-xs font-mono text-[var(--qsl-text-primary)]">
                <Lock className="h-3.5 w-3.5 text-[var(--qsl-cyan)]" aria-hidden="true" />
                <span>Ciphertext Over Untrusted Network</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--qsl-text-muted)]" aria-hidden="true" />
              </div>
              <span className="text-[11px] text-[var(--qsl-text-muted)]">
                Public eavesdroppers cannot decrypt without Alice&apos;s private key
              </span>
            </div>

            <div className="rounded-xl border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-emerald)]">
                <Unlock className="h-4 w-4" aria-hidden="true" />
                <span>Recipient (Alice)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                Applies her secret <strong>Private Key</strong> (never shared) to recover the
                original plaintext or decapsulate the symmetric session key.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3 md:items-center">
            <div className="rounded-xl border border-[var(--qsl-violet)]/35 bg-[var(--qsl-bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-violet)]">
                <Key className="h-4 w-4" aria-hidden="true" />
                <span>Signer (Alice)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                Hashes the message and uses her <strong>Private Signing Key</strong> (e.g., ECDSA
                or PQC ML-DSA / SLH-DSA) to generate a tamper-evident signature.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 text-center">
              <div className="flex items-center gap-2 rounded-full border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] px-3 py-1.5 text-xs font-mono text-[var(--qsl-text-primary)]">
                <span>Message + Signature</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--qsl-text-muted)]" aria-hidden="true" />
              </div>
              <span className="text-[11px] text-[var(--qsl-text-muted)]">
                Signatures prove integrity &amp; origin, not secrecy
              </span>
            </div>

            <div className="rounded-xl border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-bg-surface)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-emerald)]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Verifier (Anyone)</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                Verifies the signature using <strong>Alice&apos;s Public Key</strong>. Any
                1-bit edit to the message invalidates the signature immediately.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
