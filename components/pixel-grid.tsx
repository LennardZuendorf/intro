'use client';

import * as React from 'react';

type Props = {
  className?: string;
  /** grid cell size in px */
  cell?: number;
  /** speed multiplier for the wave */
  speed?: number;
};

/**
 * A pixel grid that pulses behind the header.
 * Canvas keeps the DOM light; the animation is skipped entirely when the user
 * asks for reduced motion — you get the same grid, drawn once, static.
 */
export const PixelGrid: React.FC<Props> = ({ className = '', cell = 26, speed = 1 }) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let accent = '#5294ff';
    let raf = 0;
    let last = 0;

    const readAccent = () => {
      const value = getComputedStyle(canvas).getPropertyValue('--main').trim();
      if (value) accent = value;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      readAccent();
      paint(0);
    };

    const paint = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = accent;

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          // two crossed waves + a slow diagonal sweep, cubed so the peaks read as pixels
          const wave =
            Math.sin(x * 0.5 - t * 0.0022 * speed) + Math.sin(y * 0.65 + t * 0.0016 * speed);
          const pulse = Math.pow(Math.max(0, wave) / 2, 3);
          const fade = 1 - Math.min(1, (x / cols) * 0.5 + (y / rows) * 0.5);
          ctx.globalAlpha = 0.1 + pulse * 0.65 * fade;
          ctx.fillRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6);
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // ~30fps is plenty for a grid this size and keeps idle CPU low
      if (now - last < 33) return;
      last = now;
      paint(now);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (prefersReducedMotion.matches) {
        paint(0);
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    start();

    prefersReducedMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      prefersReducedMotion.removeEventListener('change', start);
    };
  }, [cell, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className={className}
      style={{ ['--main' as string]: 'var(--main)' }}
    />
  );
};
