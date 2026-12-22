import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../i18n/LanguageContext.js';
import { OdaaMark } from './OdaaMark.js';
import { ORG_NAME, PREVIEW_POOL } from './content.js';

/**
 * Building blocks shared by every inner page so they read as one site with the
 * homepage and About page: the cinematic hero, the closing band, and the
 * button / label styles those two pages already use.
 */

export const EYEBROW = 'text-[11px] font-semibold tracking-[0.22em] uppercase text-ochre';
export const BTN_ON_DARK =
  'border border-white/85 px-8 py-3.5 font-display text-lg text-white hover:bg-white hover:text-olive-deeper transition inline-flex items-center gap-2';
export const BTN_ON_LIGHT =
  'border border-ink/70 px-7 py-3.5 font-display text-lg hover:bg-ink hover:text-white transition inline-flex items-center gap-2';
export const BTN_SOLID =
  'bg-olive text-white px-8 py-3.5 font-display text-lg hover:bg-olive-dark transition inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed';
export const TEXT_LINK =
  'inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase border-b border-ink/40 pb-1.5 hover:border-ink transition';
export const WRAP = 'max-w-[1320px] mx-auto px-6 md:px-12';

/** Stable photo for an item that has no image of its own (index or slug based). */
export function poolImage(seed: number | string): string {
  let n = 0;
  if (typeof seed === 'number') n = seed;
  else for (let i = 0; i < seed.length; i++) n = (n * 31 + seed.charCodeAt(i)) >>> 0;
  return PREVIEW_POOL[Math.abs(n) % PREVIEW_POOL.length];
}

export interface Crumb { label: string; to?: string }

interface PageHeroProps {
  image: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  /** tall = section landing pages, compact = long titles, forms and legal pages */
  size?: 'tall' | 'compact';
  position?: string;
  children?: React.ReactNode;
}

/**
 * Full-bleed photographic hero. One orchestrated moment on load (slow push-in on
 * the photograph, headline rising into place) and a gentle parallax on scroll.
 */
export function PageHero({ image, title, subtitle, crumbs, size = 'tall', position = 'center', children }: PageHeroProps) {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const sec = sectionRef.current;
      const layer = layerRef.current;
      if (!sec || !layer) return;
      const y = Math.min(window.scrollY, sec.offsetHeight);
      layer.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(${1 + (y / Math.max(sec.offsetHeight, 1)) * 0.05})`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  const tall = size === 'tall';

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden flex flex-col justify-end text-white bg-olive-deeper ohp-grain ${tall ? 'min-h-[68svh]' : 'min-h-[54svh]'}`}
    >
      <div ref={layerRef} className="absolute inset-x-0 -top-[16%] bottom-0 will-change-transform">
        <img
          src={image} alt="" fetchPriority="high" decoding="async"
          className="ohp-kenburns w-full h-full object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/25 to-black/80" />
      <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/15 to-transparent" />
      <div className="absolute inset-0 ohp-vignette pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-14 pb-14 md:pb-16 pt-40">
        <nav aria-label="Breadcrumb" className="ohp-rise text-[11px] font-semibold tracking-[0.2em] uppercase text-white/70 mb-7" style={{ ['--d' as any]: '120ms' }}>
          <Link to="/" data-cursor="link" className="hover:text-white transition">{t('nav.home', 'Home')}</Link>
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              <span className="mx-3" aria-hidden="true">/</span>
              {c.to
                ? <Link to={c.to} data-cursor="link" className="hover:text-white transition">{c.label}</Link>
                : <span aria-current="page" className="text-white">{c.label}</span>}
            </React.Fragment>
          ))}
        </nav>

        <h1
          className={`ohp-rise font-display font-light tracking-tight text-balance max-w-4xl ${tall ? 'text-5xl sm:text-7xl md:text-[96px] leading-[0.98]' : 'text-4xl sm:text-6xl md:text-7xl leading-[1.02]'}`}
          style={{ ['--d' as any]: '240ms' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="ohp-rise mt-6 font-display italic text-2xl md:text-3xl text-[#EAE2D0] max-w-2xl leading-snug" style={{ ['--d' as any]: '400ms' }}>
            {subtitle}
          </p>
        )}
        {children && <div className="ohp-rise mt-8" style={{ ['--d' as any]: '520ms' }}>{children}</div>}
        <p className="ohp-rise mt-8 text-[11px] tracking-[0.2em] uppercase text-white/65 border-t border-white/20 pt-5 max-w-3xl" style={{ ['--d' as any]: '600ms' }}>
          {ORG_NAME}
        </p>
      </div>
    </section>
  );
}

interface CtaBandProps {
  title?: React.ReactNode;
  to?: string;
  label?: string;
  note?: string;
}

/** Deep-olive closing band with the Odaa watermark — the same one that ends About. */
export function CtaBand({ title, to = '/register', label, note }: CtaBandProps) {
  const { t } = useTranslation();
  return (
    <section className="relative bg-olive-deeper text-white overflow-hidden">
      <OdaaMark variant="watermark" className="absolute -left-10 top-1/2 -translate-y-1/2 w-[420px] h-[390px] text-white/[0.05] pointer-events-none select-none" />
      <div className={`relative z-10 ${WRAP} py-24 md:py-28 flex flex-col md:flex-row md:items-end justify-between gap-10`}>
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-6xl font-light leading-[1.06] text-balance">
            {title ?? (<>Hospitality is built together.<br /><em className="italic">Build it with us.</em></>)}
          </h2>
          {note && <p className="mt-6 text-white/70 leading-relaxed max-w-lg">{note}</p>}
        </div>
        <Link to={to} data-cursor="link" className={`self-start md:self-auto shrink-0 ${BTN_ON_DARK}`}>
          {label ?? t('common.becomeMember', 'Become a member')} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
