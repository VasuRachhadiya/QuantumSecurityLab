import { Link } from 'react-router-dom';
import { ArrowRight, Atom, Fingerprint, KeyRound, Lock, Shield, ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AttackSurfaceToggle } from '@/components/visualizations/AttackSurfaceToggle';
import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import { LatticeVisualizer } from '@/components/visualizations/LatticeVisualizer';
import { PublicPrivateKeyDiagram } from '@/components/visualizations/PublicPrivateKeyDiagram';
import { QuantumVsClassicalDiagram } from '@/components/visualizations/QuantumVsClassicalDiagram';

export function Fundamentals() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="space-y-4">
        <Badge tone="cyan">Explore Cryptography</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Cryptography Fundamentals &amp; The Quantum Shift
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Understand the distinct mathematical roles played by symmetric AEAD ciphers, asymmetric
          key pairs, one-way cryptographic digests, Quantum Key Distribution, and Post-Quantum
          Lattice Cryptography.
        </p>
      </section>

      {/* Four Fundamental Primitive Pillars */}
      <section className="grid gap-5 md:grid-cols-2">
        <GlassCard accent="cyan" cornerMarks techLabel="01 // SYMMETRIC AEAD" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Lock className="h-5 w-5 text-[var(--qsl-cyan)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">Symmetric Encryption (AEAD)</h2>
            </div>
            <Badge tone="cyan">Shared Key</Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
            Uses a single high-entropy secret key (e.g., 256-bit AES-GCM) for both encryption and
            decryption. Authenticated Encryption with Associated Data (AEAD) binds ciphertext with
            an authentication tag so tampering fails verification.
          </p>
          <p className="font-mono text-xs text-[var(--qsl-text-muted)]">
            Rule: Never reuse a 96-bit IV under the same AES-GCM key.
          </p>
        </GlassCard>

        <GlassCard accent="amber" cornerMarks techLabel="02 // ASYMMETRIC CRYPTO" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-5 w-5 text-[var(--qsl-amber)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">Asymmetric Cryptography</h2>
            </div>
            <Badge tone="amber">Public + Private Key</Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
            Splits trust across a shareable public key and a closely guarded private key. Classical
            schemes rely on factoring (RSA) or elliptic-curve discrete logs (ECDH, ECDSA)—which
            future fault-tolerant quantum computers running Shor&apos;s algorithm could break.
          </p>
          <p className="font-mono text-xs text-[var(--qsl-text-muted)]">
            Role: Key agreement, key wrapping, and digital signatures—not bulk data streaming.
          </p>
        </GlassCard>

        <GlassCard cornerMarks techLabel="03 // ONE-WAY HASHING" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Fingerprint className="h-5 w-5 text-[var(--qsl-text-secondary)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">Cryptographic Hashing</h2>
            </div>
            <Badge tone="neutral">One-Way Digest</Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
            Functions such as SHA-256 map arbitrary messages into fixed 256-bit fingerprints. Hashing
            has no decryption inverse—small input edits cause an avalanche change across ~50% of
            output bits.
          </p>
          <p className="font-mono text-xs text-[var(--qsl-text-muted)]">
            Role: Data integrity checks, key derivation (HKDF), and signature digests.
          </p>
        </GlassCard>

        <GlassCard accent="violet" cornerMarks techLabel="04 // QUANTUM-ERA DEFENSE" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Shield className="h-5 w-5 text-[var(--qsl-violet)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">QKD vs Post-Quantum Crypto (PQC)</h2>
            </div>
            <Badge tone="violet">Two Quantum-Era Paths</Badge>
          </div>
          <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
            <strong>QKD</strong> (like BB84) uses physical optical channels so interception creates
            measurable quantum errors. <strong>PQC</strong> (like NIST FIPS 203 ML-KEM) uses
            classical lattice and hash math deployable in everyday software today.
          </p>
          <p className="font-mono text-xs text-[var(--qsl-text-muted)]">
            Both pair with symmetric ciphers (AES-256-GCM) for high-speed authenticated bulk traffic.
          </p>
        </GlassCard>
      </section>

      {/* Interactive Threat Toggle */}
      <AttackSurfaceToggle />

      {/* Interactive Diagram 1: Encryption Flow */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Diagram 01"
          title="Authenticated Encryption & Decryption Pipeline"
          subtitle="Click through each stage of AES-256-GCM to inspect how plaintext, keys, unique IVs, and authentication tags interact."
        />
        <GlassCard cornerMarks>
          <EncryptionFlowDiagram />
        </GlassCard>
      </section>

      {/* Interactive Diagram 2: Public & Private Keys */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Diagram 02"
          eyebrowTone="violet"
          title="Public-Key & Private-Key Operations"
          subtitle="Toggle between confidentiality (encryption/KEM) and authenticity (digital signatures) to see which key each party uses."
        />
        <GlassCard cornerMarks>
          <PublicPrivateKeyDiagram />
        </GlassCard>
      </section>

      {/* Interactive Diagram 3: Classical vs Quantum Computing & Lattices */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Diagram 03"
          eyebrowTone="amber"
          title="Classical Bits vs Quantum Qubits & Lattice Resistance"
          subtitle="Why Shor’s algorithm targets cyclic group periodicity while Module-Lattice problems add secret error noise."
        />
        <QuantumVsClassicalDiagram />
        <LatticeVisualizer />

        <DisclaimerBanner tone="warning" title="Important Nuance on Quantum Threats">
          Quantum computing does not break all cryptography equally. Symmetric primitives like
          AES-256 and hash functions like SHA-256 remain resilient against currently known quantum
          algorithms, whereas classical asymmetric algorithms (RSA, DH, ECDH, ECDSA) require migration
          to Post-Quantum standards such as ML-KEM, ML-DSA, and SLH-DSA.
        </DisclaimerBanner>
      </section>

      {/* Impact Summary Table */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Threat Overview"
          title="How Quantum Algorithms Affect Cryptographic Families"
        />
        <GlassCard padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-xs uppercase tracking-wider text-[var(--qsl-text-muted)]">
                <tr>
                  <th className="px-5 py-3.5">Cryptographic Family</th>
                  <th className="px-5 py-3.5">Examples</th>
                  <th className="px-5 py-3.5">Primary Quantum Algorithm</th>
                  <th className="px-5 py-3.5">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--qsl-border)]">
                <tr>
                  <td className="px-5 py-4 font-semibold">Factoring &amp; Discrete Log</td>
                  <td className="px-5 py-4 font-mono text-xs">RSA, DH, ECDH, ECDSA</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-[var(--qsl-rose)] font-medium">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      Shor&apos;s Algorithm (Polynomial Break)
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--qsl-text-secondary)]">
                    Migrate to ML-KEM (FIPS 203) &amp; ML-DSA / SLH-DSA (FIPS 204/205)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold">Symmetric AEAD Ciphers</td>
                  <td className="px-5 py-4 font-mono text-xs">AES-256-GCM, ChaCha20</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-[var(--qsl-emerald)] font-medium">
                      <Atom className="h-4 w-4" aria-hidden="true" />
                      Grover&apos;s Algorithm (Quadratic Speedup)
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--qsl-text-secondary)]">
                    Use 256-bit keys (AES-256 provides ~128-bit quantum search margin)
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold">Cryptographic Hash Functions</td>
                  <td className="px-5 py-4 font-mono text-xs">SHA-256, SHA-384, SHA3-256</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-[var(--qsl-emerald)] font-medium">
                      <Atom className="h-4 w-4" aria-hidden="true" />
                      Grover / BHT Bound
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[var(--qsl-text-secondary)]">
                    Maintain ≥256-bit digests (or 384/512-bit for higher collision margins)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlassCard>
      </section>

      {/* Next Actions */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-6">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold">Ready for Hands-On Experiments?</h2>
          <p className="text-sm text-[var(--qsl-text-muted)]">
            Test live encryption, simulate BB84 photon communication, or run real ML-KEM encapsulation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/encryption-lab">
            <Button variant="primary" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
              Encryption Playground
            </Button>
          </Link>
          <Link to="/quantum-lab">
            <Button variant="secondary">BB84 Quantum Lab</Button>
          </Link>
          <Link to="/pqc-lab">
            <Button variant="violet">ML-KEM PQC Lab</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
