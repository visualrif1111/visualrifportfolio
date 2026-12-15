import React from 'react';

export type ProvenanceKind = 'original' | 'retrospective' | 'photograph' | 'mockup';

const LABELS: Record<ProvenanceKind, string> = {
  original: 'Original artwork',
  retrospective: 'Retrospective — compiled later',
  photograph: 'Photograph of produced work',
  mockup: 'Digital mockup',
};

const DOT: Record<ProvenanceKind, string> = {
  original: 'bg-[#50C1BA]',
  retrospective: 'bg-amber-300',
  photograph: 'bg-white',
  mockup: 'bg-gray-500',
};

/** States where a piece of work came from, so original deliverables are never confused with later additions. */
export function Provenance({ kind, children, className = '' }: { kind: ProvenanceKind; children?: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.28em] text-gray-400 ${className}`}>
      <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full ${DOT[kind]}`} />
      {children ?? LABELS[kind]}
    </p>
  );
}
