import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal.js';
import { TREE } from './odaaTree.js';

/** Line art of the logo's scene: sun, three hills, a winding river and an Odaa-style tree, with a gathering circle beneath it. */
function OdaaArt({ className = '', sw = 1.3 }: { className?: string; sw?: number }) {
  const dots = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2;
    return { x: 600 + Math.cos(a) * 250, y: 592 + Math.sin(a) * 34 };
  });
  return (
    <svg className={className} viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" aria-hidden="true" focusable="false">
      {/* sun, set beside the crown the way it sits behind the tree in the logo */}
      <circle cx="872" cy="262" r="82" />
      <circle cx="872" cy="262" r="112" opacity="0.55" />
      <circle cx="872" cy="262" r="146" opacity="0.3" />
      {/* hills */}
      <path d="M0 505 C 170 455 330 492 520 462 S 880 420 1200 470" />
      <path d="M0 548 C 230 505 420 540 640 505 S 980 480 1200 520" opacity="0.8" />
      <path d="M0 590 C 260 560 470 585 700 560 S 1020 548 1200 575" opacity="0.6" />
      {/* river winding out from the foot of the tree */}
      <path d="M596 520 C 530 560 690 586 612 626 C 556 654 650 680 604 700" />
      <path d="M626 522 C 566 566 718 592 646 630 C 596 658 684 684 642 700" opacity="0.5" />
      {/* the tree */}
      <g strokeLinejoin="round">
        <path d={TREE.trunk} strokeWidth={sw * 1.6} />
        <path d={TREE.roots} strokeWidth={sw * 1.1} />
        <path d={TREE.bark} strokeWidth={sw * 0.8} opacity="0.6" />
        <path d={TREE.limbs} strokeWidth={sw * 1.2} />
        <path d={TREE.twigs} strokeWidth={sw * 0.75} opacity="0.85" />
        <path d={TREE.crown} strokeWidth={sw * 1.35} />
        <path d={TREE.tiers} strokeWidth={sw} opacity="0.7" />
        <path d={TREE.leaves} strokeWidth={sw * 0.8} opacity="0.6" />
      </g>
      {/* gathering circle */}
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="2.4" fill="currentColor" stroke="none" />)}
    </svg>
  );
}

/**
 * "Flashlight": the scene is faintly visible at all times and fully drawn only
 * where the light is. Mouse: the light follows the pointer. Touch / idle: it drifts
 * on its own. Reduced motion: the whole scene is shown, static.
 */
export function OdaaReveal() {
  const sec = useRef<HTMLElement>(null);
  const lit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sec.current;
    const layer = lit.current;
    if (!el || !layer) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      layer.style.setProperty('--r', '2600px');
      layer.style.opacity = '0.55';
      return;
    }
    let visible = false;
    let raf = 0;
    let lastPointer = -1e9;
    const cur = { x: 0.62, y: 0.5 };
    const tgt = { x: 0.62, y: 0.5 };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      tgt.x = (e.clientX - r.left) / r.width;
      tgt.y = (e.clientY - r.top) / r.height;
      lastPointer = performance.now();
    };
    const loop = (now: number) => {
      if (!visible) { raf = 0; return; }
      if (now - lastPointer > 2500) {
        const s = now / 1000;
        tgt.x = 0.55 + 0.3 * Math.sin(s * 0.32);
        tgt.y = 0.5 + 0.13 * Math.sin(s * 0.47 + 1);
      }
      cur.x += (tgt.x - cur.x) * 0.08;
      cur.y += (tgt.y - cur.y) * 0.08;
      el.style.setProperty('--mx', `${(cur.x * 100).toFixed(2)}%`);
      el.style.setProperty('--my', `${(cur.y * 100).toFixed(2)}%`);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => { io.disconnect(); el.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="gather" ref={sec} className="relative overflow-hidden py-28 md:py-44">
      {/* faint always-on scene, a soft warm glow, then the lit scene on top (scene sits right of the text on desktop) */}
      <div className="absolute inset-0 lg:translate-x-[14%] pointer-events-none select-none" aria-hidden="true">
        <OdaaArt className="absolute inset-0 w-full h-full text-cream opacity-[0.17]" />
      </div>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ background: 'radial-gradient(circle 340px at var(--mx, 62%) var(--my, 50%), rgba(241, 217, 165, 0.11), transparent 72%)' }} />
      <div ref={lit} className="ohp-flash absolute inset-0 lg:translate-x-[14%] pointer-events-none select-none" aria-hidden="true">
        <OdaaArt className="w-full h-full text-gold" sw={1.9} />
      </div>

      <Reveal className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-12">
        <div className="max-w-xl md:max-w-none">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-cream mb-4">A PLACE TO GATHER</p>
          <h2 className="font-display text-5xl md:text-[64px] font-light leading-[1.04] mb-8 md:whitespace-nowrap">Beneath the Odaa,<br /><em className="italic">hospitality sits in a circle.</em></h2>
          <p className="text-cream/95 leading-relaxed mb-6 max-w-xl">
            Across Oromia, important conversations have long been held beneath a great tree. We carry that spirit into our work: an open circle where hospitality professionals meet, share what they know, and decide together.
          </p>
          <p className="text-[12px] leading-relaxed text-cream/95 border-l border-white/30 pl-4 mb-8 max-w-md">
            In the Gadaa system, inscribed by UNESCO in 2016, assemblies are held beneath a sycamore tree, regarded as its symbol.
          </p>
          <Link to="/about" data-cursor="link" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase border-b border-white/50 pb-1.5 hover:border-white transition">
            About the association <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="mt-16 text-[10px] tracking-[0.22em] uppercase text-cream/90" aria-hidden="true">
          <span className="hidden md:inline">Move your cursor — the light follows</span>
          <span className="md:hidden">Watch the light move</span>
        </p>
      </Reveal>
    </section>
  );
}
