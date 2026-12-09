import { MODULE_QUIZZES } from '@/data/quizzes';
import type { LearningModule } from '@/types/learning';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'what-is-encryption',
    number: 1,
    slug: 'what-is-encryption',
    title: 'What is encryption?',
    track: 'Foundations',
    readingMinutes: 4,
    simpleExplanation:
      'Encryption is like locking a readable message inside a mathematical safe so anyone intercepting it sees only scrambled noise, while someone holding the right key can unlock and read the original message.',
    technicalExplanation:
      'Formally, encryption applies a parameterized transformation E(K, P) -> C mapping plaintext P and a secret/public key K to ciphertext C. Without the corresponding decryption key K⁻¹, recovering P or distinguishing C from random bits must be computationally infeasible under established security assumptions. Modern authenticated encryption (AEAD) also binds an integrity tag so tampering is detected before decryption succeeds.',
    practicalExample:
      'When your browser visits an HTTPS site, your login credentials and session tokens are encrypted in transit so Wi-Fi eavesdroppers cannot read or modify them.',
    diagramType: 'encryption-concept',
    diagramCaption: 'Plaintext transforms through an encryption cipher and key into ciphertext, reversible only with the matching decryption key.',
    terminology: [
      { term: 'Plaintext', definition: 'Readable, unencrypted data prior to encryption or after decryption.' },
      { term: 'Ciphertext', definition: 'Unintelligible output produced by an encryption algorithm.' },
      { term: 'AEAD', definition: 'Authenticated Encryption with Associated Data—protects both secrecy and integrity.' },
    ],
    relatedLabPath: '/encryption-lab',
    relatedLabLabel: 'Try AES-256-GCM in Encryption Lab',
    quiz: MODULE_QUIZZES['what-is-encryption']!,
  },
  {
    id: 'what-is-symmetric-encryption',
    number: 2,
    slug: 'what-is-symmetric-encryption',
    title: 'What is symmetric encryption?',
    track: 'Classical Crypto',
    readingMinutes: 5,
    simpleExplanation:
      'Symmetric encryption uses the exact same secret key to lock (encrypt) and unlock (decrypt) information—fast and efficient, as long as both sides already share that key safely.',
    technicalExplanation:
      'Algorithms such as AES-256-GCM operate on fixed blocks or counter streams using a single 256-bit key K. In Galois/Counter Mode (GCM), AES encrypts counter blocks to generate a keystream XORed with plaintext while GHASH computes a 128-bit authentication tag. Every encryption under the same key requires a strictly unique 96-bit Initialization Vector (IV/nonce) to prevent keystream reuse.',
    practicalExample:
      'Full-disk encryption (BitLocker/FileVault), cloud storage encryption at rest, and bulk HTTPS payload encryption after the TLS handshake all rely on symmetric AES or ChaCha20.',
    diagramType: 'symmetric-flow',
    diagramCaption: 'Both Alice and Bob hold an identical 256-bit secret key; a fresh random IV accompanies each ciphertext.',
    terminology: [
      { term: 'Shared Secret Key', definition: 'A single high-entropy secret possessed by authorized communicating parties.' },
      { term: 'IV / Nonce', definition: 'Number used once; ensures identical plaintexts encrypt to different ciphertexts.' },
      { term: 'Authentication Tag', definition: 'Cryptographic MAC verifying ciphertext and metadata were not altered.' },
    ],
    relatedLabPath: '/encryption-lab',
    relatedLabLabel: 'Experiment with AES-256-GCM',
    quiz: MODULE_QUIZZES['what-is-symmetric-encryption']!,
  },
  {
    id: 'what-is-asymmetric-encryption',
    number: 3,
    slug: 'what-is-asymmetric-encryption',
    title: 'What is asymmetric encryption?',
    track: 'Classical Crypto',
    readingMinutes: 5,
    simpleExplanation:
      'Asymmetric (public-key) cryptography solves the problem of sharing keys with strangers by giving everyone a mathematically linked pair of keys: a public key anyone can use to lock a message, and a private key only the owner keeps to unlock it.',
    technicalExplanation:
      'Public-key schemes rely on trapdoor one-way functions: operations easy to compute in the forward direction (encrypting or verifying) yet believed intractable to invert without trapdoor knowledge (the private key). Historically, these trapdoors come from integer factorization (RSA) or discrete logarithms over finite fields and elliptic curves (DH/ECDH/ECDSA).',
    practicalExample:
      'When connecting to a bank website you have never met before, your client can verify the server identity and establish a session secret without a pre-shared password.',
    diagramType: 'asymmetric-flow',
    diagramCaption: 'Public keys are shared openly to encrypt or encapsulate; private keys remain isolated for decryption.',
    terminology: [
      { term: 'Public Key', definition: 'Shareable key used by senders to encrypt data or encapsulate secrets for the recipient.' },
      { term: 'Private Key', definition: 'Secret trapdoor key that must never leave the owner’s trusted boundary.' },
      { term: 'Hybrid Cryptography', definition: 'Combining asymmetric key establishment with fast symmetric AEAD bulk encryption.' },
    ],
    relatedLabPath: '/encryption-lab',
    relatedLabLabel: 'Test RSA-OAEP Key Pairs',
    quiz: MODULE_QUIZZES['what-is-asymmetric-encryption']!,
  },
  {
    id: 'how-does-rsa-work',
    number: 4,
    slug: 'how-does-rsa-work',
    title: 'How does RSA work?',
    track: 'Classical Crypto',
    readingMinutes: 6,
    simpleExplanation:
      'RSA works because multiplying two huge prime numbers together is instantaneous, whereas starting from the product and finding those original primes takes classical computers astronomical amounts of time.',
    technicalExplanation:
      'RSA chooses two large primes p and q to form modulus n = p × q and φ(n) = (p − 1)(q − 1). A public exponent e (commonly 65537) and private exponent d satisfying e·d ≡ 1 (mod φ(n)) define encryption/decryption via modular exponentiation. Because raw textbook RSA is deterministic and malleable, standards mandate RSA-OAEP (Optimal Asymmetric Encryption Padding with SHA-256), limiting 2048-bit payloads to 190 bytes.',
    practicalExample:
      'RSA-2048 with OAEP padding can wrap a 32-byte AES session key into a 256-byte block, which is transmitted to a recipient holding the private exponent d.',
    diagramType: 'rsa-math',
    diagramCaption: 'Forward multiplication of primes p and q is easy; classical factoring of n is hard—yet vulnerable to quantum period finding.',
    terminology: [
      { term: 'Modulus (n)', definition: 'Product of two secret primes p and q defining the RSA arithmetic ring.' },
      { term: 'OAEP', definition: 'Optimal Asymmetric Encryption Padding—adds randomness and hash structure to prevent chosen-ciphertext attacks.' },
      { term: 'SPKI / PKCS#8', definition: 'Standard ASN.1/PEM container formats for exporting public and private keys.' },
    ],
    relatedLabPath: '/encryption-lab',
    relatedLabLabel: 'Run RSA-OAEP in Browser',
    quiz: MODULE_QUIZZES['how-does-rsa-work']!,
  },
  {
    id: 'what-is-quantum-computing',
    number: 5,
    slug: 'what-is-quantum-computing',
    title: 'What is quantum computing?',
    track: 'Quantum Mechanics & QKD',
    readingMinutes: 5,
    simpleExplanation:
      'Classical computers compute with bits that are strictly 0 or 1. Quantum computers manipulate qubits using interference and entanglement so certain structured mathematical problems—like finding hidden periods—can be solved dramatically faster.',
    technicalExplanation:
      'A quantum processor evolves an n-qubit state vector in a 2ⁿ-dimensional complex Hilbert space using unitary quantum gates. Rather than testing every answer blindly in parallel, quantum algorithms like Shor’s Quantum Fourier Transform amplify constructive interference on periodic solutions—solving integer factorization and discrete logarithms in polynomial time—while Grover’s amplitude amplification yields a quadratic speedup for unstructured search.',
    practicalExample:
      'A sufficiently large fault-tolerant quantum computer running Shor’s algorithm would break 2048-bit RSA and P-256 ECC, whereas AES-256 faces only Grover’s square-root reduction to ~128-bit search work.',
    diagramType: 'classical-vs-quantum',
    diagramCaption: 'Classical registers hold definite bits; quantum circuits use interference across amplitudes before measurement collapses to classical outcomes.',
    terminology: [
      { term: 'Qubit', definition: 'Two-level quantum information unit represented on the Bloch sphere.' },
      { term: "Shor's Algorithm", definition: '1994 quantum algorithm solving factoring and discrete log in polynomial time.' },
      { term: "Grover's Algorithm", definition: '1996 quantum search algorithm giving a quadratic O(√N) speedup.' },
    ],
    relatedLabPath: '/fundamentals',
    relatedLabLabel: 'Inspect Classical vs Quantum Threats',
    quiz: MODULE_QUIZZES['what-is-quantum-computing']!,
  },
  {
    id: 'what-is-quantum-encryption',
    number: 6,
    slug: 'what-is-quantum-encryption',
    title: 'What is quantum encryption?',
    track: 'Quantum Mechanics & QKD',
    readingMinutes: 5,
    simpleExplanation:
      'People often say "quantum encryption" when referring to Quantum Key Distribution (QKD)—sending single quantum states (such as polarized photons) over optical links so eavesdroppers disturb the signal and reveal themselves.',
    technicalExplanation:
      'QKD protocols do not typically send encrypted payload data inside photons directly; instead, they establish a shared symmetric bitstring between two endpoints connected by a quantum optical channel and an authenticated classical channel. Because unknown non-orthogonal quantum states cannot be copied perfectly (no-cloning theorem), interception alters measurement statistics and increases the Quantum Bit Error Rate (QBER).',
    practicalExample:
      'Specialized optical fiber testbeds between government or financial data centers can pair QKD-derived keys with classical AES-256 hardware encryptors. Web browsers themselves cannot execute physical QKD.',
    diagramType: 'quantum-encryption-channel',
    diagramCaption: 'QKD requires a physical optical channel for quantum states plus an authenticated classical channel for reconciliation.',
    terminology: [
      { term: 'No-Cloning Theorem', definition: 'Quantum mechanics forbids making an exact copy of an arbitrary unknown quantum state.' },
      { term: 'QBER', definition: 'Quantum Bit Error Rate—percentage of mismatched bits discovered during key verification.' },
      { term: 'Classical Authentication', definition: 'Required so an attacker cannot impersonate Alice or Bob on the classical channel.' },
    ],
    relatedLabPath: '/quantum-lab',
    relatedLabLabel: 'Launch BB84 Quantum Simulator',
    quiz: MODULE_QUIZZES['what-is-quantum-encryption']!,
  },
  {
    id: 'what-is-bb84',
    number: 7,
    slug: 'what-is-bb84',
    title: 'What is BB84?',
    track: 'Quantum Mechanics & QKD',
    readingMinutes: 6,
    simpleExplanation:
      'Invented by Charles Bennett and Gilles Brassard in 1984, BB84 lets Alice and Bob agree on a secret binary key by encoding bits as photon polarizations across two incompatible measurement angles, then publicly discarding mismatched guesses.',
    technicalExplanation:
      'Alice prepares each bit using either the rectilinear (+ / Z: ↑ for 0, → for 1) or diagonal (× / X: ↗ for 0, ↘ for 1) basis. Bob independently measures in + or ×. After transmission, Alice and Bob publicly compare only their basis choices (not the bit values) and retain bits where bases matched (~50%). Checking a random subset reveals intercept-resend eavesdropping because Eve guesses the wrong basis half the time, inducing a 25% expected sifted QBER.',
    practicalExample:
      'In our BB84 Simulator, toggling Eve interception visibly flips photon polarization states and spikes the error rate during sifted-key checking.',
    diagramType: 'bb84-bases',
    diagramCaption: 'Rectilinear (+) and Diagonal (×) conjugate bases: measuring in the wrong basis randomizes the bit outcome.',
    terminology: [
      { term: 'Conjugate Bases', definition: 'Incompatible measurement pairs (+ and ×) where certainty in one maximizes uncertainty in the other.' },
      { term: 'Basis Sifting', definition: 'Keeping only key bits where Alice and Bob independently chose identical measurement bases.' },
      { term: 'Privacy Amplification', definition: 'Classical post-processing compressing leaked partial knowledge out of the final key.' },
    ],
    relatedLabPath: '/quantum-lab',
    relatedLabLabel: 'Run Interactive BB84 Protocol',
    quiz: MODULE_QUIZZES['what-is-bb84']!,
  },
  {
    id: 'what-is-superposition',
    number: 8,
    slug: 'what-is-superposition',
    title: 'What is superposition?',
    track: 'Quantum Mechanics & QKD',
    readingMinutes: 4,
    simpleExplanation:
      'Superposition means a quantum system is not locked into just 0 or 1 while unobserved—it exists in a coherent weighted blend of states, like a diagonal polarization being an equal blend of horizontal and vertical.',
    technicalExplanation:
      'A pure qubit state is written |ψ⟩ = α|0⟩ + β|1⟩ where α, β ∈ ℂ satisfy |α|² + |β|² = 1. The relative phase between α and β governs quantum interference inside gates. Upon projective measurement in {|0⟩, |1⟩}, the system collapses to |0⟩ with probability |α|² or |1⟩ with probability |β|². In BB84, |+⟩ = (|0⟩ + |1⟩)/√2 is a superposition of |0⟩ and |1⟩.',
    practicalExample:
      'Sending a diagonal photon (|+⟩) through a rectilinear (+) polarizer yields vertical (0) or horizontal (1) with 50/50 randomness, erasing its diagonal preparation.',
    diagramType: 'superposition',
    diagramCaption: 'A diagonal state |+⟩ decomposes into an equal superposition of |0⟩ and |1⟩ with 50% measurement probability each.',
    terminology: [
      { term: 'Probability Amplitude', definition: 'Complex coefficient (α, β) whose squared magnitude gives outcome probability.' },
      { term: 'State Collapse', definition: 'Irreversible projection onto an eigenstate when a measurement occurs.' },
      { term: 'Coherence', definition: 'Preservation of relative phase relationships needed for interference.' },
    ],
    relatedLabPath: '/quantum-lab',
    relatedLabLabel: 'Observe Basis Collapse in BB84',
    quiz: MODULE_QUIZZES['what-is-superposition']!,
  },
  {
    id: 'what-is-quantum-entanglement',
    number: 9,
    slug: 'what-is-quantum-entanglement',
    title: 'What is quantum entanglement?',
    track: 'Quantum Mechanics & QKD',
    readingMinutes: 5,
    simpleExplanation:
      'Quantum entanglement links two particles so deeply that describing one without the other is impossible: measuring one immediately determines what the partner measurement will show in the matching basis, regardless of distance.',
    technicalExplanation:
      'A maximally entangled Bell pair such as |Φ⁺⟩ = (|00⟩ + |11⟩)/√2 cannot be factored into a tensor product |ψₐ⟩ ⊗ |ψᵦ⟩. While each individual particle yields completely random 50/50 outcomes locally (preventing faster-than-light communication), joint measurements reveal correlations stronger than any local hidden-variable theory allows (Bell’s theorem). Entanglement underpins E91 QKD and quantum teleportation protocols.',
    practicalExample:
      'In the E91 protocol (Ekert 1991), Alice and Bob test Bell inequality violations on entangled photon pairs to verify that no third party pre-determined or intercepted the key.',
    diagramType: 'entanglement',
    diagramCaption: 'Bell pair |Φ⁺⟩ exhibits correlated joint outcomes across distant nodes while obeying no-signaling locally.',
    terminology: [
      { term: 'Bell State', definition: 'Maximally entangled two-qubit state such as (|00⟩ + |11⟩)/√2.' },
      { term: 'No-Communication Theorem', definition: 'Proves entanglement cannot transmit classical bits without a classical channel.' },
      { term: 'Non-Separability', definition: 'Joint quantum state cannot be written as independent states of each subsystem.' },
    ],
    relatedLabPath: '/fundamentals',
    relatedLabLabel: 'Explore Quantum Security Concepts',
    quiz: MODULE_QUIZZES['what-is-quantum-entanglement']!,
  },
  {
    id: 'what-is-post-quantum-cryptography',
    number: 10,
    slug: 'what-is-post-quantum-cryptography',
    title: 'What is post-quantum cryptography?',
    track: 'Post-Quantum',
    readingMinutes: 5,
    simpleExplanation:
      'Post-Quantum Cryptography (PQC) uses next-generation classical math problems—such as noisy multi-dimensional lattice grids—that run on ordinary laptops and phones while remaining resistant to quantum algorithms.',
    technicalExplanation:
      'Unlike QKD, which relies on specialized physical quantum channels, PQC replaces vulnerable asymmetric primitives (RSA, DH, ECDH, ECDSA) with mathematical families believed secure against both classical and quantum adversaries: structured lattices (ML-KEM, ML-DSA), stateless hash trees (SLH-DSA), and error-correcting codes. In August 2024, NIST published its initial PQC standards FIPS 203, FIPS 204, and FIPS 205.',
    practicalExample:
      'Major browsers, TLS libraries, and cloud providers deploy hybrid key exchange (e.g. X25519 + ML-KEM-768) today so traffic stays protected even against future quantum decryption.',
    diagramType: 'pqc-transition',
    diagramCaption: 'PQC upgrades asymmetric key establishment and signatures in standard software without needing quantum hardware.',
    terminology: [
      { term: 'NIST FIPS 203/204/205', definition: 'Published August 2024 US standards for ML-KEM, ML-DSA, and SLH-DSA.' },
      { term: 'Lattice Problem (MLWE)', definition: 'Finding short vectors or recovering secrets hidden by small noise across polynomial rings.' },
      { term: 'Hybrid Key Exchange', definition: 'Combining classical ECDH and post-quantum ML-KEM shared secrets together.' },
    ],
    relatedLabPath: '/pqc-lab',
    relatedLabLabel: 'Open Post-Quantum Lab',
    quiz: MODULE_QUIZZES['what-is-post-quantum-cryptography']!,
  },
  {
    id: 'what-is-ml-kem',
    number: 11,
    slug: 'what-is-ml-kem',
    title: 'What is ML-KEM?',
    track: 'Post-Quantum',
    readingMinutes: 6,
    simpleExplanation:
      'ML-KEM (Module-Lattice-Based Key-Encapsulation Mechanism, derived from CRYSTALS-Kyber) is the standardized post-quantum protocol for two parties to establish a shared 256-bit secret key safely over an untrusted network.',
    technicalExplanation:
      'Standardized in NIST FIPS 203, ML-KEM defines three parameter sets: ML-KEM-512 (Cat 1), ML-KEM-768 (Cat 3), and ML-KEM-1024 (Cat 5). KeyGen produces an encapsulation (public) key ek and decapsulation (secret) key dk. Encapsulate(ek) outputs a ciphertext c and a 32-byte shared secret K. Decapsulate(dk, c) recovers K using Fujisaki-Okamoto implicit rejection—returning a pseudorandom secret rather than an error if c was tampered with.',
    practicalExample:
      'In our PQC Lab, you can execute real FIPS 203 ML-KEM key generation, encapsulation, ciphertext tampering, and decapsulation directly in the browser via @noble/post-quantum.',
    diagramType: 'mlkem-kem',
    diagramCaption: 'ML-KEM establishes an identical 32-byte shared secret on both endpoints to feed an authenticated cipher like AES-256-GCM.',
    terminology: [
      { term: 'KEM', definition: 'Key Encapsulation Mechanism—generates and transports a random symmetric secret rather than arbitrary messages.' },
      { term: 'Implicit Rejection', definition: 'FIPS 203 property where invalid ciphertexts yield a derived pseudorandom key instead of failing noisily.' },
      { term: 'Security Category 1/3/5', definition: 'NIST benchmarks roughly matching AES-128, AES-192, and AES-256 brute-force resistance.' },
    ],
    relatedLabPath: '/pqc-lab',
    relatedLabLabel: 'Run Real ML-KEM-768 Handshake',
    quiz: MODULE_QUIZZES['what-is-ml-kem']!,
  },
  {
    id: 'how-is-cybersecurity-changing',
    number: 12,
    slug: 'how-is-cybersecurity-changing',
    title: 'How is cybersecurity changing?',
    track: 'Post-Quantum',
    readingMinutes: 5,
    simpleExplanation:
      'Cybersecurity teams do not wait until quantum computers break RSA—because attackers can record encrypted data today and decrypt it later. Organizations are moving toward crypto-agility and hybrid post-quantum deployments right now.',
    technicalExplanation:
      'The "Harvest Now, Decrypt Later" (HNDL) threat model affects long-lived confidential data (healthcare, intellectual property, diplomatic records). Migration requires cryptographic discovery (inventories of RSA/ECDSA certificates and TLS configurations), deploying hybrid KEMs (X25519MLKEM768), adopting ML-DSA/SLH-DSA signatures as ecosystems mature, and maintaining strong 256-bit symmetric keys and SHA-256/SHA-3 digests.',
    practicalExample:
      'Engineers design systems so algorithm choices (like swapping RSA-2048 for ML-KEM-768 + AES-256-GCM) live behind standardized configuration interfaces rather than hardcoded protocols.',
    diagramType: 'cybersecurity-evolution',
    diagramCaption: 'Cryptographic agility pairs strong symmetric ciphers with PQC key exchange and digital signatures to counter HNDL threats.',
    terminology: [
      { term: 'Harvest Now, Decrypt Later', definition: 'Capturing ciphertext today with the intent to decrypt it once quantum hardware matures.' },
      { term: 'Crypto-Agility', definition: 'Designing software and PKI infrastructure so algorithms can be upgraded smoothly without rewrites.' },
      { term: 'Migration Roadmap', definition: 'Inventorying classical asymmetric dependencies and prioritizing long-lived secrets for PQC.' },
    ],
    relatedLabPath: '/comparison',
    relatedLabLabel: 'Compare Algorithms & Quantum Impact',
    quiz: MODULE_QUIZZES['how-is-cybersecurity-changing']!,
  },
];
