import { Link } from 'react-router-dom';
import { Lock, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)]/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--qsl-cyan)]/40 bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold tracking-wider uppercase text-[var(--qsl-text-primary)]">
                Quantum Security Lab
              </span>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-[var(--qsl-text-muted)]">
              An interactive educational cryptography and post-quantum security research platform.
              All Web Crypto operations and ML-KEM encapsulations execute locally inside your
              browser; BB84 photon communication is a classical educational simulation.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)] px-3 py-1.5 text-xs text-[var(--qsl-text-muted)]">
              <Lock className="h-3.5 w-3.5 text-[var(--qsl-emerald)]" aria-hidden="true" />
              <span>Zero backend key transmission · No secret persistence in localStorage</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--qsl-text-primary)]">
              Laboratories
            </h3>
            <ul className="space-y-2 text-sm text-[var(--qsl-text-muted)]">
              <li>
                <Link to="/encryption-lab" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  Encryption Playground
                </Link>
              </li>
              <li>
                <Link to="/quantum-lab" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  BB84 QKD Simulator
                </Link>
              </li>
              <li>
                <Link to="/pqc-lab" className="hover:text-[var(--qsl-violet)] transition-colors">
                  ML-KEM Post-Quantum Lab
                </Link>
              </li>
              <li>
                <Link to="/comparison" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  Algorithm Comparison
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--qsl-text-primary)]">
              Curriculum &amp; Project
            </h3>
            <ul className="space-y-2 text-sm text-[var(--qsl-text-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/fundamentals" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  Cryptography Fundamentals
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  Learning Center (12 Modules)
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--qsl-cyan)] transition-colors">
                  About the Laboratory
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--qsl-border)] pt-6 text-xs text-[var(--qsl-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Quantum Security Lab · Educational Cryptography &amp; PQC Research Interface (Client-Side)
          </p>
          <p>
            Standards referenced: NIST FIPS 197, SP 800-38D, FIPS 180-4, RFC 8017, FIPS 203/204/205
          </p>
        </div>
      </div>
    </footer>
  );
}
