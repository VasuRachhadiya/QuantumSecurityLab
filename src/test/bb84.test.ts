import { describe, expect, it } from 'vitest';
import { encodePolarization, runBB84Simulation } from '@/simulations/bb84';

describe('BB84 Classical Simulation Engine', () => {
  it('maps bits and conjugate bases to standard polarizations', () => {
    expect(encodePolarization(0, 'rectilinear')).toBe('↑');
    expect(encodePolarization(1, 'rectilinear')).toBe('→');
    expect(encodePolarization(0, 'diagonal')).toBe('↗');
    expect(encodePolarization(1, 'diagonal')).toBe('↘');
  });

  it('produces zero sifted bit errors when Eve interception is disabled', () => {
    const sim = runBB84Simulation({ qubitCount: 32, eveEnabled: false });

    expect(sim.totalQubits).toBe(32);
    expect(sim.eveEnabled).toBe(false);
    expect(sim.disturbedStatesCount).toBe(0);
    expect(sim.siftedMismatchCount).toBe(0);
    expect(sim.siftedQber).toBe(0);
    expect(sim.aliceSiftedKey).toEqual(sim.bobSiftedKey);
  });

  it('introduces state disturbance and observable sifted errors when Eve intercepts', () => {
    let totalSifted = 0;
    let totalErrors = 0;
    let totalDisturbed = 0;

    // Run multiple independent trials to verify statistical intercept-resend physics (~25% QBER)
    for (let trial = 0; trial < 25; trial += 1) {
      const sim = runBB84Simulation({ qubitCount: 32, eveEnabled: true });
      totalSifted += sim.aliceSiftedKey.length;
      totalErrors += sim.siftedMismatchCount;
      totalDisturbed += sim.disturbedStatesCount;
    }

    const aggregateQber = totalErrors / totalSifted;
    expect(totalDisturbed).toBeGreaterThan(200);
    expect(totalErrors).toBeGreaterThan(30);
    expect(aggregateQber).toBeGreaterThan(0.12);
    expect(aggregateQber).toBeLessThan(0.38);
  });
});
