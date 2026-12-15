'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import '../styles/fonts.css';
import { GalleryLightbox, type GalleryImage } from './components/GalleryLightbox';
import { NextProject } from './components/NextProject';
import { FadeIn } from './components/motion/FadeIn';
import { useReducedMotion } from './components/motion/useReducedMotion';
import { EASE } from './design/tokens';
import { CaseStudyShell, Section, SectionHeader, MetaBar } from './components/case-study';
import { Provenance } from './components/brand/Provenance';
import { SymbolMap } from './components/epiphanies/SymbolMap';
import { EyeLoupe } from './components/epiphanies/EyeLoupe';
import { DovesInfinity } from './components/epiphanies/DovesInfinity';
import { SleeveComposition } from './components/epiphanies/SleeveComposition';
import { AngleViewer } from './components/epiphanies/AngleViewer';
import { StageTransition } from './components/epiphanies/StageTransition';
import { ImmersiveVideo } from './components/media/ImmersiveVideo';
import { ColourPhilosophy } from './components/epiphanies/ColourPhilosophy';
import { ANGLES, COMPOSITE, SYMBOLS } from './data/epiphanies';

import imgStrip from '../imports/the-epiphanies/original/concept-strip.webp';
import imgTree from '../imports/the-epiphanies/original/tree-of-life.webp';
import imgMother from '../imports/the-epiphanies/original/mother-nature.webp';
import imgEye from '../imports/the-epiphanies/original/eye-of-peace.webp';
import imgDoves from '../imports/the-epiphanies/original/doves-of-infinity.webp';
import imgDetailIris from '../imports/the-epiphanies/details/iris.webp';
import imgDetailEye from '../imports/the-epiphanies/details/eye.webp';
import imgDetailMother from '../imports/the-epiphanies/details/mother.webp';
import imgDetailBotanical from '../imports/the-epiphanies/details/botanical.webp';
import imgDetailCanopy from '../imports/the-epiphanies/details/canopy.webp';
import imgDetailRoots from '../imports/the-epiphanies/details/roots.webp';
import imgDetailDoves from '../imports/the-epiphanies/details/doves.webp';
import imgBody from '../imports/the-epiphanies/diagrams/body-placement.webp';
import imgShoulderDark from '../imports/the-epiphanies/stage-1/sleeve-shoulder-dark.webp';
import imgViolet from '../imports/the-epiphanies/stage-1/sleeve-violet.webp';
import imgPhotoSeated from '../imports/the-epiphanies/photographs/current-tattoo-seated.webp';
import imgPhotoSide from '../imports/the-epiphanies/photographs/current-tattoo-side.webp';
import imgDovesStage2 from '../imports/the-epiphanies/stage-2/doves-of-infinity-stage-2.webp';
import imgTreeDoves from '../imports/the-epiphanies/stage-2/tree-and-doves.webp';
import imgVisForearm from '../imports/the-epiphanies/stage-2/visualisation-forearm.webp';
import imgVisSeated from '../imports/the-epiphanies/stage-2/visualisation-seated.webp';
import imgVisProfile from '../imports/the-epiphanies/stage-2/visualisation-profile.webp';

const LABEL = "font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.32em]";
const BODY = "font-['Lato',sans-serif] font-light text-[16px] md:text-[17px] leading-[1.75] tracking-[0.02em] text-gray-300";
const CHAPTER_TITLE = "font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[34px] md:text-[56px] lg:text-[72px] leading-[0.95] tracking-[0.08em] text-[#EEF0EC]";
const SUBTITLE = "font-['Lato',sans-serif] font-light italic text-[18px] md:text-[22px] text-gray-400 mt-4";

