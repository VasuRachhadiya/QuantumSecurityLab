import type { Sha256Result } from '@/types/crypto';
import { bytesToBase64, bytesToHex, hexToBytes, toArrayBuffer, utf8ToBytes } from '@/utils/encoding';

function requireSubtle(): SubtleCrypto {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Web Crypto SubtleCrypto API is unavailable in this environment.');
  }
  return subtle;
}

export async function computeSha256(input: string): Promise<Sha256Result> {
  const subtle = requireSubtle();
  const inputBytes = utf8ToBytes(input);
  const digestBuffer = await subtle.digest('SHA-256', toArrayBuffer(inputBytes));
  const digestBytes = new Uint8Array(digestBuffer);
  return {
    hex: bytesToHex(digestBytes),
    base64: bytesToBase64(digestBytes),
    byteLength: digestBytes.length,
    bitLength: digestBytes.length * 8,
    inputByteLength: inputBytes.length,
  };
}

export interface HashAvalancheComparison {
  differingBits: number;
  totalBits: number;
  percentBitsDifferent: number;
  differingHexChars: number;
}

export function compareSha256Avalanche(hexA: string, hexB: string): HashAvalancheComparison {
  const bytesA = hexToBytes(hexA);
  const bytesB = hexToBytes(hexB);
  if (bytesA.length !== 32 || bytesB.length !== 32) {
    throw new Error('Expected two 256-bit (32-byte) SHA-256 hex digests.');
  }

  let differingBits = 0;
  for (let i = 0; i < 32; i += 1) {
    let xor = (bytesA[i] ?? 0) ^ (bytesB[i] ?? 0);
    while (xor !== 0) {
      differingBits += xor & 1;
      xor >>= 1;
    }
  }

  const normA = hexA.toLowerCase();
  const normB = hexB.toLowerCase();
  let differingHexChars = 0;
  for (let i = 0; i < 64; i += 1) {
    if (normA[i] !== normB[i]) {
      differingHexChars += 1;
    }
  }

  return {
    differingBits,
    totalBits: 256,
    percentBitsDifferent: Number(((differingBits / 256) * 100).toFixed(1)),
    differingHexChars,
  };
}
