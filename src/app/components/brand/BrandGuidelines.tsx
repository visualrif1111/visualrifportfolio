'use client';

import React, { useState } from 'react';
import { Section, SectionHeader } from '../case-study';
import { FadeIn } from '../motion/FadeIn';
import { GalleryLightbox, type GalleryImage } from '../GalleryLightbox';
import { Provenance, type ProvenanceKind } from './Provenance';
import { TYPE } from '../../design/tokens';

export interface BrandColour {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  /** Text on this swatch should be light. */
  dark: boolean;
}

export interface BrandGuide {
  name: string;
  /** Logo artwork as a transparent PNG; recoloured through a CSS mask so every variant comes from one source. */
  mark: string;
  /** Logo width ÷ height. */
  ratio: number;
  /** Clear-space unit as a fraction of logo height. */
  clearSpace: number;
  clearSpaceRule: string;
  provenance: string;
  overview: { label: string; text: string }[];
  principles: { title: string; text: string }[];
  variants: { label: string; fg: string; bg: string; kind: ProvenanceKind }[];
  minSize: { digitalPx: number; print: string; note: string };
  colours: BrandColour[];
  colourNote: string;
  type: { role: string; className: string; sample: string; spec: string; kind: ProvenanceKind; mark?: boolean }[];
  /** Details of the mark, framed by centring a point of the logo (fraction of its width). */
  elements: { title: string; text: string; focus?: number; image?: string; alt?: string }[];
  imagery: { title: string; text: string }[];
  applications: { src: string; alt: string; label: string; context: string; kind: ProvenanceKind; frameClassName?: string }[];
}

const CHAPTERS = [
  ['overview', 'Overview'],
  ['logo', 'Logo'],
  ['clear-space', 'Clear space'],
  ['misuse', 'Misuse'],
  ['colour', 'Colour'],
  ['type', 'Typography'],
  ['elements', 'Graphic language'],
  ['imagery', 'Imagery'],
  ['applications', 'Applications'],
] as const;

function Mark({ guide, color, className = '', style }: { guide: BrandGuide; color: string; className?: string; style?: React.CSSProperties }) {
  const mask = `url(${guide.mark})`;
  return (
    <div
      role="img"
      aria-label={`${guide.name} logo`}
      className={`w-full ${className}`}
      style={{
        aspectRatio: String(guide.ratio),
        backgroundColor: color,
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        ...style,
      }}
    />
  );
}

function ChapterTitle({ id, num, title, kind, children }: { id: string; num: string; title: string; kind?: ProvenanceKind; children?: React.ReactNode }) {
  return (
    <div id={`guide-${id}`} className="scroll-mt-28 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 mb-8 md:mb-12">
      <div className="md:col-span-4 flex flex-col gap-3">
        <p className={TYPE.label}>{num}</p>
        <h3 className="font-['Barlow',sans-serif] font-medium uppercase text-[20px] md:text-[26px] tracking-[0.2em] text-white leading-[1.15]">{title}</h3>
        {kind && <Provenance kind={kind} />}
      </div>
      {children && <div className={`md:col-span-8 ${TYPE.body}`}>{children}</div>}
    </div>
  );
}

