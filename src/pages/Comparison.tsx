import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Filter, LayoutGrid, RotateCcw, Search, Table } from 'lucide-react';
import { Badge, type BadgeTone } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ALGORITHM_COMPARISON_DATA } from '@/data/algorithms';
import type { AlgorithmComparisonEntry, QuantumResilienceStatus } from '@/types/crypto';
import { cn } from '@/utils/cn';

type CategoryFilter =
  | 'All'
  | 'Symmetric Encryption'
  | 'Asymmetric Encryption'
  | 'Key Exchange / KEM'
  | 'Hashing';

type ResilienceFilter = 'All' | QuantumResilienceStatus;

const CATEGORY_OPTIONS: CategoryFilter[] = [
  'All',
  'Symmetric Encryption',
  'Asymmetric Encryption',
  'Key Exchange / KEM',
  'Hashing',
];

const RESILIENCE_OPTIONS: ResilienceFilter[] = [
  'All',
  'Post-Quantum Standardized',
  'Grover-Affected (Strong Keys Safe)',
  'Quantum-Vulnerable (Shor)',
];

function getStatusTone(status: QuantumResilienceStatus): BadgeTone {
  switch (status) {
    case 'Post-Quantum Standardized':
      return 'violet';
    case 'Grover-Affected (Strong Keys Safe)':
      return 'emerald';
    case 'Quantum-Vulnerable (Shor)':
      return 'rose';
  }
}

