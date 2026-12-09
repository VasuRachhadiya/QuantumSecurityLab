import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Cpu,
  Fingerprint,
  GitCompare,
  KeyRound,
  Lock,
  Radio,
  Shield,
  ShieldAlert,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import { QuantumParticles } from '@/components/visualizations/QuantumParticles';

const CONCEPT_CARDS = [
  {
    title: 'Symmetric Encryption',
    badge: 'AES-256-GCM',
    tone: 'cyan' as const,
    icon: Lock,
    description:
      'High-throughput authenticated encryption using a shared 256-bit secret key and a unique 96-bit IV per message.',
    to: '/encryption-lab',
  },
  {
    title: 'Asymmetric Cryptography',
    badge: 'RSA-OAEP / ECDH',
    tone: 'amber' as const,
    icon: KeyRound,
    description:
      'Public/private key pairs enable key transport and verification over untrusted networks—but face Shor’s algorithm.',
    to: '/fundamentals',
  },
  {
    title: 'Cryptographic Hashing',
    badge: 'SHA-256',
    tone: 'neutral' as const,
    icon: Fingerprint,
    description:
      'One-way deterministic compression mapping arbitrary inputs to fixed 256-bit digests for integrity—not encryption.',
    to: '/encryption-lab',
  },
  {
    title: 'Quantum Key Distribution',
    badge: 'BB84 Simulation',
    tone: 'cyan' as const,
    icon: Radio,
    description:
      'Classical educational simulation of Bennett & Brassard (1984) demonstrating how basis measurement disturbs eavesdroppers.',
    to: '/quantum-lab',
  },
  {
    title: 'Post-Quantum Cryptography',
    badge: 'FIPS 203 ML-KEM',
    tone: 'violet' as const,
    icon: Shield,
    description:
      'Module-lattice key encapsulation standardized by NIST (Aug 2024) to establish shared secrets resilient against quantum attacks.',
    to: '/pqc-lab',
  },
];

const FEATURED_EXPERIMENTS = [
  {
    title: 'Encryption Playground',
    tag: 'Web Crypto API',
    tone: 'cyan' as const,
    description:
      'Generate CSPRNG keys, seal plaintext with AES-256-GCM (enforcing unique IVs), compute SHA-256 digests, and test RSA-OAEP.',
    to: '/encryption-lab',
    cta: 'Open Encryption Lab',
  },
  {
    title: 'BB84 QKD Simulator',
    tag: 'Alice · Bob · Eve',
    tone: 'cyan' as const,
    description:
      'Step through random qubit preparation, basis sifting, and toggle Eve interception to observe photon disturbance and QBER.',
    to: '/quantum-lab',
    cta: 'Launch Quantum Lab',
  },
  {
    title: 'ML-KEM PQC Lab',
    tag: 'Real FIPS 203',
    tone: 'violet' as const,
    description:
      'Execute live ML-KEM-512, ML-KEM-768, and ML-KEM-1024 key generation, encapsulation, decapsulation, and tamper verification.',
    to: '/pqc-lab',
    cta: 'Open PQC Lab',
  },
  {
    title: 'Algorithm Comparison',
    tag: '7 Primitives',
    tone: 'emerald' as const,
    description:
      'Filter and inspect AES-256-GCM, RSA-OAEP, ECDH, ML-KEM variants, and SHA-256 across key sizes and quantum resilience.',
    to: '/comparison',
    cta: 'Compare Algorithms',
  },
];

const SOURCED_METRICS = [
  {
    value: '256-bit',
    label: 'AES-GCM Key Strength',
    source: 'NIST FIPS 197 & SP 800-38D',
  },
  {
    value: '~25%',
    label: 'Expected Sifted QBER Under Full Intercept-Resend',
    source: 'BB84 Protocol Math (0.5 × 0.5)',
  },
  {
    value: '1,184 B',
    label: 'ML-KEM-768 Encapsulation Public Key',
    source: 'NIST FIPS 203 (Aug 2024)',
  },
  {
    value: '3 Standards',
    label: 'Initial NIST Post-Quantum FIPS Suite',
    source: 'FIPS 203, 204 & 205 (Aug 2024)',
  },
];

