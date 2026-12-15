'use client';

import React, { useState } from 'react';
import '../styles/fonts.css';
import { GalleryLightbox, type GalleryImage } from './components/GalleryLightbox';
import { NextProject } from './components/NextProject';
import { FadeIn } from './components/motion/FadeIn';
import { useReducedMotion } from './components/motion/useReducedMotion';
import {
  CaseStudyShell,
  Section,
  SectionHeader,
  Hero,
  MetaBar,
  EditorialSplit,
  Figure,
  FeatureImage,
  ImageGrid,
  PullQuote,
} from './components/case-study';
import { BrandGuidelines } from './components/brand/BrandGuidelines';
import { ConceptRoutes, type ConceptRoute } from './components/brand/ConceptRoutes';
import { Provenance } from './components/brand/Provenance';
import { DIVERSION_GUIDE } from './data/brands/diversionAudio';
import imgRouteVinyl from "../imports/DiversionAudio-guidelines/development-p7.webp";
import imgRouteMaze from "../imports/DiversionAudio-guidelines/development-p8.webp";
import imgRouteFrame from "../imports/DiversionAudio-guidelines/development-p10.webp";
import imgLockups from "../imports/DiversionAudio-guidelines/development-p11.webp";
import imgColourTests from "../imports/DiversionAudio-guidelines/colour-tests.webp";
import imgMonogram from "../imports/DiversionAudio-guidelines/monogram-dvs-mask.png";

import imgIg1 from "../imports/DiversionAudio-instagram/Dfh4JkFkWoy.webp";
import imgIg2 from "../imports/DiversionAudio-instagram/Dg78-bjoql0.webp";
import imgIg3 from "../imports/DiversionAudio-instagram/DgvFZS0CMtU.webp";
import imgIg4 from "../imports/DiversionAudio-instagram/DgsdlUYiOSG.webp";
import imgIg5 from "../imports/DiversionAudio-instagram/DgqA9zxiPSj.webp";
import imgIg6 from "../imports/DiversionAudio-instagram/Dgfuy3qkYhR.webp";
import imgIg7 from "../imports/DiversionAudio-instagram/DgLC_l7kYeQ.webp";
import imgIg8 from "../imports/DiversionAudio-instagram/Df7iRE_kVMb.webp";
import imgRectangle27 from "../imports/DiversionAudio-1/82019337c3dff09841830a3fa0ba6c5e55de196b.png";
import imgRectangle57 from "../imports/DiversionAudio-1/3fe3922f60833b9ba1cf7cd8812a91efdf3d0bab.png";
import imgRectangle60 from "../imports/DiversionAudio-1/ac603d58efb239aae098a5476e35281703f15329.png";
import imgRectangle52 from "../imports/DiversionAudio-1/546fb9410db4c7084440748ba320462c76e6a1cb.webp";
import imgRectangle53 from "../imports/DiversionAudio-1/25baab767008e412ec6080c8489a5ead9a84c86a.webp";
import imgRectangle54 from "../imports/DiversionAudio-1/333e331023b62674cf332c805e83fca54fef8c45.webp";
import imgRectangle55 from "../imports/DiversionAudio-1/f369d6138af05cf72401ad4fd9befc17fb9ea79a.png";
import imgRectangle28 from "../imports/DiversionAudio-1/4d3fe7c2d7009b5057a44c289f035da551702aae.png";
import imgRectangle58 from "../imports/DiversionAudio-1/46e040575cfd8d0ce4379b32f2e256e4514bc1e2.png";
import imgRectangle61 from "../imports/DiversionAudio-1/55a6d92750fa4e9c539aef866a61b49795c3764d.png";
import imgRectangle59 from "../imports/DiversionAudio-1/43ab9786cf9454826b7e3c085d132a1b42c50b82.png";
import imgRectangle62 from "../imports/DiversionAudio-1/603813e41eb2b7ed705e78ff58a74464b9e4bd06.png";
import imgRectangle34 from "../imports/DiversionAudio-4/19c5a640c9e29697cb9cbc71687502f5fbe08a50.webp";
import imgRectangle51 from "../imports/DiversionAudio-4/5076c920b44bfc19718193c5c9d3d5986930647f.png";

