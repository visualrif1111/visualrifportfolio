'use client';

import React, { useRef, useState } from 'react';

const ZOOM = 2.6;
const LENS = 220;

/**
 * A restrained magnifying lens. Pointer, touch and keyboard (arrow keys once
 * focused) all move it; the image stays readable without it.
 */
export function EyeLoupe({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const size = () => { const r = box.current!.getBoundingClientRect(); return { w: r.width, h: r.height }; };

  const fromEvent = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    setPos({ x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)), w: r.width, h: r.height });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.03;
    const p = pos ?? { x: 0.5, y: 0.5, ...size() };
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (e.key === 'Escape') { setPos(null); return; }
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    setPos({ ...p, x: Math.min(1, Math.max(0, p.x + m[0])), y: Math.min(1, Math.max(0, p.y + m[1])) });
  };

  const w = pos?.w ?? 0;
  const h = pos?.h ?? 0;

  return (
    <div
      ref={box}
      role="group"
      tabIndex={0}
      aria-label={`${alt}. Magnifier: move the pointer over the image, or use the arrow keys.`}
      onPointerMove={fromEvent}
      onPointerDown={fromEvent}
      onPointerLeave={e => { if (e.pointerType === 'mouse') setPos(null); }}
      onFocus={() => setPos(p => p ?? { x: 0.5, y: 0.5, ...size() })}
      onBlur={() => setPos(null)}
      onKeyDown={onKey}
      className="relative w-full overflow-hidden bg-black cursor-crosshair touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA] select-none"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img src={src} alt={alt} draggable={false} className="absolute inset-0 w-full h-full object-cover" />
      {pos && w > 0 && (
        <div
          aria-hidden="true"
          className="absolute rounded-full border border-white/70 shadow-[0_0_0_1px_rgba(0,0,0,0.6),0_20px_60px_rgba(0,0,0,0.7)] pointer-events-none"
          style={{
            width: LENS,
            height: LENS,
            left: pos.x * w - LENS / 2,
            top: pos.y * h - LENS / 2,
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${w * ZOOM}px ${h * ZOOM}px`,
            backgroundPosition: `${-(pos.x * w * ZOOM - LENS / 2)}px ${-(pos.y * h * ZOOM - LENS / 2)}px`,
          }}
        />
      )}
      <p className="absolute bottom-3 left-4 font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] tracking-[0.3em] text-white/60 pointer-events-none">
        {pos ? `× ${ZOOM}` : 'Hover, touch or focus to magnify'}
      </p>
    </div>
  );
}
