import React, { useEffect, useRef } from 'react';

export interface MorphAnchor { id: string; color: string }

/** Muted eucalyptus → olive → deep forest, tuned so cream text stays >= 5:1 on every shade. */
export const HOME_MORPH: MorphAnchor[] = [
  { id: 'purpose', color: '#4F6C68' },
  { id: 'programs', color: '#56602E' },
  { id: 'gather', color: '#1F3526' },
  { id: 'coffee', color: '#1B2D21' },
];

const hexToRgb = (h: string): [number, number, number] => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/**
 * "Sunset scroll": the band's background is continuously blended between the
 * colours assigned to the sections inside it, according to where the viewport
 * centre sits between those sections. Pure colour — no transform, no layout work.
 */
export function MorphBand({ anchors = HOME_MORPH, className = '', children }: { anchors?: MorphAnchor[]; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rgb = anchors.map((a) => hexToRgb(a.color));
    let ticking = false;

    const paint = () => {
      ticking = false;
      const vc = window.scrollY + window.innerHeight * 0.5;
      const ys: number[] = [];
      for (const a of anchors) {
        const t = document.getElementById(a.id);
        if (!t) { ys.push(NaN); continue; }
        const r = t.getBoundingClientRect();
        ys.push(r.top + window.scrollY + r.height / 2);
      }
      let i = -1;
      for (let k = 0; k < ys.length - 1; k++) if (!Number.isNaN(ys[k]) && !Number.isNaN(ys[k + 1]) && vc >= ys[k]) i = k;
      let c: number[];
      if (i < 0) c = rgb[0];
      else if (vc >= ys[ys.length - 1]) c = rgb[rgb.length - 1];
      else {
        let t = (vc - ys[i]) / Math.max(1, ys[i + 1] - ys[i]);
        t = Math.min(1, Math.max(0, t));
        t = t * t * (3 - 2 * t);
        c = rgb[i].map((v, k) => Math.round(v + (rgb[i + 1][k] - v) * t));
      }
      el.style.backgroundColor = `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // content above/inside can change height after images/data load
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); ro.disconnect(); };
  }, [anchors]);

  return (
    <div ref={ref} className={`relative text-cream ${className}`} style={{ backgroundColor: anchors[0].color }}>
      {children}
    </div>
  );
}