const GALLERY: GalleryImage[] = [
  ...SYMBOLS.map(s => ({ src: s.image, alt: s.alt })),
  { src: imgStrip, alt: 'Concept panels from the 2025 document: the composition repeated and mirrored across five vertical panels' },
  { src: imgDetailIris, alt: 'Detail: the iris and peace symbol, engraved in violet and green' },
  { src: imgDetailBotanical, alt: 'Detail: engraved botanical forms around Mother Nature' },
  { src: imgDetailCanopy, alt: 'Detail: the canopy of the tree between Mother Nature and the eye' },
  { src: imgDetailRoots, alt: 'Detail: the trunk below the doves' },
  { src: imgDetailDoves, alt: 'Detail: the doves bound around the trunk of the tree' },
  { src: imgDetailMother, alt: 'Detail: Mother Nature within the sleeve artwork, with selective spectrum colour' },
  { src: imgBody, alt: 'Annotated diagram: the sleeve placed on the left arm of a front-facing figure' },
  { src: imgViolet, alt: 'Digital mock-up: Mother Nature at the shoulder, outer arm' },
  { src: imgPhotoSeated, alt: 'Photograph: the current tattoo on the upper arm, seated in profile' },
  { src: imgPhotoSide, alt: 'Photograph: the current tattoo on the shoulder, low light' },
  { src: imgDovesStage2, alt: 'Stage 2 artwork: the Doves of Infinity redrawn, bound by an infinity ribbon' },
  { src: imgTreeDoves, alt: 'Stage 2 artwork: the doves flying out of a flowering branch of the family tree' },
  { src: imgVisForearm, alt: 'Digital visualisation (Stage 2, before tattooing): the forearm with doves and branches, warm light' },
  { src: imgVisSeated, alt: 'Digital visualisation (Stage 2, before tattooing): the extended sleeve, seated' },
  { src: imgVisProfile, alt: 'Digital visualisation (Stage 2, before tattooing): the extended sleeve in profile' },
  { src: COMPOSITE, alt: 'The flat Stage 1 sleeve artwork' },
];
const at = (src: string) => GALLERY.findIndex(g => g.src === src);

function FinalResult() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const credit = 'text-gray-200 underline decoration-white/30 underline-offset-4 hover:text-white';
  return (
    <div ref={ref} className="relative overflow-hidden bg-black border-t border-gray-800">
      <img src="/epiphanies/stage-2-session-poster.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-35" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 px-6 md:px-12 max-w-[1920px] mx-auto min-h-[100svh] py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <FadeIn className="lg:col-span-5 order-2 lg:order-1">
          <p className={`${LABEL} text-[#EEF0EC]/70`}>Stage 2 — on skin</p>
          <h3 className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[#EEF0EC] text-[40px] sm:text-[56px] md:text-[72px] leading-[0.95] tracking-[0.02em] mt-5">The final result</h3>
          <p className={`${BODY} mt-6 max-w-xl`}>The session and the finished tattoo: the branch and the two doves carried down onto the forearm, joining the Stage 1 sleeve.</p>
          <p className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.6] text-gray-400 mt-6">
            Tattooed by <a href="https://www.instagram.com/artofmike/" target="_blank" rel="noopener noreferrer" className={credit}>@artofmike</a> at <a href="https://www.instagram.com/inner_darkness_tattoos/" target="_blank" rel="noopener noreferrer" className={credit}>@inner_darkness_tattoos</a>.
          </p>
          <p className={`${LABEL} text-gray-500 mt-8`}>Video · shown without sound</p>
        </FadeIn>
        <motion.div style={reduce ? undefined : { scale, y: lift }} className="lg:col-span-7 order-1 lg:order-2 flex justify-center will-change-transform">
          <ImmersiveVideo
            sources={[{ src: '/epiphanies/stage-2-session.mp4' }]}
            poster="/epiphanies/stage-2-session-poster.webp"
            label="The Stage 2 tattoo session and the finished doves on the forearm"
            className="w-full max-w-[400px] lg:max-w-none lg:w-auto lg:h-[82svh] aspect-[9/16] overflow-hidden border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            videoClassName="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </div>
  );
}

function Chapter({ n, title, subtitle, children }: { n: string; title: React.ReactNode; subtitle?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-col gap-2 mb-12 md:mb-20">
      <FadeIn><p className={`${LABEL} text-gray-500`}>Chapter {n}</p></FadeIn>
      <FadeIn delay={0.08}><h2 className={CHAPTER_TITLE}>{title}</h2></FadeIn>
      {subtitle && <FadeIn delay={0.16}><p className={SUBTITLE}>{subtitle}</p></FadeIn>}
      {children}
    </header>
  );
}

