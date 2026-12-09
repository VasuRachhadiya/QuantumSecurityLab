import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Command, Menu, Moon, Shield, Sun, X } from 'lucide-react';
import { CommandPalette } from '@/components/common/CommandPalette';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';

const EXPLORE_SUBLINKS = [
  {
    to: '/fundamentals',
    label: 'Cryptography Fundamentals',
    description: 'Symmetric, asymmetric, hashing, and quantum threats',
  },
  {
    to: '/comparison',
    label: 'Algorithm Comparison',
    description: 'Compare AES-GCM, RSA, ECDH, ML-KEM, and SHA-256',
  },
  {
    to: '/about',
    label: 'About the Laboratory',
    description: 'Architecture, standards, and security boundaries',
  },
];

const MOBILE_NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/fundamentals', label: 'Cryptography Fundamentals' },
  { to: '/encryption-lab', label: 'Encryption Lab' },
  { to: '/quantum-lab', label: 'Quantum Lab (BB84)' },
  { to: '/pqc-lab', label: 'PQC Lab (ML-KEM)' },
  { to: '/comparison', label: 'Algorithm Comparison' },
  { to: '/learn', label: 'Learning Center' },
  { to: '/about', label: 'About the Laboratory' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setMobileOpen(false);
        setExploreOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExploreOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isExploreActive =
    location.pathname === '/fundamentals' ||
    location.pathname === '/comparison' ||
    location.pathname === '/about';

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)]/85 backdrop-blur-xl">
        {/* Subtle top cryptographic protocol status strip */}
        <div className="hidden border-b border-[var(--qsl-border-subtle)] bg-[var(--qsl-bg-code)]/90 px-4 py-1 text-[10px] font-mono text-[var(--qsl-text-muted)] sm:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-2 lg:px-4">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[var(--qsl-emerald)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--qsl-emerald)]" aria-hidden="true" />
                CLIENT-ONLY SANDBOX
              </span>
              <span>WEBCRYPTO: AES-256-GCM · SHA-256 · RSA-OAEP</span>
              <span className="hidden md:inline text-[var(--qsl-violet)]">
                PQC: NIST FIPS 203 ML-KEM
              </span>
            </div>
            <span className="hidden lg:inline">
              BB84 QKD: CLASSICAL SIMULATION · ZERO KEY PERSISTENCE
            </span>
          </div>
        </div>

        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[var(--qsl-text-primary)] focus-visible:rounded-lg"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--qsl-cyan)]/45 bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]">
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--qsl-violet)]"
              />
            </span>
            <div className="leading-tight">
              <span className="font-display block text-sm font-bold tracking-wider uppercase sm:text-base">
                Quantum Security Lab
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[var(--qsl-text-muted)] sm:block">
                CRYPTO // QKD // PQC
              </span>
            </div>
          </Link>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border border-[var(--qsl-cyan)]/30'
                    : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                )
              }
            >
              Home
            </NavLink>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setExploreOpen(true)}
              onMouseLeave={() => setExploreOpen(false)}
            >
              <div className="flex items-center">
                <NavLink
                  to="/fundamentals"
                  className={cn(
                    'rounded-l-lg pl-3 pr-1.5 py-1.5 text-sm font-medium transition-colors',
                    isExploreActive
                      ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border-y border-l border-[var(--qsl-cyan)]/30'
                      : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                  )}
                >
                  Explore Cryptography
                </NavLink>
                <button
                  type="button"
                  aria-expanded={exploreOpen}
                  aria-haspopup="true"
                  aria-label="Toggle Explore Cryptography submenu"
                  onClick={() => setExploreOpen((prev) => !prev)}
                  className={cn(
                    'rounded-r-lg px-1.5 py-1.5 text-sm transition-colors cursor-pointer',
                    isExploreActive
                      ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border-y border-r border-[var(--qsl-cyan)]/30'
                      : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                  )}
                >
                  <ChevronDown
                    className={cn('h-4 w-4 transition-transform', exploreOpen && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {exploreOpen && (
                <div
                  role="menu"
                  className="qsl-glass absolute left-0 top-full mt-1.5 w-72 rounded-2xl p-2 shadow-2xl"
                >
                  {EXPLORE_SUBLINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        cn(
                          'block rounded-xl px-3 py-2.5 transition-colors',
                          isActive
                            ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                            : 'text-[var(--qsl-text-primary)] hover:bg-[var(--qsl-bg-elevated)]'
                        )
                      }
                    >
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-xs text-[var(--qsl-text-muted)]">{item.description}</div>
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/encryption-lab"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border border-[var(--qsl-cyan)]/30'
                    : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                )
              }
            >
              Encryption Lab
            </NavLink>

            <NavLink
              to="/quantum-lab"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border border-[var(--qsl-cyan)]/30'
                    : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                )
              }
            >
              Quantum Lab
            </NavLink>

            <NavLink
              to="/pqc-lab"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)] border border-[var(--qsl-violet)]/35'
                    : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                )
              }
            >
              PQC Lab
            </NavLink>

            <NavLink
              to="/learn"
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border border-[var(--qsl-cyan)]/30'
                    : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                )
              }
            >
              Learn
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick navigation command palette"
              className="hidden items-center gap-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--qsl-text-muted)] transition-colors hover:border-[var(--qsl-border-hover)] hover:text-[var(--qsl-text-primary)] sm:inline-flex cursor-pointer"
            >
              <Command className="h-3.5 w-3.5 text-[var(--qsl-cyan)]" aria-hidden="true" />
              <span className="hidden xl:inline">Quick Jump</span>
              <kbd className="rounded bg-[var(--qsl-bg-elevated)] px-1.5 py-0.5 text-[10px]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)] transition-colors hover:border-[var(--qsl-border-hover)] hover:text-[var(--qsl-text-primary)] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-primary)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="border-t border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-4 py-4 lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1.5 sm:grid-cols-2">
              {MOBILE_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)] border border-[var(--qsl-cyan)]/30'
                        : 'text-[var(--qsl-text-secondary)] hover:bg-[var(--qsl-bg-elevated)] hover:text-[var(--qsl-text-primary)]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
