export type BB84Bit = 0 | 1;

export type BB84Basis = 'rectilinear' | 'diagonal';

export type BB84Polarization = '↑' | '→' | '↗' | '↘';

export interface BB84PhotonEvent {
  index: number;
  aliceBit: BB84Bit;
  aliceBasis: BB84Basis;
  sentPolarization: BB84Polarization;
  eveIntercepted: boolean;
  eveBasis: BB84Basis | null;
  eveMeasuredBit: BB84Bit | null;
  eveResentPolarization: BB84Polarization | null;
  bobBasis: BB84Basis;
  bobMeasuredBit: BB84Bit;
  basesMatch: boolean;
  bitError: boolean;
  stateDisturbed: boolean;
  isCheckBit: boolean;
}

export interface BB84SimulationResult {
  totalQubits: number;
  eveEnabled: boolean;
  events: BB84PhotonEvent[];
  siftedIndices: number[];
  aliceSiftedKey: BB84Bit[];
  bobSiftedKey: BB84Bit[];
  checkBitIndices: number[];
  finalSharedKey: BB84Bit[];
  siftedMismatchCount: number;
  checkMismatchCount: number;
  siftedQber: number;
  sampleQber: number;
  disturbedStatesCount: number;
  channelStatus: 'secure-simulated' | 'compromised-detected' | 'inconclusive-small-sample';
  detectionProbabilityEstimate: number;
}