export function BrandGuidelines({ guide, eyebrow }: { guide: BrandGuide; eyebrow: string }) {
  const primary = guide.colours[0];
  const ink = guide.colours[1];
  const [surface, setSurface] = useState(0);
  const [showGuides, setShowGuides] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const gallery: GalleryImage[] = guide.applications.map(a => ({ src: a.src, alt: a.alt }));
  const copy = (value: string) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(value);
      window.setTimeout(() => setCopied(c => (c === value ? null : c)), 1600);
    }, () => {});
  };

  const misuse: { label: string; render: React.ReactNode; bg: string }[] = [
    { label: 'Do not stretch or condense', bg: primary.hex, render: <Mark guide={guide} color={ink.hex} style={{ transform: 'scaleX(1.25) scaleY(0.75)' }} /> },
    { label: 'Do not rotate', bg: primary.hex, render: <Mark guide={guide} color={ink.hex} className="-rotate-12" /> },
    { label: 'Do not recolour outside the palette', bg: '#1a1a1a', render: <Mark guide={guide} color="#E0218A" /> },
    { label: 'Do not place on low-contrast fields', bg: '#FFFFFF', render: <Mark guide={guide} color={primary.hex} /> },
    { label: 'Do not add effects', bg: primary.hex, render: <Mark guide={guide} color={ink.hex} style={{ filter: 'drop-shadow(6px 6px 0 #ffffff) blur(0.6px)' }} /> },
    { label: 'Do not set it smaller than the minimum', bg: primary.hex, render: <Mark guide={guide} color={ink.hex} className="!w-[38px]" /> },
  ];

  const pad = `${(guide.clearSpace / (guide.ratio + 2 * guide.clearSpace)) * 100}%`;

  return (
    <div className="w-full" aria-labelledby="brand-guidelines-title">
      {/* Opening spread */}
      <Section width="wide" pad="default" border="top">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className={TYPE.label}>{eyebrow}</p>
            <h2 id="brand-guidelines-title" className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[44px] md:text-[80px] lg:text-[104px] leading-[0.9] tracking-[0.01em] text-white">
              Brand<br />Guidelines
            </h2>
            <Provenance kind="retrospective" />
            <p className={`${TYPE.body} max-w-xl`}>{guide.provenance}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[16px] md:rounded-[24px] p-10 md:p-14 flex items-center justify-center aspect-[4/3]" style={{ backgroundColor: primary.hex }}>
              <Mark guide={guide} color={ink.hex} />
            </div>
          </div>
        </div>
        <nav aria-label="Guideline chapters" className="mt-14 md:mt-20 border-t border-b border-gray-800 py-4 overflow-x-auto">
          <ol className="flex gap-6 md:gap-10 min-w-max">
            {CHAPTERS.map(([id, label], i) => (
              <li key={id}>
                <a href={`#guide-${id}`} className="group inline-flex items-baseline gap-2 font-['Rajdhani',sans-serif] font-semibold uppercase text-[12px] tracking-[0.28em] text-gray-400 hover:text-white focus-visible:text-white transition-colors">
                  <span className="text-[#50C1BA]">{String(i + 1).padStart(2, '0')}</span>{label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Section>

      {/* 01 Overview */}
      <Section width="wide" pad="tight">
        <ChapterTitle id="overview" num="01" title="Brand overview" kind="retrospective" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-gray-800 pt-8">
          {guide.overview.map(o => (
            <FadeIn key={o.label} className="flex flex-col gap-3">
              <p className={TYPE.caption}>{o.label}</p>
              <p className={TYPE.body}>{o.text}</p>
            </FadeIn>
          ))}
        </div>
        <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-800 border border-gray-800">
          {guide.principles.map((p, i) => (
            <li key={p.title} className="bg-[#050808] p-7 md:p-9 flex flex-col gap-4">
              <span className="font-['Barlow_Semi_Condensed',sans-serif] text-[44px] leading-none text-[#50C1BA]">{String(i + 1).padStart(2, '0')}</span>
              <p className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.18em] text-white text-[15px]">{p.title}</p>
              <p className={TYPE.body}>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 02 Logo */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="logo" num="02" title="The logo">
          <p>One wordmark, drawn as a single unit: letterforms locked inside an open frame. It is never redrawn, reset in a font or separated from its frame. Choose a surface to preview each approved colourway.</p>
        </ChapterTitle>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-[16px] md:rounded-[24px] aspect-[16/10] flex items-center justify-center p-10 md:p-20 transition-colors duration-500 border border-gray-800" style={{ backgroundColor: guide.variants[surface].bg }}>
            <Mark guide={guide} color={guide.variants[surface].fg} className="max-w-[760px] transition-colors duration-500" />
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3" role="radiogroup" aria-label="Logo colourway">
            {guide.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                role="radio"
                aria-checked={surface === i}
                onClick={() => setSurface(i)}
                className={`text-left flex items-center gap-4 p-4 rounded-xl border transition-colors ${surface === i ? 'border-[#50C1BA] bg-white/[0.04]' : 'border-gray-800 hover:border-gray-600'}`}
              >
                <span className="w-16 h-10 rounded-md flex items-center justify-center px-2 border border-gray-700 shrink-0" style={{ backgroundColor: v.bg }}>
                  <Mark guide={guide} color={v.fg} />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.16em] text-white text-[13px]">{v.label}</span>
                  <Provenance kind={v.kind} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* 03 Clear space & minimum size */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="clear-space" num="03" title="Clear space & minimum size" kind="retrospective">
          <p>{guide.clearSpaceRule}</p>
        </ChapterTitle>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-[16px] md:rounded-[24px] border border-gray-800 bg-[#0b0b0b] p-8 md:p-16 flex flex-col gap-6">
            <div className="relative mx-auto w-full max-w-[720px]">
              <div className="relative" style={{ padding: pad }}>
                {showGuides && (
                  <>
                    <div aria-hidden="true" className="absolute inset-0 border border-dashed border-[#50C1BA]/70" />
                    <div aria-hidden="true" className="absolute border border-[#50C1BA]/40 bg-[#50C1BA]/[0.06]" style={{ inset: pad }} />
                    <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-0 flex items-center justify-center font-['Rajdhani',sans-serif] font-bold text-[12px] text-[#50C1BA]" style={{ height: pad }}>X</span>
                    <span aria-hidden="true" className="absolute top-1/2 -translate-y-1/2 left-0 flex items-center justify-center font-['Rajdhani',sans-serif] font-bold text-[12px] text-[#50C1BA]" style={{ width: pad }}>X</span>
                  </>
                )}
                <Mark guide={guide} color={primary.hex} />
              </div>
            </div>
            <button type="button" onClick={() => setShowGuides(s => !s)} aria-pressed={showGuides} className={`self-start ${TYPE.cta} text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 rounded-full px-5 py-2.5 transition-colors`}>
              {showGuides ? 'Hide' : 'Show'} construction guides
            </button>
          </div>
          <div className="lg:col-span-4 rounded-[16px] md:rounded-[24px] border border-gray-800 p-8 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-3">
              <p className={TYPE.caption}>Minimum size</p>
              <div className="flex items-end gap-8">
                <div className="flex flex-col gap-2">
                  <div style={{ width: guide.minSize.digitalPx }}><Mark guide={guide} color={primary.hex} /></div>
                  <span className={TYPE.meta}>{guide.minSize.digitalPx} px</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-['Barlow_Semi_Condensed',sans-serif] text-[40px] leading-none text-white">{guide.minSize.print}</span>
                  <span className={TYPE.meta}>Print width</span>
                </div>
              </div>
            </div>
            <p className={TYPE.body}>{guide.minSize.note}</p>
          </div>
        </div>
      </Section>

      {/* 04 Misuse */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="misuse" num="04" title="Incorrect usage" kind="retrospective">
          <p>Demonstrations built from the master artwork. Each one breaks the shape, contrast or legibility the mark depends on.</p>
        </ChapterTitle>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {misuse.map(m => (
            <li key={m.label} className="flex flex-col gap-3">
              <div className="relative rounded-[16px] aspect-[16/10] flex items-center justify-center p-10 overflow-hidden border border-gray-800" style={{ backgroundColor: m.bg }}>
                {m.render}
                <span aria-hidden="true" className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#D7263D] text-white flex items-center justify-center text-[15px] font-bold">×</span>
              </div>
              <p className={TYPE.caption}>{m.label}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 05 Colour */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="colour" num="05" title="Colour">
          <p>{guide.colourNote}</p>
        </ChapterTitle>
        <ul className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {guide.colours.map((c, i) => (
            <li key={c.hex} className={i === 0 ? 'md:col-span-6' : i === 1 ? 'md:col-span-4' : 'md:col-span-2'}>
              <button
                type="button"
                onClick={() => copy(c.hex)}
                className={`group w-full text-left rounded-[16px] md:rounded-[24px] border border-gray-800 overflow-hidden flex flex-col ${i === 0 ? 'min-h-[320px] md:min-h-[420px]' : 'min-h-[260px] md:min-h-[420px]'}`}
                style={{ backgroundColor: c.hex }}
                aria-label={`Copy ${c.name} ${c.hex}`}
              >
                <span className={`flex-1 p-6 md:p-8 flex flex-col justify-between ${c.dark ? 'text-white' : 'text-black'}`}>
                  <span className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[11px] tracking-[0.3em] opacity-70">{c.role}</span>
                  <span className="flex flex-col gap-3">
                    <span className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[26px] md:text-[34px] leading-none tracking-[0.04em]">{c.name}</span>
                    <span className="font-['Rajdhani',sans-serif] font-semibold text-[13px] tracking-[0.12em] leading-[1.7] opacity-80">
                      HEX {c.hex}<br />RGB {c.rgb}<br />CMYK {c.cmyk}
                    </span>
                    <span className="font-['Rajdhani',sans-serif] font-bold uppercase text-[10px] tracking-[0.3em] opacity-60 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                      {copied === c.hex ? 'Copied' : 'Click to copy HEX'}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="sr-only">{copied ? `${copied} copied to clipboard` : ''}</p>
        <div className="mt-6 flex h-3 rounded-full overflow-hidden" aria-hidden="true">
          <span className="flex-[6]" style={{ backgroundColor: primary.hex }} />
          <span className="flex-[3] border border-gray-700" style={{ backgroundColor: ink.hex }} />
          {guide.colours.slice(2).map(c => <span key={c.hex} className="flex-1" style={{ backgroundColor: c.hex }} />)}
        </div>
        <p className={`${TYPE.caption} mt-3`}>Proportion of use</p>
      </Section>

      {/* 06 Typography */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="type" num="06" title="Typography">
          <p>The wordmark is custom lettering — not a typeface — so it is only ever used as artwork. Supporting type takes its cue from the mark&apos;s cut corners and condensed width.</p>
        </ChapterTitle>
        <ul className="flex flex-col border-t border-gray-800">
          {guide.type.map(t => (
            <li key={t.role} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-8 md:py-10 border-b border-gray-800 items-baseline">
              <div className="md:col-span-3 flex flex-col gap-2">
                <p className={TYPE.caption}>{t.role}</p>
                <p className={TYPE.meta}>{t.spec}</p>
                <Provenance kind={t.kind} />
              </div>
              {t.mark ? (
                <div className="md:col-span-9 max-w-[520px] w-full"><Mark guide={guide} color={primary.hex} /></div>
              ) : (
                <p className={`md:col-span-9 text-white break-words ${t.className}`}>{t.sample}</p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {/* 07 Graphic language */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="elements" num="07" title="Graphic language">
          <p>The system is built from details already present in the mark and in how it was produced at events — not from added decoration.</p>
        </ChapterTitle>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guide.elements.map(e => (
            <li key={e.title} className="flex flex-col gap-4">
              <div className="rounded-[16px] md:rounded-[24px] aspect-square overflow-hidden border border-gray-800 bg-[#0b0b0b] flex items-center justify-center">
                {e.focus !== undefined ? (
                  <div
                    aria-hidden="true"
                    className="w-full h-full"
                    style={{
                      backgroundColor: primary.hex,
                      WebkitMaskImage: `url(${guide.mark})`,
                      maskImage: `url(${guide.mark})`,
                      WebkitMaskSize: '400% auto',
                      maskSize: '400% auto',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: `${((4 * e.focus - 0.5) / 3) * 100}% 50%`,
                      maskPosition: `${((4 * e.focus - 0.5) / 3) * 100}% 50%`,
                    }}
                  />
                ) : e.image ? (
                  <img src={e.image} alt={e.alt ?? ''} loading="lazy" className="w-full h-full object-cover" />
                ) : null}
              </div>
              <p className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.18em] text-white text-[14px]">{e.title}</p>
              <p className={TYPE.body}>{e.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 08 Imagery */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="imagery" num="08" title="Photography & imagery" kind="retrospective" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-gray-800 pt-8">
          {guide.imagery.map(im => (
            <div key={im.title} className="flex flex-col gap-2">
              <p className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.18em] text-white text-[14px]">{im.title}</p>
              <p className={TYPE.body}>{im.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 09 Applications */}
      <Section width="wide" pad="default" border="top">
        <ChapterTitle id="applications" num="09" title="Applications" kind="photograph">
          <p>Photographs of the identity as it was produced and used — print, merchandise, environmental and stage branding. Select an image to inspect it full screen.</p>
        </ChapterTitle>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {guide.applications.map((a, i) => (
            <li key={a.src} className={`flex flex-col gap-3 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <button
                type="button"
                onClick={() => setLightbox(i)}
                data-cursor="view"
                aria-label={`View ${a.alt}`}
                className={`relative w-full overflow-hidden rounded-[14px] md:rounded-[20px] border border-gray-800 ${a.frameClassName ?? 'aspect-[4/5]'}`}
              >
                <img src={a.src} alt={a.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]" />
              </button>
              <div className="flex flex-col gap-1">
                <p className="font-['Barlow',sans-serif] font-medium uppercase tracking-[0.16em] text-white text-[13px]">{a.label}</p>
                <p className={TYPE.caption}>{a.context}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <GalleryLightbox images={gallery} startIndex={lightbox ?? 0} isOpen={lightbox !== null} onClose={() => setLightbox(null)} />
    </div>
  );
}
