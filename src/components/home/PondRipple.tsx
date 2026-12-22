import React, { useEffect, useRef } from 'react';

interface Ripple { x: number; y: number; t0: number }

/**
 * "Pond ripple": thin concentric rings spread from the pointer (or a tap) across the
 * water, and an occasional drop falls on its own. Canvas only; it never touches
 * the layout. Disabled under reduced motion.
 */
export function PondRipple({ className = '', children }: { className?: string; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = wrap.current;
    const canvas = cv.current;
    if (!host || !canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, raf = 0, visible = false;
    const ripples: Ripple[] = [];
    let last = { x: -999, y: -999, t: 0 };
    let nextDrop = performance.now() + 1800;

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const add = (x: number, y: number) => {
      ripples.push({ x, y, t0: performance.now() });
      if (ripples.length > 14) ripples.shift();
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };
    const local = (e: PointerEvent) => { const r = host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const p = local(e); const now = performance.now();
      if (Math.hypot(p.x - last.x, p.y - last.y) > 70 && now - last.t > 120) { add(p.x, p.y); last = { ...p, t: now }; }
    };
    const onDown = (e: PointerEvent) => { const p = local(e); add(p.x, p.y); };

    const draw = (now: number) => {
      raf = 0;
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      if (now > nextDrop) { add(w * (0.2 + Math.random() * 0.6), h * (0.45 + Math.random() * 0.4)); nextDrop = now + 3800 + Math.random() * 2400; }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const age = (now - ripples[i].t0) / 2600;
        if (age >= 1) { ripples.splice(i, 1); continue; }
        for (let ring = 0; ring < 3; ring++) {
          const a = age - ring * 0.12;
          if (a <= 0) continue;
          const radius = a * 190;
          ctx.beginPath();
          ctx.ellipse(ripples[i].x, ripples[i].y, radius, radius * 0.42, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 242, 235, ${(1 - a) * 0.5})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);   // keep ticking while visible so idle drops can fall
    };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(host);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); else if (!visible) ctx.clearRect(0, 0, w, h); });
    io.observe(host);
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerdown', onDown, { passive: true });
    return () => { ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerdown', onDown); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <canvas ref={cv} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" aria-hidden="true" />
      {children}
    </div>
  );
}
