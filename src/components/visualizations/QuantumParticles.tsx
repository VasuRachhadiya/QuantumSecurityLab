import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isViolet: boolean;
}

export function QuantumParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let animId = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(44, Math.max(18, Math.floor((width * height) / 26000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const seedA = ((idx * 9301 + 49297) % 233280) / 233280;
        const seedB = ((idx * 4391 + 19381) % 233280) / 233280;
        const seedC = ((idx * 7127 + 27193) % 233280) / 233280;
        return {
          x: seedA * width,
          y: seedB * height,
          vx: (seedC - 0.5) * 0.35,
          vy: ((seedA + seedB) % 1 - 0.5) * 0.35,
          radius: 1.4 + (idx % 3) * 0.65,
          isViolet: idx % 3 === 0,
        };
      });
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const cyanColor = theme === 'dark' ? '0, 217, 255' : '2, 132, 199';
      const violetColor = theme === 'dark' ? '139, 92, 246' : '109, 40, 217';
      const linkDistance = 145;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]!;
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * (theme === 'dark' ? 0.22 : 0.14);
            ctx.strokeStyle =
              p.isViolet && q.isViolet
                ? `rgba(${violetColor}, ${alpha})`
                : `rgba(${cyanColor}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.fillStyle = p.isViolet
          ? `rgba(${violetColor}, ${theme === 'dark' ? 0.72 : 0.55})`
          : `rgba(${cyanColor}, ${theme === 'dark' ? 0.75 : 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        animId = window.requestAnimationFrame(loop);
      };
      animId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) {
        window.cancelAnimationFrame(animId);
      }
    };
  }, [prefersReducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
