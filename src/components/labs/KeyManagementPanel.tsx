import { useMemo, useState } from 'react';
import { KeyRound, RotateCcw, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SecretField } from '@/components/common/SecretField';
import { SecretBitGrid } from '@/components/visualizations/SecretBitGrid';
import { generateRandomKeyMaterial, type GeneratedRandomKeyMaterial } from '@/crypto/random';
import { hexToBytes } from '@/utils/encoding';

function calculateByteShannonEntropy(bytes: Uint8Array): number {
  if (bytes.length === 0) return 0;
  const counts = new Map<number, number>();
  for (const b of bytes) {
    counts.set(b, (counts.get(b) ?? 0) + 1);
  }
  let entropy = 0;
  for (const count of counts.values()) {
    const p = count / bytes.length;
    entropy -= p * Math.log2(p);
  }
  return entropy;
}

export function KeyManagementPanel() {
  const [selectedBits, setSelectedBits] = useState<128 | 256 | 512>(256);
  const [keyMaterial, setKeyMaterial] = useState<GeneratedRandomKeyMaterial | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const rawBytes = useMemo(() => {
    if (!keyMaterial) return null;
    try {
      return hexToBytes(keyMaterial.hex);
    } catch {
      return null;
    }
  }, [keyMaterial]);

  const entropyBitsPerByte = useMemo(() => {
    if (!rawBytes) return null;
    return calculateByteShannonEntropy(rawBytes);
  }, [rawBytes]);

  const handleGenerate = () => {
    try {
      setErrorMsg(null);
      setKeyMaterial(generateRandomKeyMaterial(selectedBits));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'CSPRNG key generation failed.');
    }
  };

  return (
    <GlassCard
      accent="emerald"
      cornerMarks
      techLabel="KEY MGMT // CSPRNG · CRYPTO.GETRANDOMVALUES"
      className="space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <Badge tone="emerald">Key Management &amp; CSPRNG Hygiene</Badge>
          <h2 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
            Cryptographically Secure Random Key Generator
          </h2>
          <p className="text-sm text-[var(--qsl-text-muted)]">
            Generate high-entropy symmetric keys or salts strictly via{' '}
            <code>crypto.getRandomValues()</code>. Secrets stay strictly in volatile React memory.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setKeyMaterial(null)}
          icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Wipe Output
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-1">
          {([128, 256, 512] as const).map((bits) => (
            <button
              key={bits}
              type="button"
              onClick={() => setSelectedBits(bits)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium cursor-pointer transition-colors ${
                selectedBits === bits
                  ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                  : 'text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)]'
              }`}
            >
              {bits}-bit
            </button>
          ))}
        </div>

        <Button
          variant="primary"
          onClick={handleGenerate}
          icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
        >
          Generate Secure Key
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <SecretField
          label={`Generated ${keyMaterial?.bits ?? selectedBits}-bit Secret (Base64)`}
          value={keyMaterial?.base64 ?? ''}
          byteCount={keyMaterial?.byteLength}
          copyLabel="Copy Base64"
        />
        <SecretField
          label={`Generated ${keyMaterial?.bits ?? selectedBits}-bit Secret (Hex)`}
          value={keyMaterial?.hex ?? ''}
          byteCount={keyMaterial?.byteLength}
          copyLabel="Copy Hex"
        />
      </div>

      {rawBytes && entropyBitsPerByte !== null && (
        <div className="grid gap-4 lg:grid-cols-2 lg:items-center">
          <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] p-3.5 space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[var(--qsl-text-muted)]">Sample Byte Shannon Entropy</span>
              <span className="font-bold text-[var(--qsl-emerald)]">
                {entropyBitsPerByte.toFixed(2)} / {Math.log2(rawBytes.length).toFixed(2)} max bits/byte
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--qsl-bg-surface)]">
              <div
                className="h-full rounded-full bg-[var(--qsl-emerald)] transition-all duration-300"
                style={{
                  width: `${Math.min(100, (entropyBitsPerByte / Math.log2(rawBytes.length)) * 100)}%`,
                }}
              />
            </div>
            <p className="text-[11px] text-[var(--qsl-text-muted)]">
              Measured over {rawBytes.length} bytes; CSPRNG guarantees uniform cryptographic
              unpredictability independent of short-sample collisions.
            </p>
          </div>
          <SecretBitGrid bytes={rawBytes} label="CSPRNG Bit Matrix" accent="emerald" />
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="text-xs text-[var(--qsl-rose)]">
          {errorMsg}
        </p>
      )}

      <DisclaimerBanner tone="security" title="Client-Side Key Hygiene Rules">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--qsl-emerald)]" aria-hidden="true" />
            Never transmitted to any backend server
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--qsl-emerald)]" aria-hidden="true" />
            Never saved in localStorage or URLs
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--qsl-emerald)]" aria-hidden="true" />
            Never logged to browser console
          </span>
        </div>
      </DisclaimerBanner>
    </GlassCard>
  );
}
