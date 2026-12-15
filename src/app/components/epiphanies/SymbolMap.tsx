'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { EASE } from '../../design/tokens';
import { SYMBOLS, type SymbolId } from '../../data/epiphanies';

const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.32em]";

/** Branch paths in a 100×100 box, from the trunk out to each motif node. */
const BRANCHES: Record<SymbolId, string> = {
  life: 'M50 96 L50 88',
  reflection: 'M50 88 C50 60 46 40 26 16',
  harmony: 'M50 88 C50 66 58 52 74 44',
  eternity: 'M50 88 C48 78 38 72 28 66',
};

/**
 * The four themes as one connected diagram: the tree is the trunk and every
 * other motif hangs from a branch. Tabs follow the WAI-ARIA tabs pattern.
 */
export function SymbolMap({ onInspect }: { onInspect?: (index: number) => void }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const s = SYMBOLS[active];

  const select = (i: number) => {
    const n = (i + SYMBOLS.length) % SYMBOLS.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select(active + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); select(0); }
    else if (e.key === 'End') { e.preventDefault(); select(SYMBOLS.length - 1); }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      <div className="lg:col-span-5">
        <div className="relative w-full max-w-[460px] mx-auto aspect-[4/5]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
            {SYMBOLS.map(sym => (
              <motion.path
                key={sym.id}
                d={BRANCHES[sym.id]}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth={sym.id === s.id ? 2 : 1}
                stroke={sym.id === s.id ? '#EEF0EC' : 'rgba(238,240,236,0.28)'}
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE.out }}
              />
            ))}
          </svg>
          <div role="tablist" aria-label="The four themes" aria-orientation="vertical" onKeyDown={onKey} className="absolute inset-0">
            {SYMBOLS.map((sym, i) => {
              const selected = i === active;
              return (
                <button
                  key={sym.id}
                  ref={el => { tabs.current[i] = el; }}
                  role="tab"
                  id={`epi-tab-${sym.id}`}
                  aria-selected={selected}
                  aria-controls="epi-symbol-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  style={{ left: `${sym.node.x}%`, top: `${sym.node.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 p-2 outline-none"
                >
                  <span className={`block rounded-full border transition-all duration-500 ${selected ? 'w-5 h-5 bg-[#EEF0EC] border-[#EEF0EC] shadow-[0_0_24px_rgba(238,240,236,0.45)]' : 'w-3 h-3 bg-black border-white/50 group-hover:border-white'} group-focus-visible:ring-2 group-focus-visible:ring-[#50C1BA] group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-black`} />
                  <span className={`${LABEL} whitespace-nowrap transition-colors ${selected ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>{sym.theme}</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className={`${LABEL} text-gray-600 text-center mt-6`}>Select a theme · arrow keys move between them</p>
      </div>

      <div className="lg:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            id="epi-symbol-panel"
            role="tabpanel"
            aria-labelledby={`epi-tab-${s.id}`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE.soft }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10"
          >
            <button
              type="button"
              onClick={() => onInspect?.(active)}
              aria-label={`View ${s.motif} full screen`}
              data-cursor="view"
              className="block w-full bg-black border border-white/10 outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA]"
            >
              <img src={s.image} alt={s.alt} className="w-full h-auto max-h-[520px] object-contain mx-auto" />
            </button>
            <div className="flex flex-col gap-6">
              <div>
                <p className={`${LABEL} text-gray-500`}>{String(active + 1).padStart(2, '0')} — {s.theme}</p>
                <h3 className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[26px] md:text-[34px] tracking-[0.14em] text-white mt-3">{s.motif}</h3>
              </div>
              <blockquote className="border-l border-white/30 pl-5">
                <p className="font-['Lato',sans-serif] font-light italic text-[16px] md:text-[17px] leading-[1.65] text-gray-200">&ldquo;{s.source}&rdquo;</p>
                <footer className={`${LABEL} text-gray-500 mt-3`}>2025 concept document</footer>
              </blockquote>
              <dl className="grid grid-cols-1 gap-5">
                <div>
                  <dt className={`${LABEL} text-gray-500`}>Meaning</dt>
                  <dd className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.6] text-gray-300 mt-2">{s.meaning}</dd>
                </div>
                <div>
                  <dt className={`${LABEL} text-gray-500`}>Compositional role</dt>
                  <dd className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.6] text-gray-300 mt-2">{s.role}</dd>
                </div>
                <div>
                  <dt className={`${LABEL} text-gray-500`}>Colour scheme</dt>
                  <dd className="mt-3">
                    <ul className="flex flex-wrap gap-2" aria-label={`${s.motif} colour scheme`}>
                      {s.palette.map(c => (
                        <li key={c.hex} className="w-7 h-7 border border-white/25" style={{ backgroundColor: c.hex }} title={`${c.name} ${c.hex}`}>
                          <span className="sr-only">{c.name}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="font-['Lato',sans-serif] font-light text-[14px] text-gray-400 mt-3">{s.paletteNote}</p>
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
