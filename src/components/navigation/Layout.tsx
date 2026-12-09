import React from 'react';
import { Footer } from '@/components/navigation/Footer';
import { Navbar } from '@/components/navigation/Navbar';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="qsl-grid-bg relative min-h-screen flex flex-col bg-[var(--qsl-bg-deep)] text-[var(--qsl-text-primary)]">
      {/* Subtle ambient background highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[420px] overflow-hidden"
      >
        <div className="mx-auto h-full max-w-6xl bg-[radial-gradient(ellipse_at_top,rgba(0,217,255,0.085),transparent_65%)]" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--qsl-cyan)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#04101E]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
