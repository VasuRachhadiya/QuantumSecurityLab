import { describe, expect, it } from 'vitest';
import {
  decryptAes256Gcm,
  encryptAes256Gcm,
  generateAes256Key,
  parseAes256Key,
} from '@/crypto/aes';
import { compareSha256Avalanche, computeSha256 } from '@/crypto/hashing';
import {
  decapsulateMlKem,
  encapsulateMlKem,
  generateMlKemKeyPair,
  ML_KEM_SPECS,
  tamperBytesCopy,
  verifySharedSecrets,
} from '@/crypto/mlkem';
import { generateRandomKeyMaterial } from '@/crypto/random';
import {
  calculateRsaOaepMaxBytes,
  decryptRsaOaep,
  encryptRsaOaep,
  generateRsaOaepKeyPair,
} from '@/crypto/rsa';
import type { MlKemVariant } from '@/types/crypto';

describe('AES-256-GCM Web Crypto Workflows', () => {
  it('performs encryption and decryption round trips with unique 96-bit IVs', async () => {
    const key = await generateAes256Key();
    const usedIvs = new Set<string>();
    const message = 'Quantum Security Lab — AES-256-GCM verification payload.';

    const enc1 = await encryptAes256Gcm(message, key.keyBytes, usedIvs);
    const enc2 = await encryptAes256Gcm(message, key.keyBytes, usedIvs);

    expect(enc1.ivBase64).not.toBe(enc2.ivBase64);
    expect(enc1.ciphertextBase64).not.toBe(enc2.ciphertextBase64);
    expect(usedIvs.size).toBe(2);

    const dec1 = await decryptAes256Gcm(enc1.ciphertextBase64, enc1.ivBase64, key.keyBytes);
    const dec2 = await decryptAes256Gcm(enc2.ciphertextBase64, enc2.ivBase64, key.keyBytes);
    expect(dec1).toEqual({ plaintext: message, verified: true });
    expect(dec2).toEqual({ plaintext: message, verified: true });
  });

  it('rejects decryption with an incorrect key or invalid key size', async () => {
    const key1 = await generateAes256Key();
    const key2 = await generateAes256Key();
    const encrypted = await encryptAes256Gcm('Confidential bitstring', key1.keyBytes);

    await expect(
      decryptAes256Gcm(encrypted.ciphertextBase64, encrypted.ivBase64, key2.keyBytes)
    ).rejects.toThrow(/authentication failed/i);

    expect(() => parseAes256Key('deadbeef', 'hex')).toThrow(/exactly 32 bytes/i);
  });
});

describe('SHA-256 Web Crypto Hashing', () => {
  it('matches standard NIST SHA-256 test vectors', async () => {
    const emptyRes = await computeSha256('');
    expect(emptyRes.hex).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    );
    expect(emptyRes.byteLength).toBe(32);

    const abcRes = await computeSha256('abc');
    expect(abcRes.hex).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    );
  });

  it('demonstrates strong avalanche difference on 1-character change', async () => {
    const a = await computeSha256('Quantum Security Lab');
    const b = await computeSha256('Quantum Security Lab.');
    const diff = compareSha256Avalanche(a.hex, b.hex);
    expect(diff.totalBits).toBe(256);
    expect(diff.differingBits).toBeGreaterThan(80);
  });
});

describe('RSA-OAEP (SHA-256) Workflows', () => {
  it('generates 2048-bit key pair, completes round trip, and rejects wrong private key', async () => {
    const pairA = await generateRsaOaepKeyPair(2048);
    const pairB = await generateRsaOaepKeyPair(2048);

    expect(pairA.publicKeyPem).toContain('BEGIN PUBLIC KEY');
    expect(pairA.privateKeyPem).toContain('BEGIN PRIVATE KEY');
    expect(calculateRsaOaepMaxBytes(2048)).toBe(190);

    const secretPayload = 'Wrap AES key: 32-byte shared secret';
    const encrypted = await encryptRsaOaep(secretPayload, pairA.publicKeyCrypto, 2048);
    expect(encrypted.ciphertextByteLength).toBe(256);

    const recovered = await decryptRsaOaep(encrypted.ciphertextBase64, pairA.privateKeyCrypto);
    expect(recovered).toBe(secretPayload);

    await expect(
      decryptRsaOaep(encrypted.ciphertextBase64, pairB.privateKeyCrypto)
    ).rejects.toThrow(/decryption failed/i);
  });

  it('rejects payloads exceeding RSA-2048 OAEP-SHA256 max byte capacity', async () => {
    const pair = await generateRsaOaepKeyPair(2048);
    const oversized = 'A'.repeat(191);
    await expect(encryptRsaOaep(oversized, pair.publicKeyCrypto, 2048)).rejects.toThrow(
      /exceeding RSA-2048 OAEP/i
    );
  });
});

describe('CSPRNG Key Generation', () => {
  it('generates unique 128-bit, 256-bit, and 512-bit keys', () => {
    const k128 = generateRandomKeyMaterial(128);
    const k256A = generateRandomKeyMaterial(256);
    const k256B = generateRandomKeyMaterial(256);
    const k512 = generateRandomKeyMaterial(512);

    expect(k128.byteLength).toBe(16);
    expect(k256A.byteLength).toBe(32);
    expect(k512.byteLength).toBe(64);
    expect(k256A.hex).not.toBe(k256B.hex);
  });
});

describe('NIST FIPS 203 ML-KEM Post-Quantum KEM', () => {
  const variants: MlKemVariant[] = ['ML-KEM-512', 'ML-KEM-768', 'ML-KEM-1024'];

  it.each(variants)('runs keygen, encapsulation, decapsulation, and verification for %s', (variant) => {
    const spec = ML_KEM_SPECS[variant];
    const keyPair = generateMlKemKeyPair(variant);

    expect(keyPair.publicKey.length).toBe(spec.publicKeyBytes);
    expect(keyPair.secretKey.length).toBe(spec.secretKeyBytes);

    const encap = encapsulateMlKem(variant, keyPair.publicKey);
    expect(encap.ciphertext.length).toBe(spec.ciphertextBytes);
    expect(encap.sharedSecret.length).toBe(32);

    const decap = decapsulateMlKem(variant, encap.ciphertext, keyPair.secretKey);
    expect(decap.sharedSecret.length).toBe(32);
    expect(verifySharedSecrets(encap.sharedSecret, decap.sharedSecret)).toBe(true);

    // Tampered ciphertext triggers FIPS 203 implicit rejection (different pseudorandom secret)
    const tampered = tamperBytesCopy(encap.ciphertext, 12);
    const decapTampered = decapsulateMlKem(variant, tampered, keyPair.secretKey);
    expect(verifySharedSecrets(encap.sharedSecret, decapTampered.sharedSecret)).toBe(false);
  });
});