function Plate({ src, alt, onOpen, caption, kind, className = '', imgClassName = 'w-full h-auto', frame = 'bg-black' }: {
  src: string; alt: string; onOpen: () => void; caption?: string; kind?: 'original' | 'retrospective' | 'photograph' | 'mockup'; className?: string; imgClassName?: string; frame?: string;
}) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <button type="button" onClick={onOpen} aria-label={`View full screen: ${alt}`} data-cursor="view" className={`block w-full overflow-hidden ${frame} outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA]`}>
        <img src={src} alt={alt} loading="lazy" className={`${imgClassName} transition-transform duration-[1.2s] ease-out hover:scale-[1.02]`} />
      </button>
      {(caption || kind) && (
        <figcaption className="flex flex-col gap-1.5">
          {caption && <span className={`${LABEL} text-gray-500`}>{caption}</span>}
          {kind && <Provenance kind={kind} />}
        </figcaption>
      )}
    </figure>
  );
}

function BranchDrawing() {
  const reduce = useReducedMotion();
  const paths = [
    'M100 300 L100 150',
    'M100 210 C 80 180, 50 170, 28 128',
    'M100 190 C 122 160, 150 150, 172 108',
    'M100 160 C 92 120, 70 90, 62 40',
    'M100 150 C 112 110, 130 80, 140 30',
    'M100 300 C 80 310, 60 318, 36 316',
    'M100 300 C 122 312, 148 316, 168 312',
  ];
  return (
    <svg viewBox="0 0 200 330" className="w-full h-auto" role="img" aria-label="Line drawing: a trunk dividing into branches above and roots below">
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#EEF0EC"
          strokeWidth={i === 0 ? 1.6 : 1}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1.8, delay: i * 0.18, ease: EASE.out }}
        />
      ))}
    </svg>
  );
}

function ColourReveal({ src, alt, onOpen }: { src: string; alt: string; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const [colour, setColour] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <button type="button" onClick={onOpen} aria-label={`View full screen: ${alt}`} data-cursor="view" className="relative block w-full overflow-hidden bg-black outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA]">
        {reduce ? (
          <img src={src} alt={alt} loading="lazy" className="w-full h-auto" style={{ filter: colour ? 'none' : 'grayscale(1)' }} />
        ) : (
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-auto"
            initial={{ filter: 'grayscale(1)' }}
            whileInView={{ filter: colour ? 'grayscale(0)' : 'grayscale(1)' }}
            viewport={{ once: false, margin: '-25%' }}
            transition={{ duration: 2.4, ease: EASE.soft }}
          />
        )}
      </button>
      <div className="flex items-center justify-between gap-4">
        <Provenance kind="original">Detail of the 2025 sleeve artwork</Provenance>
        <button
          type="button"
          aria-pressed={colour}
          onClick={() => setColour(c => !c)}
          className={`${LABEL} px-3 py-2 border border-white/25 text-gray-300 hover:text-white hover:border-white/60 outline-none focus-visible:ring-2 focus-visible:ring-[#50C1BA]`}
        >
          {colour ? 'Show monochrome' : 'Show colour'}
        </button>
      </div>
    </div>
  );
}

