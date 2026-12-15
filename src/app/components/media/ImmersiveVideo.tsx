'use client';

import React from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../motion/useReducedMotion';

interface Source {
  src: string;
  /** e.g. '(max-width: 767px)' — the first matching source wins. */
  media?: string;
}

interface ImmersiveVideoProps {
  sources: Source[];
  poster: string;
  label: string;
  className?: string;
  videoClassName?: string;
  /** Where the pause/play control sits inside the frame. */
  controlClassName?: string;
}

/**
 * Muted, silent loop that plays only while on screen. Reduced motion: never
 * autoplays; the visitor starts it with the control.
 */
export function ImmersiveVideo({ sources, poster, label, className = '', videoClassName = '', controlClassName = 'bottom-4 right-4 md:bottom-6 md:right-6' }: ImmersiveVideoProps) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visible && !paused && !reduce) el.play().catch(() => {});
    else el.pause();
  }, [visible, paused, reduce]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      setPaused(false);
      el.play().catch(() => {});
    } else {
      setPaused(true);
      el.pause();
    }
  };

  return (
    <div className={`relative ${className}`}>
      <video
        ref={ref}
        className={videoClassName}
        poster={poster}
        muted
        loop
        playsInline
        preload={reduce ? 'none' : 'metadata'}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} media={s.media} type="video/mp4" />
        ))}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}
        className={`absolute z-20 w-11 h-11 flex items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm border border-white/15 hover:bg-[#50C1BA] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#50C1BA] transition-colors ${controlClassName}`}
      >
        {playing ? <Pause className="w-4 h-4" aria-hidden /> : <Play className="w-4 h-4 translate-x-[1px]" aria-hidden />}
      </button>
    </div>
  );
}
