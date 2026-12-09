# Quantum Security Lab

An interactive, client-side educational cybersecurity and post-quantum cryptography laboratory built with React 19, TypeScript, Vite, Tailwind CSS v4, Web Crypto API, and `@noble/post-quantum`.

## Educational Scope & Security Boundaries

- **Real Browser Cryptography:** AES-256-GCM, SHA-256, RSA-OAEP (SHA-256), and CSPRNG key generation execute natively in the browser via `window.crypto.subtle` and `crypto.getRandomValues()`.
- **Verified Post-Quantum ML-KEM:** ML-KEM-512, ML-KEM-768, and ML-KEM-1024 (NIST FIPS 203) key generation, encapsulation, and decapsulation run in pure TypeScript via `@noble/post-quantum/ml-kem.js`.
- **Classical BB84 Simulation:** The Quantum Key Distribution simulator is a classical pedagogical model of the BB84 protocol (Alice, Bob, and Eve) using CSPRNG randomness; it does **not** use physical photons or real quantum hardware.
- **No Secret Persistence or Server Transmission:** Plaintext inputs, symmetric keys, RSA private keys, and ML-KEM secret keys remain strictly in volatile React memory and are never transmitted externally, logged to console, or saved to `localStorage`.

## Pages & Features

1. **Home (`/`)**: Hero overview, animated quantum particle network, cryptographic concept cards, threat model overview, and featured labs.
2. **Cryptography Fundamentals (`/fundamentals`)**: Interactive diagrams for AES-GCM flow, public/private key operations, classical vs. quantum computation, and Shor/Grover impact analysis.
3. **Encryption Playground (`/encryption-lab`)**: Interactive AES-256-GCM (unique 96-bit IV enforcement), SHA-256 + avalanche explorer, RSA-OAEP (2048/4096-bit), and CSPRNG Key Management.
4. **Quantum Key Distribution Simulator (`/quantum-lab`)**: Step-by-step and animated BB84 simulation with Alice, Bob, Eve interception mode, sifted key extraction, and QBER chart.
5. **Post-Quantum Cryptography Lab (`/pqc-lab`)**: Live FIPS 203 ML-KEM-512/768/1024 keygen, encapsulation, ciphertext tampering / implicit rejection test, decapsulation, plus ML-DSA & SLH-DSA overview.
6. **Algorithm Comparison (`/comparison`)**: Searchable, filterable comparison matrix across AES-256-GCM, RSA-OAEP, ECDH, ML-KEM-512/768/1024, and SHA-256.
7. **Learning Center (`/learn`)**: 12 structured beginner-friendly modules with simple & technical explanations, practical examples, diagrams, terminology, and quizzes.
8. **About the Laboratory (`/about`)**: Architecture, security trust boundaries, and standards references.

## Local Development

```bash
npm install
npm run dev
```

## Testing & Verification

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## Deploying to Vercel

This project includes `vercel.json` with SPA fallback routing (`/(.*) -> /index.html`) and requires no environment variables or backend services.

1. Push this repository to a standalone GitHub repository.
2. Import the repository into Vercel as a Vite project (`npm run build`, output directory `dist`).
3. Deploy independently—no backend secrets are required.
