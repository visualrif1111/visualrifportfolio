'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { Provenance, type ProvenanceKind } from './Provenance';
import { TYPE, EASE, DURATION } from '../../design/tokens';

export interface ConceptRoute {
  id: string;
  label: string;
  status: 'Set aside' | 'Explored' | 'Selected';
  title: string;
  image: string;
  alt: string;
  /** Sits on a light artboard rather than the dark page. */
  light?: boolean;
  record: string;
  kind: ProvenanceKind;
}

/** Side-by-side routes from a project's development, switched as an accessible tab set. */
export function ConceptRoutes({ routes, onInspect }: { routes: ConceptRoute[]; onInspect?: (index: number) => void }) {
  const [active, setActive] = useState(routes.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const route = routes[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? routes.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + routes.length) % routes.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Concept routes" className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-gray-800 border border-gray-800 rounded-[14px] overflow-hidden">
        {routes.map((r, i) => (
          <button
            key={r.id}
            ref={el => { tabs.current[i] = el; }}
            id={`route-tab-${r.id}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`route-panel-${r.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={e => onKey(e, i)}
            className={`text-left p-5 md:p-6 flex flex-col gap-2 transition-colors ${active === i ? 'bg-[#0c1514]' : 'bg-[#050808] hover:bg-[#0a0d0d]'}`}
          >
            <span className="flex items-center justify-between gap-3">
              <span className={TYPE.label}>{r.label}</span>
              <span className={`font-['Rajdhani',sans-serif] font-bold uppercase text-[10px] tracking-[0.28em] px-2.5 py-1 rounded-full border ${r.status === 'Selected' ? 'border-[#50C1BA] text-[#50C1BA]' : 'border-gray-700 text-gray-500'}`}>{r.status}</span>
            </span>
            <span className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.16em] text-white text-[14px] md:text-[15px]">{r.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={route.id}
          id={`route-panel-${route.id}`}
          role="tabpanel"
          aria-labelledby={`route-tab-${route.id}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: DURATION.fast, ease: EASE.soft }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
        >
          <button
            type="button"
            onClick={() => onInspect?.(active)}
            disabled={!onInspect}
            data-cursor="view"
            aria-label={`View ${route.alt} full screen`}
            className={`lg:col-span-8 w-full rounded-[16px] md:rounded-[24px] overflow-hidden border border-gray-800 ${route.light ? 'bg-white' : 'bg-[#0b0b0b]'}`}
          >
            <img src={route.image} alt={route.alt} loading="lazy" className="w-full h-auto max-h-[70vh] object-contain" />
          </button>
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Provenance kind={route.kind} />
            <p className={TYPE.body}>{route.record}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
