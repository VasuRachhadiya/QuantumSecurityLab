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
  Terminal,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { AttackSurfaceToggle } from '@/components/visualizations/AttackSurfaceToggle';
import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import { HeroWorkbench } from '@/components/visualizations/HeroWorkbench';
import { QuantumParticles } from '@/components/visualizations/QuantumParticles';

const CONCEPT_CARDS = [
  {
    title: 'Symmetric Authenticated Encryption',
    techLabel: 'PRIMITIVE // AEAD-256',
    badge: 'AES-256-GCM',
    tone: 'cyan' as const,
    icon: Lock,
    description:
      'High-throughput authenticated encryption combining CTR stream confidentiality and GHASH integrity using a shared 256-bit key and unique 96-bit IV per message.',
    to: '/encryption-lab',
    spanClass: 'lg:col-span-2',
  },
  {
    title: 'Asymmetric Public-Key Math',
    techLabel: 'PRIMITIVE // RSA-OAEP · ECDH',
    badge: 'Quantum-Vulnerable',
    tone: 'amber' as const,
    icon: KeyRound,
    description:
      'Public/private key pairs enable key transport across untrusted networks—but factoring and discrete logs succumb to Shor’s algorithm.',
    to: '/fundamentals',
    spanClass: '',
  },
  {
    title: 'Cryptographic Hashing',
    techLabel: 'PRIMITIVE // ONE-WAY DIGEST',
    badge: 'SHA-256',
    tone: 'neutral' as const,
    icon: Fingerprint,
    description:
      'Deterministic 256-bit compression for integrity verification and key derivation—irreversible and distinct from encryption.',
    to: '/encryption-lab',
    spanClass: '',
  },
  {
    title: 'Quantum Key Distribution',
    techLabel: 'PROTOCOL // BB84 OPTICAL MODEL',
    badge: 'Alice · Bob · Eve',
    tone: 'cyan' as const,
    icon: Radio,
    description:
      'Classical educational simulation of Bennett & Brassard (1984) showing conjugate bases (+ / ×) and eavesdropping QBER disturbance.',
    to: '/quantum-lab',
    spanClass: '',
  },
  {
    title: 'Post-Quantum Key Encapsulation',
    techLabel: 'STANDARD // NIST FIPS 203',
    badge: 'ML-KEM-512 / 768 / 1024',
    tone: 'violet' as const,
    icon: Shield,
    description:
      'Real module-lattice key encapsulation executing in-browser via @noble/post-quantum to establish 256-bit shared secrets resistant to Shor’s algorithm.',
    to: '/pqc-lab',
    spanClass: '',
  },
  {
    title: 'Cryptographic Primitive Matrix',
    techLabel: 'ANALYSIS // ROLE SEPARATION',
    badge: 'Compare 7 Primitives',
    tone: 'emerald' as const,
    icon: GitCompare,
    description:
      'Inspect key sizes, overhead, NIST standardization status, and Shor vs. Grover threat posture across symmetric, asymmetric, KEM, and hash functions.',
    to: '/comparison',
    spanClass: 'lg:col-span-3',
  },
];

const FEATURED_EXPERIMENTS = [
  {
    id: 'EXP-01',
    title: 'Encryption Playground',
    tag: 'Web Crypto API',
    tone: 'cyan' as const,
    description:
      'Generate CSPRNG keys, seal plaintext with AES-256-GCM (enforcing unique 96-bit IVs), inspect SHA-256 bit avalanches, and test RSA-OAEP.',
    to: '/encryption-lab',
    cta: 'Open Encryption Lab',
  },
  {
    id: 'EXP-02',
    title: 'BB84 QKD Simulator',
    tag: 'Alice · Bob · Eve',
    tone: 'cyan' as const,
    description:
      'Step through polarized state transmission, conjugate basis sifting, and toggle Eve intercept-resend to observe real-time QBER spikes.',
    to: '/quantum-lab',
    cta: 'Launch Quantum Lab',
  },
  {
    id: 'EXP-03',
    title: 'ML-KEM PQC Lab',
    tag: 'Real FIPS 203',
    tone: 'violet' as const,
    description:
      'Execute live ML-KEM-512, ML-KEM-768, and ML-KEM-1024 key generation, encapsulation, ciphertext tampering, and decapsulation.',
    to: '/pqc-lab',
    cta: 'Open PQC Lab',
  },
  {
    id: 'EXP-04',
    title: 'Algorithm Comparison',
    tag: '7 Primitives',
    tone: 'emerald' as const,
    description:
      'Filter and compare AES-256-GCM, RSA-OAEP, ECDH, ML-KEM variants, and SHA-256 across key sizes and quantum threat models.',
    to: '/comparison',
    cta: 'Compare Algorithms',
  },
];

const SOURCED_METRICS = [
  {
    code: 'FIPS-197',
    value: '256-bit',
    label: 'AES-GCM Key Strength',
    source: 'NIST FIPS 197 & SP 800-38D',
  },
  {
    code: 'BB84-QBER',
    value: '~25%',
    label: 'Expected Sifted QBER Under Full Intercept-Resend',
    source: 'Bennett & Brassard (1984) · 0.5 × 0.5',
  },
  {
    code: 'FIPS-203',
    value: '1,184 B',
    label: 'ML-KEM-768 Encapsulation Public Key',
    source: 'NIST FIPS 203 (Aug 2024)',
  },
  {
    code: 'NIST-PQC',
    value: '3 FIPS',
    label: 'Initial Post-Quantum Standards Published',
    source: 'FIPS 203, 204 & 205 (Aug 2024)',
  },
];

