'use client';

import React, { useState } from 'react';
import '../styles/fonts.css';
import { GalleryLightbox, type GalleryImage } from './components/GalleryLightbox';
import { NextProject } from './components/NextProject';
import { FadeIn } from './components/motion/FadeIn';
import {
  CaseStudyShell,
  Section,
  SectionHeader,
  Hero,
  MetaBar,
  EditorialSplit,
  Figure,
  FeatureImage,
  PullQuote,
} from './components/case-study';

import imgHero                from "../imports/HairyBastard/hero.webp";
import imgHeroBarbershop      from "../imports/HairyBastard/hero-barbershop.webp";
import imgBarbershopComposite from "../imports/HairyBastard/barbershop-composite.png";
import imgCardsStacked        from "../imports/HairyBastard/cards-stacked.png";
import imgCardsStanding       from "../imports/HairyBastard/cards-standing.webp";
import imgProcessStrip        from "../imports/HairyBastard/process-strip.jpeg";
import imgSpotUV6             from "../imports/HairyBastard/spot-uv-6.png";
import imgBarbershopShoot     from "../imports/HairyBastard/barbershop-shoot.webp";
import imgLogoPortraitB       from "../imports/HairyBastard/logo-portrait-b.png";
import imgLogoMarkDark        from "../imports/HairyBastard/logo-mark-dark.png";
import imgCardFrontOrangeA    from "../imports/HairyBastard/card-front-orange-a.png";
import imgDev1Maps            from "../imports/HairyBastard/dev-1-maps.png";
import imgDev1CardB           from "../imports/HairyBastard/dev-1-card-b.png";
import imgCardFinalOrange     from "../imports/HairyBastard/card-final-orange.png";
import imgDev2Patterns        from "../imports/HairyBastard/dev-2-patterns.png";
import imgSpotUVFront         from "../imports/HairyBastard/spot-uv-front.jpg";
import imgCollage             from "../imports/HairyBastard/collage.webp";
import imgCardFlat            from "../imports/HairyBastard/card-flat.png";
import imgSpotUVClose         from "../imports/HairyBastard/spot-uv-close.jpg";
import imgSketches            from "../imports/HairyBastard/sketches-photo.webp";
import imgInitialConcept      from "../imports/HairyBastard/image-1.png";
import imgPortraitArtwork     from "../imports/HairyBastard/route-portrait-print-artwork.webp";
import imgSpotUVLayer         from "../imports/HairyBastard/card-front-pink.png";
import imgCardBack            from "../imports/HairyBastard/card-back-landscape.png";
import { ConceptRoutes, type ConceptRoute } from './components/brand/ConceptRoutes';
import { Provenance } from './components/brand/Provenance';

const THB_GALLERY: GalleryImage[] = [
  { src: imgHero,                alt: 'Final Business Card — Spot UV Gold' },          // 0
  { src: imgBarbershopComposite, alt: 'The Hairy Bastard — Card Front and Back' },    // 1
  { src: imgCardsStacked,        alt: 'The Hairy Bastard — Stacked Cards Mockup' },  // 2
  { src: imgCardsStanding,       alt: 'Final Printed Business Cards' },               // 3
  { src: imgProcessStrip,        alt: 'Project Process Overview' },                   // 4
  { src: imgSpotUV6,             alt: 'Spot UV Card — Standing Mockup' },            // 5
  { src: imgBarbershopShoot,     alt: 'Barbershop — Photo Shoot' },                   // 6
  { src: imgLogoPortraitB,       alt: 'Logo Concept — Portrait B' },                  // 7
  { src: imgLogoMarkDark,        alt: 'Logo Mark — Dark' },                           // 8
  { src: imgCardFrontOrangeA,    alt: 'Card Design — Brick Lane Map' },               // 9
  { src: imgDev1Maps,            alt: 'Development Stage 1 — Map Studies' },          // 10
  { src: imgDev1CardB,           alt: 'Development Stage 1 — Card Iteration' },       // 11
  { src: imgCardFinalOrange,     alt: 'Card Design — Final Orange' },                 // 12
  { src: imgDev2Patterns,        alt: 'Development Stage 2 — Map Patterns' },         // 13
  { src: imgSpotUVFront,         alt: 'Spot UV Card — Front' },                       // 14
  { src: imgCollage,             alt: 'Project Collage — Process Overview' },         // 15
  { src: imgCardFlat,            alt: 'Final Card — Front and Back' },                // 16
  { src: imgSpotUVClose,         alt: 'Spot UV Card — Close-up' },                   // 17
  { src: imgSketches,            alt: 'Original sketches and printed map studies' },  // 18
  { src: imgInitialConcept,      alt: 'Route A — initial concept board' },            // 19
  { src: imgPortraitArtwork,     alt: 'Route B — portrait card artwork, front and back' }, // 20
  { src: imgCardFrontOrangeA,    alt: 'Route C — landscape card with the Brick Lane map strip' }, // 21
  { src: imgSpotUVLayer,         alt: 'Card front — spot UV separation shown in magenta' }, // 22
  { src: imgCardBack,            alt: 'Card reverse — contact details' },             // 23
];

