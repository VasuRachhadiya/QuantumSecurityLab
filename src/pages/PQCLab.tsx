import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Lock,
  RotateCcw,
  Shield,
  ShieldAlert,
  Unlock,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { CodeBlock } from '@/components/common/CodeBlock';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SecretField } from '@/components/common/SecretField';
import { SectionHeading } from '@/components/common/SectionHeading';
import { LatticeVisualizer } from '@/components/visualizations/LatticeVisualizer';
import { MLKEMFlowDiagram } from '@/components/visualizations/MLKEMFlowDiagram';
import { SecretBitGrid } from '@/components/visualizations/SecretBitGrid';
import {
  decapsulateMlKem,
  encapsulateMlKem,
  generateMlKemKeyPair,
  ML_KEM_SPECS,
  tamperBytesCopy,
  verifySharedSecrets,
} from '@/crypto/mlkem';
import type {
  MlKemDecapsulationResult,
  MlKemEncapsulationResult,
  MlKemKeyPair,
  MlKemVariant,
} from '@/types/crypto';
import { bytesToBase64, bytesToHex } from '@/utils/encoding';
import { cn } from '@/utils/cn';

const VARIANTS: MlKemVariant[] = ['ML-KEM-512', 'ML-KEM-768', 'ML-KEM-1024'];

