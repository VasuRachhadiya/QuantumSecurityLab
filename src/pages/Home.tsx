import { useState } from 'react';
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
import { BlochSphere } from '@/components/visualizations/BlochSphere';
import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import { HeroWorkbench } from '@/components/visualizations/HeroWorkbench';
import { LatticeVisualizer } from '@/components/visualizations/LatticeVisualizer';
import { MLKEMFlowDiagram } from '@/components/visualizations/MLKEMFlowDiagram';
import { QuantumParticles } from '@/components/visualizations/QuantumParticles';
import { cn } from '@/utils/cn';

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
    label: 'Intercept-Resend Sifted QBER',
    source: 'Bennett & Brassard (1984)',
  },
  {
    code: 'FIPS-203',
    value: '1,184 B',
    label: 'ML-KEM-768 Public Key Size',
    source: 'NIST FIPS 203 (Aug 2024)',
  },
  {
    code: 'NIST-PQC',
    value: '3 FIPS',
    label: 'Published PQC Standards',
    source: 'FIPS 203, 204 & 205 (2024)',
  },
];

type ShowcaseKey = 'encryption' | 'quantum' | 'pqc' | 'comparison';

const LAB_SHOWCASE: Array<{
  key: ShowcaseKey;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  to: string;
  cta: string;
}> = [
  {
    key: 'encryption',
    code: '01 // WEBCRYPTO',
    title: 'Encryption Playground',
    subtitle: 'AES-256-GCM · SHA-256 · RSA-OAEP',
    description:
      'Inspect live AEAD frame boundaries, generate CSPRNG keys, verify SHA-256 bit avalanches nibble-by-nibble, and test RSA-OAEP payload bounds.',
    to: '/encryption-lab',
    cta: 'Open Encryption Lab',
  },
  {
    key: 'quantum',
    code: '02 // QKD SIM',
    title: 'BB84 Quantum Simulator',
    subtitle: 'Alice · Bob · Eve Optical Model',
    description:
      'Manipulate qubit states on a 3D-projected Bloch sphere and step through polarized photon channels with toggleable Eve interception.',
    to: '/quantum-lab',
    cta: 'Launch Quantum Lab',
  },
  {
    key: 'pqc',
    code: '03 // FIPS 203',
    title: 'Post-Quantum ML-KEM Lab',
    subtitle: 'ML-KEM-512 · 768 · 1024',
    description:
      'Execute live Module-Lattice key encapsulation and verify implicit rejection against tampered ciphertexts using @noble/post-quantum.',
    to: '/pqc-lab',
    cta: 'Open PQC Lab',
  },
  {
    key: 'comparison',
    code: '04 // MATRIX',
    title: 'Algorithm Comparison',
    subtitle: '7 Primitives · Shor vs Grover',
    description:
      'Filter symmetric AEAD, asymmetric encryption, key exchange, post-quantum KEMs, and one-way digests without conflating roles.',
    to: '/comparison',
    cta: 'Compare Algorithms',
  },
];

