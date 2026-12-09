import { bytesToBase64, bytesToHex } from '@/utils/encoding';

function requireCrypto(): Crypto {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Web Crypto CSPRNG (crypto.getRandomValues) is unavailable in this environment.');
  }
  return cryptoObj;
}

export function getSecureRandomBytes(byteLength: number): Uint8Array {
  if (!Number.isInteger(byteLength) || byteLength <= 0 || byteLength > 65536) {
    throw new Error('Byte length must be an integer between 1 and 65536.');
  }
  const buffer = new Uint8Array(byteLength);
  requireCrypto().getRandomValues(buffer);
  return buffer;
}

export function getSecureRandomBit(): 0 | 1 {
  const byte = getSecureRandomBytes(1)[0] ?? 0;
  return (byte & 1) === 1 ? 1 : 0;
}

export function getSecureRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error('maxExclusive must be a positive integer.');
  }
  if (maxExclusive === 1) {
    return 0;
  }
  const cryptoObj = requireCrypto();
  const maxUint32 = 0x100000000;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  const buf = new Uint32Array(1);
  while (true) {
    cryptoObj.getRandomValues(buf);
    const value = buf[0] ?? 0;
    if (value < limit) {
      return value % maxExclusive;
    }
  }
}

export interface GeneratedRandomKeyMaterial {
  bits: 128 | 256 | 512;
  base64: string;
  hex: string;
  byteLength: number;
}

export function generateRandomKeyMaterial(bits: 128 | 256 | 512): GeneratedRandomKeyMaterial {
  const byteLength = bits / 8;
  const bytes = getSecureRandomBytes(byteLength);
  return {
    bits,
    base64: bytesToBase64(bytes),
    hex: bytesToHex(bytes),
    byteLength,
  };
}
