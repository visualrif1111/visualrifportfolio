'use client';

import React, { useState } from 'react';
import { COMPOSITE } from '../../data/epiphanies';

const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.3em]";

type Layer = 'artwork' | 'placement' | 'guides';

const PLACEMENT = [
  { y: 21, x: 58, zone: 'Shoulder cap', motif: 'Mother Nature — the only colour' },
  { y: 52, x: 50, zone: 'Upper arm', motif: 'Eye of Peace — the focal point' },
  { y: 80, x: 52, zone: 'Elbow to forearm', motif: 'Doves of Infinity' },
  { y: 38, x: 30, zone: 'Throughout', motif: 'Tree of Life — the connecting ground' },
];

const BANDS = [
  { from: 0, to: 33, label: 'Shoulder curvature' },
  { from: 33, to: 66, label: 'Upper arm — flattest, most visible plane' },
  { from: 66, to: 74, label: 'Elbow flex — foliage only' },
  { from: 74, to: 100, label: 'Forearm — seen in motion' },
];

/**
 * The flat Stage 1 artwork read as a sleeve. The placement and guide layers are
 * a 2026 analysis of the composition, not part of the original development.
 */
export function SleeveComposition() {
  const [layers, setLayers] = useState<Record<Layer, boolean>>({ artwork: true, placement: true, guides: false });
  const toggle = (l: Layer) => setLayers(s => ({ ...s, [l]: !s[l] }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      <div className="lg:col-span-6 xl:col-span-5">
        <div className="relative w-full max-w-[520px] mx-auto bg-black border border-white/10" style={{ aspectRatio: '2560 / 3373' }}>
          <img
            src={COMPOSITE}
            alt="The flat Stage 1 sleeve artwork: Mother Nature at the top, the Eye of Peace at the centre, the Doves of Infinity below, all within the Tree of Life"
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${layers.artwork ? 'opacity-100' : 'opacity-15'}`}
          />
          {layers.guides && (
            <svg viewBox="0 0 100 132" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
              {BANDS.map(b => (
                <g key={b.label}>
                  <line x1="0" x2="100" y1={(b.to / 100) * 132} y2={(b.to / 100) * 132} stroke="#50C1BA" strokeOpacity="0.55" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
                </g>
              ))}
              <rect x="0" y={0.66 * 132} width="100" height={0.08 * 132} fill="#50C1BA" fillOpacity="0.08" />
              <line x1="50" x2="50" y1="0" y2="132" stroke="#EEF0EC" strokeOpacity="0.35" strokeDasharray="0.6 1.4" vectorEffect="non-scaling-stroke" />
              <path d="M58 28 C 40 45, 52 60, 50 69 S 60 95, 52 106" fill="none" stroke="#EEF0EC" strokeOpacity="0.8" vectorEffect="non-scaling-stroke" />
              <rect x="0" y="0" width="22" height="132" fill="#5E2791" fillOpacity="0.12" />
              <rect x="78" y="0" width="22" height="132" fill="#5E2791" fillOpacity="0.12" />
            </svg>
          )}
          {layers.guides && BANDS.map(b => (
            <span key={b.label} className="absolute left-2 font-['Rajdhani',sans-serif] font-semibold uppercase text-[9px] md:text-[10px] tracking-[0.24em] text-[#50C1BA]" style={{ top: `calc(${b.from}% + 6px)` }}>{b.label}</span>
          ))}
          {layers.placement && PLACEMENT.map((p, i) => (
            <div key={p.zone} className="absolute -translate-y-1/2 flex items-center gap-2" style={{ top: `${p.y}%`, left: `${p.x}%` }}>
              <span className="w-2.5 h-2.5 rounded-full bg-[#EEF0EC] shadow-[0_0_0_4px_rgba(0,0,0,0.6)]" />
              <span className="hidden sm:block bg-black/80 border border-white/15 px-2.5 py-1.5">
                <span className={`${LABEL} block text-white`}>{String(i + 1).padStart(2, '0')} {p.zone}</span>
                <span className="font-['Lato',sans-serif] font-light text-[12px] text-gray-300">{p.motif}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2 mt-6" role="group" aria-label="Composition layers">
          {(['artwork', 'placement', 'guides'] as Layer[]).map(l => (
            <button
              key={l}
              type="button"
              aria-pressed={layers[l]}
              onClick={() => toggle(l)}
              className={`${LABEL} px-4 py-2.5 border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA] ${layers[l] ? 'border-white text-black bg-[#EEF0EC]' : 'border-white/25 text-gray-400 hover:text-white hover:border-white/60'}`}
            >
              {l === 'artwork' ? 'Artwork' : l === 'placement' ? 'Symbolic placement' : 'Composition guides'}
            </button>
          ))}
        </div>
        <p className={`${LABEL} text-gray-600 text-center mt-4`}>Placement and guides: 2026 analysis</p>
        <ol className="sm:hidden mt-6 space-y-2">
          {PLACEMENT.map((p, i) => (
            <li key={p.zone} className="font-['Lato',sans-serif] font-light text-[14px] text-gray-300">
              <span className={`${LABEL} text-white mr-2`}>{String(i + 1).padStart(2, '0')} {p.zone}</span>{p.motif}
            </li>
          ))}
        </ol>
      </div>

      <dl className="lg:col-span-6 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        {[
          ['Shoulder curvature', 'The shoulder cap is a dome: anything drawn there is seen from above, the side and behind. Mother Nature’s circular frame suits a curved surface better than a straight edge would.'],
          ['Upper-arm composition', 'The upper arm is the flattest and most visible plane, so it carries the focal motif. The eye sits where it can be read straight on.'],
          ['Elbow movement', 'The elbow folds and stretches. The composition keeps foliage, not faces or geometry, across the crease, so movement distorts nothing the eye needs to read.'],
          ['Forearm placement', 'The forearm is seen in motion and at a glance. The doves are a silhouette that reads at a distance, angled to follow the arm.'],
          ['Visual continuity', 'The tree runs behind every motif, so the sleeve reads as one image from any angle rather than separate pictures.'],
          ['Negative space', 'The dark field fades into the skin at the edges instead of ending in a hard border, letting the sleeve wrap rather than sit on top.'],
          ['Motif hierarchy', 'Colour → eye → doves → tree: the spectrum face and the iris pull attention first; the monochrome motifs follow.'],
          ['Visibility', 'The motifs stack along the length of the arm, so each one reads whole when the arm hangs naturally, while the tree fills the turns between them.'],
        ].map(([t, d]) => (
          <div key={t} className="border-t border-white/10 pt-5">
            <dt className={`${LABEL} text-white`}>{t}</dt>
            <dd className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.65] text-gray-400 mt-3">{d}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
