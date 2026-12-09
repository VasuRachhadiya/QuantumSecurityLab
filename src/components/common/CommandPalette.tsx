import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GitCompare,
  Lock,
  Radio,
  Search,
  Shield,
  Terminal,
} from 'lucide-react';
import { ALGORITHM_COMPARISON_DATA } from '@/data/algorithms';
import { LEARNING_MODULES } from '@/data/lessons';
import { cn } from '@/utils/cn';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Labs & Pages' | 'Algorithms' | 'Curriculum';
  to: string;
  tag: string;
}

const STATIC_ITEMS: CommandItem[] = [
  {
    id: 'nav-home',
    title: 'Home — Research Overview',
    subtitle: 'Interactive telemetry workbench and platform overview',
    group: 'Labs & Pages',
    to: '/',
    tag: 'ROOT',
  },
  {
    id: 'nav-fundamentals',
    title: 'Cryptography Fundamentals',
    subtitle: 'Symmetric, asymmetric, hashing, Shor & Grover threat diagrams',
    group: 'Labs & Pages',
    to: '/fundamentals',
    tag: 'EXPLORE',
  },
  {
    id: 'nav-encryption',
    title: 'Encryption Playground',
    subtitle: 'Web Crypto AES-256-GCM, SHA-256, RSA-OAEP & CSPRNG keys',
    group: 'Labs & Pages',
    to: '/encryption-lab',
    tag: 'LAB 01',
  },
  {
    id: 'nav-quantum',
    title: 'Quantum Key Distribution Simulator (BB84)',
    subtitle: 'Alice, Bob & Eve optical simulation, sifting, and QBER chart',
    group: 'Labs & Pages',
    to: '/quantum-lab',
    tag: 'LAB 02',
  },
  {
    id: 'nav-pqc',
    title: 'Post-Quantum Cryptography Lab (ML-KEM)',
    subtitle: 'Real NIST FIPS 203 ML-KEM-512 / 768 / 1024 handshake workbench',
    group: 'Labs & Pages',
    to: '/pqc-lab',
    tag: 'LAB 03',
  },
  {
    id: 'nav-comparison',
    title: 'Algorithm Comparison Matrix',
    subtitle: 'Compare AES-GCM, RSA, ECDH, ML-KEM, and SHA-256',
    group: 'Labs & Pages',
    to: '/comparison',
    tag: 'MATRIX',
  },
  {
    id: 'nav-learn',
    title: 'Learning Center (12 Modules)',
    subtitle: 'Structured tutorials with diagrams, glossary & quizzes',
    group: 'Labs & Pages',
    to: '/learn',
    tag: 'LEARN',
  },
  {
    id: 'nav-about',
    title: 'About the Laboratory',
    subtitle: 'Security boundaries, architecture, and NIST references',
    group: 'Labs & Pages',
    to: '/about',
    tag: 'SPEC',
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const allItems = useMemo<CommandItem[]>(() => {
    const algoItems: CommandItem[] = ALGORITHM_COMPARISON_DATA.map((algo) => ({
      id: `algo-${algo.id}`,
      title: algo.name,
      subtitle: `${algo.category} · ${algo.standardizationStatus}`,
      group: 'Algorithms',
      to: `/comparison?q=${encodeURIComponent(algo.name.split(' ')[0] ?? algo.name)}`,
      tag: algo.quantumStatus === 'Post-Quantum Standardized' ? 'PQC' : 'SPEC',
    }));

    const lessonItems: CommandItem[] = LEARNING_MODULES.map((mod) => ({
      id: `mod-${mod.id}`,
      title: `${mod.number.toString().padStart(2, '0')}. ${mod.title}`,
      subtitle: `${mod.track} · ${mod.readingMinutes} min module`,
      group: 'Curriculum',
      to: `/learn?module=${encodeURIComponent(mod.id)}`,
      tag: 'MODULE',
    }));

    return [...STATIC_ITEMS, ...algoItems, ...lessonItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 10);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.tag.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) {
    return null;
  }

  const handleSelect = (item: CommandItem) => {
    navigate(item.to);
    onClose();
  };

  const renderIcon = (item: CommandItem) => {
    if (item.to.includes('encryption')) return <Lock className="h-4 w-4 text-[var(--qsl-cyan)]" />;
    if (item.to.includes('quantum')) return <Radio className="h-4 w-4 text-[var(--qsl-cyan)]" />;
    if (item.to.includes('pqc')) return <Shield className="h-4 w-4 text-[var(--qsl-violet)]" />;
    if (item.to.includes('comparison'))
      return <GitCompare className="h-4 w-4 text-[var(--qsl-emerald)]" />;
    if (item.to.includes('learn')) return <BookOpen className="h-4 w-4 text-[var(--qsl-cyan)]" />;
    return <Compass className="h-4 w-4 text-[var(--qsl-text-muted)]" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Laboratory Navigation"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="qsl-glass w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--qsl-cyan)]/35 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] px-4 py-3">
          <Terminal className="h-4 w-4 text-[var(--qsl-cyan)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length > 0 ? (prev + 1) % filtered.length : 0
                );
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
                );
              } else if (e.key === 'Enter' && filtered[selectedIndex]) {
                e.preventDefault();
                handleSelect(filtered[selectedIndex]);
              }
            }}
            placeholder="Jump to lab, ML-KEM, BB84, AES-256-GCM, or learning module..."
            className="w-full bg-transparent font-mono text-xs sm:text-sm text-[var(--qsl-text-primary)] placeholder:text-[var(--qsl-text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--qsl-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--qsl-text-muted)] hover:text-[var(--qsl-text-primary)] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-xs text-[var(--qsl-text-muted)]">
              <Search className="h-5 w-5 opacity-60" aria-hidden="true" />
              <span>No matching lab, primitive, or module found.</span>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer',
                    selected
                      ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-text-primary)]'
                      : 'hover:bg-[var(--qsl-bg-elevated)]/60'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]">
                      {renderIcon(item)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs sm:text-sm font-semibold text-[var(--qsl-text-primary)]">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-[var(--qsl-text-muted)]">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded bg-[var(--qsl-bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--qsl-cyan)]">
                      {item.tag}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--qsl-text-muted)]" aria-hidden="true" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--qsl-border)] bg-[var(--qsl-bg-code)] px-4 py-2 font-mono text-[10px] text-[var(--qsl-text-muted)]">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>QSL // Quick Index</span>
        </div>
      </div>
    </div>
  );
}
