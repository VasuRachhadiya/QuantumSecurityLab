import type { QuizQuestion } from '@/types/learning';

export const MODULE_QUIZZES: Record<string, QuizQuestion> = {
  'what-is-encryption': {
    id: 'q-encryption',
    question: 'What is the primary difference between encryption and cryptographic hashing?',
    options: [
      'Encryption is reversible with the proper key, while cryptographic hashing is one-way.',
      'Encryption always produces a 256-bit output, while hashing varies with message size.',
      'Hashing requires a public key, while encryption never uses keys.',
      'Hashing is faster because it can be reversed without a key.',
    ],
    correctIndex: 0,
    explanation:
      'Encryption transforms plaintext into ciphertext so an authorized party holding the decryption key can recover the original plaintext. Cryptographic hashing (like SHA-256) is one-way and produces a fixed-size digest without a decryption inverse.',
  },
  'what-is-symmetric-encryption': {
    id: 'q-symmetric',
    question: 'Why must an AES-GCM Initialization Vector (IV / nonce) never be reused with the same key?',
    options: [
      'Reusing an IV causes the browser to reject the Base64 encoding.',
      'IV reuse compromises confidentiality and allows recovery of the authentication key (GHASH H), breaking both secrecy and integrity.',
      'IV reuse makes the symmetric key grow from 256 bits to 512 bits.',
      'It causes AES-GCM to fall back to plaintext mode.',
    ],
    correctIndex: 1,
    explanation:
      'In AES-GCM (Counter mode + GHASH), reusing a nonce with the same key cancels out the keystream via XOR between two ciphertexts and exposes the GHASH authentication key, enabling forgery.',
  },
  'what-is-asymmetric-encryption': {
    id: 'q-asymmetric',
    question: 'In public-key encryption, which key is used to encrypt a message meant only for Alice?',
    options: [
      "Sender's own private key",
      "Alice's public key",
      "Alice's private key",
      'A shared AES-256 secret sent in plaintext',
    ],
    correctIndex: 1,
    explanation:
      "Anyone can use Alice's publicly distributed public key to encrypt data for her, while only Alice's private key can decrypt that ciphertext.",
  },
  'how-does-rsa-work': {
    id: 'q-rsa',
    question: 'Why do real-world systems use RSA-OAEP (or a KEM) to wrap a random symmetric key instead of encrypting huge files directly with RSA?',
    options: [
      'RSA has strict message size limits per block, is orders of magnitude slower than AES, and requires padding overhead.',
      'RSA cannot encrypt ASCII characters.',
      'RSA automatically deletes files larger than 1 KB.',
      'AES keys are larger than RSA moduli.',
    ],
    correctIndex: 0,
    explanation:
      'RSA-OAEP (2048-bit with SHA-256) can encrypt at most 190 bytes in a single operation and uses modular exponentiation over large integers. Hybrid encryption wraps a 32-byte AES key with RSA/KEM and encrypts bulk data with AES-GCM.',
  },
  'what-is-quantum-computing': {
    id: 'q-quantum-computing',
    question: "Which two quantum algorithms are central to evaluating cryptographic resilience?",
    options: [
      'Dijkstra and PageRank',
      "Shor's algorithm (polynomial-time factoring/DLP) and Grover's algorithm (quadratic search speedup)",
      'Bubble Sort and RSA-OAEP',
      'SHA-256 and Diffie-Hellman',
    ],
    correctIndex: 1,
    explanation:
      "Shor's algorithm threatens RSA and elliptic-curve cryptography by efficiently solving factoring and discrete logarithms, whereas Grover's algorithm offers a quadratic speedup for unstructured search, motivating 256-bit symmetric keys.",
  },
  'what-is-quantum-encryption': {
    id: 'q-quantum-encryption',
    question: 'What does Quantum Key Distribution (QKD) primarily accomplish?',
    options: [
      'It runs inside standard web browsers using GPU shaders to create real entangled photons.',
      'It replaces all symmetric encryption algorithms like AES.',
      'It uses quantum state properties on a physical optical channel to establish shared secret bits while detecting eavesdropping disturbances.',
      'It eliminates the need for authenticated classical communication.',
    ],
    correctIndex: 2,
    explanation:
      'QKD establishes shared key bits across a physical quantum channel (e.g., fiber or free-space optics) and detects interception through error rates, while still requiring an authenticated classical channel and symmetric ciphers like AES.',
  },
  'what-is-bb84': {
    id: 'q-bb84',
    question: 'In BB84, what happens when Eve intercepts a photon, measures it in the wrong basis, and resends it to Bob?',
    options: [
      'Eve learns the exact bit without altering the quantum state.',
      'The photon state collapses into Eve’s basis, introducing roughly a 25% bit error rate in sifted bits when Bob measures in Alice’s original basis.',
      'Alice’s classical channel automatically encrypts the basis announcement with ML-KEM.',
      'Bob receives double the number of bits.',
    ],
    correctIndex: 1,
    explanation:
      'Eve chooses the wrong basis 50% of the time; when she does, the photon state collapses and Bob later gets the wrong bit 50% of the time in matched Alice-Bob bases (0.5 × 0.5 = 25% expected QBER).',
  },
  'what-is-superposition': {
    id: 'q-superposition',
    question: 'What occurs when a qubit in a balanced superposition (|0⟩ + |1⟩)/√2 is measured in the computational Z basis?',
    options: [
      'Both 0 and 1 are returned simultaneously in a 2-bit integer.',
      'The measurement yields either 0 or 1 probabilistically (50% each), collapsing the state to that outcome.',
      'The qubit becomes an immutable classical SHA-256 hash.',
      'Nothing happens to the state.',
    ],
    correctIndex: 1,
    explanation:
      'A qubit exists as a complex linear combination of basis states until measurement, which projects the state onto one basis vector with probabilities given by squared amplitude magnitudes.',
  },
  'what-is-quantum-entanglement': {
    id: 'q-entanglement',
    question: 'Can quantum entanglement alone transmit arbitrary messages faster than the speed of light?',
    options: [
      'Yes, measuring one entangled qubit immediately encodes readable text on the other.',
      'No—individual measurement outcomes look locally random, so correlating or decoding information still requires classical communication.',
      'Yes, provided the two qubits are in different cities.',
      'Only when encrypted with RSA-2048.',
    ],
    correctIndex: 1,
    explanation:
      'The no-communication theorem guarantees that entanglement produces correlated randomness without enabling faster-than-light signaling; classical communication is always needed to compare bases or interpret results.',
  },
  'what-is-post-quantum-cryptography': {
    id: 'q-pqc',
    question: 'Why does Post-Quantum Cryptography (PQC) run on today’s classical computers and networks?',
    options: [
      'Because PQC uses mathematical problems (such as structured lattices and hash trees) solvable efficiently on classical CPUs yet hard for both classical and quantum computers.',
      'Because PQC requires liquid-helium dilution refrigerators inside every smartphone.',
      'Because PQC only protects optical fiber cables.',
      'Because PQC disables all mathematical hardness assumptions.',
    ],
    correctIndex: 0,
    explanation:
      'Unlike QKD (which requires specialized optical hardware), PQC consists of classical algorithms designed to resist known quantum attacks like Shor’s algorithm and deploy via standard software updates.',
  },
  'what-is-ml-kem': {
    id: 'q-ml-kem',
    question: 'What does ML-KEM (NIST FIPS 203) actually output during encapsulation and decapsulation?',
    options: [
      'Arbitrary-length encrypted video streams directly.',
      'A ciphertext and a fixed 32-byte (256-bit) shared secret used to derive symmetric session keys.',
      'A digital signature verifying the author of an email.',
      'A 1024-bit prime factorization proof.',
    ],
    correctIndex: 1,
    explanation:
      'ML-KEM is a Key Encapsulation Mechanism (KEM): encapsulation produces a ciphertext plus a 32-byte shared secret, and decapsulation recovers that exact 32-byte secret for symmetric encryption via a KDF + AEAD.',
  },
  'how-is-cybersecurity-changing': {
    id: 'q-cybersecurity-changing',
    question: 'What is the "Harvest Now, Decrypt Later" (HNDL) threat driving immediate PQC migration?',
    options: [
      'Attackers stealing TLS keys directly from browser console logs.',
      'Adversaries recording encrypted classical traffic today with the aim of decrypting sensitive long-lived secrets once capable quantum computers arrive.',
      'Quantum computers deleting historical backups from cloud servers.',
      'A vulnerability exclusive to SHA-256.',
    ],
    correctIndex: 1,
    explanation:
      'Because encrypted traffic captured today (protected only by classical RSA/ECDH key exchange) could be stored and decrypted years later if large fault-tolerant quantum computers emerge, hybrid PQC key exchange is deployed today.',
  },
};
