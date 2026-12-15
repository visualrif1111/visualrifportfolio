'use client';

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../motion/useReducedMotion';
import { FadeIn } from '../motion/FadeIn';
import { usePageTransition } from '../transition/PageTransition';
import { EASE, TYPE } from '../../design/tokens';

const PROJECT = {
  'diversion-audio': { title: 'Diversion Audio', to: '/projects/diversion-audio' },
  uniestate: { title: 'UNIESTATE UK', to: '/projects/uniestate-uk' },
  moncks: { title: 'Moncks of Dover Street', to: '/projects/moncks-of-dover-street' },
  jma: { title: 'JMA Customs', to: '/projects/jma-customs' },
  investinuk: { title: 'INVESTINUK', to: '/projects/investinuk' },
  swiftrooms: { title: 'SWIFTROOMS', to: '/projects/swiftrooms' },
  'hairy-bastard': { title: 'The Hairy Bastard', to: '/projects/the-hairy-bastard' },
} as const;
type ProjectId = keyof typeof PROJECT;

const STAGES: { title: string; text: string; example: string; project: ProjectId }[] = [
  { title: 'Discover', text: 'Understand the business, audience and creative challenge.', example: 'Moncks of Dover Street began with the sitemap, functional specification, brand guidelines and interiors, before a single screen.', project: 'moncks' },
  { title: 'Define', text: 'Establish the objectives and strategic direction.', example: 'For INVESTINUK, “earn trust, then ask” set the order of every page.', project: 'investinuk' },
  { title: 'Explore', text: 'Develop concepts, visual references and creative possibilities.', example: 'Diversion Audio explored complex emblems first, then stripped back to the lettering.', project: 'diversion-audio' },
  { title: 'Design', text: 'Translate ideas into considered visual experiences.', example: 'The Hairy Bastard turned “a portrait and a postcode” into a mark and a card.', project: 'hairy-bastard' },
  { title: 'Refine', text: 'Collaborate, respond to feedback and strengthen the work.', example: 'On SWIFTROOMS, a working prototype gave the director something concrete to respond to.', project: 'swiftrooms' },
  { title: 'Deliver', text: 'Bring the creative direction to life across relevant channels.', example: 'UNIESTATE carried one direction from the website into a series of campaign films.', project: 'uniestate' },
];

interface Discipline {
  id: string;
  label: string;
  experience: string;
  examples: ProjectId[];
  tools: string[];
  connects: { to: string; how: string }[];
}

const DISCIPLINES: Discipline[] = [
  { id: 'branding', label: 'Branding', experience: 'Identities from research and concept to applications: a music collective, a barbershop and my own 3D studio.', examples: ['diversion-audio', 'jma'], tools: ['Adobe Creative Cloud', 'Figma', 'Sketchbook'], connects: [{ to: 'strategy', how: 'A mark only works if it means something to its audience.' }, { to: 'graphic', how: 'The identity becomes the system every layout draws from.' }, { to: 'motion', how: 'Brands now move: logos, type and colour need to work in time too.' }] },
  { id: 'graphic', label: 'Graphic design', experience: 'Layout, typography and production-ready artwork, from my start in a print environment onwards.', examples: ['hairy-bastard', 'uniestate'], tools: ['Adobe Creative Cloud', 'Figma'], connects: [{ to: 'print', how: 'Good layout survives the move from screen to paper.' }, { to: 'uxui', how: 'Hierarchy and type do the same job in an interface.' }] },
  { id: 'strategy', label: 'Creative strategy', experience: 'Positioning and page structure that explain the “why” behind design decisions.', examples: ['investinuk', 'swiftrooms'], tools: ['Research', 'Sitemaps', 'Functional specifications'], connects: [{ to: 'uxui', how: 'Structure is a strategic decision, not only a layout one.' }, { to: 'branding', how: 'Positioning decides what the brand should feel like.' }] },
  { id: 'uxui', label: 'UX / UI', experience: 'Responsive websites and enquiry journeys for hospitality, property and interiors brands.', examples: ['moncks', 'uniestate'], tools: ['Figma', 'Figma Make', 'Sketch', 'Zeplin', 'Claude Code', 'Next.js', 'React', 'Tailwind CSS', 'VS Code', 'GitHub', 'Vercel'], connects: [{ to: 'dev', how: 'Knowing how it is built keeps the design honest.' }, { to: 'strategy', how: 'Every journey serves a commercial goal.' }] },
  { id: 'motion', label: 'Motion graphics', experience: 'Short vertical campaign films and moving visuals built from a client’s own photography.', examples: ['uniestate', 'swiftrooms'], tools: ['Storyboarding', 'Code-driven motion templates'], connects: [{ to: 'branding', how: 'Type and colour carried into time keep a campaign recognisable.' }, { to: '3d', how: 'Rendered scenes become the raw material for film.' }] },
  { id: '3d', label: '3D design', experience: 'Jewellery, clothing and vehicle liveries modelled and textured for a real-time game environment.', examples: ['jma'], tools: ['Blender', '3ds Max', 'UV mapping & texturing'], connects: [{ to: 'motion', how: '3D assets feed directly into moving image.' }, { to: 'branding', how: 'Products carry the brand into the world.' }] },
  { id: 'print', label: 'Editorial & print', experience: 'Print design and finishing, from early studio work to spot UV business cards.', examples: ['hairy-bastard'], tools: ['Adobe Creative Cloud', 'Print specification'], connects: [{ to: 'graphic', how: 'Print discipline makes digital layouts sharper too.' }, { to: 'branding', how: 'Finishes like spot UV make an idea physical.' }] },
  { id: 'dev', label: 'Digital development', experience: 'Front-end builds that keep design intent intact, from first layout to launch.', examples: ['investinuk', 'uniestate'], tools: ['React', 'Next.js', 'Tailwind CSS', 'Sanity', 'Vercel'], connects: [{ to: 'uxui', how: 'Smoother handoff, fewer surprises.' }, { to: 'motion', how: 'Interaction is motion design too.' }] },
];

