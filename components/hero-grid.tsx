'use client';

import * as React from 'react';

const CELL = 32;
const HEIGHT = 780;
const CYCLE = 7000;

type Lit = { col: number; row: number; phase: number; strong: boolean };

// keyframe stops of the decided design: 0% off, 28% on, 40% off, 46% dim, 52% off (hard steps)
const level = (p: number, strong: boolean) => {
  if (p >= 0.28 && p < 0.4) return strong ? 0.85 : 0.3;
  if (p >= 0.46 && p < 0.52) return strong ? 0.5 : 0.16;
  return 0;
};

const PULSES_V = [
  { x: 256, dur: 11000, delay: -2000 },
  { x: 1024, dur: 8000, delay: -7000 },
  { x: 640, dur: 14000, delay: -4000 }
];

/** The three lit cells of the site icon, as [col, row] in its 3x3 grid. */
const ICON_CELLS = [
  [2, 0],
  [0, 1],
  [1, 2]
];

/** Top-left cell of the icon block: right of the name, or above it on phones (navbar is below). */
const iconOrigin = (w: number) => {
  const right = Math.floor((w + Math.min(w, 680)) / 2 - 20);
  return { col: Math.floor(right / CELL) - 3, row: w < 620 ? 0 : 3 };
};

/**
 * Full-width animated grid behind navbar + hero: 32px lines (stronger every 4th), random lit cells
 * (~1 in 5 at full strength), 3 vertical pulses and an outlined cell that snaps under the cursor.
 * Three cells next to the name stay lit: they are the site icon.
 * One canvas, ~30fps, paused off-screen; reduced motion paints one static frame.
 */
export function HeroGrid() {
  const ref = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    let w = 0;
    let h = 0;
    let lit: Lit[] = [];
    let grid = '#7a7a76';
    let line = '#e2e2df';
    let raf = 0;
    let last = 0;
    let visible = true;
    let pointer: { x: number; y: number } | null = null;

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      grid = cs.getPropertyValue('--grid').trim() || grid;
      line = cs.getPropertyValue('--input').trim() || line;
    };

    const build = () => {
      const cols = Math.ceil(w / CELL);
      const rows = Math.ceil(h / CELL);
      lit = [];
      const icon = iconOrigin(w);
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          // keep the icon's 3x3 block and its neighbours free, so it reads
          if (Math.abs(c - icon.col - 1) <= 2 && Math.abs(r - icon.row - 1) <= 2) continue;
          if (Math.random() < 0.11) {
            lit.push({
              col: c,
              row: r,
              phase: Math.random() * CYCLE,
              strong: Math.random() < 0.2
            });
          }
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      build();
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const still = reduced.matches;

      // lines: 1px fine grid, major line every 4th cell
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();
      ctx.strokeStyle = grid;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      for (let x = 0; x <= w; x += CELL * 4) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL * 4) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      // the site icon: always on
      ctx.fillStyle = grid;
      ctx.globalAlpha = 0.85;
      const icon = iconOrigin(w);
      for (const [c, r] of ICON_CELLS) {
        ctx.fillRect((icon.col + c) * CELL, (icon.row + r) * CELL, CELL, CELL);
      }

      // lit cells: hard steps, no easing
      for (const cell of lit) {
        const a = still ? 0.2 : level(((now + cell.phase) % CYCLE) / CYCLE, cell.strong);
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        ctx.fillRect(cell.col * CELL, cell.row * CELL, CELL, CELL);
      }
      if (still) {
        ctx.globalAlpha = 1;
        return;
      }

      // vertical pulses along lines
      ctx.globalAlpha = 0.95;
      for (const p of PULSES_V) {
        const t = (((now - p.delay) % p.dur) + p.dur) % p.dur;
        ctx.fillRect(p.x, -90 + (t / p.dur) * (h + 90), 2, 72);
      }

      // outlined cell under the cursor
      if (pointer && finePointer.matches && pointer.y >= 0 && pointer.y < h) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grid;
        ctx.lineWidth = 2;
        const cx = Math.floor(pointer.x / CELL) * CELL;
        const cy = Math.floor(pointer.y / CELL) * CELL;
        ctx.strokeRect(cx + 1, cy + 1, CELL - 2, CELL - 2);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return; // ~30fps
      last = now;
      draw(now);
    };

    const start = () => {
      if (reduced.matches || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // palette + theme are classes on <html>: re-read colours when they change
    const mo = new MutationObserver(() => {
      readColors();
      draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => {
      pointer = null;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const onMotion = () => {
      stop();
      draw(performance.now());
      start();
    };
    reduced.addEventListener('change', onMotion);

    resize();
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
      reduced.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <div
      aria-hidden='true'
      className='pointer-events-none absolute top-0 right-0 left-0 z-0 overflow-hidden [mask-image:linear-gradient(#000_50%,transparent)]'
      style={{ height: HEIGHT }}
    >
      <canvas ref={ref} className='h-full w-full' />
    </div>
  );
}
