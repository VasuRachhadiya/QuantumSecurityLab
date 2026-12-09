import { getSecureRandomBytes } from '@/crypto/random';
import type { AesDecryptResult, AesEncryptResult, AesGeneratedKey } from '@/types/crypto';
import {
  base64ToBytes,
  bytesToBase64,
  bytesToHex,
  bytesToUtf8,
  hexToBytes,
  toArrayBuffer,
  utf8ToBytes,
} from '@/utils/encoding';

function requireSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Web Crypto SubtleCrypto API is unavailable in this environment.');
  }
  return subtle;
}

export async function generateAes256Key(): Promise<AesGeneratedKey> {
  const subtle = requireSubtle();
  const cryptoKey = await subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
  const rawBuffer = await subtle.exportKey('raw', cryptoKey);
  const keyBytes = new Uint8Array(rawBuffer);
  if (keyBytes.length !== 32) {
    throw new Error('Generated AES key length is not 256 bits.');
  }
  return {
    keyBytes,
    keyBase64: bytesToBase64(keyBytes),
    keyHex: bytesToHex(keyBytes),
    keyLengthBits: 256,
    createdAtIso: new Date().toISOString(),
  };
}

export function parseAes256Key(encoded: string, format: 'base64' | 'hex'): Uint8Array {
  const bytes = format === 'base64' ? base64ToBytes(encoded) : hexToBytes(encoded);
  if (bytes.length !== 32) {
    throw new Error(`AES-256-GCM requires exactly 32 bytes (256 bits). Received ${bytes.length} bytes.`);
  }
  return bytes;
}

function generateUniqueIv(usedIvsHex?: Set<string>): Uint8Array {
  const maxAttempts = 8;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const iv = getSecureRandomBytes(12);
    const ivHex = bytesToHex(iv);
    if (!usedIvsHex || !usedIvsHex.has(ivHex)) {
      usedIvsHex?.add(ivHex);
      return iv;
    }
  }
  throw new Error('Failed to allocate a unique 96-bit IV.');
}

export async function encryptAes256Gcm(
  plaintext: string,
  keyBytes: Uint8Array,
  usedIvsHex?: Set<string>
): Promise<AesEncryptResult> {
  if (keyBytes.length !== 32) {
    throw new Error('AES-256-GCM requires a 256-bit (32-byte) key.');
  }
  const subtle = requireSubtle();
  const iv = generateUniqueIv(usedIvsHex);
  const cryptoKey = await subtle.importKey(
    'raw',
    toArrayBuffer(keyBytes),
    { name: 'AES-GCM' },
    false,
    ['encrypt']
  );

  const plaintextBytes = utf8ToBytes(plaintext);
  const encryptedBuffer = await subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: toArrayBuffer(iv),
      tagLength: 128,
    },
    cryptoKey,
    toArrayBuffer(plaintextBytes)
  );

  const ciphertextBytes = new Uint8Array(encryptedBuffer);
  return {
    ciphertextBase64: bytesToBase64(ciphertextBytes),
    ivBase64: bytesToBase64(iv),
    ivHex: bytesToHex(iv),
    ciphertextByteLength: ciphertextBytes.length,
    tagLengthBits: 128,
    algorithm: 'AES-256-GCM',
  };
}

export async function decryptAes256Gcm(
  ciphertextBase64: string,
  ivBase64: string,
  keyBytes: Uint8Array
): Promise<AesDecryptResult> {
  if (keyBytes.length !== 32) {
    throw new Error('AES-256-GCM requires a 256-bit (32-byte) key.');
  }
  const iv = base64ToBytes(ivBase64);
  if (iv.length !== 12) {
    throw new Error(`AES-256-GCM expects a 12-byte (96-bit) IV. Received ${iv.length} bytes.`);
  }
  const ciphertextBytes = base64ToBytes(ciphertextBase64);
  if (ciphertextBytes.length < 16) {
    throw new Error('Ciphertext is too short to include the 128-bit GCM authentication tag.');
  }

  const subtle = requireSubtle();
  const cryptoKey = await subtle.importKey(
    'raw',
    toArrayBuffer(keyBytes),
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  );

  try {
    const decryptedBuffer = await subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: toArrayBuffer(iv),
        tagLength: 128,
      },
      cryptoKey,
      toArrayBuffer(ciphertextBytes)
    );
    const plaintext = bytesToUtf8(new Uint8Array(decryptedBuffer));
    return { plaintext, verified: true };
  } catch {
    throw new Error(
      'AES-GCM authentication failed. The key, IV, or ciphertext/tag is incorrect or has been tampered with.'
    );
  }
}