import imgQ9WBmv from "../imports/DiversionAudio-4/f3a0fe9c1de391e3ad7feedb5490440e6061d97a.png";
import imgWmSe6X from "../imports/DiversionAudio-1/944359c8aa292f97b1f2221d7adf40b87651b912.png";
import imgGLl5Y0 from "../imports/DiversionAudio-1/3eadc0117061ac75abc063f96315d604054da183.png";
import imgPAw4Ua from "../imports/DiversionAudio-1/5adc206c49ab3d22a521ddb04cd50adb07be14b3.png";
import imgShxZJi from "../imports/DiversionAudio-1/a271e425cf9e7320d30a02a8e36fa07eef6321f2.png";
import img86AdbQ from "../imports/DiversionAudio-1/b5150cb0282902de5b7a1fc4aec2fe782fb79d3c.png";
import imgKSp8PB from "../imports/DiversionAudio-1/7ef12cd21a16f0c40e2a2056bdb6871bf038c43a.png";
import imgUnts7W from "../imports/DiversionAudio-1/9506925ba2efc3804af7c726056905217d4d5c61.png";
import imgQqBlvg from "../imports/DiversionAudio-1/378e6613d623e693572e5b77cad98f47eb26781c.png";
import imgI8U1V0 from "../imports/DiversionAudio-1/5841a775a819cbcfbb6664b06b1cad11845ac537.png";
import imgJrYl5T from "../imports/DiversionAudio-1/417429f5351feaf4a0ac388b5ecbea96dae9d58f.png";
import imgMRbMkF from "../imports/DiversionAudio-1/106036fff02ed33e2d9936b31ae2d7e091525cf9.png";
import imgM0WPKe from "../imports/DiversionAudio-1/cd6e622b039d502789cc9cd9535ef680f63272ca.png";
import imgU83Uhq from "../imports/DiversionAudio-1/de2ccb758e39836c42d6124927303e2cf3a2fe1f.png";
import imgVf1Flk from "../imports/DiversionAudio-1/69c62396492e293f37672818c9f18907302ffe9b.png";
import imgMp0GAu from "../imports/DiversionAudio-1/1914a30628f0e8b72870573608b2733f4d23ec63.png";

import imgRectangle67 from "../imports/DiversionAudio-4/b644000f2c0e2f62512d6ab1e5da6317c1d8989b.png";
import imgRectangle66 from "../imports/DiversionAudio-4/0fce0998bd24d76aed2a1c9c28ec19328d3fec71.png";
import imgRectangle93 from "../imports/DiversionAudio-4/67f857fea22822175792c89c05139fca2fc958d0.webp";
import imgRectangle76 from "../imports/DiversionAudio-4/af601e4409469c0bbed2c6dedc02618c64526c06.png";
import imgRectangle77 from "../imports/DiversionAudio-4/86f2cf48fb33633411a17f7dcc39d77b1b3dbe21.png";
import imgRectangle78 from "../imports/DiversionAudio-4/0b18d56a64a0c0bbce5021e1d603399db10c5aaa.png";
import imgRectangle80 from "../imports/DiversionAudio-4/2279679ffd7397c799a28fac535f100bec52299d.webp";

const INSTAGRAM_POSTS = [
  { src: imgIg1, href: 'https://www.instagram.com/p/Dfh4JkFkWoy/', alt: '“With Love From The Underground” poster with the Diversion presents badge and DVS mark' },
  { src: imgIg2, href: 'https://www.instagram.com/reel/Dg78-bjoql0/', alt: 'The illuminated Diversion sign above the crowd' },
  { src: imgIg3, href: 'https://www.instagram.com/p/DgvFZS0CMtU/', alt: 'MC Enamie headliner card with the Diversion wordmark' },
  { src: imgIg4, href: 'https://www.instagram.com/p/DgsdlUYiOSG/', alt: 'Uncle Dugs headliner card with the Diversion wordmark' },
  { src: imgIg5, href: 'https://www.instagram.com/p/DgqA9zxiPSj/', alt: 'Competition winner card with the Diversion presents badge' },
  { src: imgIg6, href: 'https://www.instagram.com/p/Dgfuy3qkYhR/', alt: 'Bluehaired Girl line-up card with the Diversion presents badge' },
  { src: imgIg7, href: 'https://www.instagram.com/p/DgLC_l7kYeQ/', alt: 'Pinks line-up card with the Diversion presents badge' },
  { src: imgIg8, href: 'https://www.instagram.com/p/Df7iRE_kVMb/', alt: 'Nizan line-up card with the Diversion presents badge' },
];
const IG_START = 25;