export function Home() {
  const [activeShowcase, setActiveShowcase] = useState<ShowcaseKey>('encryption');
  const currentStage = LAB_SHOWCASE.find((item) => item.key === activeShowcase) ?? LAB_SHOWCASE[0]!;

  return (
    <div className="space-y-24 pb-8">
      {/* ASYMMETRIC TECHNICAL SPLIT HERO */}
      <section className="relative overflow-hidden border-b border-[var(--qsl-border)]">
        <QuantumParticles />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),transparent_68%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-22">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.98fr] lg:items-center">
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

              <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.06]">
                SECURING THE DIGITAL WORLD{' '}
                <span className="bg-gradient-to-r from-[var(--qsl-cyan)] via-[#58B9FF] to-[var(--qsl-violet)] bg-clip-text text-transparent">
                  BEYOND CLASSICAL COMPUTING
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--qsl-text-secondary)] sm:text-lg">
                Explore encryption, quantum communication and post-quantum security through
                interactive cryptographic experiments.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/encryption-lab">
                  <Button
                    size="lg"
                    variant="primary"
                    icon={<Lock className="h-4 w-4" aria-hidden="true" />}
                  >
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
                Standard Web Crypto and pure-TypeScript FIPS 203 ML-KEM execute locally inside your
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

      {/* ARCHITECTURAL HAIRLINE REFERENCE METRIC STRIP */}
      <section aria-label="Sourced Reference Specifications" className="-mt-24 border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/55 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl divide-y divide-[var(--qsl-border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SOURCED_METRICS.map((item) => (
            <div key={item.label} className="px-6 py-6 space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--qsl-text-muted)]">
                {item.code}
              </div>
              <div className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-cyan)]">
                {item.value}
              </div>
              <div className="text-sm font-medium text-[var(--qsl-text-primary)]">{item.label}</div>
              <div className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
                {item.source}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE 4-STAGE LABORATORY DECK */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Interactive Architecture"
          eyebrowTone="violet"
          title="Inside the Quantum Security Laboratory"
          subtitle="Select a laboratory module to preview its live protocol mechanics, or jump directly into full experimentation."
        />

        <div className="qsl-glass overflow-hidden rounded-2xl border border-[var(--qsl-border)]">
          <div className="grid lg:grid-cols-[310px_1fr]">
            {/* Left Selector Rail */}
            <div className="border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-code)]/70 p-3 lg:border-b-0 lg:border-r space-y-1.5">
              {LAB_SHOWCASE.map((item) => {
                const active = item.key === activeShowcase;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveShowcase(item.key)}
                    className={cn(
                      'relative w-full rounded-xl p-3.5 text-left transition-colors cursor-pointer',
                      active
                        ? 'text-[var(--qsl-text-primary)]'
                        : 'text-[var(--qsl-text-muted)] hover:bg-[var(--qsl-bg-surface)]/70 hover:text-[var(--qsl-text-primary)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="home-lab-selector"
                        className="absolute inset-0 rounded-xl border border-[var(--qsl-cyan)]/40 bg-[var(--qsl-cyan-soft)]/60"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <div className="relative z-10 space-y-1">
                      <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--qsl-cyan)]">
                        {item.code}
                      </div>
                      <div className="font-display text-sm font-bold">{item.title}</div>
                      <div className="font-mono text-[11px] opacity-80">{item.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Preview Stage */}
            <div className="p-5 sm:p-7 space-y-5 bg-[var(--qsl-bg-surface)]/45">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl space-y-1.5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--qsl-violet)]">
                    {currentStage.subtitle}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
                    {currentStage.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
                    {currentStage.description}
                  </p>
                </div>
                <Link to={currentStage.to}>
                  <Button
                    variant={currentStage.key === 'pqc' ? 'violet' : 'primary'}
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    {currentStage.cta}
                  </Button>
                </Link>
              </div>

              {activeShowcase === 'encryption' && <EncryptionFlowDiagram compact />}
              {activeShowcase === 'quantum' && <BlochSphere compact />}
              {activeShowcase === 'pqc' && <MLKEMFlowDiagram variant="ML-KEM-768" activeStep={3} />}
              {activeShowcase === 'comparison' && <LatticeVisualizer />}
            </div>
          </div>
        </div>
      </section>

      {/* CRYPTOGRAPHIC PILLARS BENTO GRID */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Core Primitives"
          title="End-to-End Cryptographic Landscape"
          subtitle="Clear separation between symmetric encryption, public-key transport, cryptographic hashing, simulated QKD, and post-quantum KEMs."
          actions={
            <Link to="/comparison">
              <Button
                variant="secondary"
                size="sm"
                icon={<GitCompare className="h-4 w-4" aria-hidden="true" />}
              >
                Open Comparison Matrix
              </Button>
            </Link>
          }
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
                    <span>EXPLORE MODULE</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE THREAT SURFACE & PQC TRANSITION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <AttackSurfaceToggle />

        <div className="grid gap-8 border-t border-[var(--qsl-border)] pt-10 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--qsl-amber)]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Quantum Cryptanalysis · Shor (1994) &amp; Grover (1996)</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Why Quantum Computers Break RSA &amp; ECC—Yet Spare AES-256
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              Shor&apos;s algorithm uses Quantum Fourier Transform period finding to break integer
              factorization (RSA) and discrete logarithms (DH/ECDH/ECDSA) in polynomial time.
              Grover&apos;s algorithm offers only a quadratic search speedup, leaving 256-bit AES and
              SHA-256 resilient under current cryptographic consensus.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--qsl-amber)]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>Harvest-Now-Decrypt-Later (HNDL) motivates immediate KEM migration.</span>
            </div>
          </div>

          <div className="space-y-3 lg:border-l lg:border-[var(--qsl-border)] lg:pl-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--qsl-violet)]">
              <Atom className="h-4 w-4" aria-hidden="true" />
              <span>Post-Quantum Cryptography · NIST FIPS 203 / 204 / 205</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--qsl-text-primary)]">
              Module-Lattice &amp; Hash-Based Standards Deployable Today
            </h2>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-secondary)]">
              NIST standardized <strong>ML-KEM</strong> (FIPS 203) for key establishment along with{' '}
              <strong>ML-DSA</strong> (FIPS 204) and <strong>SLH-DSA</strong> (FIPS 205) for digital
              signatures in August 2024—running on existing classical processors without specialized
              quantum hardware.
            </p>
            <Link
              to="/pqc-lab"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--qsl-violet)] hover:underline"
            >
              <span>TEST REAL ML-KEM-512 / 768 / 1024</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