const QUALITIES = [
  { title: 'Creative versatility', text: 'Working across disciplines and understanding how they connect.', proof: 'Brand at Diversion Audio, 3D at JMA Customs, web and film at UNIESTATE.' },
  { title: 'Conceptual thinking', text: 'Developing ideas and translating strategy into visual communication.', proof: 'A portrait and a postcode for The Hairy Bastard; chevrons that “divert” for Diversion Audio.' },
  { title: 'Commercial awareness', text: 'Design that supports real business objectives and customer needs.', proof: 'INVESTINUK’s page order earns trust before asking for an enquiry.' },
  { title: 'Collaboration', text: 'Valuing different creative perspectives and constructive feedback.', proof: 'Moncks of Dover Street, designed with senior creatives and developers at Verb Brands.' },
  { title: 'Ownership', text: 'Taking responsibility for projects from initial concept to completion.', proof: 'Stepping into SWIFTROOMS midway and giving it a clear direction.' },
  { title: 'Curiosity', text: 'Learning new techniques, exploring creative technology and developing the craft.', proof: 'Teaching myself 3D for JMA Customs; prototyping with new tools on SWIFTROOMS.' },
];

const AI_NOTE = 'AI supports parts of my workflow, such as research, early prototyping and repetitive production tasks. Ideas, creative decisions and final craft stay with me.';

const pad = (n: number) => String(n + 1).padStart(2, '0');

function ProjectLink({ id }: { id: ProjectId }) {
  const go = usePageTransition();
  const p = PROJECT[id];
  return (
    <a
      href={p.to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(p.to, { kind: 'title', label: p.title });
      }}
      className={`${TYPE.cta} text-[11px] inline-flex items-center gap-2 text-white hover:text-[#50C1BA] focus-visible:text-[#50C1BA] transition-colors`}
    >
      {p.title}
      <span aria-hidden>→</span>
    </a>
  );
}