const DIVERSION_GALLERY: GalleryImage[] = [
  { src: imgRectangle51, alt: 'Event Context 1' },
  { src: imgRectangle76, alt: 'Event Context 2' },
  { src: imgRectangle77, alt: 'Logo Black Background' },
  { src: imgRectangle78, alt: 'Logo Yellow Background' },
  { src: imgRectangle80, alt: 'Man in Orange Shirt' },
  { src: imgRectangle27, alt: 'Inspiration Shape 1' },
  { src: imgRectangle28, alt: 'Inspiration Shape 2' },
  { src: imgColourTests, alt: 'Original 2024 colour tests — amber, yellow, white and black' },
  { src: imgRectangle57, alt: 'Experimentation Path' },
  { src: imgRectangle58, alt: 'Experimentation Cross' },
  { src: imgRectangle59, alt: 'Experimentation Complex' },
  { src: imgRectangle60, alt: 'Experimentation Final White' },
  { src: imgRectangle61, alt: 'Experimentation Final Yellow' },
  { src: imgRectangle62, alt: 'Experimentation Small Black' },
  { src: imgRectangle67, alt: 'Final Yellow Logo' },
  { src: imgRectangle66, alt: 'Final Black Logo' },
  { src: imgRectangle34, alt: 'Event Hero' },
  { src: imgRectangle52, alt: 'Event Photo 1' },
  { src: imgRectangle53, alt: 'Event Photo 2' },
  { src: imgRectangle54, alt: 'Event Photo 3' },
  { src: imgRectangle55, alt: 'Event Photo 4' },
  { src: imgRouteVinyl, alt: 'Route A — Diversion Audio with a vinyl emblem, on white and black' },
  { src: imgRouteMaze, alt: 'Route B — octagonal maze emblem with a light wordmark' },
  { src: imgRouteFrame, alt: 'Route C — the framed Diversion wordmark with the DVS monogram' },
  { src: imgLockups, alt: 'Stacked lock-ups of the wordmark with the DVS and DV monograms' },
  ...INSTAGRAM_POSTS.map(({ src, alt }) => ({ src, alt })),
];

const ROUTES: ConceptRoute[] = [
  {
    id: 'vinyl',
    label: 'Route A',
    status: 'Set aside',
    title: 'Vinyl emblem',
    image: imgRouteVinyl,
    alt: 'Route A — Diversion Audio with a vinyl emblem, on white and black',
    light: true,
    kind: 'original',
    record: 'An emblem built from a record and interlocking loops above a set “Diversion Audio” name, tested on white and black. A badge-led approach, closer to a conventional label mark.',
  },
  {
    id: 'maze',
    label: 'Route B',
    status: 'Set aside',
    title: 'Octagon maze',
    image: imgRouteMaze,
    alt: 'Route B — octagonal maze emblem with a light wordmark',
    light: true,
    kind: 'original',
    record: 'The most complex route: a maze of paths converging on a record, inside an octagon, with arrows pointing inward. It carried the “redirection” idea literally, and was tested on yellow and black.',
  },
  {
    id: 'frame',
    label: 'Route C',
    status: 'Selected',
    title: 'Framed wordmark',
    image: imgRouteFrame,
    alt: 'Route C — the framed Diversion wordmark with the DVS monogram',
    light: true,
    kind: 'original',
    record: 'The idea moved out of an emblem and into the lettering itself: a chevron breaking the frame and a hook turning back. This is the simpler, more adaptable outcome the identity was refined towards, with DVS as a compact monogram.',
  },
];


const INSPIRATION_LOGOS = [
  imgQ9WBmv, imgWmSe6X, imgGLl5Y0, imgPAw4Ua,
  imgShxZJi, img86AdbQ, imgKSp8PB, imgUnts7W,
  imgQqBlvg, imgI8U1V0, imgJrYl5T, imgMRbMkF,
  imgM0WPKe, imgU83Uhq, imgVf1Flk, imgMp0GAu,
];

