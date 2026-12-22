import React, { useEffect, useRef, useState } from 'react';
import { COFFEE_STAGES } from './content.js';
import { SLOT, photo } from './images.js';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x); };

/** Three sini on a tray. Each cup fills in turn: [start, end] in scroll progress; the stream glides between them. */
const CUP_X = [66, 160, 254];
const FILL_WINDOWS: Array<[number, number]> = [[0.08, 0.34], [0.38, 0.64], [0.68, 0.94]];
const RIM_Y = 112;
const TRAY_LOZENGES = ['#E8923A', '#F1D26A', '#4E9A57', '#F5F2EB'];

/** x position of the stream for a given scroll progress */
function streamX(p: number): number {
  if (p <= FILL_WINDOWS[0][1]) return CUP_X[0];
  for (let i = 0; i < 2; i++) {
    const gapStart = FILL_WINDOWS[i][1], gapEnd = FILL_WINDOWS[i + 1][0];
    if (p > gapStart && p < gapEnd) return CUP_X[i] + (CUP_X[i + 1] - CUP_X[i]) * smooth((p - gapStart) / (gapEnd - gapStart));
    if (p >= gapEnd && p <= FILL_WINDOWS[i + 1][1]) return CUP_X[i + 1];
  }
  return CUP_X[2];
}

