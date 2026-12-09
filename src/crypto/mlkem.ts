import { ml_kem1024, ml_kem512, ml_kem768, type MLKEM } from '@noble/post-quantum/ml-kem.js';
import type {
  MlKemDecapsulationResult,
  MlKemEncapsulationResult,
  MlKemKeyPair,
  MlKemParameterSpec,
  MlKemVariant,
} from '@/types/crypto';
import { constantTimeEqualBytes } from '@/utils/encoding';

export const ML_KEM_SPECS: Record<MlKemVariant, MlKemParameterSpec> = {
  'ML-KEM-512': {
    variant: 'ML-KEM-512',
    nistCategory: 1,
    equivalentClassicalSecurity: 'Comparable to AES-128 key search',
    publicKeyBytes: 800,
    secretKeyBytes: 1632,
    ciphertextBytes: 768,
    sharedSecretBytes: 32,
    standard: 'NIST FIPS 203 (Table 2/3)',
  },
  'ML-KEM-768': {
    variant: 'ML-KEM-768',
    nistCategory: 3,
    equivalentClassicalSecurity: 'Comparable to AES-192 key search (Default Recommended)',
    publicKeyBytes: 1184,
    secretKeyBytes: 2400,
    ciphertextBytes: 1088,
    sharedSecretBytes: 32,
    standard: 'NIST FIPS 203 (Table 2/3)',
  },
  'ML-KEM-1024': {
    variant: 'ML-KEM-1024',
    nistCategory: 5,
    equivalentClassicalSecurity: 'Comparable to AES-256 key search',
    publicKeyBytes: 1568,
    secretKeyBytes: 3168,
    ciphertextBytes: 1568,
    sharedSecretBytes: 32,
    standard: 'NIST FIPS 203 (Table 2/3)',
  },
};

function getMlKemImpl(variant: MlKemVariant): MLKEM {
  switch (variant) {
    case 'ML-KEM-512':
      return ml_kem512;
    case 'ML-KEM-768':
      return ml_kem768;
    case 'ML-KEM-1024':
      return ml_kem1024;
  }
}

export function generateMlKemKeyPair(variant: MlKemVariant): MlKemKeyPair {
  const impl = getMlKemImpl(variant);
  const { publicKey, secretKey } = impl.keygen();
  return {
    variant,
    publicKey,
    secretKey,
  };
}

export function encapsulateMlKem(
  variant: MlKemVariant,
  publicKey: Uint8Array
): MlKemEncapsulationResult {
  const spec = ML_KEM_SPECS[variant];
  if (publicKey.length !== spec.publicKeyBytes) {
    throw new Error(
      `${variant} expects a ${spec.publicKeyBytes}-byte public key, received ${publicKey.length} bytes.`
    );
  }
  const impl = getMlKemImpl(variant);
  const { cipherText, sharedSecret } = impl.encapsulate(publicKey);
  return {
    variant,
    ciphertext: cipherText,
    sharedSecret,
  };
}

export function decapsulateMlKem(
  variant: MlKemVariant,
  ciphertext: Uint8Array,
  secretKey: Uint8Array
): MlKemDecapsulationResult {
  const spec = ML_KEM_SPECS[variant];
  if (ciphertext.length !== spec.ciphertextBytes) {
    throw new Error(
      `${variant} expects a ${spec.ciphertextBytes}-byte ciphertext, received ${ciphertext.length} bytes.`
    );
  }
  if (secretKey.length !== spec.secretKeyBytes) {
    throw new Error(
      `${variant} expects a ${spec.secretKeyBytes}-byte secret key, received ${secretKey.length} bytes.`
    );
  }
  const impl = getMlKemImpl(variant);
  const sharedSecret = impl.decapsulate(ciphertext, secretKey);
  return {
    variant,
    sharedSecret,
  };
}

export function verifySharedSecrets(secretA: Uint8Array, secretB: Uint8Array): boolean {
  return secretA.length === 32 && secretB.length === 32 && constantTimeEqualBytes(secretA, secretB);
}

export function tamperBytesCopy(source: Uint8Array, byteIndex = 0): Uint8Array {
  const clone = new Uint8Array(source);
  if (clone.length === 0) {
    return clone;
  }
  const idx = Math.max(0, Math.min(byteIndex, clone.length - 1));
  clone[idx] = (clone[idx] ?? 0) ^ 0xff;
  return clone;
}
