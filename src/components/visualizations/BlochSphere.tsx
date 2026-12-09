import { useState } from 'react';
import { cn } from '@/utils/cn';

interface BlochSphereProps {
  compact?: boolean;
}

type PresetState = {
  label: string;
  ket: string;
  thetaDeg: number;
  phiDeg: number;
  note: string;
};

const PRESETS: PresetState[] = [
  {
    label: '|0⟩',
    ket: '|0⟩',
    thetaDeg: 0,
    phiDeg: 0,
    note: 'North pole (Rectilinear +0): 100% chance of measuring 0 in Z basis.',
  },
  {
    label: '|1⟩',
    ket: '|1⟩',
    thetaDeg: 180,
    phiDeg: 0,
    note: 'South pole (Rectilinear +1): 100% chance of measuring 1 in Z basis.',
  },
  {
    label: 'H|0⟩ = |+⟩',
    ket: '(|0⟩+|1⟩)/√2',
    thetaDeg: 90,
    phiDeg: 0,
    note: 'Hadamard superposition on equator (+X axis): 50% |0⟩, 50% |1⟩ in Z basis.',
  },
  {
    label: 'H|1⟩ = |−⟩',
    ket: '(|0⟩−|1⟩)/√2',
    thetaDeg: 90,
    phiDeg: 180,
    note: 'Diagonal −X state: equal Z probabilities with 180° relative quantum phase.',
  },
];