const ROUTES: ConceptRoute[] = [
  {
    id: 'initial',
    label: 'Route A',
    status: 'Explored',
    title: 'Initial concept',
    image: imgInitialConcept,
    alt: 'Route A — initial concept board',
    kind: 'original',
    record: 'The first board paired the head silhouette with a full-bleed historic street map, and tested the head itself filled with map detail. It established the two ingredients every later route kept: the silhouette and Brick Lane.',
  },
  {
    id: 'portrait',
    label: 'Route B',
    status: 'Explored',
    title: 'Portrait map-head',
    image: imgPortraitArtwork,
    alt: 'Route B — portrait card artwork, front and back',
    light: true,
    kind: 'original',
    record: 'A portrait card with the head drawn entirely from street lettering in copper on charcoal, and a map-textured reverse. Exported as print artwork in January 2018, during development.',
  },
  {
    id: 'landscape',
    label: 'Route C',
    status: 'Selected',
    title: 'Landscape map strip',
    image: imgCardFrontOrangeA,
    alt: 'Route C — landscape card with the Brick Lane map strip',
    kind: 'original',
    record: 'The map moved into a vertical strip of the real streets around the shop — Brick Lane, Hanbury Street, Fournier Street — with a clean white silhouette breaking out of it. This is the direction that went to print with spot UV.',
  },
];


const BODY = "font-['Lato',sans-serif] font-light text-[16px] md:text-[17px] leading-[1.6] tracking-[0.05em] text-gray-300 space-y-4";