function Process() {
  return (
    <section aria-labelledby="process-title" className="pt-8 md:pt-16 pb-32 md:pb-48">
      <FadeIn>
        <p className={`${TYPE.label} mb-6 md:mb-8`}>How I work</p>
        <h2 id="process-title" className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[34px] sm:text-[44px] md:text-[64px] lg:text-[76px] leading-[0.98] tracking-[0.02em] max-w-[22ch]">
          Design is more than how something looks.
          <span className="block text-gray-500 mt-2 md:mt-3">It’s how effectively an idea communicates.</span>
        </h2>
      </FadeIn>

      <ol className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-gray-800">
        {STAGES.map((s, i) => (
          <li key={s.title} className="group relative border-b border-gray-800 md:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r">
            <FadeIn delay={(i % 3) * 0.08} className="h-full flex flex-col p-6 md:p-8 lg:p-10">
              <span aria-hidden className="absolute left-0 top-[-1px] h-px w-0 bg-[#50C1BA] transition-[width] duration-700 group-hover:w-full" />
              <div className="flex items-baseline justify-between mb-6 md:mb-8">
                <h3 className="font-['Barlow',sans-serif] font-medium uppercase text-[24px] md:text-[28px] tracking-[0.16em]">{s.title}</h3>
                <span className={TYPE.caption}>{pad(i)}</span>
              </div>
              <p className={`${TYPE.body} text-gray-200`}>{s.text}</p>
              <div className="mt-auto pt-8">
                <p className={`${TYPE.caption} mb-3`}>In practice</p>
                <p className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.6] text-gray-400 mb-5">{s.example}</p>
                <ProjectLink id={s.project} />
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  );
}

const C = 300;
const R = 210;

function Disciplines() {
  const [sel, setSel] = React.useState(0);
  const reduce = useReducedMotion();
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const d = DISCIPLINES[sel];
  const indexOf = (id: string) => DISCIPLINES.findIndex((x) => x.id === id);

  const pos = React.useMemo(
    () =>
      DISCIPLINES.map((_, k) => {
        const a = ((-90 + k * (360 / DISCIPLINES.length)) * Math.PI) / 180;
        return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
      }),
    [],
  );

  const links = React.useMemo(() => {
    const seen = new Set<string>();
    const out: [number, number][] = [];
    DISCIPLINES.forEach((x, i) =>
      x.connects.forEach((c) => {
        const j = indexOf(c.to);
        const k = [i, j].sort().join('|');
        if (!seen.has(k)) {
          seen.add(k);
          out.push([i, j]);
        }
      }),
    );
    return out;
  }, []);

  const related = new Set(d.connects.map((c) => indexOf(c.to)));
  DISCIPLINES.forEach((x, i) => x.connects.some((c) => c.to === d.id) && related.add(i));

  const onKey = (e: React.KeyboardEvent, list: React.RefObject<(HTMLButtonElement | null)[]>) => {
    const n = DISCIPLINES.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (sel + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (sel - 1 + n) % n
      : e.key === 'Home' ? 0
      : e.key === 'End' ? n - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    setSel(next);
    list.current?.[next]?.focus();
  };

  const tabProps = (i: number) => ({
    role: 'tab' as const,
    id: `discipline-tab-${DISCIPLINES[i].id}`,
    'aria-selected': i === sel,
    'aria-controls': 'discipline-panel',
    tabIndex: i === sel ? 0 : -1,
    onClick: () => setSel(i),
  });

  return (
    <section aria-labelledby="disciplines-title" className="pb-32 md:pb-48">
      <FadeIn className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-8 items-end">
        <div className="lg:col-span-8">
          <p className={`${TYPE.label} mb-6 md:mb-8`}>Disciplines</p>
          <h2 id="disciplines-title" className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[34px] sm:text-[44px] md:text-[64px] lg:text-[76px] leading-[0.98] tracking-[0.02em]">
            Different disciplines.
            <span className="block text-gray-500 mt-2 md:mt-3">One creative mindset.</span>
          </h2>
        </div>
        <p className={`${TYPE.body} lg:col-span-4`}>
          Eight disciplines, one practice. Select one to see where I’ve used it, the tools involved and how it feeds the others.
        </p>
      </FadeIn>

      <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
        <div className="lg:col-span-7">
          <div role="tablist" aria-label="Disciplines" aria-orientation="horizontal" className="md:hidden flex flex-wrap gap-2" onKeyDown={(e) => onKey(e, mobileTabs)}>
            {DISCIPLINES.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => { mobileTabs.current[i] = el; }}
                {...tabProps(i)}
                id={`discipline-chip-${x.id}`}
                className={`font-['Rajdhani',sans-serif] font-semibold uppercase text-[11px] tracking-[0.2em] px-3 py-2 border transition-colors ${i === sel ? 'bg-[#50C1BA] border-[#50C1BA] text-black' : related.has(i) ? 'border-[#50C1BA]/60 text-white' : 'border-gray-700 text-gray-400'}`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block relative mx-auto w-full max-w-[420px] xl:max-w-[460px] aspect-square my-10">
            <svg viewBox="0 0 600 600" className="absolute inset-0 w-full h-full" aria-hidden>
              <circle cx={C} cy={C} r={R} fill="none" stroke="#1F2A2A" strokeDasharray="2 6" />
              <circle cx={C} cy={C} r={R * 0.42} fill="none" stroke="#1F2A2A" />
              {links.map(([a, b]) => {
                const on = a === sel || b === sel;
                return (
                  <motion.line
                    key={`${a}-${b}`}
                    x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y}
                    stroke={on ? '#50C1BA' : '#2A3535'}
                    strokeWidth={on ? 1.5 : 1}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.55 }}
                    transition={{ duration: reduce ? 0 : 0.4 }}
                  />
                );
              })}
              {pos.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={i === sel ? 7 : 4} fill={i === sel || related.has(i) ? '#50C1BA' : '#4B5563'} />
              ))}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={d.id}
                  initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE.soft }}
                  className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[13px] lg:text-[15px] tracking-[0.3em] text-gray-500 text-center max-w-[140px]"
                >
                  {pad(sel)} / {pad(DISCIPLINES.length - 1)}
                </motion.span>
              </AnimatePresence>
            </div>
            <div role="tablist" aria-label="Disciplines" onKeyDown={(e) => onKey(e, tabs)}>
              {DISCIPLINES.map((x, i) => {
                const p = pos[i];
                const left = p.x < C - 10;
                const right = p.x > C + 10;
                return (
                  <button
                    key={x.id}
                    ref={(el) => { tabs.current[i] = el; }}
                    {...tabProps(i)}
                    style={{ left: `${(p.x / 600) * 100}%`, top: `${(p.y / 600) * 100}%` }}
                    className={`absolute whitespace-nowrap font-['Rajdhani',sans-serif] font-semibold uppercase text-[12px] lg:text-[13px] tracking-[0.22em] px-3 py-2 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#50C1BA] ${
                      left ? '-translate-x-full -translate-y-1/2 -ml-3' : right ? 'translate-x-0 -translate-y-1/2 ml-3' : p.y < C ? '-translate-x-1/2 -translate-y-full -mt-3' : '-translate-x-1/2 mt-3'
                    } ${i === sel ? 'text-[#50C1BA]' : related.has(i) ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    {x.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div id="discipline-panel" role="tabpanel" aria-labelledby={`discipline-tab-${d.id}`} tabIndex={0} className="lg:col-span-5 lg:pt-6 focus-visible:outline-none">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE.soft }}
            >
              <h3 className={`${TYPE.heading} mb-5`}>{d.label}</h3>
              <p className={TYPE.lead}>{d.experience}</p>

              <dl className="mt-10 space-y-8">
                <div>
                  <dt className={`${TYPE.caption} mb-3`}>Seen in</dt>
                  <dd className="flex flex-wrap gap-x-6 gap-y-3">
                    {d.examples.map((id) => <ProjectLink key={id} id={id} />)}
                  </dd>
                </div>
                <div>
                  <dt className={`${TYPE.caption} mb-3`}>Tools</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {d.tools.map((t) => (
                        <li key={t} className="font-['Rajdhani',sans-serif] font-medium uppercase text-[11px] tracking-[0.2em] text-gray-300 border border-gray-700 px-3 py-1.5">{t}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className={`${TYPE.caption} mb-3`}>Connects to</dt>
                  <dd>
                    <ul className="border-t border-gray-800">
                      {d.connects.map((c) => {
                        const j = indexOf(c.to);
                        return (
                          <li key={c.to} className="border-b border-gray-800">
                            <button
                              onClick={() => setSel(j)}
                              className="w-full text-left py-4 group/connect flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                            >
                              <span className="font-['Rajdhani',sans-serif] font-semibold uppercase text-[12px] tracking-[0.22em] text-white group-hover/connect:text-[#50C1BA] transition-colors sm:w-[170px] shrink-0">
                                {DISCIPLINES[j].label} <span aria-hidden>→</span>
                              </span>
                              <span className="font-['Lato',sans-serif] font-light text-[15px] leading-[1.55] text-gray-400">{c.how}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <FadeIn className="mt-16 md:mt-24 border-l border-[#50C1BA] pl-5 md:pl-6 max-w-[720px]">
        <p className={`${TYPE.caption} mb-3`}>On AI</p>
        <p className={TYPE.body}>{AI_NOTE}</p>
      </FadeIn>
    </section>
  );
}

function Qualities() {
  return (
    <section aria-labelledby="qualities-title" className="pb-32 md:pb-48">
      <FadeIn>
        <p className={`${TYPE.label} mb-6 md:mb-8`}>What I bring</p>
        <h2 id="qualities-title" className="font-['Barlow_Semi_Condensed',sans-serif] font-medium uppercase text-[34px] sm:text-[44px] md:text-[64px] lg:text-[76px] leading-[0.98] tracking-[0.02em] max-w-[14ch]">
          Six qualities, shown in the work.
        </h2>
      </FadeIn>
      <ul className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 md:gap-y-16">
        {QUALITIES.map((q, i) => (
          <li key={q.title}>
            <FadeIn delay={(i % 3) * 0.08}>
              <div className="flex items-baseline gap-4 border-t border-gray-800 pt-5 mb-5">
                <span className={TYPE.label}>{pad(i)}</span>
                <h3 className="font-['Barlow',sans-serif] font-medium uppercase text-[20px] md:text-[22px] tracking-[0.14em]">{q.title}</h3>
              </div>
              <p className={TYPE.body}>{q.text}</p>
              <p className="mt-4 font-['Lato',sans-serif] font-light italic text-[15px] leading-[1.6] text-gray-500">{q.proof}</p>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Approach() {
  return (
    <div id="approach">
      <Process />
      <Disciplines />
      <Qualities />
    </div>
  );
}
