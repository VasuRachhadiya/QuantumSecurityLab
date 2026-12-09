import { BrowserRouter, Route, Routes } from 'react-router-dom';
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

export function AppRoutes() {
  return (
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
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
