import { useEffect, useState } from 'react';
import { Fingerprint, RotateCcw } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { CodeBlock } from '@/components/common/CodeBlock';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { compareSha256Avalanche, computeSha256 } from '@/crypto/hashing';
import type { Sha256Result } from '@/types/crypto';

export function ShaPanel() {
  const [inputA, setInputA] = useState('Quantum Security Lab');
  const [inputB, setInputB] = useState('Quantum Security Lab.');
  const [hashA, setHashA] = useState<Sha256Result | null>(null);
  const [hashB, setHashB] = useState<Sha256Result | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      try {
        const [resA, resB] = await Promise.all([computeSha256(inputA), computeSha256(inputB)]);
        if (!cancelled) {
          setHashA(resA);
          setHashB(resB);
          setErrorMsg(null);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Hashing failed.');
        }
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [inputA, inputB]);

  const avalanche =
    hashA && hashB ? compareSha256Avalanche(hashA.hex, hashB.hex) : null;

  return (
    <div className="space-y-6">
      <GlassCard
        accent="cyan"
        cornerMarks
        techLabel="DIGEST // SHA-256 · NIST FIPS 180-4"
        className="space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge tone="neutral">One-Way Cryptographic Digest</Badge>
              <Badge tone="cyan">Web Crypto SHA-256</Badge>
            </div>
            <h2 className="font-display text-xl font-bold text-[var(--qsl-text-primary)]">
              SHA-256 Hash Generator &amp; Avalanche Explorer
            </h2>
            <p className="text-sm text-[var(--qsl-text-muted)]">
              Computes deterministic 256-bit (64-hex-character) digests via{' '}
              <code>crypto.subtle.digest(&apos;SHA-256&apos;, …)</code>.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setInputA('');
              setInputB('');
            }}
            icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Clear Inputs
          </Button>
        </div>

        <DisclaimerBanner tone="warning" title="Hashing Is One-Way — Not Encryption">
          A SHA-256 digest cannot be &ldquo;decrypted&rdquo; back into the original message. Changing
          a single character (such as adding a period) completely scrambles roughly half of all 256
          output bits—known as the <strong>avalanche effect</strong>.
        </DisclaimerBanner>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label htmlFor="sha-input-a" className="block text-sm font-semibold">
              Primary Input Text
            </label>
            <textarea
              id="sha-input-a"
              rows={3}
              value={inputA}
              onChange={(e) => setInputA(e.target.value)}
              placeholder="Enter text to digest with SHA-256..."
              className="w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3 text-sm text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
            />
            <CodeBlock
              label="SHA-256 Hex Digest (Input A)"
              value={hashA?.hex ?? ''}
              meta={hashA ? `${hashA.inputByteLength} B in -> ${hashA.bitLength}-bit out` : undefined}
            />
            <CodeBlock
              label="SHA-256 Base64 Digest (Input A)"
              value={hashA?.base64 ?? ''}
            />
          </div>

          <div className="space-y-3">
            <label htmlFor="sha-input-b" className="block text-sm font-semibold">
              Comparison Input (Test 1-Character Change)
            </label>
            <textarea
              id="sha-input-b"
              rows={3}
              value={inputB}
              onChange={(e) => setInputB(e.target.value)}
              placeholder="Modify one character to observe the avalanche effect..."
              className="w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-3 text-sm text-[var(--qsl-text-primary)] focus:border-[var(--qsl-cyan)] focus:outline-none"
            />
            <CodeBlock
              label="SHA-256 Hex Digest (Input B)"
              value={hashB?.hex ?? ''}
              meta={hashB ? `${hashB.inputByteLength} B in -> ${hashB.bitLength}-bit out` : undefined}
            />

            {avalanche && hashA && hashB && (
              <div className="rounded-xl border border-[var(--qsl-violet)]/35 bg-[var(--qsl-violet-soft)]/25 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--qsl-violet)]">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="h-4 w-4" aria-hidden="true" />
                    <span>Avalanche Nibble Matrix (64 Hex Nibbles)</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--qsl-text-muted)]">
                    Highlighted = Changed
                  </span>
                </div>

                <div className="grid grid-cols-8 sm:grid-cols-16 gap-1 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] p-2 font-mono text-[11px]">
                  {hashB.hex.split('').map((char, idx) => {
                    const changed = hashA.hex[idx] !== char;
                    return (
                      <span
                        key={idx}
                        className={`flex h-5 items-center justify-center rounded ${
                          changed
                            ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] font-bold'
                            : 'text-[var(--qsl-text-muted)] opacity-50'
                        }`}
                        title={`Nibble #${idx + 1}: A=${hashA.hex[idx]} vs B=${char}`}
                      >
                        {char}
                      </span>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-[var(--qsl-text-muted)]">Differing Bits</div>
                    <div className="font-mono text-base font-bold text-[var(--qsl-text-primary)]">
                      {avalanche.differingBits} / {avalanche.totalBits} ({avalanche.percentBitsDifferent}%)
                    </div>
                  </div>
                  <div>
                    <div className="text-[var(--qsl-text-muted)]">Differing Hex Nibbles</div>
                    <div className="font-mono text-base font-bold text-[var(--qsl-text-primary)]">
                      {avalanche.differingHexChars} / 64
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs text-[var(--qsl-rose)]">
            {errorMsg}
          </p>
        )}
      </GlassCard>
    </div>
  );
}