const BODY = "font-['Lato',sans-serif] font-light text-[16px] md:text-[17px] leading-[1.6] tracking-[0.05em] text-gray-300 space-y-4";
const CAPTION = "font-['Rajdhani',sans-serif] font-medium text-[11px] md:text-[13px] tracking-[0.3em] uppercase text-gray-500";

export default function DiversionAudio() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const openAt = (i: number) => { setLightboxIndex(i); setLightboxOpen(true); };
  const reduceMotion = useReducedMotion();

  return (
    <CaseStudyShell>
      {/* ── Hero (full-bleed video) ── */}
      <Hero
        overflowVisible
        overlayClassName=""
        heightClassName="h-[50vh] md:h-[70vh]"
        titleClassName="text-[40px] md:text-[80px] lg:text-[110px] leading-none tracking-[0.1em]"
        titleLines={['Diversion Audio']}
        media={
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <video
              key={reduceMotion ? 'still' : 'motion'}
              src="/diversion/boomtown-garden-centre.mp4"
              poster="/diversion/boomtown-garden-centre-poster.webp"
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              preload={reduceMotion ? 'none' : 'auto'}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        }
      >
        <a
          href="https://www.instagram.com/p/DceGcgTCJqw/"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 md:bottom-6 md:right-8 z-30 font-['Rajdhani',sans-serif] font-semibold uppercase text-[10px] md:text-[11px] tracking-[0.28em] text-white/70 hover:text-[#50C1BA] transition-colors"
        >
          Video: <span className="hidden md:inline">Diversion Audio takeover, Boomtown · </span>@diversion.audio ↗
        </a>
      </Hero>

      <MetaBar
        items={[
          { label: 'YEAR', value: '2024' },
          { label: 'LOCATION', value: 'SHREWSBURY' },
          { label: 'ROLE', value: <span className="leading-snug">EARLY BRAND<br />IDENTITY</span> },
          { label: 'INDUSTRY', value: <span className="leading-snug">MUSIC &amp;<br />ENTERTAINMENT</span> },
        ]}
      />

      {/* ── 01 · Introduction ── */}
      <Section pad="default">
        <EditorialSplit
          ratio="5/7"
          media={
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4" data-cursor="view">
                <Figure src={imgRectangle51} alt="Event Context 1" onClick={() => openAt(0)} rounded="2xl" frameClassName="aspect-[4/5]" imgClassName="w-full h-full object-cover" />
                <Figure src={imgRectangle76} alt="Event Context 2" onClick={() => openAt(1)} rounded="2xl" frameClassName="aspect-[4/5]" imgClassName="w-full h-full object-cover" />
                <Figure src={imgRectangle77} alt="Logo Black Background" onClick={() => openAt(2)} rounded="2xl" frameClassName="aspect-[16/9]" imgClassName="w-full h-full object-cover" />
                <Figure src={imgRectangle78} alt="Logo Yellow Background" onClick={() => openAt(3)} rounded="2xl" frameClassName="aspect-[16/9]" imgClassName="w-full h-full object-cover" />
              </div>
              <p className={CAPTION}>The identity in context — live events & logo lock-ups</p>
            </div>
          }
        >
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="01 — Introduction" title="Overview" />
            <FadeIn>
              <div className={BODY}>
                <p>Diversion Audio is a London-based Drum &amp; Bass collective focused on underground electronic music and live events. I was tasked with creating the initial visual identity for the brand, developing the early logo direction and foundational branding across digital and promotional platforms.</p>
                <p className="hidden md:block">This project marked my first introduction to working within the electronic music industry — a space I&apos;m personally passionate about as an avid Drum &amp; Bass listener. Seeing the identity later featured at events and venues including Boomtown Fair and Volks Nightclub made the project especially rewarding.</p>
              </div>
            </FadeIn>
          </div>
        </EditorialSplit>
      </Section>

      {/* ── 02 · Problem + Solution ── */}
      <Section pad="default" border="top">
        <EditorialSplit
          ratio="5/7"
          align="stretch"
          media={
            <Figure src={imgRectangle80} alt="Man in Orange Shirt" onClick={() => openAt(4)} rounded="2xl" frameClassName="h-full" imgClassName="w-full h-full min-h-[400px] md:min-h-[520px] object-cover" />
          }
        >
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-5">
              <SectionHeader eyebrow="02 — The Problem" title="The Challenge" />
              <FadeIn>
                <div className={BODY}>
                  <p>One of the main challenges was defining the level of brand development required during the early stages of the collective. A strong focus was placed on creating a comprehensive visual identity system that extended beyond just logo design, ensuring the brand had a scalable foundation for long-term growth.</p>
                </div>
              </FadeIn>
            </div>
            <div className="flex flex-col gap-5">
              <SectionHeader eyebrow="03 — The Response" title="The Solution" />
              <FadeIn>
                <div className={BODY}>
                  <p>The final solution came through an iterative design process that began with exploring more complex visual concepts before gradually refining the identity into a simpler and more effective outcome. Simplicity became a key part of the final logo — a bold and adaptable identity that worked across digital platforms, event branding, merchandise, and promotional material while remaining instantly recognisable.</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </EditorialSplit>
      </Section>

      {/* ── Approach pull quote ── */}
      <Section width="narrow" pad="tight">
        <PullQuote attribution="Diversion Audio">
          Bold minimalism, strong typography, and a scalable visual system — built to work across events, merchandise, and digital platforms, positioning Diversion Audio for long-term growth within the UK music scene.
        </PullQuote>
      </Section>

      {/* ── 04 · Thinking — research ── */}
      <Section width="wide" pad="default" border="top">
        <SectionHeader
          eyebrow="04 — Thinking"
          title="Research"
          lead="Mapping the underground Drum & Bass scene — audience, culture, and visual language."
          align="center"
          className="mb-10 md:mb-14"
        />
        <FadeIn className="w-full max-w-7xl mx-auto overflow-hidden">
          <img src={imgRectangle93} alt="Research Mindmap" loading="lazy" className="w-full h-auto object-contain invert mix-blend-screen opacity-90 min-h-[300px]" />
        </FadeIn>
      </Section>

      {/* ── 05 · Moodboard & direction ── */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-12 md:mb-16">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SectionHeader eyebrow="05 — Creative Direction" title="Moodboard" />
            <Provenance kind="retrospective">Assembled in 2026 from the original 2024 research</Provenance>
          </div>
          <FadeIn className="lg:col-span-7">
            <div className={BODY}>
              <p>The research boards collected the marks the audience already lives with — labels, promoters and media brands from across Drum &amp; Bass. Brought together, they show a shared visual language: heavy geometric lettering, a single colour at full strength, and symbols built from arrows and circles. Diversion needed to sit comfortably in that company and still be its own.</p>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {/* Scene references */}
          <figure className="md:col-span-7 md:row-span-2 flex flex-col gap-3">
            <FadeIn className="w-full h-full bg-white rounded-[16px] md:rounded-[24px] p-6 md:p-12 flex flex-col justify-center items-center gap-8 md:gap-12">
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-8 w-full">
                {INSPIRATION_LOGOS.slice(0, 5).map((logo, i) => (
                  <img key={i} src={logo} alt={`Scene reference ${i + 1}`} loading="lazy" className="h-12 md:h-20 w-auto object-contain mix-blend-multiply" />
                ))}
              </div>
              <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-6 w-full">
                {INSPIRATION_LOGOS.slice(5).map((logo, i) => (
                  <img key={i + 5} src={logo} alt={`Scene reference ${i + 6}`} loading="lazy" className="h-7 md:h-10 w-auto object-contain mix-blend-multiply" />
                ))}
              </div>
            </FadeIn>
            <figcaption className={CAPTION}>Typography &amp; graphic language — scene references, © their respective owners</figcaption>
          </figure>

          {/* Colour exploration */}
          <figure className="md:col-span-5 flex flex-col gap-3">
            <Figure src={imgColourTests} alt="Original 2024 colour tests — amber, yellow, white and black" onClick={() => openAt(7)} rounded="2xl" frameClassName="bg-white p-4 md:p-6" imgClassName="w-full h-auto object-contain" />
            <figcaption className="flex flex-col gap-2">
              <span className={CAPTION}>Colour exploration — original tests</span>
              <Provenance kind="original" />
            </figcaption>
          </figure>

          {/* Shape studies */}
          <figure className="md:col-span-5 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-4">
              {[imgRectangle27, imgRectangle28].map((src, i) => (
                <Figure key={i} src={src} alt={`Shape study ${i + 1}`} onClick={() => openAt(5 + i)} rounded="2xl" frameClassName="aspect-square bg-white" imgClassName="w-full h-full object-cover" />
              ))}
            </div>
            <figcaption className={CAPTION}>Graphic language — arrows, convergence, direction</figcaption>
          </figure>
        </div>

        <dl className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-800 border border-gray-800">
          {[
            ['Typography', 'Heavy, geometric and cut — lettering that behaves like a symbol.'],
            ['Colour', 'Black plus one loud colour. Amber, lemon, white and black were tested on the logo.'],
            ['Graphic language', 'Arrows and chevrons for movement: things converging, turning and breaking out.'],
            ['Culture', 'Rave signage, festival flags and booth fascias — it has to read in haze and at distance.'],
          ].map(([term, desc]) => (
            <div key={term} className="bg-[#050808] p-6 md:p-8 flex flex-col gap-3">
              <dt className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[11px] tracking-[0.38em] text-[#50C1BA]">{term}</dt>
              <dd className="font-['Lato',sans-serif] font-light text-[15px] md:text-[16px] leading-[1.6] text-gray-300">{desc}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ── 06 · Iteration — experimentation ── */}
      <Section width="narrow" pad="default" border="top">
        <SectionHeader
          eyebrow="06 — Iteration"
          title="Experimentation"
          lead="Exploring complexity first, then stripping the logo back to its most recognisable form."
          align="center"
          className="mb-10 md:mb-14"
        />
        <div className="max-w-4xl mx-auto">
          <ImageGrid
            cols={3}
            rounded="2xl"
            items={[imgRectangle57, imgRectangle58, imgRectangle59, imgRectangle60, imgRectangle61, imgRectangle62].map((src, i) => ({
              src,
              alt: `Experimentation ${i + 1}`,
              onClick: () => openAt(8 + i),
              frameClassName: 'aspect-square',
              imgClassName: 'w-full h-full object-cover',
            }))}
          />
        </div>
      </Section>

      {/* ── 07 · Concept routes ── */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-10 md:mb-14">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="07 — Concept Development" title="Three Routes" />
          </div>
          <FadeIn className="lg:col-span-7">
            <div className={BODY}>
              <p>Pages from the original Illustrator development file, May 2024. Two emblem-led routes came first; the identity was then refined into a single framed wordmark. Use the arrow keys to move between routes, and select an artboard to inspect it full screen.</p>
            </div>
          </FadeIn>
        </div>
        <ConceptRoutes routes={ROUTES} onInspect={i => openAt(21 + i)} />
      </Section>

      {/* ── 08 · Final outcome ── */}
      <Section width="narrow" pad="default" border="top">
        <SectionHeader eyebrow="08 — Final Outcome" title="The Mark" align="center" className="mb-10 md:mb-14" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-4xl mx-auto">
          <Figure src={imgRectangle67} alt="Final Yellow Logo" onClick={() => openAt(14)} rounded="2xl" imgClassName="w-full h-auto object-cover min-h-[300px]" />
          <Figure src={imgRectangle66} alt="Final Black Logo" onClick={() => openAt(15)} rounded="2xl" imgClassName="w-full h-auto object-cover min-h-[300px]" />
        </div>
        <p className={`${CAPTION} text-center mt-6`}>Final logo — yellow & black variations</p>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center max-w-5xl mx-auto">
          <div className="md:col-span-5 flex flex-col gap-4">
            <p className={CAPTION}>Secondary mark</p>
            <h3 className="font-['Barlow',sans-serif] font-medium uppercase text-[20px] md:text-[24px] tracking-[0.2em] text-white">DVS monogram</h3>
            <p className="font-['Lato',sans-serif] font-light text-[16px] leading-[1.65] text-gray-300">A compact monogram drawn from the same chevron geometry, with a two-letter DV cut and stacked lock-ups for square and small formats.</p>
            <Provenance kind="original" />
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <div className="rounded-[16px] md:rounded-[24px] bg-black border border-gray-800 aspect-square flex items-center justify-center p-10">
              <div
                role="img"
                aria-label="DVS monogram in amber"
                className="w-full"
                style={{ aspectRatio: '1220 / 505', backgroundColor: '#FFBA00', WebkitMaskImage: `url(${imgMonogram})`, maskImage: `url(${imgMonogram})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat' }}
              />
            </div>
            <Figure src={imgLockups} alt="Stacked lock-ups of the wordmark with the DVS and DV monograms" onClick={() => openAt(24)} rounded="2xl" frameClassName="aspect-square bg-white" imgClassName="w-full h-full object-contain p-4" />
          </div>
        </div>
      </Section>

      <BrandGuidelines guide={DIVERSION_GUIDE} eyebrow="09 — Brand System" />

      {/* ── 08 · Reflection ── */}
      <Section pad="default" border="top">
        <EditorialSplit
          ratio="4/8"
          media={
            <FadeIn>
              <div className="font-['Lato',sans-serif] font-light text-[16px] md:text-[18px] leading-[1.8] tracking-[0.05em] text-gray-300 space-y-6">
                <p>The concept behind the Diversion Audio logo was built around the idea of redirecting people back towards music, culture, and connection. This is reflected through the manipulated typography, where the chevron-inspired forms visually guide the eye back towards the word &quot;Diversion&quot;, symbolising movement, energy, and redirection within the music scene.</p>
                <p className="hidden md:block">The logo later took on a deeper personal meaning during Boomtown Fair 2025. After being separated from a friend across different campsites for several days, seeing the Diversion placard in the distance became a reminder of the original purpose behind the logo — the idea of diverting back towards the music, the people, and the experiences that connect communities together.</p>
              </div>
            </FadeIn>
          }
        >
          <SectionHeader eyebrow="10 — Reflection" title="Breakdown" />
        </EditorialSplit>
      </Section>

      {/* ── Immersive — video showcase ── */}
      <Section width="narrow" pad="tight">
        <div className="video-wrapper aspect-video drop-shadow-2xl bg-black/50 border border-gray-800">
          <iframe
            src="https://www.youtube.com/embed/qOugLMycEe0?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=qOugLMycEe0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            title="Diversion Audio — identity in motion"
            style={{ border: 0 }}
          ></iframe>
        </div>
      </Section>

      {/* ── In the wild — gallery ── */}
      <Section width="wide" pad="default">
        <SectionHeader
          eyebrow="In The Wild"
          title="Live"
          lead="The identity live across events and venues — including Boomtown Fair and Volks Nightclub."
          className="mb-10 md:mb-14 max-w-2xl"
        />
        <div className="flex flex-col gap-8 md:gap-16">
          <FeatureImage src={imgRectangle34} alt="Event Hero" onClick={() => openAt(16)} rounded="3xl" imgClassName="w-full h-auto object-cover min-h-[400px] md:min-h-[600px]" />
          <ImageGrid
            cols={4}
            rounded="2xl"
            items={[imgRectangle52, imgRectangle53, imgRectangle54, imgRectangle55].map((src, i) => ({
              src,
              alt: `Event photo ${i + 1}`,
              onClick: () => openAt(17 + i),
              frameClassName: 'aspect-square',
              imgClassName: 'w-full h-full object-cover',
            }))}
          />
        </div>
      </Section>

      {/* ── In use — Instagram ── */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-10 md:mb-14">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <SectionHeader eyebrow="In Use" title="On Instagram" />
            <Provenance kind="photograph">Posts by @diversion.audio, 2026</Provenance>
          </div>
          <FadeIn className="lg:col-span-7">
            <div className={BODY}>
              <p>The collective&rsquo;s own event campaign for <em>With Love From The Underground</em>: the wordmark, the &ldquo;presents&rdquo; badge and the DVS monogram carried across posters and line-up cards. Posts and photography belong to Diversion Audio.</p>
            </div>
          </FadeIn>
        </div>
        <ImageGrid
          cols={4}
          rounded="2xl"
          items={INSTAGRAM_POSTS.map(({ src, alt }, i) => ({
            src,
            alt,
            onClick: () => openAt(IG_START + i),
            frameClassName: 'aspect-[4/5]',
            imgClassName: 'w-full h-full object-cover',
          }))}
        />
        <p className={`${CAPTION} mt-6`}>
          <a href="https://www.instagram.com/diversion.audio/" target="_blank" rel="noopener noreferrer" className="hover:text-[#50C1BA] transition-colors">@diversion.audio on Instagram ↗</a>
        </p>
      </Section>

      <NextProject />

      <GalleryLightbox
        images={DIVERSION_GALLERY}
        startIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </CaseStudyShell>
  );
}