export function Comparison() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') ?? '');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [resilienceFilter, setResilienceFilter] = useState<ResilienceFilter>('All');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setSearchQuery(qParam);
    }
  }, [searchParams]);

  const filteredAlgorithms = useMemo<AlgorithmComparisonEntry[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALGORITHM_COMPARISON_DATA.filter((entry) => {
      if (categoryFilter !== 'All' && entry.filterGroup !== categoryFilter) {
        return false;
      }
      if (resilienceFilter !== 'All' && entry.quantumStatus !== resilienceFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.primaryPurpose.toLowerCase().includes(q) ||
        entry.standardizationStatus.toLowerCase().includes(q) ||
        entry.typicalApplications.some((app) => app.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, resilienceFilter, searchQuery]);

  const keyExchangeChartData = useMemo(
    () => [
      { name: 'ECDH (X25519)', publicKeyBytes: 32, ciphertextOrSecretBytes: 32 },
      { name: 'RSA-2048 OAEP', publicKeyBytes: 256, ciphertextOrSecretBytes: 256 },
      { name: 'ML-KEM-512', publicKeyBytes: 800, ciphertextOrSecretBytes: 768 },
      { name: 'ML-KEM-768', publicKeyBytes: 1184, ciphertextOrSecretBytes: 1088 },
      { name: 'ML-KEM-1024', publicKeyBytes: 1568, ciphertextOrSecretBytes: 1568 },
    ],
    []
  );

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setResilienceFilter('All');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-4">
        <Badge tone="emerald">Algorithm Comparison Matrix</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--qsl-text-primary)] sm:text-4xl">
          Cryptographic Algorithm Comparison Dashboard
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--qsl-text-secondary)]">
          Inspect symmetric AEAD, asymmetric encryption, classical key exchange, post-quantum KEMs,
          and cryptographic hashing side by side—organized strictly by primitive category.
        </p>

        <DisclaimerBanner tone="info" title="Do Not Conflate Distinct Primitive Roles">
          <strong>AES-256-GCM</strong> (bulk symmetric AEAD), <strong>SHA-256</strong> (keyless
          one-way hash), <strong>RSA-OAEP</strong> (asymmetric key transport), <strong>ECDH</strong>{' '}
          (key agreement), and <strong>ML-KEM</strong> (post-quantum key encapsulation) solve
          different problems. Digital signatures (ECDSA, ML-DSA, SLH-DSA) belong to a separate
          authentication primitive class.
        </DisclaimerBanner>
      </section>

      {/* Filter & Search Bar */}
      <GlassCard padding="sm" className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--qsl-text-muted)]"
              aria-hidden="true"
            />
            <label htmlFor="algo-search" className="sr-only">
              Search algorithms by name, category, standard, or use case
            </label>
            <input
              id="algo-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search algorithms, NIST FIPS standards, TLS, Shor, Grover..."
              className="h-10 w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] pl-10 pr-4 text-sm text-[var(--qsl-text-primary)] placeholder:text-[var(--qsl-text-muted)] focus:border-[var(--qsl-cyan)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-[var(--qsl-text-muted)]" aria-hidden="true" />
            <label htmlFor="resilience-select" className="sr-only">
              Filter by quantum resilience
            </label>
            <select
              id="resilience-select"
              value={resilienceFilter}
              onChange={(e) => setResilienceFilter(e.target.value as ResilienceFilter)}
              className="h-10 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-3 text-xs font-medium text-[var(--qsl-text-primary)]"
            >
              {RESILIENCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? 'All Quantum Threat Statuses' : opt}
                </option>
              ))}
            </select>
            {(searchQuery || categoryFilter !== 'All' || resilienceFilter !== 'All') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by primitive category">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                categoryFilter === cat
                  ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                  : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)] hover:border-[var(--qsl-border-hover)]'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Results Table / Cards */}
      {filteredAlgorithms.length === 0 ? (
        <GlassCard className="py-12 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-[var(--qsl-text-primary)]">
            No matching algorithms found
          </p>
          <p className="text-sm text-[var(--qsl-text-muted)]">
            Try clearing your category filter or adjusting your search terms.
          </p>
          <Button variant="secondary" size="sm" onClick={resetFilters}>
            Clear All Filters
          </Button>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-medium text-[var(--qsl-text-muted)]">
              Showing {filteredAlgorithms.length} of {ALGORITHM_COMPARISON_DATA.length} cryptographic
              primitives
            </div>
            <div className="inline-flex rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium cursor-pointer',
                  viewMode === 'table'
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                    : 'text-[var(--qsl-text-muted)]'
                )}
              >
                <Table className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium cursor-pointer',
                  viewMode === 'cards'
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                    : 'text-[var(--qsl-text-muted)]'
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Spec Cards</span>
              </button>
            </div>
          </div>

          {viewMode === 'cards' ? (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredAlgorithms.map((algo) => (
                <GlassCard
                  key={algo.id}
                  cornerMarks
                  techLabel={algo.standardizationStatus}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--qsl-text-primary)]">
                        {algo.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <Badge tone="neutral">{algo.category}</Badge>
                        <Badge tone={getStatusTone(algo.quantumStatus)}>{algo.quantumStatus}</Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                    {algo.primaryPurpose}
                  </p>
                  <div className="rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] p-3 space-y-1 font-mono text-xs">
                    <div className="text-[var(--qsl-cyan)]">{algo.keySizeBitsOrBytes}</div>
                    <div className="text-[11px] text-[var(--qsl-text-muted)]">
                      {algo.outputOrOverhead}
                    </div>
                  </div>
                  <div className="text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
                    <strong className="text-[var(--qsl-text-primary)]">Quantum Threat: </strong>
                    {algo.quantumThreat}
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            <GlassCard padding="none" className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[960px] text-left text-sm">
                  <thead className="border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-xs uppercase tracking-wider text-[var(--qsl-text-muted)]">
                    <tr>
                      <th className="px-4 py-3.5">Algorithm &amp; Category</th>
                      <th className="px-4 py-3.5">Primary Purpose</th>
                      <th className="px-4 py-3.5">Key &amp; Output Characteristics</th>
                      <th className="px-4 py-3.5">Quantum Threat Considerations</th>
                      <th className="px-4 py-3.5">Typical Applications</th>
                      <th className="px-4 py-3.5">Standardization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--qsl-border)] align-top">
                    {filteredAlgorithms.map((algo) => (
                      <tr
                        key={algo.id}
                        className="hover:bg-[var(--qsl-bg-elevated)]/35 transition-colors"
                      >
                        <td className="px-4 py-4 space-y-2 w-56">
                          <div className="font-display text-base font-bold text-[var(--qsl-text-primary)]">
                            {algo.name}
                          </div>
                          <div>
                            <Badge tone="neutral">{algo.category}</Badge>
                          </div>
                          <div>
                            <Badge tone={getStatusTone(algo.quantumStatus)}>
                              {algo.quantumStatus}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-xs leading-relaxed text-[var(--qsl-text-secondary)] w-60">
                          {algo.primaryPurpose}
                        </td>
                        <td className="px-4 py-4 space-y-1.5 text-xs w-60">
                          <div className="font-mono text-[var(--qsl-cyan)]">
                            {algo.keySizeBitsOrBytes}
                          </div>
                          <div className="font-mono text-[11px] text-[var(--qsl-text-muted)]">
                            {algo.outputOrOverhead}
                          </div>
                          <p className="leading-relaxed text-[var(--qsl-text-secondary)]">
                            {algo.keyCharacteristics}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-xs leading-relaxed text-[var(--qsl-text-secondary)] w-64">
                          {algo.quantumThreat}
                        </td>
                        <td className="px-4 py-4 text-xs text-[var(--qsl-text-secondary)] w-52">
                          <ul className="list-disc pl-4 space-y-1">
                            {algo.typicalApplications.map((app) => (
                              <li key={app}>{app}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-4 py-4 font-mono text-xs text-[var(--qsl-text-muted)] w-48">
                          {algo.standardizationStatus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          )}
        </div>
      )}

      {/* Key-Establishment Payload Footprint Chart */}
      <section className="space-y-5">
        <SectionHeading
          eyebrow="Asymmetric & KEM Footprint"
          eyebrowTone="violet"
          title="Public Key & Ciphertext / Exchange Wire Size Comparison (Bytes)"
          subtitle="Comparing asymmetric key-transport / key-agreement primitives only (excluding AES-256-GCM symmetric keys and SHA-256 hashes, which serve different cryptographic roles)."
        />

        <GlassCard className="space-y-4">
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 280 }}>
              <BarChart data={keyExchangeChartData} margin={{ top: 10, right: 20, left: 4, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(148,163,184,0.25)' }}
                />
                <YAxis
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(148,163,184,0.25)' }}
                  label={{
                    value: 'Bytes',
                    angle: -90,
                    position: 'insideLeft',
                    fill: '#94A3B8',
                    fontSize: 12,
                  }}
                />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: '#0B1020',
                    borderColor: 'rgba(148,163,184,0.25)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="publicKeyBytes" name="Public Key (Bytes)" fill="#00D9FF" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="ciphertextOrSecretBytes"
                  name="Ciphertext / Exchange Payload (Bytes)"
                  fill="#8B5CF6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-[var(--qsl-text-muted)]">
            Note: Post-quantum ML-KEM keys and ciphertexts (~768–1,568 bytes) are noticeably larger
            than X25519 (32 bytes), yet fit comfortably within single modern TCP/QUIC handshake
            packets while eliminating Shor&apos;s algorithm vulnerability.
          </p>
        </GlassCard>
      </section>
    </div>
  );
}
