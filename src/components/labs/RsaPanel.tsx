import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldAlert,
  Unlock,
} from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { CodeBlock } from '@/components/common/CodeBlock';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SecretField } from '@/components/common/SecretField';
import {
  calculateRsaOaepMaxBytes,
  decryptRsaOaep,
  encryptRsaOaep,
  generateRsaOaepKeyPair,
} from '@/crypto/rsa';
import type { RsaKeyPairExport, RsaModulusBits } from '@/types/crypto';
import { utf8ToBytes } from '@/utils/encoding';

export function RsaPanel() {
  const [modulusBits, setModulusBits] = useState<RsaModulusBits>(2048);
  const [keyPair, setKeyPair] = useState<RsaKeyPairExport | null>(null);
  const [plaintext, setPlaintext] = useState('Symmetric session key wrapper demo: K=0x9F4A...');
  const [ciphertextBase64, setCiphertextBase64] = useState('');
  const [decryptedText, setDecryptedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const currentByteLength = utf8ToBytes(plaintext).length;
  const maxBytes = calculateRsaOaepMaxBytes(keyPair?.modulusBits ?? modulusBits);

  const handleGenerateKeys = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setLoading(true);
    try {
      const generated = await generateRsaOaepKeyPair(modulusBits);
      setKeyPair(generated);
      setCiphertextBase64('');
      setDecryptedText('');
      setStatusMsg(
        `Generated ${modulusBits}-bit RSA-OAEP (SHA-256) key pair via Web Crypto API.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to generate RSA key pair.');
    } finally {
      setLoading(false);
    }
  };

  const handleEncrypt = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setDecryptedText('');
    setLoading(true);
    try {
      let activePair = keyPair;
      if (!activePair) {
        activePair = await generateRsaOaepKeyPair(modulusBits);
        setKeyPair(activePair);
      }
      const res = await encryptRsaOaep(
        plaintext,
        activePair.publicKeyCrypto,
        activePair.modulusBits
      );
      setCiphertextBase64(res.ciphertextBase64);
      setStatusMsg(
        `Encrypted ${res.plaintextByteLength} bytes with Public Key into ${res.ciphertextByteLength}-byte RSA-OAEP block.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'RSA encryption failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setDecryptedText('');
    if (!keyPair) {
      setErrorMsg('Generate an RSA key pair and encrypt a payload first.');
      return;
    }
    if (!ciphertextBase64.trim()) {
      setErrorMsg('No RSA ciphertext available to decrypt.');
      return;
    }
    setLoading(true);
    try {
      const recovered = await decryptRsaOaep(ciphertextBase64, keyPair.privateKeyCrypto);
      setDecryptedText(recovered);
      setStatusMsg('Decrypted ciphertext successfully using the matching Private Key.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'RSA decryption failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestWrongPrivateKey = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!ciphertextBase64.trim()) {
      setErrorMsg('Encrypt a message first before testing a mismatched private key.');
      return;
    }
    setLoading(true);
    try {
      const unrelatedPair = await generateRsaOaepKeyPair(2048);
      await decryptRsaOaep(ciphertextBase64, unrelatedPair.privateKeyCrypto);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `Expected mismatch verified: ${err.message}`
          : 'Decryption failed with wrong key as expected.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setKeyPair(null);
    setCiphertextBase64('');
    setDecryptedText('');
    setErrorMsg(null);
    setStatusMsg('Cleared RSA key pair and ciphertext from browser memory.');
  };

  return (
    <div className="space-y-6">
      <GlassCard accent="amber" className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="amber">Asymmetric Public-Key Encryption</Badge>
              <Badge tone="neutral">Web Crypto RSA-OAEP · SHA-256</Badge>
            </div>
            <h2 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
              RSA-OAEP Public / Private Key Demonstration
            </h2>
            <p className="text-sm text-[var(--qsl-text-muted)]">
              Generates an extractable RSA-OAEP key pair with SHA-256 padding. Encrypt with the
              public key and decrypt exclusively with the private key.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset
          </Button>
        </div>

        {/* Key Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-4">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="rsa-bits" className="text-xs font-semibold uppercase tracking-wider">
              Modulus Key Size:
            </label>
            <select
              id="rsa-bits"
              value={modulusBits}
              onChange={(e) => setModulusBits(Number(e.target.value) as RsaModulusBits)}
              className="h-9 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-3 text-xs font-mono text-[var(--qsl-text-primary)]"
            >
              <option value={2048}>2048-bit (Fast · Max 190 B)</option>
              <option value={4096}>4096-bit (Larger · Max 446 B)</option>
            </select>
          </div>

          <Button
            variant="primary"
            loading={loading}
            onClick={() => void handleGenerateKeys()}
            icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
          >
            Generate RSA-OAEP Key Pair
          </Button>
        </div>

        {/* Exported Keys */}
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock
            label="Public Key (SPKI PEM — Shareable)"
            value={keyPair?.publicKeyPem ?? ''}
            meta={keyPair ? `RSA-${keyPair.modulusBits}` : undefined}
            maxHeightClass="max-h-40"
            emptyText="Click 'Generate RSA-OAEP Key Pair' to create a public key."
          />
          <SecretField
            label="Private Key (PKCS#8 PEM — Secret)"
            value={keyPair?.privateKeyPem ?? ''}
            warningText="Private key must remain secret on the decrypting endpoint. Never log or send externally."
            copyLabel="Copy Private PEM"
            multiline
          />
        </div>

        {/* Encrypt / Decrypt */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="rsa-plaintext" className="text-sm font-semibold">
                Short Plaintext Payload (e.g., wrapped secret)
              </label>
              <span
                className={`font-mono text-xs ${
                  currentByteLength > maxBytes
                    ? 'text-[var(--qsl-rose)] font-semibold'
                    : 'text-[var(--qsl-text-muted)]'
                }`}
              >
                {currentByteLength} / {maxBytes} bytes max
              </span>
            </div>
            <textarea
              id="rsa-plaintext"
              rows={3}
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3 text-sm text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
            />
            <Button
              variant="primary"
              loading={loading}
              onClick={() => void handleEncrypt()}
              icon={<Lock className="h-4 w-4" aria-hidden="true" />}
            >
              Encrypt with Public Key
            </Button>

            <CodeBlock
              label="RSA-OAEP Ciphertext (Base64)"
              value={ciphertextBase64}
              meta={ciphertextBase64 ? `${keyPair?.modulusBits ?? modulusBits}-bit block` : undefined}
            />
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Private Key Decryption &amp; Verification</div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                loading={loading}
                onClick={() => void handleDecrypt()}
                icon={<Unlock className="h-4 w-4" aria-hidden="true" />}
              >
                Decrypt with Private Key
              </Button>
              <Button
                variant="danger"
                loading={loading}
                onClick={() => void handleTestWrongPrivateKey()}
                icon={<ShieldAlert className="h-4 w-4" aria-hidden="true" />}
              >
                Test Wrong Private Key
              </Button>
            </div>

            {decryptedText ? (
              <div className="rounded-xl border border-[var(--qsl-emerald)]/40 bg-[var(--qsl-emerald)]/10 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--qsl-emerald)]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Recovered Plaintext</span>
                </div>
                <p className="text-sm text-[var(--qsl-text-primary)] break-words">{decryptedText}</p>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--qsl-border)] p-4 text-xs text-[var(--qsl-text-muted)]">
                Decrypt ciphertext using the active private key to confirm round-trip recovery.
              </div>
            )}
          </div>
        </div>

        <DisclaimerBanner tone="warning" title="RSA Limitations & Quantum Vulnerability">
          <ul className="list-disc pl-4 space-y-1">
            <li>
              <strong>Strict Payload Limit:</strong> RSA-2048 with OAEP-SHA256 can encrypt at most
              190 bytes directly (<code>k − 2·hLen − 2</code>). Real protocols encrypt bulk data
              with AES-GCM and only wrap keys asymmetrically.
            </li>
            <li>
              <strong>Quantum Vulnerability:</strong> Shor&apos;s algorithm solves integer
              factorization in polynomial time on a sufficiently powerful fault-tolerant quantum
              computer—motivating migration toward NIST FIPS 203 ML-KEM.
            </li>
          </ul>
        </DisclaimerBanner>

        {statusMsg && !errorMsg && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-[var(--qsl-emerald)]/35 bg-[var(--qsl-emerald)]/10 px-4 py-2.5 text-xs text-[var(--qsl-emerald)]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[var(--qsl-rose)]/45 bg-[var(--qsl-rose)]/12 px-4 py-2.5 text-xs text-[var(--qsl-rose)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
