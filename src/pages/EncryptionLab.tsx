import { useState } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { AesPanel } from '@/components/labs/AesPanel';
import { KeyManagementPanel } from '@/components/labs/KeyManagementPanel';
import { RsaPanel } from '@/components/labs/RsaPanel';
import { ShaPanel } from '@/components/labs/ShaPanel';
import { cn } from '@/utils/cn';

type PlaygroundTab = 'aes' | 'sha' | 'rsa' | 'keys';

const TABS: Array<{ id: PlaygroundTab; label: string; sub: string; icon: typeof Lock }> = [
  { id: 'aes', label: 'AES-256-GCM', sub: 'Authenticated Encryption', icon: Lock },
  { id: 'sha', label: 'SHA-256', sub: 'One-Way Hashing', icon: Fingerprint },
  { id: 'rsa', label: 'RSA-OAEP', sub: 'Asymmetric Key Pair', icon: KeyRound },
  { id: 'keys', label: 'Key Management', sub: 'CSPRNG & Hygiene', icon: ShieldCheck },
];

export function EncryptionLab() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>('aes');

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-4">
        <Badge tone="cyan">Client-Side Web Crypto Laboratory</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Interactive Encryption Playground
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Experiment with real symmetric AEAD encryption (AES-256-GCM), deterministic cryptographic
          hashing (SHA-256), asymmetric public/private encryption (RSA-OAEP), and CSPRNG key
          management powered by your browser&apos;s Web Crypto API.
        </p>

        <DisclaimerBanner tone="info" title="Zero Server Transmission">
          All encryption, decryption, hashing, and key generation runs strictly inside your browser
          process. Keys and plaintexts are never sent over the network, logged to console, or saved
          to persistent browser storage.
        </DisclaimerBanner>
      </section>

      {/* Lab Tab Selector */}
      <div
        role="tablist"
        aria-label="Encryption Playground Laboratories"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative flex items-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all cursor-pointer',
                active
                  ? 'border-[var(--qsl-cyan)] qsl-accent-ring'
                  : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/80 hover:border-[var(--qsl-border-hover)]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="encryption-lab-tab-bg"
                  className="absolute inset-0 bg-[var(--qsl-cyan-soft)]/60"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span
                className={cn(
                  'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
                  active
                    ? 'border-[var(--qsl-cyan)]/50 bg-[var(--qsl-cyan)] text-[#04101E]'
                    : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-elevated)] text-[var(--qsl-cyan)]'
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="relative z-10">
                <div className="font-display text-sm font-bold text-[var(--qsl-text-primary)]">
                  {tab.label}
                </div>
                <div className="text-xs text-[var(--qsl-text-muted)]">{tab.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Laboratory View */}
      <div role="tabpanel">
        {activeTab === 'aes' && <AesPanel />}
        {activeTab === 'sha' && <ShaPanel />}
        {activeTab === 'rsa' && <RsaPanel />}
        {activeTab === 'keys' && <KeyManagementPanel />}
      </div>
    </div>
  );
}