export function Home() {
  return (
    <div className="space-y-20 pb-8">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--qsl-border)]">
        <QuantumParticles />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-4xl space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="cyan">Client-Side Web Crypto + FIPS 203 ML-KEM</Badge>
              <Badge tone="violet">Educational Cryptography Research Lab</Badge>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              SECURING THE DIGITAL WORLD BEYOND CLASSICAL COMPUTING
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--qsl-text-secondary)] sm:text-lg">
              Explore encryption, quantum communication and post-quantum security through interactive
              cryptographic experiments.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/encryption-lab">
                <Button size="lg" variant="primary" icon={<Lock className="h-4 w-4" aria-hidden="true" />}>
                  Explore the Laboratory
                </Button>
              </Link>
              <Link to="/learn">
                <Button
                  size="lg"
                  variant="secondary"
                  icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
                >
                  Start Learning
                </Button>
              </Link>
            </div>

            <div className="pt-2">
              <DisclaimerBanner
                tone="info"
                title="Scientific Scope & Transparency"
                className="max-w-2xl"
              >
                This platform executes standard Web Crypto operations and verified TypeScript
                ML-KEM in your browser. Quantum Key Distribution (BB84) is an educational classical
                simulation—no real quantum hardware or physical photon channels are claimed.
              </DisclaimerBanner>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SOURCED EDUCATIONAL REFERENCE METRICS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCED_METRICS.map((item) => (
            <GlassCard key={item.label} padding="sm" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-[var(--qsl-cyan)]">
                {item.value}
              </div>
              <div className="text-sm font-medium text-[var(--qsl-text-primary)]">{item.label}</div>
              <div className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
                Source: {item.source}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CRYPTOGRAPHIC CONCEPT CARDS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Core Pillars"
          title="Modern Cryptography & Quantum Resilience"
          subtitle="Understand how classical symmetric ciphers, public-key math, one-way digests, quantum protocols, and post-quantum lattices fit together."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CONCEPT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.title} to={card.to} className="group block">
                <GlassCard className="h-full flex flex-col justify-between transition-all duration-200 group-hover:border-[var(--qsl-border-hover)]">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] text-[var(--qsl-cyan)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge tone={card.tone}>{card.badge}</Badge>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--qsl-text-primary)]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--qsl-cyan)] group-hover:gap-2.5 transition-all">
                    <span>Inspect concept</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}

          <Link to="/comparison" className="group block">
            <GlassCard className="h-full flex flex-col justify-between transition-all duration-200 group-hover:border-[var(--qsl-border-hover)]">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] text-[var(--qsl-emerald)]">
                    <GitCompare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Badge tone="emerald">Reference Matrix</Badge>
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--qsl-text-primary)]">
                  Compare Primitives Rigorously
                </h3>
                <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
                  Distinguish symmetric AEAD, asymmetric encryption, key exchange, KEMs, and hashes
                  without conflating unrelated security roles.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--qsl-emerald)] group-hover:gap-2.5 transition-all">
                <span>Open Comparison Matrix</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </GlassCard>
          </Link>
        </div>
      </section>

      {/* ENCRYPTION TECHNOLOGY OVERVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <SectionHeading
          eyebrow="Authenticated Encryption Flow"
          title="How Real-World Encryption Combines Confidentiality & Integrity"
          subtitle="Modern applications establish a shared secret (via ECDH or ML-KEM) and feed it into an Authenticated Encryption with Associated Data (AEAD) cipher such as AES-256-GCM."
          actions={
            <Link to="/encryption-lab">
              <Button variant="secondary" size="sm">
                Run AES-256-GCM Live
              </Button>
            </Link>
          }
        />
        <GlassCard>
          <EncryptionFlowDiagram />
        </GlassCard>
      </section>

      {/* QUANTUM COMPUTING THREAT & POST-QUANTUM CRYPTOGRAPHY INTRO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard accent="amber" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="amber">The Quantum Threat Model</Badge>
              <ShieldAlert className="h-5 w-5 text-[var(--qsl-amber)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Why Fault-Tolerant Quantum Computers Threaten Classical Public-Key Math
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              Classical asymmetric security depends on factoring large integers (RSA) and discrete
              logarithms (DH / ECDH / ECDSA). In 1994, Peter Shor demonstrated a quantum algorithm
              that solves both in polynomial time once sufficiently large error-corrected quantum
              computers exist.
            </p>
            <ul className="space-y-2 text-sm text-[var(--qsl-text-muted)]">
              <li className="flex items-start gap-2">
                <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-amber)]" aria-hidden="true" />
                <span>
                  <strong className="text-[var(--qsl-text-primary)]">Asymmetric vulnerability:</strong>{' '}
                  RSA-2048 and P-256 ECC cannot withstand Shor&apos;s period-finding algorithm.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-emerald)]" aria-hidden="true" />
                <span>
                  <strong className="text-[var(--qsl-text-primary)]">Symmetric resilience:</strong>{' '}
                  Grover&apos;s algorithm (1996) provides at most a quadratic search speedup, leaving
                  AES-256 and SHA-256 strong under current consensus.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/fundamentals"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--qsl-amber)] hover:underline"
              >
                <span>Read full classical vs quantum breakdown</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </GlassCard>

          <GlassCard accent="violet" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="violet">Post-Quantum Cryptography</Badge>
              <Atom className="h-5 w-5 text-[var(--qsl-violet)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Standardized Lattice &amp; Hash-Based Replacements Ready for Today&apos;s Networks
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              Post-Quantum Cryptography (PQC) replaces vulnerable factoring and elliptic-curve
              primitives with mathematical problems—such as Module Learning With Errors (MLWE) and
              stateless hash trees—that run on existing classical processors.
            </p>
            <ul className="space-y-2 text-sm text-[var(--qsl-text-muted)]">
              <li className="flex items-start gap-2">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-violet)]" aria-hidden="true" />
                <span>
                  <strong className="text-[var(--qsl-text-primary)]">NIST FIPS 203 (ML-KEM):</strong>{' '}
                  Key encapsulation for establishing shared secrets (replacing RSA/ECDH key exchange).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qsl-violet)]" aria-hidden="true" />
                <span>
                  <strong className="text-[var(--qsl-text-primary)]">
                    FIPS 204 (ML-DSA) &amp; FIPS 205 (SLH-DSA):
                  </strong>{' '}
                  Digital signature standards protecting software authenticity and certificates.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/pqc-lab"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--qsl-violet)] hover:underline"
              >
                <span>Test real ML-KEM in the Post-Quantum Lab</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* FEATURED INTERACTIVE EXPERIMENTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Interactive Laboratories"
          eyebrowTone="violet"
          title="Featured Cryptographic Experiments"
          subtitle="Hands-on browser laboratories built on Web Crypto API, CSPRNG photon simulations, and audited pure-TypeScript ML-KEM."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {FEATURED_EXPERIMENTS.map((exp) => (
            <GlassCard key={exp.title} accent={exp.tone} className="flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <Badge tone={exp.tone}>{exp.tag}</Badge>
                <h3 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
                  {exp.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
                  {exp.description}
                </p>
              </div>
              <div>
                <Link to={exp.to}>
                  <Button
                    variant={exp.tone === 'violet' ? 'violet' : 'secondary'}
                    size="md"
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    {exp.cta}
                  </Button>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