function StudyWall({ onOpen }: { onOpen: (src: string) => void }) {
  const [value, setValue] = useState(false);
  const studies = [
    { src: imgDetailIris, title: 'Iris & pupil', note: 'Engraved rings converge on the peace symbol', span: 'md:col-span-5' },
    { src: imgDetailBotanical, title: 'Botanical form', note: 'Leaves, shells and architecture around the face', span: 'md:col-span-3 md:mt-24' },
    { src: imgDetailCanopy, title: 'Canopy tone', note: 'Stippled foliage carries the mid-tones', span: 'md:col-span-4 md:mt-10' },
    { src: imgDetailDoves, title: 'Feather structure', note: 'Wing planes and the ribbon around the trunk', span: 'md:col-span-6' },
    { src: imgDetailRoots, title: 'Trunk & bark', note: 'The connecting line through the whole sleeve', span: 'md:col-span-3 md:mt-16' },
    { src: imgDetailEye, title: 'Eye anatomy', note: 'Lid, lashes and tear line drawn as engraving', span: 'md:col-span-3 md:mt-32' },
  ];
  return (
    <div className="bg-[#E9E5DC] text-[#141414] px-5 py-10 md:px-12 md:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <p className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[11px] tracking-[0.32em] text-[#141414]/70">Study wall — details of the 2025 artwork</p>
        <div className="flex gap-1" role="group" aria-label="Reading">
          {[false, true].map(v => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={value === v}
              onClick={() => setValue(v)}
              className={`font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] tracking-[0.3em] px-3 py-2 border outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${value === v ? 'bg-[#141414] text-[#E9E5DC] border-[#141414]' : 'border-[#141414]/30 text-[#141414]/70 hover:border-[#141414]'}`}
            >
              {v ? 'Value study' : 'As drawn'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-12 gap-5 md:gap-8 items-start">
        {studies.map((s, i) => (
          <figure key={s.src} className={`${s.span} flex flex-col gap-3`}>
            <button type="button" onClick={() => onOpen(s.src)} aria-label={`View full screen: ${s.title}`} data-cursor="view" className="block bg-white p-2 md:p-3 shadow-[0_12px_30px_rgba(0,0,0,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-[#141414]">
              <img
                src={s.src}
                alt={`Detail of the original artwork: ${s.title.toLowerCase()}`}
                loading="lazy"
                className="w-full h-auto transition-[filter] duration-700"
                style={{ filter: value ? 'grayscale(1) contrast(1.35) brightness(1.05)' : 'none' }}
              />
            </button>
            <figcaption className="flex flex-col gap-1">
              <span className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] tracking-[0.3em] text-[#141414]">Fig. {String(i + 1).padStart(2, '0')} — {s.title}</span>
              <span className="font-['Lato',sans-serif] text-[12px] md:text-[13px] text-[#141414]/65">{s.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function EpiphaniesHero() {
  const reduce = useReducedMotion();
  const title = 'THE EPIPHANIES';
  return (
    <section data-transition-hero className="relative w-full h-[100svh] min-h-[560px] overflow-hidden bg-[#050505]">
      <motion.img
        src={COMPOSITE}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover md:object-contain md:object-right lg:object-center"
        initial={reduce ? false : { opacity: 0, scale: 1.08 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 3.2, ease: EASE.out }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(5,5,5,0.85)_80%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050505] to-transparent" />
      <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-12 pb-24 md:pb-28">
        <motion.p
          className={`${LABEL} text-gray-400 mb-6`}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          01 / Personal creative project
        </motion.p>
        <h1 aria-label={title} className="font-['Barlow_Semi_Condensed',sans-serif] font-medium text-[#EEF0EC] text-[34px] sm:text-[52px] md:text-[80px] lg:text-[104px] leading-none tracking-[0.22em] md:tracking-[0.28em]">
          {title.split('').map((c, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.07, ease: EASE.soft }}
            >
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="font-['Lato',sans-serif] font-light text-[18px] md:text-[26px] text-gray-200 mt-6 max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8, ease: EASE.out }}
        >
          A living canvas. A lifetime of realisations.
        </motion.p>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" aria-hidden="true">
        <span className={`${LABEL} text-gray-500 text-[9px]`}>Scroll</span>
        <span className="relative block w-px h-10 bg-white/15 overflow-hidden">
          {!reduce && (
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-white/70"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: EASE.inOut }}
            />
          )}
        </span>
      </div>
    </section>
  );
}

export default function TheEpiphanies() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const openSrc = (src: string) => { setIndex(Math.max(0, at(src))); setOpen(true); };

  return (
    <CaseStudyShell>
      <EpiphaniesHero />

      <MetaBar
        items={[
          { label: 'YEAR', value: <span className="leading-snug">2025 —<br />ONGOING</span> },
          { label: 'TYPE', value: <span className="leading-snug">PERSONAL<br />PROJECT</span> },
          { label: 'ROLE', value: <span className="leading-snug">CONCEPT &amp;<br />ART DIRECTION</span> },
          { label: 'DISCIPLINE', value: <span className="leading-snug">ILLUSTRATION ·<br />3D VISUALISATION</span> },
        ]}
      />

      {/* ── 02 · The personal brief ── */}
      <Section width="wide" pad="loose">
        <Chapter n="02" title="The personal brief" subtitle="An exploration of life, peace, love and the connections that transcend time." />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <FadeIn>
              <p className="font-['Barlow_Semi_Condensed',sans-serif] font-medium text-[26px] md:text-[38px] leading-[1.2] tracking-[0.01em] text-[#EEF0EC]">
                The Epiphanies began as a deeply personal creative project: an attempt to translate the most meaningful realisations of my life into a permanent visual language.
              </p>
            </FadeIn>
            <FadeIn className={`${BODY} space-y-5 max-w-2xl`}>
              <p>At 28, I felt ready to create my first tattoo. Rather than choosing an image purely for its appearance, I wanted to develop a composition that would continue to carry meaning throughout my life.</p>
              <p>The artwork brings together four interconnected symbols representing life, reflection, peace and enduring human connection.</p>
              <p>Each illustration contributes to a larger narrative, designed to evolve across the body over time.</p>
              <p className="text-[#EEF0EC]">The project is not simply about decorating the skin. It is about creating a living canvas that carries memory, intention and meaning.</p>
            </FadeIn>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Plate src={imgStrip} alt="Concept panels from the 2025 document: the composition repeated and mirrored across five vertical panels" onOpen={() => openSrc(imgStrip)} caption="From the 2025 concept document" kind="original" />
            <FadeIn>
              <blockquote className="border-l border-white/30 pl-5">
                <p className="font-['Lato',sans-serif] font-light italic text-[15px] leading-[1.7] text-gray-300">
                  &ldquo;This tattoo is a reminder of every epiphany I&rsquo;ve had — every breakthrough, every shift in perspective, every time I picked myself up and kept going.&rdquo;
                </p>
                <footer className={`${LABEL} text-gray-500 mt-3`}>Opening note, 2025 concept document</footer>
              </blockquote>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* ── 03 · Visual philosophy ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="03" title="The visual philosophy" subtitle="Life, reflection, harmony, eternity — four themes on one tree." />
        <SymbolMap onInspect={i => openSrc(SYMBOLS[i].image)} />
      </Section>

      {/* ── 04 · Retrospective concept studies ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="04" title="Retrospective concept studies">
          <FadeIn className={`${BODY} max-w-3xl mt-6 space-y-4`}>
            <p>These studies revisit the original artwork at close range: magnified details, read for form, tonal balance and the way each symbol meets the next. Switch to the value study to see the composition as light and dark alone.</p>
            <p className="text-gray-400">The original concept and symbolic direction were developed by Rif, with AI-assisted image generation and digital visualisation supporting the artwork&rsquo;s development.</p>
          </FadeIn>
        </Chapter>
        <StudyWall onOpen={openSrc} />
      </Section>

      {/* ── 05 · Tree of Life ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="05" title="The Tree of Life" subtitle="The foundation of everything." />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          <Plate src={imgTree} alt={SYMBOLS[0].alt} onOpen={() => openSrc(imgTree)} caption="The tree, 2025" kind="original" className="md:col-span-3" />
          <div className="md:col-span-5 flex flex-col gap-8">
            <FadeIn className={`${BODY} space-y-5`}>
              <p>The tree represents life itself. Its branches connect the individual illustrations, creating a continuous visual narrative rather than a series of disconnected images.</p>
              <p>Its organic structure provides a compositional framework through which the other symbols can interact.</p>
              <p>In the second stage of development, this symbolism expands towards the family tree, ancestry and the relationships that connect generations.</p>
            </FadeIn>
            <div className="max-w-[260px] mx-auto w-full">
              <BranchDrawing />
              <p className={`${LABEL} text-gray-600 text-center mt-3`}>Branching structure — 2026 diagram</p>
            </div>
          </div>
          <div className="md:col-span-4 flex flex-col gap-8">
            <Plate src={imgDetailCanopy} alt="Detail: the canopy of the tree between Mother Nature and the eye" onOpen={() => openSrc(imgDetailCanopy)} caption="Branch & canopy detail" />
            <Plate src={imgDetailRoots} alt="Detail: the trunk below the doves" onOpen={() => openSrc(imgDetailRoots)} caption="Trunk detail" />
            <Plate src={COMPOSITE} alt="The flat Stage 1 sleeve artwork" onOpen={() => openSrc(COMPOSITE)} caption="Sleeve integration — the tree behind every motif" kind="original" imgClassName="w-full h-[320px] object-cover object-[50%_75%]" />
          </div>
        </div>
      </Section>

      {/* ── 06 · Mother Nature ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="06" title="Mother Nature" subtitle="A moment of reflection." />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <ColourReveal src={imgDetailMother} alt="Detail: Mother Nature within the sleeve artwork, with selective spectrum colour" onOpen={() => openSrc(imgDetailMother)} />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-10">
            <FadeIn className={`${BODY} space-y-5`}>
              <p>Mother Nature introduces an inward-facing element to the composition. In the concept document it sits under a single heading: <em>facing towards myself</em>.</p>
              <p>The relationship between the human figure and organic forms creates a visual connection between personal reflection and the natural world.</p>
              <p>Selective colour around the face distinguishes this motif from the surrounding monochromatic artwork. The colour scheme is specified in the document as &ldquo;only around the face of mother nature&rdquo;.</p>
            </FadeIn>
            <div className="grid grid-cols-2 gap-5">
              <Plate src={imgMother} alt={SYMBOLS[1].alt} onOpen={() => openSrc(imgMother)} caption="The motif, 2025" kind="original" />
              <Plate src={imgDetailBotanical} alt="Detail: engraved botanical forms around Mother Nature" onOpen={() => openSrc(imgDetailBotanical)} caption="Botanical detail" />
            </div>
            <Plate src={imgViolet} alt="Digital mock-up: Mother Nature at the shoulder, outer arm" onOpen={() => openSrc(imgViolet)} caption="Placement — the shoulder cap" kind="mockup" />
          </div>
        </div>
      </Section>

      {/* ── 07 · Eye of Peace ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="07" title="The Eye of Peace" subtitle="A vision of harmony." />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <EyeLoupe src={imgDetailEye} alt="The Eye of Peace in the sleeve artwork, at full resolution" width={1960} height={1400} />
            <Provenance kind="original">Detail of the 2025 sleeve artwork</Provenance>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-10">
            <FadeIn className={`${BODY} space-y-5`}>
              <p>The Eye of Peace represents my personal desire for peace and harmony.</p>
              <p>After experiencing struggle, I wanted the artwork to communicate a simple intention: to seek peace within my own life and convey that intention to the people around me.</p>
              <p className="text-[#EEF0EC]">The eye becomes both a visual focal point and a symbol of the way I wish to experience the world.</p>
            </FadeIn>
            <div className="grid grid-cols-2 gap-5">
              <Plate src={imgEye} alt={SYMBOLS[2].alt} onOpen={() => openSrc(imgEye)} caption="The motif, 2025" kind="original" />
              <Plate src={imgDetailIris} alt="Detail: the iris and peace symbol, engraved in violet and green" onOpen={() => openSrc(imgDetailIris)} caption="Iris & peace symbol" />
            </div>
            <div>
              <p className={`${LABEL} text-gray-500 mb-3`}>Colour on the iris, pupil and sclera — as specified, 2025</p>
              <ul className="flex gap-2">
                {SYMBOLS[2].palette.map(c => (
                  <li key={c.hex} className="flex-1 flex flex-col gap-2">
                    <span className="block h-14 border border-white/20" style={{ backgroundColor: c.hex }} />
                    <span className="font-mono text-[11px] text-gray-500">{c.name} {c.hex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── 08 · Doves of Infinity ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="08" title="The Doves of Infinity" subtitle="A connection beyond time." />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Plate src={imgDoves} alt={SYMBOLS[3].alt} onOpen={() => openSrc(imgDoves)} caption="Original paired doves, 2025" kind="original" frame="bg-white" className="lg:col-span-5" />
          <div className="lg:col-span-7 flex flex-col gap-10">
            <FadeIn className={`${BODY} space-y-5`}>
              <p>The Doves of Infinity represent the never-ending cycle of soulmates.</p>
              <p>Inspired by my grandparents, the two birds express an enduring connection that extends beyond a single lifetime.</p>
              <p>When intertwined with the tree, the composition becomes a tribute to the family tree, honouring ancestry and the relationships that continue to shape future generations.</p>
            </FadeIn>
            <DovesInfinity />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-16 md:mt-24">
          <Plate src={imgDetailDoves} alt="Detail: the doves bound around the trunk of the tree" onOpen={() => openSrc(imgDetailDoves)} caption="Tree & dove integration — Stage 1" kind="original" />
          <Plate src={imgDovesStage2} alt="Stage 2 artwork: the Doves of Infinity redrawn, bound by an infinity ribbon" onOpen={() => openSrc(imgDovesStage2)} caption="Wing & feather structure — Stage 2 artwork" kind="original" frame="bg-white" />
        </div>
      </Section>

      {/* ── 09 · Colour philosophy ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="09" title="The colour philosophy">
          <FadeIn className={`${BODY} max-w-3xl mt-6`}>
            <p>Monochrome provides continuity; selective colour draws attention to specific symbolic elements. Colour represents meaning rather than decoration.</p>
          </FadeIn>
        </Chapter>
        <ColourPhilosophy
          images={{
            mono: { src: COMPOSITE, alt: 'The flat sleeve artwork in black, white and grey' },
            graphite: { src: imgDetailCanopy, alt: 'Detail: graphite-toned canopy' },
            skin: { src: imgPhotoSeated, alt: 'Photograph: the current tattoo on skin' },
            'violet-green': { src: imgDetailIris, alt: 'Detail: violet and green in the iris' },
            spectrum: { src: imgDetailMother, alt: 'Detail: spectrum colour on the face of Mother Nature' },
          }}
        />
      </Section>

      {/* ── 10 · Composition & anatomy ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="10" title="Designing for a living canvas">
          <FadeIn className={`${BODY} max-w-3xl mt-6 space-y-4`}>
            <p>A flat illustration is read once, from one direction. A sleeve is read on a curved, moving surface, from every side, and changes shape as the arm bends. The composition has to hold together on all of them.</p>
          </FadeIn>
        </Chapter>
        <SleeveComposition />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-16 md:mt-24 items-center">
          <Plate src={imgBody} alt="Annotated diagram: the sleeve placed on the left arm of a front-facing figure" onOpen={() => openSrc(imgBody)} caption="Placement diagram — left arm, 2025" kind="original" className="md:col-span-7" />
          <FadeIn className={`${BODY} md:col-span-5`}>
            <p>The 2025 document placed the sleeve on the left arm, from the shoulder cap to the wrist, and tested it on a digital figure before any ink touched skin.</p>
          </FadeIn>
        </div>
      </Section>

      {/* ── 11 · Visualisation ── */}
      <section className="border-t border-gray-800 py-20 md:py-40">
        <div className="px-6 md:px-12 max-w-[1920px] mx-auto">
          <Chapter n="11" title="Visualisation">
            <FadeIn className={`${BODY} max-w-3xl mt-6`}>
              <p>Seven digital mock-ups from the 2025 document, viewed as a walk around the figure. Drag or swipe to move between angles, zoom into the linework, or open the viewer full screen.</p>
            </FadeIn>
            <div className="mt-4"><Provenance kind="mockup">Image sequence of 2025 digital mock-ups — not a 3D model</Provenance></div>
          </Chapter>
        </div>
        <div className="max-w-[1920px] mx-auto md:px-12">
          <AngleViewer angles={ANGLES} />
        </div>
      </section>

      {/* ── 12 · From concept to skin ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="12" title="From concept to skin" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {[
            { src: COMPOSITE, alt: 'The flat Stage 1 sleeve artwork', kind: 'original' as const, title: 'Concept', note: 'The flat artwork, 2025', cls: 'w-full h-[420px] md:h-[520px] object-cover object-[50%_35%]' },
            { src: imgShoulderDark, alt: 'Digital mock-up: the sleeve from the shoulder down, low light', kind: 'mockup' as const, title: 'Digital placement', note: 'Mock-up on a 3D figure, 2025', cls: 'w-full h-[420px] md:h-[520px] object-cover object-[60%_50%]' },
            { src: imgPhotoSeated, alt: 'Photograph: the current tattoo on the upper arm, seated in profile', kind: 'photograph' as const, title: 'On skin', note: 'Photograph — Stage 1', cls: 'w-full h-[420px] md:h-[520px] object-cover object-[70%_50%]' },
          ].map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.1}>
              <Plate src={c.src} alt={c.alt} onOpen={() => openSrc(c.src)} caption={`${String(i + 1).padStart(2, '0')} — ${c.title} · ${c.note}`} kind={c.kind} imgClassName={c.cls} />
            </FadeIn>
          ))}
        </div>
        <FadeIn className={`${BODY} max-w-3xl mt-14 space-y-4`}>
          <p>The Stage 1 photographs are shown as they appear in the Stage 2 document, under the heading <em>current tattoo</em>. They are reproduced here unaltered.</p>
          <p className="text-gray-400">Concept and art direction by Rif. The concept document was written for the tattoo artist, inviting them to add to it. Tattooed by <a href="https://www.instagram.com/artofmike/" target="_blank" rel="noopener noreferrer" className="text-gray-200 underline decoration-white/30 underline-offset-4 hover:text-white">@artofmike</a> at <a href="https://www.instagram.com/inner_darkness_tattoos/" target="_blank" rel="noopener noreferrer" className="text-gray-200 underline decoration-white/30 underline-offset-4 hover:text-white">@inner_darkness_tattoos</a>.</p>
        </FadeIn>
      </Section>

      {/* ── 13 · Stage 2 ── */}
      <section className="border-t border-gray-800 pt-20 md:pt-40">
        <div className="px-6 md:px-12 max-w-[1920px] mx-auto">
          <Chapter n="13" title={<>Stage 2<br /><span className="text-gray-500">A story that continues</span></>}>
            <FadeIn className={`${BODY} max-w-3xl mt-6`}>
              <p>Stage 2 brings the doves back as new artwork and binds them to the tree. Scroll to move from the Stage 1 tattoo to the visualisation that planned the extension.</p>
            </FadeIn>
          </Chapter>
        </div>
        <StageTransition
          from={{ src: imgPhotoSeated, alt: 'Photograph: the current tattoo on the upper arm', kind: 'photograph', label: 'Photograph — the current tattoo' }}
          to={{ src: imgVisSeated, alt: 'Digital visualisation: the sleeve extended to the forearm with the Stage 2 doves', kind: 'mockup', label: 'Digital visualisation — Stage 2 plan' }}
        />
        <div className="px-6 md:px-12 max-w-[1920px] mx-auto py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Plate src={imgTreeDoves} alt="Stage 2 artwork: the doves flying out of a flowering branch of the family tree" onOpen={() => openSrc(imgTreeDoves)} caption="New artwork — the doves and the family tree" kind="original" frame="bg-white" className="lg:col-span-7" />
            <FadeIn className="lg:col-span-5">
              <blockquote className="border-l border-white/30 pl-6">
                <p className="font-['Lato',sans-serif] font-light italic text-[17px] md:text-[19px] leading-[1.7] text-gray-200">
                  &ldquo;When intertwined with the tree, the design becomes a tribute to the family tree, representing deep-rooted respect for our ancestors and the enduring connections that link generations.&rdquo;
                </p>
                <footer className={`${LABEL} text-gray-500 mt-4`}>Stage 2 document</footer>
              </blockquote>
            </FadeIn>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-16 md:mt-24">
            <Plate src={imgVisForearm} alt="Digital visualisation (Stage 2, before tattooing): the forearm with doves and branches, warm light" onOpen={() => openSrc(imgVisForearm)} caption="Forearm — visualisation" kind="mockup" />
            <Plate src={imgVisProfile} alt="Digital visualisation (Stage 2, before tattooing): the extended sleeve in profile" onOpen={() => openSrc(imgVisProfile)} caption="Full sleeve — visualisation" kind="mockup" />
          </div>
          <p className={`${LABEL} text-gray-500 mt-8`}>The visualisations were made before the session. The finished tattoo follows.</p>
        </div>
        <FinalResult />
      </section>

      {/* ── 14 · Outcome ── */}
      <Section width="wide" pad="loose" border="top">
        <Chapter n="14" title="The outcome" />
        <FadeIn className={`${BODY} max-w-3xl space-y-5`}>
          <p>The Epiphanies demonstrates how personal experiences can be translated into a coherent visual language through symbolism, illustrative art direction and digital visualisation.</p>
          <p>By connecting individual motifs within a continuous anatomical composition, the project explores how art can become a permanent expression of identity and intention.</p>
          <p className="text-[#EEF0EC]">Rather than treating the artwork as a finished, static piece, The Epiphanies remains an evolving creative project — one that can continue to develop alongside the person it represents.</p>
        </FadeIn>
      </Section>
      <section className="relative w-full h-[70vh] md:h-[90vh] overflow-hidden bg-black">
        <motion.img
          src={imgVisForearm}
          alt="Digital visualisation (Stage 2, before tattooing): the doves on the forearm in warm light"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          initial={reduce ? false : { scale: 1.08, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 2.6, ease: EASE.out }}
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <p className="font-['Barlow_Semi_Condensed',sans-serif] font-medium text-[#EEF0EC] text-[20px] sm:text-[36px] md:text-[56px] tracking-[0.3em] sm:tracking-[0.5em] pl-[0.3em] sm:pl-[0.5em] text-center">TO BE CONTINUED.</p>
        </div>
      </section>

      <NextProject />

      <GalleryLightbox images={GALLERY} startIndex={index} isOpen={open} onClose={() => setOpen(false)} />
    </CaseStudyShell>
  );
}