export function BlochSphere({ compact = false }: BlochSphereProps) {
  const [thetaDeg, setThetaDeg] = useState(90);
  const [phiDeg, setPhiDeg] = useState(35);

  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;

  // 3D Cartesian coordinates on unit sphere
  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.sin(theta) * Math.sin(phi);
  const z = Math.cos(theta);

  // Isometric oblique 2D projection centered at (110, 105) with radius 68
  const cx = 110;
  const cy = 105;
  const r = 68;
  const px = cx + r * (y * 0.92 - x * 0.36);
  const py = cy - r * z + r * (x * 0.22);

  const prob0 = Math.pow(Math.cos(theta / 2), 2);
  const prob1 = Math.pow(Math.sin(theta / 2), 2);

  const applyHadamard = () => {
    // Simple educational gate demonstration rotating Z <-> X plane
    const nextTheta = Math.round((Math.acos(Math.min(1, Math.max(-1, x))) * 180) / Math.PI);
    const nextPhi = z < 0 ? 180 : 0;
    setThetaDeg(nextTheta);
    setPhiDeg(nextPhi);
  };

  const applyPauliX = () => {
    setThetaDeg((prev) => 180 - prev);
    setPhiDeg((prev) => (360 - prev) % 360);
  };

  const applyPhaseZ = () => {
    setPhiDeg((prev) => (prev + 180) % 360);
  };

  return (
    <div className="qsl-code-surface rounded-2xl border border-[var(--qsl-border)] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--qsl-cyan)]">
            Interactive Qubit State Vector
          </div>
          <div className="font-display text-sm font-bold text-[var(--qsl-text-primary)]">
            Bloch Sphere Projection · |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => {
            const active = thetaDeg === preset.thetaDeg && phiDeg === preset.phiDeg;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setThetaDeg(preset.thetaDeg);
                  setPhiDeg(preset.phiDeg);
                }}
                className={cn(
                  'rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold transition-colors cursor-pointer',
                  active
                    ? 'border-[var(--qsl-cyan)] bg-[var(--qsl-cyan-soft)] text-[var(--qsl-cyan)]'
                    : 'border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] text-[var(--qsl-text-secondary)] hover:border-[var(--qsl-border-hover)]'
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={cn('grid gap-4 items-center', compact ? 'sm:grid-cols-[220px_1fr]' : 'md:grid-cols-[235px_1fr]')}>
        <svg
          viewBox="0 0 220 210"
          className="mx-auto h-48 w-52"
          role="img"
          aria-label={`Interactive Bloch sphere showing qubit at polar angle ${thetaDeg} degrees and azimuth ${phiDeg} degrees`}
        >
          <defs>
            <radialGradient id="qslBlochGlow" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.16" />
              <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#070B16" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ambient Sphere */}
          <circle cx={cx} cy={cy} r={r} fill="url(#qslBlochGlow)" stroke="#94A3B8" strokeOpacity="0.32" strokeWidth="1.2" />
          {/* Equator Ellipse */}
          <ellipse cx={cx} cy={cy} rx={r} ry={20} fill="none" stroke="#00D9FF" strokeOpacity="0.28" strokeDasharray="3 3" />
          {/* Vertical Meridian */}
          <ellipse cx={cx} cy={cy} rx={22} ry={r} fill="none" stroke="#8B5CF6" strokeOpacity="0.24" strokeDasharray="3 3" />

          {/* Z-Axis (|0> to |1>) */}
          <line x1={cx} y1={cy - r - 10} x2={cx} y2={cy + r + 10} stroke="#94A3B8" strokeOpacity="0.38" strokeWidth="1" />
          {/* X/Y Plane Axes */}
          <line x1={cx - r - 8} y1={cy} x2={cx + r + 8} y2={cy} stroke="#94A3B8" strokeOpacity="0.28" strokeWidth="1" />
          <line x1={cx + 28} y1={cy - 18} x2={cx - 28} y2={cy + 18} stroke="#94A3B8" strokeOpacity="0.28" strokeWidth="1" />

          {/* Pole Labels */}
          <text x={cx - 8} y={cy - r - 14} fill="#00D9FF" fontSize="11" fontFamily="monospace" fontWeight="bold">
            |0⟩
          </text>
          <text x={cx - 8} y={cy + r + 20} fill="#8B5CF6" fontSize="11" fontFamily="monospace" fontWeight="bold">
            |1⟩
          </text>
          <text x={cx + r + 10} y={cy + 4} fill="#94A3B8" fontSize="10" fontFamily="monospace">
            |+i⟩
          </text>
          <text x={cx - 38} y={cy + 26} fill="#94A3B8" fontSize="10" fontFamily="monospace">
            |+⟩
          </text>

          {/* Drop shadow projection line */}
          <line
            x1={cx}
            y1={cy}
            x2={px}
            y2={cy + r * (x * 0.22)}
            stroke="#8B5CF6"
            strokeOpacity="0.45"
            strokeDasharray="2 2"
          />

          {/* Quantum State Vector */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#00D9FF" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={px} cy={py} r="5.5" fill="#00D9FF" />
          <circle cx={px} cy={py} r="9" fill="#00D9FF" fillOpacity="0.2" />
          <circle cx={cx} cy={cy} r="2.5" fill="#F8FAFC" />
        </svg>

        <div className="space-y-3">
          {/* Quantum Gates */}
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--qsl-text-muted)]">
              Apply Unitary Quantum Gate
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={applyHadamard}
                className="rounded-lg border border-[var(--qsl-violet)]/45 bg-[var(--qsl-violet-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--qsl-violet)] hover:brightness-110 cursor-pointer"
              >
                H (Hadamard)
              </button>
              <button
                type="button"
                onClick={applyPauliX}
                className="rounded-lg border border-[var(--qsl-cyan)]/45 bg-[var(--qsl-cyan-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--qsl-cyan)] hover:brightness-110 cursor-pointer"
              >
                X (Bit Flip)
              </button>
              <button
                type="button"
                onClick={applyPhaseZ}
                className="rounded-lg border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--qsl-text-primary)] hover:border-[var(--qsl-border-hover)] cursor-pointer"
              >
                Z (Phase Flip)
              </button>
            </div>
          </div>

          {/* Interactive Angle Controls */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Polar θ:</span>
                <span className="text-[var(--qsl-cyan)]">{thetaDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(Number(e.target.value))}
                className="w-full accent-[var(--qsl-cyan)] cursor-pointer"
              />
            </label>
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[var(--qsl-text-muted)]">Phase φ:</span>
                <span className="text-[var(--qsl-violet)]">{phiDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={phiDeg}
                onChange={(e) => setPhiDeg(Number(e.target.value))}
                className="w-full accent-[var(--qsl-violet)] cursor-pointer"
              />
            </label>
          </div>

          {/* Measurement Probability Readout */}
          <div className="space-y-2 rounded-xl border border-[var(--qsl-border)] bg-[var(--qsl-bg-surface)] p-3">
            <div className="flex justify-between font-mono text-[11px]">
              <span>P(|0⟩) = {(prob0 * 100).toFixed(1)}%</span>
              <span>P(|1⟩) = {(prob1 * 100).toFixed(1)}%</span>
            </div>
            <div className="flex h-2.5 overflow-hidden rounded-full bg-[var(--qsl-bg-code)]">
              <div
                className="bg-[var(--qsl-cyan)] transition-all duration-150"
                style={{ width: `${prob0 * 100}%` }}
              />
              <div
                className="bg-[var(--qsl-violet)] transition-all duration-150"
                style={{ width: `${prob1 * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
