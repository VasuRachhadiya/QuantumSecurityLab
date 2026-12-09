import { useState } from 'react';
import { cn } from '@/utils/cn';

const GRID_COORDS = [1, 2, 3, 4, 5];

export function LatticeVisualizer() {
  const [showNoise, setShowNoise] = useState(true);

  return (
    <div className="qsl-code-surface rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--qsl-violet)]">
            Visual Intuition · Module Learning With Errors (MLWE)
          </div>
          <h3 className="font-display text-sm font-bold text-[var(--qsl-text-primary)]">
            Why Lattice Noise Resists Shor&apos;s Period-Finding Algorithm
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowNoise((prev) => !prev)}
          className={cn(
            'rounded-lg border px-3 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer',
            showNoise
              ? 'border-[var(--qsl-violet)]/50 bg-[var(--qsl-violet-soft)] text-[var(--qsl-violet)]'
              : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)]'
          )}
        >
          {showNoise ? 'Noise Error e: VISIBLE' : 'Show Secret Noise e'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-[260px_1fr] md:items-center">
        <svg
          viewBox="0 0 240 190"
          className="h-44 w-full rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-deep)]"
          role="img"
          aria-label="2D geometric illustration of a lattice grid with a small noise perturbation vector"
        >
          {/* Basis lines */}
          {GRID_COORDS.map((gx) =>
            GRID_COORDS.map((gy) => {
              const x = 22 + gx * 36 + gy * 8;
              const y = 165 - gy * 28 - gx * 4;
              return (
                <circle
                  key={`${gx}-${gy}`}
                  cx={x}
                  cy={y}
                  r="2.4"
                  fill="#94A3B8"
                  fillOpacity="0.45"
                />
              );
            })
          )}

          {/* Basis vectors */}
          <line x1="66" y1="133" x2="102" y2="129" stroke="#00D9FF" strokeWidth="1.6" />
          <line x1="66" y1="133" x2="74" y2="105" stroke="#8B5CF6" strokeWidth="1.6" />

          {/* Exact lattice point A*s */}
          <circle cx="146" cy="73" r="5" fill="#00D9FF" />
          <text x="154" y="70" fontSize="10" fill="#00D9FF" fontFamily="monospace">
            A·s
          </text>

          {/* Perturbed noisy point b = A*s + e */}
          {showNoise && (
            <>
              <line
                x1="146"
                y1="73"
                x2="162"
                y2="55"
                stroke="#F59E0B"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />
              <circle cx="162" cy="55" r="5.5" fill="#F59E0B" />
              <text x="169" y="54" fontSize="10" fill="#F59E0B" fontFamily="monospace">
                b = A·s + e
              </text>
            </>
          )}
        </svg>

        <div className="space-y-2.5 text-xs leading-relaxed text-[var(--qsl-text-secondary)]">
          <p>
            Unlike RSA or ECC (whose algebraic groups exhibit clean cyclic periodicity targeted by
            Shor&apos;s Quantum Fourier Transform), ML-KEM hides secrets inside{' '}
            <strong className="text-[var(--qsl-text-primary)]">
              high-dimensional polynomial module lattices
            </strong>{' '}
            (dimension 512 to 1,024).
          </p>
          <p className="text-[var(--qsl-text-muted)]">
            Adding small centered binomial noise <code>e</code> shifts <code>A·s</code> off exact
            lattice intersections. Without the secret key, finding the closest lattice vector in
            hundreds of dimensions has no known polynomial quantum speedup.
          </p>
        </div>
      </div>
    </div>
  );
}
