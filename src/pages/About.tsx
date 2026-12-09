import { Link } from 'react-router-dom';
import { BookOpen, Cpu, Lock, Radio, Shield, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';

export function About() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-4">
        <Badge tone="cyan">About the Laboratory</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Architecture, Security Guarantees &amp; Educational Scope
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Quantum Security Lab is an independent, self-contained educational cybersecurity
          research interface built to demystify modern symmetric encryption, classical public-key
          math, Quantum Key Distribution, and NIST-standardized Post-Quantum Cryptography.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <GlassCard accent="cyan" className="space-y-3">
          <Lock className="h-6 w-6 text-[var(--qsl-cyan)]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold">Real Web Crypto Primitives</h2>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
            AES-256-GCM, SHA-256, RSA-OAEP (SHA-256), and CSPRNG key/IV generation run natively via
            your browser&apos;s built-in <code>window.crypto.subtle</code> and{' '}
            <code>crypto.getRandomValues</code> APIs.
          </p>
        </GlassCard>

        <GlassCard accent="violet" className="space-y-3">
          <Shield className="h-6 w-6 text-[var(--qsl-violet)]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold">Auditable FIPS 203 ML-KEM</h2>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
            Post-quantum ML-KEM-512, ML-KEM-768, and ML-KEM-1024 demonstrations are powered by{' '}
            <code>@noble/post-quantum</code>, executing real keygen, encapsulation, and decapsulation
            locally in pure TypeScript.
          </p>
        </GlassCard>

        <GlassCard accent="emerald" className="space-y-3">
          <Radio className="h-6 w-6 text-[var(--qsl-emerald)]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold">Classical BB84 Simulation</h2>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
            The BB84 QKD simulator models qubit polarization, basis selection, Eve intercept-resend
            collapse, sifting, and QBER statistics using classical CSPRNG randomness for clear
            pedagogical insight.
          </p>
        </GlassCard>
      </div>

      {/* Security & Privacy Model */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Client-Side Trust Boundaries"
          eyebrowTone="emerald"
          title="Security Hygiene Enforced Across Every Module"
        />
        <GlassCard className="grid gap-4 md:grid-cols-2">
          {[
            'No custom cryptographic algorithms—only standardized Web Crypto APIs and verified @noble/post-quantum ML-KEM.',
            'AES-256-GCM generates a fresh cryptographically random 96-bit IV for every encryption operation and guards against IV reuse in session state.',
            'Plaintext inputs, symmetric keys, RSA private keys, and ML-KEM secret keys never leave browser memory or touch external servers.',
            'No secret keys or private keys are persisted in localStorage, sessionStorage, URLs, or console logs.',
            'All inputs and key/ciphertext lengths are validated prior to cryptographic execution, with authentic error reporting.',
            'Honest educational scope: browser execution demonstrates cryptographic behavior and is not represented as hardened production KMS/HSM infrastructure.',
          ].map((rule) => (
            <div key={rule} className="flex items-start gap-2.5 text-sm text-[var(--qsl-text-secondary)]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-emerald)]"
                aria-hidden="true"
              />
              <span>{rule}</span>
            </div>
          ))}
        </GlassCard>

        <DisclaimerBanner tone="warning" title="Educational Boundaries & Non-Claims">
          This website does not connect to physical quantum processors or optical photon links, and
          no client-side web demonstration should be treated as production cryptographic
          infrastructure without full system key management, side-channel hardening, and security
          auditing.
        </DisclaimerBanner>
      </section>

      {/* Standards & References */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Technical References"
          title="Primary Standards & Academic Foundations"
        />
        <GlassCard className="grid gap-3 sm:grid-cols-2 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4 space-y-1">
            <div className="font-mono font-semibold text-[var(--qsl-cyan)]">NIST FIPS 197 &amp; SP 800-38D</div>
            <p>Advanced Encryption Standard (AES) and Galois/Counter Mode (GCM) AEAD specification.</p>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4 space-y-1">
            <div className="font-mono font-semibold text-[var(--qsl-cyan)]">NIST FIPS 180-4 &amp; RFC 8017</div>
            <p>Secure Hash Standard (SHA-256) and PKCS #1 v2.2 RSA-OAEP specifications.</p>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4 space-y-1">
            <div className="font-mono font-semibold text-[var(--qsl-violet)]">NIST FIPS 203, 204 &amp; 205 (2024)</div>
            <p>Standardized Post-Quantum ML-KEM, ML-DSA, and SLH-DSA specifications.</p>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4 space-y-1">
            <div className="font-mono font-semibold text-[var(--qsl-emerald)]">Bennett &amp; Brassard (1984) · Shor (1994) · Grover (1996)</div>
            <p>Foundational quantum key distribution and quantum cryptanalysis papers.</p>
          </div>
        </GlassCard>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/encryption-lab">
          <Button variant="primary" icon={<Cpu className="h-4 w-4" aria-hidden="true" />}>
            Launch Encryption Lab
          </Button>
        </Link>
        <Link to="/learn">
          <Button variant="secondary" icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}>
            Explore 12 Learning Modules
          </Button>
        </Link>
      </div>
    </div>
  );
}