export default function HairyBastard() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const openAt = (i: number) => { setLightboxIndex(i); setLightboxOpen(true); };

  return (
    <CaseStudyShell>
      {/* ── Hero ── */}
      <Hero
        media={<img src={imgHeroBarbershop} alt="The Hairy Bastard Barbershop — Brick Lane London" fetchPriority="high" className="w-full h-full object-cover object-[55%_center]" />}
        overlayClassName="bg-black/60"
        heightClassName="h-[50vh] md:h-[70vh]"
        titleClassName="text-[40px] md:text-[80px] lg:text-[110px] leading-none tracking-[0.1em]"
        titleLines={['The Hairy', 'Bastard']}
      />

      <MetaBar
        size="md"
        items={[
          { label: 'YEAR', value: '2018' },
          { label: 'LOCATION', value: 'LONDON' },
          { label: 'ROLE', value: <span className="leading-snug">BRAND IDENTITY<br />PRINT DESIGN</span> },
          { label: 'INDUSTRY', value: <span className="leading-snug">BARBERSHOP<br />GROOMING</span> },
        ]}
      />

      {/* ── 01 · Introduction ── */}
      <Section pad="default">
        <EditorialSplit
          ratio="5/7"
          media={
            <div className="flex flex-col gap-4" data-cursor="view">
              <div className="grid grid-cols-[2fr_5fr] gap-4">
                <Figure src={imgBarbershopComposite} alt="Card Front and Back" onClick={() => openAt(1)} rounded="2xl" frameClassName="h-[220px] md:h-[270px]" imgClassName="w-full h-full object-cover object-center" />
                <Figure src={imgCardsStacked} alt="Stacked Cards Mockup" onClick={() => openAt(2)} rounded="2xl" frameClassName="h-[220px] md:h-[270px]" imgClassName="w-full h-full object-cover object-center" />
              </div>
              <Figure src={imgCardsStanding} alt="Final Printed Business Cards" onClick={() => openAt(3)} rounded="2xl" imgClassName="w-full h-auto object-cover" />
              <div className="grid grid-cols-2 gap-4">
                <Figure src={imgCardsStacked} alt="Stacked Cards Mockup" onClick={() => openAt(2)} rounded="2xl" frameClassName="h-[220px] md:h-[300px]" imgClassName="w-full h-full object-cover object-center" />
                <Figure src={imgSpotUV6} alt="Spot UV Card — Standing Mockup" onClick={() => openAt(5)} rounded="2xl" frameClassName="h-[220px] md:h-[300px]" imgClassName="w-full h-full object-cover object-center" />
              </div>
            </div>
          }
        >
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="01 — Introduction" title="Overview" />
            <FadeIn>
              <div className={BODY}>
                <p>The Hairy Bastard is an independent barbershop located at 80 Brick Lane, London — one of East London&apos;s most culturally distinctive streets. This project involved developing a complete brand identity from the ground up, covering logo design, typography, colour systems, and print production for the business launch.</p>
                <p className="hidden md:block">The brief called for an identity that felt genuinely rooted in its environment — bold enough to stand out in a competitive area, while being immediately legible at small sizes across business cards, signage, and digital platforms.</p>
              </div>
            </FadeIn>
          </div>
        </EditorialSplit>
      </Section>

      {/* ── Feature — the shop ── */}
      <Section width="wide" pad="tight">
        <FeatureImage src={imgBarbershopShoot} alt="The Hairy Bastard — Barbershop" onClick={() => openAt(6)} rounded="lg" caption="The Hairy Bastard — 80 Brick Lane, London" />
      </Section>

      {/* ── 02 · The Problem ── */}
      <Section pad="default" border="top">
        <EditorialSplit
          ratio="6/6"
          reverse
          align="center"
          media={<Figure src={imgLogoPortraitB} alt="Logo Concept — Portrait" onClick={() => openAt(7)} rounded="lg" imgClassName="w-full h-auto object-cover" />}
        >
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="02 — The Problem" title="The Challenge" />
            <FadeIn>
              <div className={BODY}>
                <p>The key challenge was creating a visual identity that felt genuinely tied to its location. Brick Lane carries a strong sense of place and character — any brand representing a business here needed to reflect that authenticity rather than produce something generic or interchangeable.</p>
                <p className="hidden md:block">The identity also needed to work across a range of applications simultaneously, from the fine detail of a business card to the larger-scale presence of shop signage, while remaining consistent and recognisable throughout.</p>
              </div>
            </FadeIn>
          </div>
        </EditorialSplit>
      </Section>

      {/* ── 03 · The Thinking ── */}
      <Section pad="default" border="top">
        <EditorialSplit
          ratio="5/7"
          media={
            <div className="flex flex-col gap-4">
              <Figure src={imgCardFrontOrangeA} alt="Card Design — Brick Lane Map" onClick={() => openAt(9)} rounded="lg" imgClassName="w-full h-auto object-cover" caption="The Brick Lane street map as the card's graphic surface" />
              <Figure src={imgLogoMarkDark} alt="Logo Mark — Dark" onClick={() => openAt(8)} rounded="lg" imgClassName="w-full h-auto object-cover" caption="The unified head-and-map mark" />
            </div>
          }
        >
          <div className="flex flex-col gap-6">
            <SectionHeader eyebrow="03 — The Thinking" title="The Solution" />
            <FadeIn>
              <div className={BODY}>
                <p>The solution centred on combining two defining elements: a man&apos;s head silhouette, and the street layout of Brick Lane itself. By mapping the local streets directly into the head shape, the logo became a literal representation of both the craft and the location — a barber and his Brick Lane home, unified in a single mark.</p>
                <p className="hidden md:block">This concept carried naturally into the business card, where the street map and silhouette formed a full-bleed graphic composition on the front face, finished with a spot UV lacquer to give the map pattern a premium, tactile quality.</p>
              </div>
            </FadeIn>
          </div>
        </EditorialSplit>
      </Section>

      {/* ── Approach pull quote ── */}
      <Section width="narrow" pad="tight">
        <PullQuote attribution="The Hairy Bastard">
          A barbershop identity rooted in place — combining a man&apos;s silhouette with the Brick Lane street map to create a logo that is both a portrait and a postcode, finished with spot UV print for a premium tactile result.
        </PullQuote>
      </Section>

      {/* ── 04 · Sketches & routes ── */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10 md:mb-14">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SectionHeader eyebrow="04 — Concept Development" title="Sketches & Routes" />
            <FadeIn>
              <div className={BODY}>
                <p>The work started on paper: thumbnail layouts testing where the silhouette, the name and the map should sit on a card, next to printed map crops of the streets around the shop. Three routes followed in Illustrator.</p>
              </div>
            </FadeIn>
          </div>
          <figure className="lg:col-span-7 flex flex-col gap-3">
            <Figure src={imgSketches} alt="Original sketches and printed map studies" onClick={() => openAt(18)} rounded="2xl" imgClassName="w-full h-auto object-cover" />
            <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-['Rajdhani',sans-serif] font-medium text-[11px] md:text-[13px] tracking-[0.3em] uppercase text-gray-500">Thumbnail sketches &amp; map studies, 2018</span>
              <Provenance kind="original" />
            </figcaption>
          </figure>
        </div>
        <ConceptRoutes routes={ROUTES} onInspect={i => openAt(19 + i)} />
      </Section>

      {/* ── 05 · Creative process — development ── */}
      <Section pad="default" border="top">
        <SectionHeader eyebrow="05 — Refinement" title="Development · Stage 1" lead="Studying the map detail and testing it across early card iterations." className="mb-10 md:mb-14 max-w-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 md:mb-6" data-cursor="view">
          <Figure src={imgDev1Maps} alt="Map Studies" onClick={() => openAt(10)} rounded="lg" imgClassName="w-full h-auto object-cover" />
          <Figure src={imgDev1CardB} alt="Card Iteration" onClick={() => openAt(11)} rounded="lg" imgClassName="w-full h-auto object-cover" />
        </div>
        <FeatureImage src={imgCardFinalOrange} alt="Card Design — Final Orange" onClick={() => openAt(12)} rounded="lg" />
      </Section>

      <Section width="narrow" pad="tight">
        <SectionHeader title="Development · Stage 2" lead="Refining the map into a repeatable pattern for the spot UV treatment." align="center" className="mb-10 md:mb-12" />
        <FeatureImage src={imgDev2Patterns} alt="Map Patterns" onClick={() => openAt(13)} rounded="lg" className="max-w-2xl mx-auto" />
      </Section>

      {/* ── 06 · Execution — spot UV ── */}
      <Section pad="default" border="top">
        <SectionHeader eyebrow="06 — Execution" title="Spot UV" lead="A glossy UV lacquer lifts the map pattern off the matte charcoal base — quality you can feel." align="center" className="mb-10 md:mb-14" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto" data-cursor="view">
          <Figure src={imgSpotUVFront} alt="Spot UV Card — Front" onClick={() => openAt(14)} rounded="lg" imgClassName="w-full h-auto object-cover" />
          <Figure src={imgSpotUVClose} alt="Spot UV Card — Close-up" onClick={() => openAt(17)} rounded="lg" imgClassName="w-full h-auto object-cover" />
        </div>
      </Section>

      {/* ── 07 · Print artwork ── */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-10 md:mb-14">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SectionHeader eyebrow="07 — Production" title="Print Artwork" />
            <Provenance kind="original">Flat artwork from the original files</Provenance>
          </div>
          <FadeIn className="lg:col-span-7">
            <div className={BODY}>
              <p>Artwork was prepared for print as separate layers. The colour layer carries the charcoal ground, copper map strip and white silhouette; the spot UV separation — shown in magenta on the proofing board — marks only the street map, so the gloss sits exactly on Brick Lane and nowhere else.</p>
            </div>
          </FadeIn>
        </div>
        <PrintLayers onInspect={openAt} />
        <dl className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-800 border border-gray-800">
          {[
            ['Format', 'Business card · landscape'],
            ['Source artwork', 'Adobe Illustrator, 2018'],
            ['Separations', 'Colour layer + spot UV layer'],
            ['Finish', 'Spot UV on the map strip'],
          ].map(([term, desc]) => (
            <div key={term} className="bg-[#050808] p-5 md:p-7 flex flex-col gap-2">
              <dt className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[11px] tracking-[0.38em] text-[#50C1BA]">{term}</dt>
              <dd className="font-['Lato',sans-serif] font-light text-[15px] md:text-[16px] leading-[1.5] text-gray-200">{desc}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ── 08 · Reflection ── */}
      <Section pad="default" border="top">
        <EditorialSplit
          ratio="4/8"
          media={
            <FadeIn>
              <div className="font-['Lato',sans-serif] font-light text-[16px] md:text-[17px] leading-[1.6] tracking-[0.05em] text-gray-300 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p>The concept behind the business card was built around reinforcing the location and identity of the business through design — a custom illustrated map of Brick Lane, with the surrounding streets integrated directly into the layout to create a stronger connection between the brand and its environment.</p>
                  <p className="hidden md:block">The card was designed to align with the interior aesthetic of the business, elevating the overall presence and atmosphere associated with the Brick Lane location.</p>
                </div>
                <div className="space-y-4">
                  <p>A strong emphasis was also placed on structure and composition, with the golden ratio influencing the layout system to create a balanced and visually distinctive design that stood apart from traditional business cards.</p>
                </div>
              </div>
            </FadeIn>
          }
        >
          <SectionHeader eyebrow="08 — Reflection" title="Breakdown" />
        </EditorialSplit>
      </Section>

      {/* ── Immersive — collage ── */}
      <Section width="wide" pad="tight">
        <FeatureImage src={imgCollage} alt="Project Collage — Process Overview" onClick={() => openAt(15)} rounded="lg" />
      </Section>

      {/* ── 07 · Final outcome ── */}
      <Section pad="default" border="top">
        <SectionHeader eyebrow="09 — Final Outcome" title="The Card" className="mb-10 md:mb-14" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4" data-cursor="view">
          <div className="flex flex-col gap-4">
            <Figure src={imgCardsStanding} alt="Final Printed Business Cards" onClick={() => openAt(3)} rounded="lg" imgClassName="w-full h-auto object-cover" />
            <Figure src={imgProcessStrip} alt="Project Process Overview" onClick={() => openAt(4)} rounded="lg" imgClassName="w-full h-[180px] md:h-[220px] object-cover object-top" />
            <Figure src={imgSpotUVClose} alt="Spot UV Card — Close-up" onClick={() => openAt(17)} rounded="lg" imgClassName="w-full h-auto object-cover" />
          </div>
          <Figure src={imgCardFlat} alt="Final Card — Front and Back" onClick={() => openAt(16)} rounded="lg" frameClassName="h-full" imgClassName="w-full h-full min-h-[400px] object-cover" />
        </div>
      </Section>

      <NextProject />

      <GalleryLightbox
        images={THB_GALLERY}
        startIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </CaseStudyShell>
  );
}

const LAYERS = [
  { id: 'colour', label: 'Colour layer', src: imgCardFrontOrangeA, alt: 'Card front — colour artwork', index: 9 },
  { id: 'uv', label: 'Spot UV separation', src: imgSpotUVLayer, alt: 'Card front — spot UV separation shown in magenta', index: 22 },
  { id: 'reverse', label: 'Reverse', src: imgCardBack, alt: 'Card reverse — contact details', index: 23 },
] as const;

function PrintLayers({ onInspect }: { onInspect: (i: number) => void }) {
  const [layer, setLayer] = useState(0);
  const current = LAYERS[layer];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <button type="button" onClick={() => onInspect(current.index)} data-cursor="view" aria-label={`View ${current.alt} full screen`} className="lg:col-span-9 relative w-full rounded-[16px] md:rounded-[24px] overflow-hidden border border-gray-800 bg-[#e9e6e1] p-6 md:p-14">
        <span className="relative block w-full aspect-[1056/716]">
          {LAYERS.map((l, i) => (
            <img key={l.id} src={l.src} alt={i === layer ? l.alt : ''} aria-hidden={i !== layer} loading="lazy" className={`absolute inset-0 w-full h-full object-contain drop-shadow-2xl transition-opacity duration-500 ${i === layer ? 'opacity-100' : 'opacity-0'}`} />
          ))}
        </span>
      </button>
      <div className="lg:col-span-3 flex lg:flex-col gap-3 overflow-x-auto" role="radiogroup" aria-label="Artwork layer">
        {LAYERS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            role="radio"
            aria-checked={layer === i}
            onClick={() => setLayer(i)}
            className={`shrink-0 text-left px-5 py-4 rounded-xl border font-['Rajdhani',sans-serif] font-semibold uppercase text-[12px] tracking-[0.26em] transition-colors ${layer === i ? 'border-[#50C1BA] text-white bg-white/[0.04]' : 'border-gray-800 text-gray-400 hover:border-gray-600 hover:text-white'}`}
          >
            <span className="text-[#50C1BA] mr-3">{String(i + 1).padStart(2, '0')}</span>{l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