/** A sini: small, handleless, slightly flared, with a tulip-and-leaf sprig — shown from just above the rim so the coffee is seen rising. */
function Sini({ cx, fill }: { cx: number; fill: number }) {
  const steam = clamp((fill - 0.85) / 0.15);
  const poolRx = 9 + fill * 23, poolRy = 2.6 + fill * 6.2, poolY = RIM_Y + 6 - fill * 6;
  return (
    <g data-cup-fill={fill.toFixed(3)}>
      {/* body */}
      <path d={`M${cx - 36} ${RIM_Y} C ${cx - 35} 142, ${cx - 27} 170, ${cx - 24} 182 Q ${cx} 191 ${cx + 24} 182 C ${cx + 27} 170, ${cx + 35} 142, ${cx + 36} ${RIM_Y} Z`}
        fill="url(#ohp-porcelain)" stroke="#F5F2EB" strokeOpacity="0.55" strokeWidth="1" />
      <path d={`M${cx - 18} 189 Q ${cx} 197 ${cx + 18} 189`} stroke="#F5F2EB" strokeOpacity="0.7" strokeWidth="1.3" strokeLinecap="round" />
      {/* inside of the cup, then the dark coffee */}
      <ellipse cx={cx} cy={RIM_Y} rx="36" ry="10" fill="#CDC5B2" stroke="#F5F2EB" strokeOpacity="0.7" strokeWidth="1.1" />
      <ellipse cx={cx} cy={RIM_Y + 1.5} rx="33" ry="8.2" fill="#B3AA95" opacity="0.55" />
      <ellipse cx={cx} cy={poolY} rx={poolRx} ry={poolRy} fill="url(#ohp-coffee)" />
      <ellipse cx={cx} cy={poolY} rx={poolRx} ry={poolRy} fill="none" stroke="#7A4E2B" strokeOpacity="0.55" strokeWidth="0.8" />
      <ellipse cx={cx - poolRx * 0.35} cy={poolY - poolRy * 0.25} rx={poolRx * 0.28} ry={poolRy * 0.22} fill="#F5F2EB" opacity={0.14 * fill} />
      {/* tulip sprig, after the traditional pattern */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${cx} 170 V 146`} stroke="#3F8A80" strokeWidth="1.4" />
        <path d={`M${cx} 164 Q ${cx - 11} 162 ${cx - 14} 151 Q ${cx - 4} 153 ${cx} 164`} stroke="#3F8A80" strokeWidth="1.2" fill="#3F8A80" fillOpacity="0.35" />
        <path d={`M${cx} 164 Q ${cx + 11} 162 ${cx + 14} 151 Q ${cx + 4} 153 ${cx} 164`} stroke="#3F8A80" strokeWidth="1.2" fill="#3F8A80" fillOpacity="0.35" />
        <path d={`M${cx - 7} 146 Q ${cx - 9} 133 ${cx} 130 Q ${cx + 9} 133 ${cx + 7} 146 Q ${cx} 150 ${cx - 7} 146 Z`} stroke="#A94438" strokeWidth="1.3" fill="#A94438" fillOpacity="0.55" />
      </g>
      {/* steam once this cup is full */}
      <g opacity={steam} data-steam={steam.toFixed(2)}>
        <g stroke="#F5F2EB" strokeWidth="1.2" strokeLinecap="round" fill="none" className="ohp-steam">
          <path d={`M${cx - 10} 98 C ${cx - 16} 88 ${cx - 4} 82 ${cx - 10} 72`} />
          <path d={`M${cx + 2} 100 C ${cx - 4} 88 ${cx + 8} 82 ${cx + 2} 68`} />
          <path d={`M${cx + 14} 98 C ${cx + 8} 88 ${cx + 20} 82 ${cx + 14} 74`} />
        </g>
      </g>
    </g>
  );
}

/**
 * "Pour scroll": a tall chapter with a sticky stage. As you scroll, the dark coffee is poured, cup after
 * cup, into three sini, while the ceremony moves through its five stages. Reduced motion: a static layout
 * with the cups full and every stage listed.
 */
export function CoffeePour() {
  const sec = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [reduce] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (reduce) { setP(1); return; }
    const el = sec.current;
    if (!el) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const next = Math.round(clamp(-r.top / total) * 1000) / 1000;
      setP((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [reduce]);

  const n = COFFEE_STAGES.length;
  const stage = reduce ? -1 : Math.min(n - 1, Math.floor(p * n));
  const fills = FILL_WINDOWS.map(([a, b]) => clamp((p - a) / (b - a)));
  const overall = (fills[0] + fills[1] + fills[2]) / 3;
  const sx = streamX(p);
  const streaming = p > 0.005 && p < 0.97;
  const streamDraw = clamp(p / 0.07);
  const streamFade = 1 - clamp((p - 0.94) / 0.05);
  const activeIdx = sx > (CUP_X[0] + CUP_X[1]) / 2 ? (sx > (CUP_X[1] + CUP_X[2]) / 2 ? 2 : 1) : 0;
  const landY = RIM_Y + 6 - fills[activeIdx] * 6;
  const STREAM_LEN = landY;

  return (
    <section id="coffee" ref={sec} aria-label="The coffee ceremony" className={reduce ? 'relative py-24' : 'relative h-[330vh]'}>
      <div className={reduce ? '' : 'sticky top-0 h-svh flex items-center'}>
        <div className="max-w-[1320px] mx-auto w-full px-6 md:px-12 pt-[84px] md:pt-20 pb-5 grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-3 sm:gap-y-4 lg:gap-x-12 items-center">

          {/* heading */}
          <div className="col-span-2 lg:col-span-8 lg:col-start-5 lg:row-start-1 order-1">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-cream mb-2 sm:mb-3">THE COFFEE CEREMONY</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-light leading-[1.04]">Hospitality, <em className="italic">poured slowly.</em></h2>
          </div>

          {/* arch-framed photograph */}
          <div className="col-span-1 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:row-span-2 order-2">
            <div className="relative mx-auto w-full max-w-[420px] h-[19svh] sm:h-[24svh] lg:h-[62svh] rounded-t-full overflow-hidden border border-white/25 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <img src={photo(SLOT.coffeeRoast)} alt="Coffee beans roasting over a flame" loading="lazy" decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${stage >= 2 ? 'opacity-0' : 'opacity-100'}`} />
              <img src={photo(SLOT.coffeePour)} alt="Coffee being poured at a traditional ceremony" loading="lazy" decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${stage >= 2 || stage === -1 ? 'opacity-100' : 'opacity-0'}`} />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </div>
          </div>

          {/* the sini */}
          <div className="col-span-1 lg:col-span-4 lg:col-start-9 lg:row-start-2 order-3 flex items-center justify-center">
            <svg viewBox="0 0 320 232" className="w-full max-h-[22svh] lg:max-h-[46svh] h-auto" fill="none" role="img"
              aria-label={`Coffee poured: ${Math.round(overall * 100)} percent`} data-stream-x={sx.toFixed(1)}>
              <defs>
                <linearGradient id="ohp-porcelain" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#FBF8F0" /><stop offset="0.6" stopColor="#EDE7D8" /><stop offset="1" stopColor="#CFC8B6" />
                </linearGradient>
                <radialGradient id="ohp-coffee" cx="0.4" cy="0.4" r="0.8">
                  <stop offset="0" stopColor="#3A2112" /><stop offset="1" stopColor="#150A04" />
                </radialGradient>
              </defs>
              {/* tray with a lozenge border */}
              <ellipse cx="160" cy="196" rx="150" ry="13" fill="#F5F2EB" fillOpacity="0.1" stroke="#F5F2EB" strokeOpacity="0.45" strokeWidth="1" />
              <path d="M12 196 H308 Q308 214 292 216 H28 Q12 214 12 196 Z" fill="#F5F2EB" fillOpacity="0.1" stroke="#F5F2EB" strokeOpacity="0.4" strokeWidth="1" />
              {Array.from({ length: 17 }, (_, i) => {
                const x = 30 + i * 16.5;
                return <path key={i} d={`M${x} 206 l5 5 l-5 5 l-5 -5 Z`} fill={TRAY_LOZENGES[i % 4]} fillOpacity="0.9" />;
              })}
              {CUP_X.map((cx, i) => <Sini key={cx} cx={cx} fill={fills[i]} />)}
              {/* the stream of dark coffee */}
              <g opacity={streamFade} data-stream data-stream-x={sx.toFixed(1)}>
                {streaming && (
                  <>
                    <path d={`M${sx} 0 V ${STREAM_LEN}`} stroke="#9A6633" strokeWidth="3.4" strokeLinecap="round"
                      strokeDasharray={STREAM_LEN} strokeDashoffset={STREAM_LEN * (1 - streamDraw)} />
                    <path d={`M${sx - 0.9} 0 V ${STREAM_LEN}`} stroke="#E0B27A" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round"
                      strokeDasharray={STREAM_LEN} strokeDashoffset={STREAM_LEN * (1 - streamDraw)} />
                    {streamDraw > 0.95 && <ellipse cx={sx} cy={landY} rx="9" ry="2.6" stroke="#F5F2EB" strokeOpacity="0.45" strokeWidth="0.9" />}
                  </>
                )}
              </g>
            </svg>
          </div>

          {/* stages */}
          <div className="col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-2 order-4">
            <ol className="border-t border-white/25">
              {COFFEE_STAGES.map((s, i) => {
                const active = reduce || i === stage;
                return (
                  <li key={s.title} className="border-b border-white/20" aria-current={i === stage ? 'step' : undefined}>
                    <div className={`flex gap-5 py-1.5 sm:py-2.5 lg:py-3.5 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-50'}`}>
                      <span className="font-display text-xl text-gold w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl leading-tight">{s.title}</h3>
                        <p className={active ? 'text-sm text-cream/95 mt-1 max-w-md leading-relaxed' : 'sr-only'}>{s.text}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-[11px] text-cream/90 [@media(max-height:700px)]:hidden">A general description — customs vary between communities and households.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
