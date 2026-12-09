import { useState } from 'react';
import { KeyRound, RotateCcw, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SecretField } from '@/components/common/SecretField';
import { generateRandomKeyMaterial, type GeneratedRandomKeyMaterial } from '@/crypto/random';

export function KeyManagementPanel() {
  const [selectedBits, setSelectedBits] = useState<128 | 256 | 512>(256);
  const [keyMaterial, setKeyMaterial] = useState<GeneratedRandomKeyMaterial | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = () => {
    try {
      setErrorMsg(null);
      setKeyMaterial(generateRandomKeyMaterial(selectedBits));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'CSPRNG key generation failed.');
    }
  };

  return (
    <GlassCard accent="emerald" className="space-y-5">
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
