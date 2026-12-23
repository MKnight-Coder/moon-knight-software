import React, { useEffect, useRef } from 'react';

const HERO_BG_SRC = '/assets/aistudio/Moon_knight_red_color_daw_a8bd5782_2K_63120012.jpg';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  swayPhase: number;
  swayAmp: number;
  alpha: number;
  depth: number; // 0.4 = distant slow, 1.0 = near fast
}

/**
 * Crisp 2K moonlit warrior artwork with unmistakable 3-plane mouse + scroll
 * parallax depth and fluttering crimson maple petals. Zero bloom on the moon.
 */
export const HeroAtmosphere: React.FC = () => {
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const fgLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Unified 60fps damped mouse + scroll parallax across background & foreground planes
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetScroll = window.scrollY || 0;
    let currentScroll = targetScroll;
    let rafId = 0;
    let running = !document.hidden;
    const start = performance.now();

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetX = nx; // -0.5 .. +0.5
      targetY = ny;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const onScroll = () => {
      targetScroll = window.scrollY || 0;
    };

    const tick = (now: number) => {
      if (!running) return;
      const t = (now - start) * 0.001;

      // Gentle autonomous drift so depth feels alive even before mouse moves
      const idleX = Math.sin(t * 0.38) * 0.14;
      const idleY = Math.cos(t * 0.27) * 0.1;

      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      currentScroll += (targetScroll - currentScroll) * 0.12;

      const px = currentX + idleX;
      const py = currentY + idleY;
      const scrollShift = Math.min(currentScroll, 900) * 0.26;

      // Far plane: 2K artwork glides noticeably opposite cursor + drifts slower on scroll
      if (bgLayerRef.current) {
        const bgX = (-px * 84).toFixed(2);
        const bgY = (-py * 50 + scrollShift).toFixed(2);
        bgLayerRef.current.style.transform = `translate3d(${bgX}px, ${bgY}px, 0) scale(1.13)`;
      }

      // Near plane: foreground petals shift opposite the backdrop for real 3D depth
      if (fgLayerRef.current) {
        const fgX = (px * 44).toFixed(2);
        const fgY = (py * 28 - scrollShift * 0.25).toFixed(2);
        fgLayerRef.current.style.transform = `translate3d(${fgX}px, ${fgY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    if (running) rafId = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Multi-depth fluttering crimson maple petals (far slow + near fast, zero bloom)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = !document.hidden;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(1, Math.floor(rect?.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const makePetal = (spread: boolean): Petal => {
      const depth = 0.45 + Math.random() * 0.65; // 0.45 .. 1.1
      return {
        x: spread ? Math.random() * width : -30 - Math.random() * 70,
        y: spread ? Math.random() * height : Math.random() * height * 0.85,
        vx: (0.85 + Math.random() * 0.9) * depth,
        vy: (0.28 + Math.random() * 0.48) * depth,
        size: (5 + Math.random() * 5) * depth,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.06 * depth,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: (0.7 + Math.random() * 0.9) * depth,
        alpha: Math.min(0.95, 0.42 + depth * 0.48),
        depth,
      };
    };

    const count = Math.min(30, Math.max(16, Math.floor(width / 48)));
    const petals: Petal[] = Array.from({ length: count }, () => makePetal(true)).sort(
      (a, b) => a.depth - b.depth
    );

    let lastTime = performance.now();
    const render = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of petals) {
        p.swayPhase += 0.03 * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp * 0.35) * dt;
        p.y += (p.vy + Math.cos(p.swayPhase * 0.75) * p.swayAmp * 0.28) * dt;
        p.rot += p.vrot * dt;

        if (p.x > width + 36 || p.y > height + 36) {
          Object.assign(p, makePetal(false));
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;

        const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
        grad.addColorStop(0, '#f43f5e');
        grad.addColorStop(0.5, '#be123c');
        grad.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.58);
        ctx.quadraticCurveTo(p.size * 0.92, -p.size * 0.14, p.size * 0.14, p.size * 0.84);
        ctx.quadraticCurveTo(-p.size * 0.8, p.size * 0.18, 0, -p.size * 0.58);
        ctx.fill();

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    if (running) rafId = window.requestAnimationFrame(render);

    return () => {
      running = false;
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Far parallax plane: crisp 2K artwork (no bloom/glow filter) */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.13)' }}
      >
        <img
          src={HERO_BG_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[56%_18%]"
        />
      </div>

      {/* Measured contrast scrims: keep moon tack-sharp while left text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/84 via-[#060608]/38 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/55 via-transparent via-45% to-[#060608]" />

      {/* Near parallax plane: multi-depth fluttering crimson maple petals */}
      <div ref={fgLayerRef} className="absolute -inset-6 will-change-transform">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </div>
  );
};
