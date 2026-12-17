'use client';

import { useEffect, useRef } from 'react';
import { useUniverse } from '@/context/UniverseContext';

interface Star {
  x: number;
  y: number;
  r: number;
  opacity: number;
  speed: number;
  twinkleOffset: number;
  tint: string;
}

const PASTEL_TINTS = [
  '254, 249, 240', // cream
  '196, 181, 253', // lavender
  '186, 230, 253', // sky
  '252, 231, 243', // pale pink
  '254, 249, 195', // butter yellow
];

export default function StarField({ count = 140 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useUniverse();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const stars: Star[] = [];

    const buildStars = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars.length = 0;
      const effectiveCount = window.innerWidth < 640 ? Math.min(count, 75) : count;
      for (let i = 0; i < effectiveCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.7 + 0.4,
          opacity: Math.random() * 0.65 + 0.25,
          speed: Math.random() * 0.25 + 0.06,
          twinkleOffset: Math.random() * Math.PI * 2,
          tint: PASTEL_TINTS[i % PASTEL_TINTS.length],
        });
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${star.opacity})`;
        ctx.fill();
      }
    };

    buildStars();
    window.addEventListener('resize', buildStars);

    if (reducedMotion) {
      drawStatic();
      return () => window.removeEventListener('resize', buildStars);
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.012;
      for (const star of stars) {
        const twinkle = Math.sin(t * star.speed * 5 + star.twinkleOffset) * 0.35 + 0.65;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${star.opacity * twinkle})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', buildStars);
    };
  }, [count, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
