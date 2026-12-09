import type { AlgorithmComparisonEntry } from '@/types/crypto';

export const ALGORITHM_COMPARISON_DATA: AlgorithmComparisonEntry[] = [
  {
    id: 'aes-256-gcm',
    name: 'AES-256-GCM',
    category: 'Symmetric Encryption (AEAD)',
    filterGroup: 'Symmetric Encryption',
    primaryPurpose:
      'High-speed authenticated encryption providing confidentiality and integrity with a shared secret key.',
    keyCharacteristics:
      '256-bit symmetric key, 96-bit (12-byte) unique nonce/IV per message, 128-bit GHASH authentication tag.',
    quantumThreat:
      "Grover's algorithm offers a theoretical quadratic speedup (reducing exhaustive search from 2^256 to ~2^128 operations), so 256-bit AES remains resistant under standard post-quantum assumptions.",
    quantumStatus: 'Grover-Affected (Strong Keys Safe)',
    typicalApplications: [
      'TLS 1.3 record payload encryption',
      'Database, disk, and file encryption',
      'Bulk message encryption after KEM/ECDH key exchange',
    ],
    standardizationStatus: 'NIST FIPS 197 (AES) & NIST SP 800-38D (GCM)',
    keySizeBitsOrBytes: '256 bits (32 B)',
    outputOrOverhead: 'Ciphertext = Plaintext + 16 B tag (+12 B IV)',
    metricSizeBytesForChart: 32,
    isSymmetricOrHash: true,
  },
  {
    id: 'rsa-oaep',
    name: 'RSA-OAEP (2048-bit / SHA-256)',
    category: 'Asymmetric Encryption',
    filterGroup: 'Asymmetric Encryption',
    primaryPurpose:
      'Public-key encryption of small secrets (e.g., wrapping symmetric keys) using integer factorization hardness.',
    keyCharacteristics:
      '2048-bit or 4096-bit modulus; max payload for 2048-bit OAEP-SHA256 is 190 bytes; produces 256-byte ciphertext.',
    quantumThreat:
      "Broken in polynomial time by Shor's algorithm running on a sufficiently large fault-tolerant quantum computer.",
    quantumStatus: 'Quantum-Vulnerable (Shor)',
    typicalApplications: [
      'Legacy key transport & hybrid encryption',
      'Hardware security module key wrapping',
      'Being phased out / migrated to post-quantum KEMs',
    ],
    standardizationStatus: 'PKCS#1 v2.2 / IETF RFC 8017 (NIST SP 800-56B)',
    keySizeBitsOrBytes: '2048 bits (256 B modulus)',
    outputOrOverhead: '256 B fixed ciphertext (max 190 B plaintext)',
    metricSizeBytesForChart: 256,
    isSymmetricOrHash: false,
  },
  {
    id: 'ecdh',
    name: 'ECDH (P-256 / X25519)',
    category: 'Key Exchange (Classical)',
    filterGroup: 'Key Exchange / KEM',
    primaryPurpose:
      'Two-party non-interactive Diffie-Hellman key agreement over elliptic curves to establish a shared session secret.',
    keyCharacteristics:
      '32-byte (X25519) or 65-byte uncompressed (P-256) public keys; compact keys with ~128-bit classical security.',
    quantumThreat:
      "Broken in polynomial time by Shor's algorithm solving the Elliptic Curve Discrete Logarithm Problem (ECDLP).",
    quantumStatus: 'Quantum-Vulnerable (Shor)',
    typicalApplications: [
      'TLS 1.3 ECDHE handshake (paired with ML-KEM in hybrid deployments)',
      'End-to-end encrypted messaging protocols',
      'SSH & VPN classical key agreement',
    ],
    standardizationStatus: 'NIST SP 800-56A Rev. 3 (P-256) / IETF RFC 7748 (X25519)',
    keySizeBitsOrBytes: '256 bits (32 B scalar / 32–65 B pubkey)',
    outputOrOverhead: '32 B shared secret',
    metricSizeBytesForChart: 32,
    isSymmetricOrHash: false,
  },
  {
    id: 'ml-kem-512',
    name: 'ML-KEM-512',
    category: 'Key Encapsulation Mechanism (PQC)',
    filterGroup: 'Key Exchange / KEM',
    primaryPurpose:
      'Lattice-based Key Encapsulation Mechanism (KEM) designed to establish a 256-bit shared secret resistant to quantum attacks.',
    keyCharacteristics:
      '800 B public key, 1,632 B secret key, 768 B ciphertext, 32 B shared secret (NIST Security Category 1).',
    quantumThreat:
      'Based on Module Learning With Errors (MLWE); no known polynomial-time quantum algorithm breaks properly parameterized ML-KEM.',
    quantumStatus: 'Post-Quantum Standardized',
    typicalApplications: [
      'Bandwidth-constrained post-quantum key establishment',
      'Embedded or IoT hybrid TLS handshakes',
      'Replacing classical RSA/ECDH key transport',
    ],
    standardizationStatus: 'NIST FIPS 203 (August 2024)',
    keySizeBitsOrBytes: '800 B public / 1,632 B secret',
    outputOrOverhead: '768 B ciphertext -> 32 B shared secret',
    metricSizeBytesForChart: 800,
    isSymmetricOrHash: false,
  },
  {
    id: 'ml-kem-768',
    name: 'ML-KEM-768',
    category: 'Key Encapsulation Mechanism (PQC)',
    filterGroup: 'Key Exchange / KEM',
    primaryPurpose:
      'Recommended default parameter set of FIPS 203 ML-KEM for establishing quantum-resistant 256-bit shared secrets.',
    keyCharacteristics:
      '1,184 B public key, 2,400 B secret key, 1,088 B ciphertext, 32 B shared secret (NIST Security Category 3).',
    quantumThreat:
      'Designed for NIST Security Category 3 (comparable to or exceeding AES-192 security against quantum & classical search).',
    quantumStatus: 'Post-Quantum Standardized',
    typicalApplications: [
      'Hybrid TLS 1.3 (e.g., X25519MLKEM768)',
      'General-purpose enterprise VPN & HTTPS key establishment',
      'Default PQC migration target across modern browsers & servers',
    ],
    standardizationStatus: 'NIST FIPS 203 (August 2024 — Default Recommended)',
    keySizeBitsOrBytes: '1,184 B public / 2,400 B secret',
    outputOrOverhead: '1,088 B ciphertext -> 32 B shared secret',
    metricSizeBytesForChart: 1184,
    isSymmetricOrHash: false,
  },
  {
    id: 'ml-kem-1024',
    name: 'ML-KEM-1024',
    category: 'Key Encapsulation Mechanism (PQC)',
    filterGroup: 'Key Exchange / KEM',
    primaryPurpose:
      'Highest-security FIPS 203 ML-KEM parameter set for high-assurance, long-lived confidentiality.',
    keyCharacteristics:
      '1,568 B public key, 3,168 B secret key, 1,568 B ciphertext, 32 B shared secret (NIST Security Category 5).',
    quantumThreat:
      'Targets NIST Security Category 5 (comparable to AES-256 search complexity against classical and quantum adversaries).',
    quantumStatus: 'Post-Quantum Standardized',
    typicalApplications: [
      'High-sensitivity government, defense, and archival transport',
      'Long-term Harvest-Now-Decrypt-Later (HNDL) mitigation',
      'CNSA 2.0 aligned key establishment',
    ],
    standardizationStatus: 'NIST FIPS 203 (August 2024)',
    keySizeBitsOrBytes: '1,568 B public / 3,168 B secret',
    outputOrOverhead: '1,568 B ciphertext -> 32 B shared secret',
    metricSizeBytesForChart: 1568,
    isSymmetricOrHash: false,
  },
  {
    id: 'sha-256',
    name: 'SHA-256',
    category: 'Cryptographic Hash',
    filterGroup: 'Hashing',
    primaryPurpose:
      'One-way deterministic cryptographic compression producing a fixed 256-bit digest for integrity and commitments (NOT encryption).',
    keyCharacteristics:
      'Keyless function; accepts arbitrary input length; always outputs 32 bytes (64 hex characters); irreversible.',
    quantumThreat:
      "Grover's algorithm theoretically reduces preimage search to ~2^128 and collision search (BHT) remains practically bounded at ~2^85–2^128 quantum queries; SHA-256 remains widely viable.",
    quantumStatus: 'Grover-Affected (Strong Keys Safe)',
    typicalApplications: [
      'Digital signature digests & TLS transcripts',
      'File checksums, Merkle trees, and HKDF key derivation',
      'Software supply-chain integrity verification',
    ],
    standardizationStatus: 'NIST FIPS 180-4 (SHS)',
    keySizeBitsOrBytes: 'Keyless (256-bit internal state)',
    outputOrOverhead: '32 B fixed digest (64 hex chars)',
    metricSizeBytesForChart: 32,
    isSymmetricOrHash: true,
  },
];
