'use client';

import React, { useRef, useState } from 'react';
import { PALETTE } from '../../data/epiphanies';

const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.3em]";

/** Palette groups sampled from the source artwork; each group pairs with the image it was sampled from. */
export function ColourPhilosophy({ images }: { images: Record<string, { src: string; alt: string }> }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const g = PALETTE[active];
  const img = images[g.id];

  const select = (n: number) => {
    const k = (n + PALETTE.length) % PALETTE.length;
    setActive(k);
    tabs.current[k]?.focus();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      <div
        role="tablist"
        aria-label="Colour groups"
        aria-orientation="vertical"
        className="lg:col-span-3 flex lg:flex-col gap-1 overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0"
        onKeyDown={e => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(active + 1); }
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(active - 1); }
        }}
      >
        {PALETTE.map((p, n) => (
          <button
            key={p.id}
            ref={el => { tabs.current[n] = el; }}
            role="tab"
            id={`epi-colour-tab-${p.id}`}
            aria-selected={n === active}
            aria-controls="epi-colour-panel"
            tabIndex={n === active ? 0 : -1}
            onClick={() => setActive(n)}
            className={`${LABEL} shrink-0 text-left px-4 py-3 border-l-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA] ${n === active ? 'border-white text-white bg-white/5' : 'border-white/10 text-gray-500 hover:text-gray-300'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div id="epi-colour-panel" role="tabpanel" aria-labelledby={`epi-colour-tab-${g.id}`} className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        <div className="bg-black border border-white/10 flex items-center justify-center overflow-hidden aspect-square">
          <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-6">
          <ul className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {g.swatches.map(s => (
              <li key={s.hex} className="flex flex-col gap-2">
                <span className="block aspect-square border border-white/15" style={{ backgroundColor: s.hex }} />
                <span className={`${LABEL} text-gray-300 text-[9px]`}>{s.name}</span>
                <span className="font-mono text-[11px] text-gray-500">{s.hex}</span>
              </li>
            ))}
          </ul>
          <p className="font-['Lato',sans-serif] font-light text-[16px] leading-[1.7] text-gray-300">{g.body}</p>
          <p className={`${LABEL} text-gray-600`}>Values sampled in 2026 from the artwork and photographs</p>
        </div>
      </div>
    </div>
  );
}
