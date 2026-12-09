import { getSecureRandomBit, getSecureRandomInt } from '@/crypto/random';
import type {
  BB84Basis,
  BB84Bit,
  BB84PhotonEvent,
  BB84Polarization,
  BB84SimulationResult,
} from '@/types/quantum';

export function encodePolarization(bit: BB84Bit, basis: BB84Basis): BB84Polarization {
  if (basis === 'rectilinear') {
    return bit === 0 ? '↑' : '→';
  }
  return bit === 0 ? '↗' : '↘';
}

export function getRandomBasis(): BB84Basis {
  return getSecureRandomBit() === 0 ? 'rectilinear' : 'diagonal';
}

function measurePhoton(
  incomingBit: BB84Bit,
  incomingBasis: BB84Basis,
  measurementBasis: BB84Basis
): { measuredBit: BB84Bit; disturbed: boolean } {
  if (incomingBasis === measurementBasis) {
    return { measuredBit: incomingBit, disturbed: false };
  }
  // Projecting onto a conjugate basis yields 0 or 1 with equal probability (50/50)
  return { measuredBit: getSecureRandomBit(), disturbed: true };
}

function selectCheckIndices(siftedIndices: number[]): Set<number> {
  if (siftedIndices.length <= 2) {
    return new Set(siftedIndices);
  }
  // Sample ~40% of sifted bits (at least 2) for public error checking
  const sampleCount = Math.max(2, Math.floor(siftedIndices.length * 0.4));
  const pool = [...siftedIndices];
  const selected = new Set<number>();
  for (let i = 0; i < sampleCount && pool.length > 0; i += 1) {
    const pickIdx = getSecureRandomInt(pool.length);
    const chosen = pool.splice(pickIdx, 1)[0];
    if (chosen !== undefined) {
      selected.add(chosen);
    }
  }
  return selected;
}

export interface RunBB84Options {
  qubitCount?: number;
  eveEnabled?: boolean;
}

export function runBB84Simulation(options: RunBB84Options = {}): BB84SimulationResult {
  const totalQubits = Math.min(Math.max(options.qubitCount ?? 16, 6), 48);
  const eveEnabled = options.eveEnabled ?? false;

  const rawEvents: Array<Omit<BB84PhotonEvent, 'isCheckBit'>> = [];
  const siftedIndices: number[] = [];

  for (let index = 0; index < totalQubits; index += 1) {
    const aliceBit = getSecureRandomBit();
    const aliceBasis = getRandomBasis();
    const sentPolarization = encodePolarization(aliceBit, aliceBasis);

    let channelBit: BB84Bit = aliceBit;
    let channelBasis: BB84Basis = aliceBasis;
    let eveBasis: BB84Basis | null = null;
    let eveMeasuredBit: BB84Bit | null = null;
    let eveResentPolarization: BB84Polarization | null = null;
    let stateDisturbed = false;

    if (eveEnabled) {
      eveBasis = getRandomBasis();
      const eveResult = measurePhoton(aliceBit, aliceBasis, eveBasis);
      eveMeasuredBit = eveResult.measuredBit;
      stateDisturbed = eveResult.disturbed;
      channelBit = eveResult.measuredBit;
      channelBasis = eveBasis;
      eveResentPolarization = encodePolarization(eveResult.measuredBit, eveBasis);
    }

    const bobBasis = getRandomBasis();
    const bobResult = measurePhoton(channelBit, channelBasis, bobBasis);
    const basesMatch = aliceBasis === bobBasis;
    const bitError = basesMatch && bobResult.measuredBit !== aliceBit;

    if (basesMatch) {
      siftedIndices.push(index);
    }

    rawEvents.push({
      index,
      aliceBit,
      aliceBasis,
      sentPolarization,
      eveIntercepted: eveEnabled,
      eveBasis,
      eveMeasuredBit,
      eveResentPolarization,
      bobBasis,
      bobMeasuredBit: bobResult.measuredBit,
      basesMatch,
      bitError,
      stateDisturbed,
    });
  }

  const checkIndexSet = selectCheckIndices(siftedIndices);
  const events: BB84PhotonEvent[] = rawEvents.map((ev) => ({
    ...ev,
    isCheckBit: checkIndexSet.has(ev.index),
  }));

  const aliceSiftedKey: BB84Bit[] = [];
  const bobSiftedKey: BB84Bit[] = [];
  const checkBitIndices: number[] = [];
  const finalSharedKey: BB84Bit[] = [];
  let siftedMismatchCount = 0;
  let checkMismatchCount = 0;
  let disturbedStatesCount = 0;

  for (const ev of events) {
    if (ev.stateDisturbed) {
      disturbedStatesCount += 1;
    }
    if (!ev.basesMatch) {
      continue;
    }
    aliceSiftedKey.push(ev.aliceBit);
    bobSiftedKey.push(ev.bobMeasuredBit);
    if (ev.bitError) {
      siftedMismatchCount += 1;
    }
    if (ev.isCheckBit) {
      checkBitIndices.push(ev.index);
      if (ev.bitError) {
        checkMismatchCount += 1;
      }
    } else {
      finalSharedKey.push(ev.aliceBit);
    }
  }

  const siftedQber =
    aliceSiftedKey.length > 0 ? siftedMismatchCount / aliceSiftedKey.length : 0;
  const sampleQber =
    checkBitIndices.length > 0 ? checkMismatchCount / checkBitIndices.length : 0;

  // Under intercept-resend attack, each check bit has a 25% chance of revealing a mismatch,
  // so probability of detecting Eve across m check bits is 1 - (0.75)^m.
  const detectionProbabilityEstimate =
    checkBitIndices.length > 0 ? 1 - Math.pow(0.75, checkBitIndices.length) : 0;

  let channelStatus: BB84SimulationResult['channelStatus'] = 'secure-simulated';
  if (checkMismatchCount > 0 || siftedMismatchCount > 0) {
    channelStatus = 'compromised-detected';
  } else if (checkBitIndices.length < 3) {
    channelStatus = 'inconclusive-small-sample';
  }

  return {
    totalQubits,
    eveEnabled,
    events,
    siftedIndices,
    aliceSiftedKey,
    bobSiftedKey,
    checkBitIndices,
    finalSharedKey,
    siftedMismatchCount,
    checkMismatchCount,
    siftedQber,
    sampleQber,
    disturbedStatesCount,
    channelStatus,
    detectionProbabilityEstimate,
  };
}
