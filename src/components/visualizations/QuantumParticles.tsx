import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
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
    let tick = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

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

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 21000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const seedA = ((idx * 9301 + 49297) % 233280) / 233280;
        const seedB = ((idx * 4391 + 19381) % 233280) / 233280;
        const seedC = ((idx * 7127 + 27193) % 233280) / 233280;
        const x = seedA * width;
        const y = seedB * height;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (seedC - 0.5) * 0.42,
          vy: ((seedA + seedB) % 1 - 0.5) * 0.42,
          radius: 1.3 + (idx % 3) * 0.7,
          phase: seedC * Math.PI * 2,
          isViolet: idx % 3 === 0,
        };
      });
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const drawFrame = (animate: boolean) => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);
      const cyanColor = theme === 'dark' ? '0, 217, 255' : '2, 132, 199';
      const violetColor = theme === 'dark' ? '139, 92, 246' : '109, 40, 217';
      const linkDistance = 155;

      // Subtle interference wave contour in background
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${cyanColor}, ${theme === 'dark' ? 0.08 : 0.06})`;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += 24) {
        const y =
          height * 0.52 +
          Math.sin(x * 0.008 + tick) * 38 +
          Math.cos(x * 0.015 - tick * 0.7) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]!;
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle magnetic deflection near cursor
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 8 && dist < 175) {
              const force = ((175 - dist) / 175) * 0.55;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * (theme === 'dark' ? 0.25 : 0.14);
            ctx.strokeStyle =
              p.isViolet || q.isViolet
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
        const pulse = animate ? 0.75 + 0.25 * Math.sin(tick * 2 + p.phase) : 0.85;
        ctx.fillStyle = p.isViolet
          ? `rgba(${violetColor}, ${(theme === 'dark' ? 0.78 : 0.58) * pulse})`
          : `rgba(${cyanColor}, ${(theme === 'dark' ? 0.82 : 0.6) * pulse})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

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
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animId) {
        window.cancelAnimationFrame(animId);
      }
    };
  }, [prefersReducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
    />
  );
}
