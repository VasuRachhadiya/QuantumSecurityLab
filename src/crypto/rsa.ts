import type { RsaEncryptResult, RsaKeyPairExport, RsaModulusBits } from '@/types/crypto';
import {
  base64ToBytes,
  bytesToBase64,
  bytesToUtf8,
  formatPem,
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

export function calculateRsaOaepMaxBytes(modulusBits: RsaModulusBits): number {
  const hashLengthBytes = 32; // SHA-256
  return modulusBits / 8 - 2 * hashLengthBytes - 2;
}

export async function generateRsaOaepKeyPair(
  modulusBits: RsaModulusBits = 2048
): Promise<RsaKeyPairExport> {
  const subtle = requireSubtle();
  const keyPair = await subtle.generateKey(
    {
      name: 'RSA-OAEP',
      modulusLength: modulusBits,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['encrypt', 'decrypt']
  );

  const [spkiBuffer, pkcs8Buffer] = await Promise.all([
    subtle.exportKey('spki', keyPair.publicKey),
    subtle.exportKey('pkcs8', keyPair.privateKey),
  ]);

  return {
    publicKeyPem: formatPem(new Uint8Array(spkiBuffer), 'PUBLIC KEY'),
    privateKeyPem: formatPem(new Uint8Array(pkcs8Buffer), 'PRIVATE KEY'),
    publicKeyCrypto: keyPair.publicKey,
    privateKeyCrypto: keyPair.privateKey,
    modulusBits,
    maxPlaintextBytes: calculateRsaOaepMaxBytes(modulusBits),
    hashAlgorithm: 'SHA-256',
  };
}

export async function encryptRsaOaep(
  plaintext: string,
  publicKey: CryptoKey,
  modulusBits: RsaModulusBits
): Promise<RsaEncryptResult> {
  const subtle = requireSubtle();
  const plaintextBytes = utf8ToBytes(plaintext);
  const maxBytes = calculateRsaOaepMaxBytes(modulusBits);

  if (plaintextBytes.length === 0) {
    throw new Error('Please enter plaintext to encrypt.');
  }

  if (plaintextBytes.length > maxBytes) {
    throw new Error(
      `Message is ${plaintextBytes.length} bytes, exceeding RSA-${modulusBits} OAEP (SHA-256) limit of ${maxBytes} bytes. Real systems encrypt a random AES key with RSA/KEM instead of large data directly.`
    );
  }

  const encryptedBuffer = await subtle.encrypt(
    { name: 'RSA-OAEP' },
    publicKey,
    toArrayBuffer(plaintextBytes)
  );
  const ciphertextBytes = new Uint8Array(encryptedBuffer);

  return {
    ciphertextBase64: bytesToBase64(ciphertextBytes),
    ciphertextByteLength: ciphertextBytes.length,
    plaintextByteLength: plaintextBytes.length,
  };
}

export async function decryptRsaOaep(
  ciphertextBase64: string,
  privateKey: CryptoKey
): Promise<string> {
  const subtle = requireSubtle();
  const ciphertextBytes = base64ToBytes(ciphertextBase64);

  try {
    const decryptedBuffer = await subtle.decrypt(
      { name: 'RSA-OAEP' },
      privateKey,
      toArrayBuffer(ciphertextBytes)
    );
    return bytesToUtf8(new Uint8Array(decryptedBuffer));
  } catch {
    throw new Error(
      'RSA-OAEP decryption failed. The private key does not match the public key or the ciphertext was modified.'
    );
  }
}
