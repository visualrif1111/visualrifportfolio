'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { Provenance } from '../brand/Provenance';

interface Frame {
  src: string;
  alt: string;
  kind: 'photograph' | 'mockup';
  label: string;
}

/**
 * Scroll-linked crossfade from the photographed tattoo to the Stage 2 visualisation
 * visualisation. The page scrolls normally; only the opacity follows it.
 * Reduced motion shows the two frames side by side.
 */
export function StageTransition({ from, to }: { from: Frame; to: Frame }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const toOpacity = useTransform(scrollYProgress, [0.3, 0.7], [0, 1]);
  const fromLabel = useTransform(scrollYProgress, [0.3, 0.5], [1, 0]);
  const toLabel = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);

  if (reduce) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-12">
        {[from, to].map(f => (
          <figure key={f.src} className="flex flex-col gap-3">
            <img src={f.src} alt={f.alt} loading="lazy" className="w-full h-auto" />
            <Provenance kind={f.kind}>{f.label}</Provenance>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <img src={from.src} alt={from.alt} className="absolute inset-0 w-full h-full object-cover" />
        <motion.img src={to.src} alt={to.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: toOpacity }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)] pointer-events-none" />
        <div className="absolute bottom-8 left-6 md:left-12">
          <motion.div style={{ opacity: fromLabel }} className="absolute bottom-0 left-0 whitespace-nowrap">
            <Provenance kind={from.kind}>{from.label}</Provenance>
          </motion.div>
          <motion.div style={{ opacity: toLabel }} className="whitespace-nowrap">
            <Provenance kind={to.kind}>{to.label}</Provenance>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