export function PQCLab() {
  const [variant, setVariant] = useState<MlKemVariant>('ML-KEM-768');
  const [encoding, setEncoding] = useState<'hex' | 'base64'>('hex');
  const [keyPair, setKeyPair] = useState<MlKemKeyPair | null>(null);
  const [encapResult, setEncapResult] = useState<MlKemEncapsulationResult | null>(null);
  const [transmittedCiphertext, setTransmittedCiphertext] = useState<Uint8Array | null>(null);
  const [isTampered, setIsTampered] = useState(false);
  const [decapResult, setDecapResult] = useState<MlKemDecapsulationResult | null>(null);
  const [timingMs, setTimingMs] = useState<{ keygen?: string; encap?: string; decap?: string }>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const spec = ML_KEM_SPECS[variant];

  const formatBytes = (bytes: Uint8Array | undefined | null) => {
    if (!bytes) return '';
    return encoding === 'hex' ? bytesToHex(bytes) : bytesToBase64(bytes);
  };

  const activeStep = useMemo(() => {
    if (decapResult) return 3;
    if (encapResult) return 2;
    if (keyPair) return 1;
    return 0;
  }, [decapResult, encapResult, keyPair]);

  const secretsMatch = useMemo(() => {
    if (!encapResult || !decapResult) return null;
    return verifySharedSecrets(encapResult.sharedSecret, decapResult.sharedSecret);
  }, [decapResult, encapResult]);

  const handleVariantChange = (next: MlKemVariant) => {
    setVariant(next);
    setKeyPair(null);
    setEncapResult(null);
    setTransmittedCiphertext(null);
    setIsTampered(false);
    setDecapResult(null);
    setTimingMs({});
    setErrorMsg(null);
  };

  const handleKeyGen = () => {
    try {
      setErrorMsg(null);
      const t0 = performance.now();
      const kp = generateMlKemKeyPair(variant);
      const t1 = performance.now();
      setKeyPair(kp);
      setEncapResult(null);
      setTransmittedCiphertext(null);
      setIsTampered(false);
      setDecapResult(null);
      setTimingMs({ keygen: Math.max(0.1, t1 - t0).toFixed(2) });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'ML-KEM key generation failed.');
    }
  };

  const handleEncapsulate = () => {
    try {
      setErrorMsg(null);
      const kp = keyPair ?? generateMlKemKeyPair(variant);
      if (!keyPair) {
        setKeyPair(kp);
      }
      const t0 = performance.now();
      const res = encapsulateMlKem(variant, kp.publicKey);
      const t1 = performance.now();
      setEncapResult(res);
      setTransmittedCiphertext(res.ciphertext);
      setIsTampered(false);
      setDecapResult(null);
      setTimingMs((prev) => ({ ...prev, encap: Math.max(0.1, t1 - t0).toFixed(2) }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'ML-KEM encapsulation failed.');
    }
  };

  const handleToggleTamper = () => {
    if (!encapResult) return;
    setErrorMsg(null);
    if (isTampered) {
      setTransmittedCiphertext(encapResult.ciphertext);
      setIsTampered(false);
    } else {
      setTransmittedCiphertext(tamperBytesCopy(encapResult.ciphertext, 10));
      setIsTampered(true);
    }
    setDecapResult(null);
  };

  const handleDecapsulate = () => {
    try {
      setErrorMsg(null);
      if (!keyPair || !transmittedCiphertext) {
        setErrorMsg('Generate keys and encapsulate a shared secret before decapsulating.');
        return;
      }
      const t0 = performance.now();
      const res = decapsulateMlKem(variant, transmittedCiphertext, keyPair.secretKey);
      const t1 = performance.now();
      setDecapResult(res);
      setTimingMs((prev) => ({ ...prev, decap: Math.max(0.1, t1 - t0).toFixed(2) }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'ML-KEM decapsulation failed.');
    }
  };

  const handleRunCompleteHandshake = () => {
    try {
      setErrorMsg(null);
      const t0 = performance.now();
      const kp = generateMlKemKeyPair(variant);
      const t1 = performance.now();
      const enc = encapsulateMlKem(variant, kp.publicKey);
      const t2 = performance.now();
      const dec = decapsulateMlKem(variant, enc.ciphertext, kp.secretKey);
      const t3 = performance.now();
      setKeyPair(kp);
      setEncapResult(enc);
      setTransmittedCiphertext(enc.ciphertext);
      setIsTampered(false);
      setDecapResult(dec);
      setTimingMs({
        keygen: Math.max(0.1, t1 - t0).toFixed(2),
        encap: Math.max(0.1, t2 - t1).toFixed(2),
        decap: Math.max(0.1, t3 - t2).toFixed(2),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'ML-KEM handshake failed.');
    }
  };

  const handleReset = () => {
    setKeyPair(null);
    setEncapResult(null);
    setTransmittedCiphertext(null);
    setIsTampered(false);
    setDecapResult(null);
    setTimingMs({});
    setErrorMsg(null);
  };

  const sizeChartData = useMemo(
    () =>
      VARIANTS.map((v) => ({
        name: v,
        publicKey: ML_KEM_SPECS[v].publicKeyBytes,
        ciphertext: ML_KEM_SPECS[v].ciphertextBytes,
        secretKey: ML_KEM_SPECS[v].secretKeyBytes,
      })),
    []
  );

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="violet">NIST FIPS 203 · ML-KEM</Badge>
          <Badge tone="emerald">Powered by @noble/post-quantum</Badge>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Post-Quantum Cryptography Laboratory
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Run live Module-Lattice Key Encapsulation Mechanism (ML-KEM) operations across security
          categories 1, 3, and 5—producing real lattice public keys, secret keys, ciphertexts, and
          32-byte shared secrets locally in your browser.
        </p>

        <DisclaimerBanner tone="warning" title="Scope & Architectural Clarity">
          <ul className="list-disc pl-4 space-y-1">
            <li>
              <strong>Key Encapsulation, Not Direct Bulk Encryption:</strong> ML-KEM establishes a
              fixed 32-byte shared secret—it is <em>not</em> a drop-in replacement for AES. Real
              messaging systems pass that shared secret through a Key Derivation Function (KDF) into
              an authenticated symmetric construction such as AES-256-GCM.
            </li>
            <li>
              <strong>Educational Environment:</strong> This browser demonstration executes real
              FIPS 203 math via <code>@noble/post-quantum</code> for learning, and does not
              constitute production-grade cryptographic infrastructure.
            </li>
          </ul>
        </DisclaimerBanner>
      </section>

      {/* Parameter Selector & Pipeline Diagram */}
      <GlassCard
        accent="violet"
        cornerMarks
        techLabel={`KEM // ${variant} · FIPS 203 WORKBENCH`}
        className="space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select ML-KEM variant">
            {VARIANTS.map((v) => {
              const vSpec = ML_KEM_SPECS[v];
              const active = v === variant;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => handleVariantChange(v)}
                  className={cn(
                    'rounded-xl border px-3.5 py-2 text-left transition-all cursor-pointer',
                    active
                      ? 'border-[var(--qsl-violet)] bg-[var(--qsl-violet-soft)] text-[var(--qsl-text-primary)]'
                      : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)] hover:border-[var(--qsl-border-hover)]'
                  )}
                >
                  <div className="font-display text-sm font-bold">{v}</div>
                  <div className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
                    Category {vSpec.nistCategory} · PK {vSpec.publicKeyBytes}B
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setEncoding('hex')}
                className={cn(
                  'rounded-md px-2.5 py-1 cursor-pointer',
                  encoding === 'hex'
                    ? 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)] font-semibold'
                    : 'text-[var(--qsl-text-muted)]'
                )}
              >
                Hex
              </button>
              <button
                type="button"
                onClick={() => setEncoding('base64')}
                className={cn(
                  'rounded-md px-2.5 py-1 cursor-pointer',
                  encoding === 'base64'
                    ? 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)] font-semibold'
                    : 'text-[var(--qsl-text-muted)]'
                )}
              >
                Base64
              </button>
            </div>

            <Button
              variant="violet"
              size="sm"
              onClick={handleRunCompleteHandshake}
              icon={<Zap className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Run Full Handshake
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Reset
            </Button>
          </div>
        </div>

        {/* Spec Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
            <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">Public Key Size</div>
            <div className="font-mono text-lg font-bold text-[var(--qsl-cyan)]">
              {spec.publicKeyBytes} bytes
            </div>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
            <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">Secret Key Size</div>
            <div className="font-mono text-lg font-bold text-[var(--qsl-amber)]">
              {spec.secretKeyBytes} bytes
            </div>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
            <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">Ciphertext Size</div>
            <div className="font-mono text-lg font-bold text-[var(--qsl-violet)]">
              {spec.ciphertextBytes} bytes
            </div>
          </div>
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
            <div className="text-[11px] uppercase text-[var(--qsl-text-muted)]">Shared Secret</div>
            <div className="font-mono text-lg font-bold text-[var(--qsl-emerald)]">
              {spec.sharedSecretBytes} bytes (256-bit)
            </div>
          </div>
        </div>

        <MLKEMFlowDiagram variant={variant} activeStep={activeStep} />

        {/* Interactive Step Controls */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Step 1: KeyGen */}
          <div className="space-y-3 rounded-2xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-violet)]">
                Step 1 · Key Generation {timingMs.keygen ? `(${timingMs.keygen} ms)` : ''}
              </span>
              <Badge tone={keyPair ? 'emerald' : 'neutral'}>
                {keyPair ? 'Generated' : 'Pending'}
              </Badge>
            </div>
            <p className="text-xs text-[var(--qsl-text-muted)]">
              Recipient (Alice) generates an {variant} lattice key pair.
            </p>
            <Button
              variant="violet"
              size="sm"
              className="w-full"
              onClick={handleKeyGen}
              icon={<KeyRound className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Generate {variant} Key Pair
            </Button>

            <CodeBlock
              label={`Public Key (${encoding.toUpperCase()})`}
              value={formatBytes(keyPair?.publicKey)}
              meta={keyPair ? `${keyPair.publicKey.length} B` : undefined}
              maxHeightClass="max-h-28"
              emptyText="Public encapsulation key appears here."
            />

            <SecretField
              label={`Private / Secret Key (${encoding.toUpperCase()})`}
              value={formatBytes(keyPair?.secretKey)}
              byteCount={keyPair?.secretKey.length}
              warningText="Sensitive private decapsulation key—must stay isolated in recipient memory."
              copyLabel="Copy Secret Key"
              multiline
            />
          </div>

          {/* Step 2: Encapsulation */}
          <div className="space-y-3 rounded-2xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-cyan)]">
                Step 2 · Encapsulation {timingMs.encap ? `(${timingMs.encap} ms)` : ''}
              </span>
              <Badge tone={encapResult ? 'emerald' : 'neutral'}>
                {encapResult ? 'Encapsulated' : 'Pending'}
              </Badge>
            </div>
            <p className="text-xs text-[var(--qsl-text-muted)]">
              Sender (Bob) encapsulates a fresh 256-bit secret using Alice&apos;s public key.
            </p>
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={handleEncapsulate}
              icon={<Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Encapsulate Shared Secret
            </Button>

            <CodeBlock
              label={`Encapsulation Ciphertext (${encoding.toUpperCase()})`}
              value={formatBytes(transmittedCiphertext)}
              meta={
                transmittedCiphertext
                  ? `${transmittedCiphertext.length} B${isTampered ? ' · TAMPERED' : ''}`
                  : undefined
              }
              maxHeightClass="max-h-28"
              emptyText="Ciphertext c appears here after encapsulation."
            />

            <Button
              variant={isTampered ? 'secondary' : 'danger'}
              size="sm"
              className="w-full"
              disabled={!encapResult}
              onClick={handleToggleTamper}
              icon={<AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              {isTampered
                ? 'Restore Untampered Ciphertext'
                : 'Simulate 1-Byte Ciphertext Tampering'}
            </Button>

            <SecretField
              label={`Original Shared Secret (Bob · ${encoding.toUpperCase()})`}
              value={formatBytes(encapResult?.sharedSecret)}
              byteCount={encapResult?.sharedSecret.length}
              warningText="Derived 32-byte secret key material—feed into a KDF + AES-256-GCM."
              copyLabel="Copy Bob Secret"
            />
          </div>

          {/* Step 3: Decapsulation & Verification */}
          <div className="space-y-3 rounded-2xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--qsl-emerald)]">
                Step 3 · Decapsulation {timingMs.decap ? `(${timingMs.decap} ms)` : ''}
              </span>
              <Badge
                tone={
                  secretsMatch === null
                    ? 'neutral'
                    : secretsMatch
                    ? 'emerald'
                    : 'rose'
                }
              >
                {secretsMatch === null ? 'Pending' : secretsMatch ? 'Verified Match' : 'Mismatch'}
              </Badge>
            </div>
            <p className="text-xs text-[var(--qsl-text-muted)]">
              Alice applies her secret key to the received ciphertext to recover the 32-byte secret.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              disabled={!keyPair || !transmittedCiphertext}
              onClick={handleDecapsulate}
              icon={<Unlock className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              Decapsulate Ciphertext
            </Button>

            <SecretField
              label={`Decapsulated Shared Secret (Alice · ${encoding.toUpperCase()})`}
              value={formatBytes(decapResult?.sharedSecret)}
              byteCount={decapResult?.sharedSecret.length}
              warningText="Recipient shared secret derived from (ciphertext, secretKey)."
              copyLabel="Copy Alice Secret"
            />

            {secretsMatch === true && (
              <div
                role="status"
                className="rounded-xl border border-[var(--qsl-emerald)]/45 bg-[var(--qsl-emerald)]/12 p-3.5 space-y-1 text-xs"
              >
                <div className="flex items-center gap-1.5 font-bold text-[var(--qsl-emerald)]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>VERIFIED: Shared Secrets Match (256-bit)</span>
                </div>
                <p className="text-[var(--qsl-text-secondary)]">
                  Alice and Bob hold identical 32-byte secrets suitable for key derivation (HKDF)
                  followed by AES-256-GCM symmetric encryption.
                </p>
              </div>
            )}

            {secretsMatch === false && (
              <div
                role="alert"
                className="rounded-xl border border-[var(--qsl-rose)]/45 bg-[var(--qsl-rose)]/12 p-3.5 space-y-1 text-xs"
              >
                <div className="flex items-center gap-1.5 font-bold text-[var(--qsl-rose)]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>MISMATCH: Implicit Rejection Triggered</span>
                </div>
                <p className="text-[var(--qsl-text-secondary)]">
                  Because the ciphertext was altered, FIPS 203 ML-KEM returned an unpredictable
                  pseudorandom key rather than Bob&apos;s secret—protecting against chosen-ciphertext
                  oracle leaks.
                </p>
              </div>
            )}
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs text-[var(--qsl-rose)]">
            {errorMsg}
          </p>
        )}

        {/* Dual Visual Bit-Matrix Fingerprint Comparison */}
        {(encapResult || decapResult) && (
          <div className="grid gap-4 md:grid-cols-2">
            <SecretBitGrid
              bytes={encapResult?.sharedSecret ?? null}
              label="Bob Encapsulated Secret"
              accent="cyan"
            />
            <SecretBitGrid
              bytes={decapResult?.sharedSecret ?? null}
              label="Alice Decapsulated Secret"
              accent={secretsMatch === false ? 'rose' : 'emerald'}
            />
          </div>
        )}
      </GlassCard>

      {/* Geometric MLWE Lattice Visualizer */}
      <LatticeVisualizer />

      {/* Parameter Footprint Visualization */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="FIPS 203 Footprint"
          eyebrowTone="cyan"
          title="ML-KEM-512 vs ML-KEM-768 vs ML-KEM-1024 Size Scaling"
          subtitle="All three variants produce a 32-byte shared secret while scaling lattice dimension k = 2, 3, 4 across NIST security categories 1, 3, and 5."
        />
        <GlassCard>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 280 }}>
              <BarChart data={sizeChartData} margin={{ top: 10, right: 20, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} unit=" B" />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1020',
                    borderColor: 'rgba(148,163,184,0.25)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="publicKey" name="Public Key (B)" fill="#00D9FF" radius={[5, 5, 0, 0]} />
                <Bar dataKey="ciphertext" name="Ciphertext (B)" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
                <Bar dataKey="secretKey" name="Secret Key (B)" fill="#F59E0B" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </section>

      {/* Educational Section: ML-DSA, SLH-DSA, and RSA/ECC Impact */}
      <section className="space-y-6">
        <SectionHeading
          eyebrow="Broader PQC Ecosystem"
          eyebrowTone="violet"
          title="Post-Quantum Signatures & Classical Asymmetric Impact"
          subtitle="Securing key establishment with ML-KEM is only half of the migration—digital signatures and certificates must also transition."
        />

        <div className="grid gap-5 md:grid-cols-3">
          <GlassCard accent="violet" className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge tone="violet">NIST FIPS 204</Badge>
              <Shield className="h-5 w-5 text-[var(--qsl-violet)]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold">ML-DSA (Module-Lattice Signatures)</h3>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
              Formerly CRYSTALS-Dilithium, ML-DSA is NIST&apos;s primary general-purpose post-quantum
              digital signature standard (ML-DSA-44, 65, 87). It protects TLS certificates, API
              tokens, and code signing against Shor&apos;s algorithm.
            </p>
          </GlassCard>

          <GlassCard accent="cyan" className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge tone="cyan">NIST FIPS 205</Badge>
              <Shield className="h-5 w-5 text-[var(--qsl-cyan)]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold">SLH-DSA (Stateless Hash Signatures)</h3>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
              Formerly SPHINCS+, SLH-DSA relies solely on conservative cryptographic hash
              assumptions rather than structured lattices. Its larger signatures and slower signing
              make it an ideal fallback for long-lived root certificates and firmware.
            </p>
          </GlassCard>

          <GlassCard accent="rose" className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge tone="rose">Legacy Threat</Badge>
              <ShieldAlert className="h-5 w-5 text-[var(--qsl-rose)]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-bold">Impact on RSA &amp; Elliptic Curves</h3>
            <p className="text-sm leading-relaxed text-[var(--qsl-text-muted)]">
              Shor&apos;s algorithm efficiently solves both integer factorization (RSA) and discrete
              logarithms over finite fields and elliptic curves (ECDH, ECDSA, Ed25519). Even large
              4096-bit RSA or 384-bit ECC keys scale polynomially against fault-tolerant quantum
              computers.
            </p>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
