import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from '@/components/navigation/Layout';
import { ThemeProvider } from '@/hooks/useTheme';
import { About } from '@/pages/About';
import { Comparison } from '@/pages/Comparison';
import { EncryptionLab } from '@/pages/EncryptionLab';
import { Fundamentals } from '@/pages/Fundamentals';
import { Home } from '@/pages/Home';
import { LearningCenter } from '@/pages/LearningCenter';
import { PQCLab } from '@/pages/PQCLab';
import { QuantumLab } from '@/pages/QuantumLab';

function renderWithRouter(initialPath: string) {
  return render(
    <MotionConfig reducedMotion="always">
      <ThemeProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/fundamentals" element={<Fundamentals />} />
              <Route path="/encryption-lab" element={<EncryptionLab />} />
              <Route path="/quantum-lab" element={<QuantumLab />} />
              <Route path="/pqc-lab" element={<PQCLab />} />
              <Route path="/comparison" element={<Comparison />} />
              <Route path="/learn" element={<LearningCenter />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </Layout>
        </MemoryRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}

describe('Quantum Security Lab UI & Interactive Controls', () => {
  it('renders Home hero heading, primary buttons, and responsive navigation', () => {
    renderWithRouter('/');
    expect(
      screen.getByText(/SECURING THE DIGITAL WORLD BEYOND CLASSICAL COMPUTING/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore the Laboratory/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start Learning/i })).toBeInTheDocument();

    const mobileToggle = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(mobileToggle);
    expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();
  });

  it('switches tabs and runs AES-256-GCM encryption inside Encryption Playground', async () => {
    renderWithRouter('/encryption-lab');
    expect(screen.getByText(/AES-256-GCM Interactive Encryption/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Encrypt with Unique IV/i }));
    await waitFor(() => {
      expect(screen.getByText(/Unique 96-bit IV \(Base64\)/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('tab', { name: /SHA-256/i }));
    expect(screen.getByText(/SHA-256 Hash Generator/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /RSA-OAEP/i }));
    expect(screen.getByText(/RSA-OAEP Public \/ Private Key/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Key Management/i }));
    expect(screen.getByText(/Cryptographically Secure Random Key Generator/i)).toBeInTheDocument();
  });

  it('executes live ML-KEM-768 handshake and tamper verification in Post-Quantum Lab', () => {
    renderWithRouter('/pqc-lab');
    fireEvent.click(screen.getByRole('button', { name: /Run Full Handshake/i }));
    expect(screen.getByText(/VERIFIED: Shared Secrets Match \(256-bit\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Simulate 1-Byte Ciphertext Tampering/i }));
    fireEvent.click(screen.getByRole('button', { name: /Decapsulate Ciphertext/i }));
    expect(screen.getByText(/MISMATCH: Implicit Rejection Triggered/i)).toBeInTheDocument();
  });

  it('filters algorithms in Comparison page and renders Fundamentals & About pages', () => {
    renderWithRouter('/comparison');
    expect(screen.getByText(/Showing 7 of 7 cryptographic primitives/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Hashing' }));
    expect(screen.getByText(/Showing 1 of 7 cryptographic primitives/i)).toBeInTheDocument();

    renderWithRouter('/fundamentals');
    expect(
      screen.getByText(/Cryptography Fundamentals & The Quantum Shift/i)
    ).toBeInTheDocument();

    renderWithRouter('/about');
    expect(
      screen.getByText(/Architecture, Security Guarantees & Educational Scope/i)
    ).toBeInTheDocument();
  });

  it('handles Learning Center modules and knowledge quiz answers', () => {
    renderWithRouter('/learn');
    expect(screen.getByText(/Module 1 of 12/i)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', {
        name: /Encryption is reversible with the proper key/i,
      })
    );
    expect(screen.getByText(/Correct:/i)).toBeInTheDocument();
    expect(screen.getByText('1 / 12')).toBeInTheDocument();
  });

  it('toggles Eve interception and step controls in BB84 Quantum Lab', () => {
    renderWithRouter('/quantum-lab');
    const eveSwitch = screen.getByRole('switch');
    expect(eveSwitch).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(eveSwitch);
    expect(eveSwitch).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('button', { name: /Finish Run/i }));
    expect(screen.getByText(/Photon Progress: 16 \/ 16/i)).toBeInTheDocument();
  });
});