export function Home() {
  return (
    <div className="space-y-20 pb-8">
      {/* ASYMMETRIC TECHNICAL SPLIT HERO */}
      <section className="relative overflow-hidden border-b border-[var(--qsl-border)]">
        <QuantumParticles />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),transparent_68%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.95fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="cyan">
                  <Terminal className="h-3 w-3" aria-hidden="true" />
                  <span>Web Crypto + FIPS 203 ML-KEM</span>
                </Badge>
                <Badge tone="violet">Interactive Cryptography Research Lab</Badge>
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.06]">
                SECURING THE DIGITAL WORLD{' '}
                <span className="bg-gradient-to-r from-[var(--qsl-cyan)] to-[var(--qsl-violet)] bg-clip-text text-transparent">
                  BEYOND CLASSICAL COMPUTING
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--qsl-text-secondary)] sm:text-lg">
                Explore encryption, quantum communication and post-quantum security through
                interactive cryptographic experiments.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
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

              <DisclaimerBanner tone="info" title="Scientific Scope & Client Isolation">
                Standard Web Crypto and pure-TypeScript FIPS 203 ML-KEM run strictly inside your
                browser. The BB84 simulator is an educational classical model—no real quantum
                hardware or physical photon links are claimed.
              </DisclaimerBanner>
            </motion.div>

            {/* Right Column: Live Cryptographic Protocol Workbench */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <HeroWorkbench />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOURCED REFERENCE TELEMETRY STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCED_METRICS.map((item) => (
            <GlassCard
              key={item.label}
              padding="sm"
              cornerMarks
              techLabel={item.code}
              className="space-y-1.5"
            >
              <div className="font-display text-2xl font-bold text-[var(--qsl-cyan)]">
                {item.value}
              </div>
              <div className="text-sm font-medium text-[var(--qsl-text-primary)]">{item.label}</div>
              <div className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
                Ref: {item.source}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ARCHITECTURAL BENTO GRID: CRYPTOGRAPHIC PILLARS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Cryptographic Architecture"
          title="Modern Primitives & Quantum-Safe Building Blocks"
          subtitle="Structured separation between bulk symmetric encryption, public-key math, one-way hashes, simulated QKD, and NIST-standardized post-quantum KEMs."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CONCEPT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.title} to={card.to} className={`group block ${card.spanClass}`}>
                <GlassCard
                  cornerMarks
                  techLabel={card.techLabel}
                  className="h-full flex flex-col justify-between transition-all duration-200 group-hover:border-[var(--qsl-border-hover)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] text-[var(--qsl-cyan)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge tone={card.tone}>{card.badge}</Badge>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--qsl-text-primary)]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--qsl-cyan)] group-hover:gap-2.5 transition-all">
                    <span>OPEN MODULE</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE THREAT SURFACE SIMULATOR */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <AttackSurfaceToggle />

        <div className="grid gap-6 lg:grid-cols-2">
          <GlassCard accent="amber" cornerMarks techLabel="THREAT // SHOR vs GROVER" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="amber">Quantum Cryptanalysis</Badge>
              <ShieldAlert className="h-5 w-5 text-[var(--qsl-amber)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Why Quantum Computers Break RSA &amp; ECC—Yet Spare AES-256
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              Shor&apos;s algorithm (1994) uses Quantum Fourier Transform period finding to break
              integer factoring (RSA) and discrete logarithms (DH/ECDH/ECDSA) in polynomial time.
              Grover&apos;s algorithm (1996) offers only a quadratic search speedup, leaving
              256-bit AES and SHA-256 resilient under current cryptographic consensus.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--qsl-amber)]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Harvest-Now-Decrypt-Later (HNDL) motivates immediate KEM migration.</span>
            </div>
          </GlassCard>

          <GlassCard accent="violet" cornerMarks techLabel="TRANSITION // FIPS-203 · 204 · 205" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <Badge tone="violet">Post-Quantum Cryptography</Badge>
              <Atom className="h-5 w-5 text-[var(--qsl-violet)]" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Module-Lattice &amp; Hash-Based Standards Deployable in Software Today
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              NIST standardized <strong>ML-KEM</strong> (FIPS 203) for key establishment along with{' '}
              <strong>ML-DSA</strong> (FIPS 204) and <strong>SLH-DSA</strong> (FIPS 205) for digital
              signatures in August 2024—running on existing classical CPUs without quantum hardware.
            </p>
            <Link
              to="/pqc-lab"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--qsl-violet)] hover:underline"
            >
              <span>TEST REAL ML-KEM-512 / 768 / 1024</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* ENCRYPTION TECHNOLOGY PIPELINE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <SectionHeading
          eyebrow="Protocol Pipeline"
          title="Authenticated Encryption Architecture (AEAD)"
          subtitle="Click through each step of AES-256-GCM to trace how plaintext, a 256-bit secret key, and a non-repeating 96-bit IV produce confidentiality and authenticity."
          actions={
            <Link to="/encryption-lab">
              <Button variant="secondary" size="sm">
                Run AES-256-GCM Live
              </Button>
            </Link>
          }
        />
        <GlassCard cornerMarks>
          <EncryptionFlowDiagram />
        </GlassCard>
      </section>

      {/* FEATURED INTERACTIVE EXPERIMENTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Hands-On Bench"
          eyebrowTone="violet"
          title="Featured Interactive Laboratories"
          subtitle="Four client-side engineering modules—or press Ctrl+K anytime to jump directly to any lab, algorithm spec, or curriculum module."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {FEATURED_EXPERIMENTS.map((exp) => (
            <GlassCard
              key={exp.title}
              accent={exp.tone}
              cornerMarks
              techLabel={`${exp.id} // ${exp.tag}`}
              className="qsl-tech-stripe flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
                  {exp.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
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
