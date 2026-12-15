'use client';

import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { EASE } from '../../design/tokens';

const LOOP = 'M200 100 C 240 38, 344 38, 344 100 C 344 162, 240 162, 200 100 C 160 38, 56 38, 56 100 C 56 162, 160 162, 200 100 Z';
const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.32em]";

/**
 * Two points travel one infinity loop, half a cycle apart: they never meet and
 * never separate. Static (both at rest on the loop) for reduced motion.
 */
export function DovesInfinity() {
  const reduce = useReducedMotion();
  return (
    <figure className="w-full">
      <svg viewBox="0 0 400 200" className="w-full h-auto" role="img" aria-label="Diagram: two points travelling the same infinity loop, half a cycle apart">
        <path d={LOOP} fill="none" stroke="rgba(238,240,236,0.12)" strokeWidth="1" />
        <motion.path
          d={LOOP}
          fill="none"
          stroke="#EEF0EC"
          strokeWidth="1"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 3.2, ease: EASE.inOut }}
        />
        <line x1="200" y1="78" x2="200" y2="122" stroke="rgba(238,240,236,0.25)" strokeDasharray="2 4" />
        {reduce ? (
          <>
            <circle cx="344" cy="100" r="4" fill="#EEF0EC" />
            <circle cx="56" cy="100" r="4" fill="none" stroke="#EEF0EC" />
          </>
        ) : (
          <>
            <circle r="4" fill="#EEF0EC">
              <animateMotion dur="9s" repeatCount="indefinite" path={LOOP} />
            </circle>
            <circle r="4" fill="#050505" stroke="#EEF0EC">
              <animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" path={LOOP} />
            </circle>
          </>
        )}
      </svg>
      <figcaption className="grid grid-cols-3 mt-4 text-center">
        <span className={`${LABEL} text-gray-500`}>One soul</span>
        <span className={`${LABEL} text-gray-400`}>The crossing — the tree</span>
        <span className={`${LABEL} text-gray-500`}>The other</span>
      </figcaption>
    </figure>
  );
}
