'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';
import type { Angle } from '../../data/epiphanies';

const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.3em]";
const ICON_BUTTON =
  'flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA]';
const ZOOM = 2;

/**
 * A multi-angle viewer built from the flat mock-up renders. Each angle is a
 * separate image; drag/swipe, arrow keys and the angle list move between them.
 */
export function AngleViewer({ angles }: { angles: Angle[] }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const a = angles[i];

  const go = (n: number) => { setI((n + angles.length) % angles.length); setZoom(false); };

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    else if (e.key === '+' || e.key === '=') setZoom(true);
    else if (e.key === '-' || e.key === '_') setZoom(false);
    else if (e.key.toLowerCase() === 'f') toggleFull();
  };

  const onPointerDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX, moved: false }; };
  const onPointerMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (zoom) setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
    if (!drag.current || zoom) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 60) { drag.current = { x: e.clientX, moved: true }; go(i + (dx < 0 ? 1 : -1)); }
  };
  const onPointerUp = () => { drag.current = null; };

  return (
    <div
      ref={root}
      tabIndex={0}
      role="region"
      aria-roledescription="image viewer"
      aria-label="Stage 1 mock-ups from several angles. Left and right arrow keys change angle, plus and minus zoom, F toggles full screen."
      onKeyDown={onKey}
      className={`relative w-full bg-[#050505] outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA] ${full ? 'h-screen flex flex-col' : ''}`}
    >
      <div
        className={`relative w-full overflow-hidden select-none ${full ? 'flex-1' : 'aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]'} ${zoom ? 'cursor-zoom-out' : 'cursor-grab active:cursor-grabbing'} touch-pan-y`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={() => { if (zoom) setZoom(false); }}
      >
        {angles.map((ang, n) => (
          <img
            key={ang.src}
            src={ang.src}
            alt={n === i ? ang.alt : ''}
            aria-hidden={n !== i}
            draggable={false}
            loading={n === 0 ? undefined : 'lazy'}
            className={`absolute inset-0 w-full h-full object-contain transition-[opacity,transform] duration-500 ease-out ${n === i ? 'opacity-100' : 'opacity-0'}`}
            style={n === i ? { transform: zoom ? `scale(${ZOOM})` : 'scale(1)', transformOrigin: `${origin.x}% ${origin.y}%` } : undefined}
          />
        ))}
        <p className={`${LABEL} absolute top-4 left-4 text-white/70`} aria-live="polite">
          {String(i + 1).padStart(2, '0')} / {String(angles.length).padStart(2, '0')} — {a.label}
        </p>
        <div className="absolute top-3 right-3 flex gap-2">
          <button type="button" className={ICON_BUTTON} aria-pressed={zoom} aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={e => { e.stopPropagation(); setZoom(z => !z); }}>
            {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          <button type="button" className={ICON_BUTTON} aria-label={full ? 'Exit full screen' : 'Full screen'} onClick={e => { e.stopPropagation(); toggleFull(); }}>
            {full ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
        <button type="button" className={`${ICON_BUTTON} absolute left-3 top-1/2 -translate-y-1/2`} aria-label="Previous angle" onClick={e => { e.stopPropagation(); go(i - 1); }}>
          <ChevronLeft size={20} />
        </button>
        <button type="button" className={`${ICON_BUTTON} absolute right-3 top-1/2 -translate-y-1/2`} aria-label="Next angle" onClick={e => { e.stopPropagation(); go(i + 1); }}>
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-4 border-t border-white/10" role="group" aria-label="Choose an angle">
        {angles.map((ang, n) => (
          <button
            key={ang.src}
            type="button"
            aria-pressed={n === i}
            onClick={() => go(n)}
            className={`shrink-0 flex flex-col items-start gap-2 outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA] ${n === i ? 'opacity-100' : 'opacity-45 hover:opacity-80'} transition-opacity`}
          >
            <img src={ang.src} alt="" loading="lazy" className={`w-[96px] h-[60px] md:w-[120px] md:h-[72px] object-cover border ${n === i ? 'border-white' : 'border-white/10'}`} />
            <span className={`${LABEL} text-gray-300`}>{ang.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
