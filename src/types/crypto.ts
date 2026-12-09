export interface AesGeneratedKey {
  keyBytes: Uint8Array;
  keyBase64: string;
  keyHex: string;
  keyLengthBits: 256;
  createdAtIso: string;
}

export interface AesEncryptResult {
  ciphertextBase64: string;
  ivBase64: string;
  ivHex: string;
  ciphertextByteLength: number;
  tagLengthBits: 128;
  algorithm: 'AES-256-GCM';
}

export interface AesDecryptResult {
  plaintext: string;
  verified: boolean;
}

export interface Sha256Result {
  hex: string;
  base64: string;
  byteLength: number;
  bitLength: number;
  inputByteLength: number;
}

export type RsaModulusBits = 2048 | 4096;

export interface RsaKeyPairExport {
  publicKeyPem: string;
  privateKeyPem: string;
  publicKeyCrypto: CryptoKey;
  privateKeyCrypto: CryptoKey;
  modulusBits: RsaModulusBits;
  maxPlaintextBytes: number;
  hashAlgorithm: 'SHA-256';
}

export interface RsaEncryptResult {
  ciphertextBase64: string;
  ciphertextByteLength: number;
  plaintextByteLength: number;
}

export type MlKemVariant = 'ML-KEM-512' | 'ML-KEM-768' | 'ML-KEM-1024';

export interface MlKemParameterSpec {
  variant: MlKemVariant;
  nistCategory: 1 | 3 | 5;
  equivalentClassicalSecurity: string;
  publicKeyBytes: number;
  secretKeyBytes: number;
  ciphertextBytes: number;
  sharedSecretBytes: number;
  standard: string;
}

export interface MlKemKeyPair {
  variant: MlKemVariant;
  publicKey: Uint8Array;
  secretKey: Uint8Array;
}

export interface MlKemEncapsulationResult {
  variant: MlKemVariant;
  ciphertext: Uint8Array;
  sharedSecret: Uint8Array;
}

export interface MlKemDecapsulationResult {
  variant: MlKemVariant;
  sharedSecret: Uint8Array;
}

export type AlgorithmCategory =
  | 'Symmetric Encryption (AEAD)'
  | 'Asymmetric Encryption'
  | 'Key Exchange (Classical)'
  | 'Key Encapsulation Mechanism (PQC)'
  | 'Cryptographic Hash';

export type QuantumResilienceStatus =
  | 'Quantum-Vulnerable (Shor)'
  | 'Grover-Affected (Strong Keys Safe)'
  | 'Post-Quantum Standardized';

export interface AlgorithmComparisonEntry {
  id: string;
  name: string;
  category: AlgorithmCategory;
  filterGroup: 'Symmetric Encryption' | 'Asymmetric Encryption' | 'Key Exchange / KEM' | 'Hashing';
  primaryPurpose: string;
  keyCharacteristics: string;
  quantumThreat: string;
  quantumStatus: QuantumResilienceStatus;
  typicalApplications: string[];
  standardizationStatus: string;
  keySizeBitsOrBytes: string;
  outputOrOverhead: string;
  metricSizeBytesForChart: number;
  isSymmetricOrHash: boolean;
}
