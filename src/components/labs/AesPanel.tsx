import { useRef, useState } from 'react';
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
import { GlassCard } from '@/components/common/GlassCard';
import { SecretField } from '@/components/common/SecretField';
import { Tooltip } from '@/components/common/Tooltip';
import { EncryptionFlowDiagram } from '@/components/visualizations/EncryptionFlowDiagram';
import {
  decryptAes256Gcm,
  encryptAes256Gcm,
  generateAes256Key,
  parseAes256Key,
} from '@/crypto/aes';
import type { AesEncryptResult, AesGeneratedKey } from '@/types/crypto';

export function AesPanel() {
  const [plaintext, setPlaintext] = useState(
    'Quantum Security Lab verifies authenticated encryption locally in browser memory.'
  );
  const [aesKey, setAesKey] = useState<AesGeneratedKey | null>(null);
  const [customDecryptKey, setCustomDecryptKey] = useState('');
  const [keyFormat, setKeyFormat] = useState<'base64' | 'hex'>('base64');
  const [encryptResult, setEncryptResult] = useState<AesEncryptResult | null>(null);
  const [ciphertextInput, setCiphertextInput] = useState('');
  const [ivInput, setIvInput] = useState('');
  const [decryptedOutput, setDecryptedOutput] = useState('');
  const [isDecryptVerified, setIsDecryptVerified] = useState(false);
  const [execTimeMs, setExecTimeMs] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const usedIvsRef = useRef<Set<string>>(new Set());

  const handleGenerateKey = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setLoading(true);
    try {
      const generated = await generateAes256Key();
      usedIvsRef.current = new Set();
      setAesKey(generated);
      setCustomDecryptKey(keyFormat === 'base64' ? generated.keyBase64 : generated.keyHex);
      setEncryptResult(null);
      setCiphertextInput('');
      setIvInput('');
      setDecryptedOutput('');
      setIsDecryptVerified(false);
      setStatusMsg('Generated fresh 256-bit AES-GCM key using Web Crypto CSPRNG.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to generate AES-256 key.');
    } finally {
      setLoading(false);
    }
  };

  const handleFormatSwitch = (nextFormat: 'base64' | 'hex') => {
    setKeyFormat(nextFormat);
    if (aesKey) {
      setCustomDecryptKey(nextFormat === 'base64' ? aesKey.keyBase64 : aesKey.keyHex);
    }
  };

  const handleEncrypt = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!plaintext.trim()) {
      setErrorMsg('Please enter plaintext before encrypting.');
      return;
    }
    setLoading(true);
    try {
      let activeKey = aesKey;
      if (!activeKey) {
        activeKey = await generateAes256Key();
        usedIvsRef.current = new Set();
        setAesKey(activeKey);
        setCustomDecryptKey(keyFormat === 'base64' ? activeKey.keyBase64 : activeKey.keyHex);
      }
      const t0 = performance.now();
      const res = await encryptAes256Gcm(plaintext, activeKey.keyBytes, usedIvsRef.current);
      const t1 = performance.now();
      setExecTimeMs(Math.max(0.1, t1 - t0).toFixed(2));
      setEncryptResult(res);
      setCiphertextInput(res.ciphertextBase64);
      setIvInput(res.ivBase64);
      setDecryptedOutput('');
      setIsDecryptVerified(false);
      setStatusMsg(
        `Encrypted with unique 96-bit IV (${res.ivHex.slice(0, 12)}…) and 128-bit GCM auth tag.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Encryption failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDecrypt = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setDecryptedOutput('');
    setIsDecryptVerified(false);
    if (!ciphertextInput.trim() || !ivInput.trim() || !customDecryptKey.trim()) {
      setErrorMsg('Provide ciphertext (Base64), IV (Base64), and a 256-bit key to decrypt.');
      return;
    }
    setLoading(true);
    try {
      const parsedKeyBytes = parseAes256Key(customDecryptKey, keyFormat);
      const result = await decryptAes256Gcm(ciphertextInput, ivInput, parsedKeyBytes);
      setDecryptedOutput(result.plaintext);
      setIsDecryptVerified(result.verified);
      setStatusMsg('Authentication tag verified and plaintext recovered.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Decryption failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleTestWrongKey = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setDecryptedOutput('');
    setIsDecryptVerified(false);
    if (!ciphertextInput.trim() || !ivInput.trim()) {
      setErrorMsg('Encrypt a message first so there is ciphertext to test against a wrong key.');
      return;
    }
    setLoading(true);
    try {
      const wrongKey = await generateAes256Key();
      await decryptAes256Gcm(ciphertextInput, ivInput, wrongKey.keyBytes);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `Expected failure verified: ${err.message}`
          : 'Authentication failed as expected.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    usedIvsRef.current = new Set();
    setPlaintext('');
    setAesKey(null);
    setCustomDecryptKey('');
    setEncryptResult(null);
    setCiphertextInput('');
    setIvInput('');
    setDecryptedOutput('');
    setIsDecryptVerified(false);
    setErrorMsg(null);
    setStatusMsg('Cleared AES-256-GCM state and keys from memory.');
  };

  return (
    <div className="space-y-6">
      <GlassCard
        accent="cyan"
        cornerMarks
        techLabel="CIPHER // AES-256-GCM · WEBCrypto SUBTLE"
        className="space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="cyan">Symmetric Authenticated Encryption</Badge>
              <Badge tone="emerald">Web Crypto AES-256-GCM</Badge>
            </div>
            <h2 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
              AES-256-GCM Interactive Encryption &amp; Decryption
            </h2>
            <p className="text-sm text-[var(--qsl-text-muted)]">
              Generates a 256-bit key and a fresh unique 96-bit IV on every encryption to protect
              both confidentiality and integrity (128-bit GHASH authentication tag).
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

        {/* Key Generation */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[var(--qsl-text-primary)]">
                Step 1: Cryptographic Secret Key (256-bit)
              </span>
              <Tooltip text="Generated with crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }). Held solely in browser memory." />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleFormatSwitch('base64')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    keyFormat === 'base64'
                      ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] font-semibold'
                      : 'text-[var(--qsl-text-muted)]'
                  }`}
                >
                  Base64
                </button>
                <button
                  type="button"
                  onClick={() => handleFormatSwitch('hex')}
                  className={`rounded-md px-2.5 py-1 cursor-pointer ${
                    keyFormat === 'hex'
                      ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] font-semibold'
                      : 'text-[var(--qsl-text-muted)]'
                  }`}
                >
                  Hex
                </button>
              </div>
              <Button
                variant="secondary"
                size="sm"
                loading={loading}
                onClick={() => void handleGenerateKey()}
                icon={<KeyRound className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Generate 256-bit Key
              </Button>
            </div>
          </div>

          <SecretField
            label={`Active AES-256 Key (${keyFormat.toUpperCase()})`}
            value={aesKey ? (keyFormat === 'base64' ? aesKey.keyBase64 : aesKey.keyHex) : ''}
            byteCount={aesKey?.keyBytes.length}
            copyLabel="Copy Key"
          />
        </div>

        {/* Plaintext & Encryption */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label
              htmlFor="aes-plaintext"
              className="block text-sm font-semibold text-[var(--qsl-text-primary)]"
            >
              Step 2: Plaintext Message
            </label>
            <textarea
              id="aes-plaintext"
              rows={4}
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              placeholder="Enter plaintext message to seal with AES-256-GCM..."
              className="w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3 text-sm text-[var(--qsl-text-primary)] placeholder:text-[var(--qsl-text-muted)] focus:border-[var(--qsl-cyan)] focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                loading={loading}
                onClick={() => void handleEncrypt()}
                icon={<Lock className="h-4 w-4" aria-hidden="true" />}
              >
                Encrypt with Unique IV
              </Button>
              <span className="text-xs text-[var(--qsl-text-muted)]">
                Unique IVs issued for this key: {usedIvsRef.current.size}
              </span>
            </div>

            {encryptResult && (
              <div className="space-y-3 pt-2">
                {/* Packet Anatomy Bar */}
                <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] p-3 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--qsl-text-muted)]">
                    <span>AEAD Wire Frame Anatomy</span>
                    {execTimeMs && <span className="text-[var(--qsl-cyan)]">{execTimeMs} ms</span>}
                  </div>
                  <div className="flex h-6 overflow-hidden rounded-lg border border-[var(--qsl-border)] font-mono text-[10px] font-semibold">
                    <div
                      className="flex items-center justify-center bg-[var(--qsl-cyan)]/25 px-2 text-[var(--qsl-cyan)] border-r border-[var(--qsl-border)]"
                      style={{ width: '24%' }}
                      title="96-bit Initialization Vector"
                    >
                      IV 12B
                    </div>
                    <div
                      className="flex flex-1 items-center justify-center bg-[var(--qsl-violet)]/20 px-2 text-[var(--qsl-text-primary)] border-r border-[var(--qsl-border)]"
                      title="AES-CTR Encrypted Payload"
                    >
                      Cipher {Math.max(0, encryptResult.ciphertextByteLength - 16)}B
                    </div>
                    <div
                      className="flex items-center justify-center bg-[var(--qsl-emerald)]/25 px-2 text-[var(--qsl-emerald)]"
                      style={{ width: '28%' }}
                      title="128-bit GHASH Authentication Tag"
                    >
                      Tag 16B
                    </div>
                  </div>
                </div>

                <CodeBlock
                  label="Unique 96-bit IV (Base64)"
                  value={encryptResult.ivBase64}
                  meta="12 bytes · Never reused"
                />
                <CodeBlock
                  label="Ciphertext + 128-bit Auth Tag (Base64)"
                  value={encryptResult.ciphertextBase64}
                  meta={`${encryptResult.ciphertextByteLength} bytes`}
                />
              </div>
            )}
          </div>

          {/* Decryption & Tamper Verification */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[var(--qsl-text-primary)]">
                Step 3: Decrypt &amp; Verify Integrity
              </span>
              <Tooltip text="Edit the key or ciphertext below, or click 'Test Wrong Key' to verify AES-GCM rejects unauthenticated inputs." />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="aes-decrypt-key"
                className="block text-xs font-medium text-[var(--qsl-text-muted)]"
              >
                Decryption Key ({keyFormat.toUpperCase()})
              </label>
              <input
                id="aes-decrypt-key"
                type="password"
                value={customDecryptKey}
                onChange={(e) => setCustomDecryptKey(e.target.value)}
                placeholder={`Paste 256-bit ${keyFormat} key...`}
                className="h-10 w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-3 font-mono text-xs text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="aes-decrypt-iv"
                className="block text-xs font-medium text-[var(--qsl-text-muted)]"
              >
                IV (Base64)
              </label>
              <input
                id="aes-decrypt-iv"
                type="text"
                value={ivInput}
                onChange={(e) => setIvInput(e.target.value)}
                placeholder="12-byte Base64 IV..."
                className="h-10 w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-3 font-mono text-xs text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="aes-decrypt-ct"
                className="block text-xs font-medium text-[var(--qsl-text-muted)]"
              >
                Ciphertext (Base64)
              </label>
              <textarea
                id="aes-decrypt-ct"
                rows={3}
                value={ciphertextInput}
                onChange={(e) => setCiphertextInput(e.target.value)}
                placeholder="Base64 ciphertext..."
                className="w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3 font-mono text-xs text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                loading={loading}
                onClick={() => void handleDecrypt()}
                icon={<Unlock className="h-4 w-4" aria-hidden="true" />}
              >
                Decrypt Ciphertext
              </Button>
              <Button
                variant="danger"
                size="md"
                loading={loading}
                onClick={() => void handleTestWrongKey()}
                icon={<ShieldAlert className="h-4 w-4" aria-hidden="true" />}
              >
                Test Wrong Key
              </Button>
            </div>

            {isDecryptVerified && (
              <div className="rounded-xl border border-[var(--qsl-emerald)]/40 bg-[var(--qsl-emerald)]/10 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--qsl-emerald)]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Decrypted &amp; Authenticated Plaintext</span>
                </div>
                <p className="text-sm text-[var(--qsl-text-primary)] break-words">
                  {decryptedOutput}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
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

      <GlassCard className="space-y-3">
        <h3 className="font-display text-base font-bold text-[var(--qsl-text-primary)]">
          How AES-256-GCM Works Under the Hood
        </h3>
        <EncryptionFlowDiagram compact />
      </GlassCard>
    </div>
  );
}
