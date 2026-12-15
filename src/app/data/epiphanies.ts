import imgComposite from '../../imports/the-epiphanies/original/sleeve-composite.webp';
import imgTree from '../../imports/the-epiphanies/original/tree-of-life.webp';
import imgMother from '../../imports/the-epiphanies/original/mother-nature.webp';
import imgEye from '../../imports/the-epiphanies/original/eye-of-peace.webp';
import imgDoves from '../../imports/the-epiphanies/original/doves-of-infinity.webp';
import imgFigure from '../../imports/the-epiphanies/stage-1/figure-full.webp';
import imgShoulderDark from '../../imports/the-epiphanies/stage-1/sleeve-shoulder-dark.webp';
import imgFront from '../../imports/the-epiphanies/stage-1/sleeve-front.webp';
import imgViolet from '../../imports/the-epiphanies/stage-1/sleeve-violet.webp';
import imgUpperLight from '../../imports/the-epiphanies/stage-1/sleeve-upper-arm-light.webp';
import imgInner from '../../imports/the-epiphanies/stage-1/sleeve-inner-arm.webp';
import imgRaised from '../../imports/the-epiphanies/stage-1/sleeve-raised-arm.webp';

export const EPI = {
  obsidian: '#050505',
  graphite: '#3A3A3A',
  ivory: '#EEF0EC',
  violet: '#5E2791',
  emerald: '#5FC232',
} as const;

export type SymbolId = 'life' | 'reflection' | 'harmony' | 'eternity';

export interface Swatch {
  hex: string;
  name: string;
}

export interface EpiSymbol {
  id: SymbolId;
  theme: string;
  motif: string;
  image: string;
  alt: string;
  /** Verbatim from the June 2025 concept document. */
  source: string;
  meaning: string;
  role: string;
  /** Colour scheme as specified in the 2025 concept document (screen values read from the PDF). */
  palette: Swatch[];
  paletteNote: string;
  /** Node position on the symbol map, in % of the map box. */
  node: { x: number; y: number };
}

const BLACK = { hex: '#100F0D', name: 'Black' };
const WHITE = { hex: '#FFFFFF', name: 'White' };

export const SYMBOLS: EpiSymbol[] = [
  {
    id: 'life',
    theme: 'Life',
    motif: 'The Tree of Life',
    image: imgTree,
    alt: 'Original Tree of Life artwork — an engraved tree beneath a pale sun and birds',
    source:
      'At the center is a tree, representing life in its most natural form. Its roots ground me, its branches stretch across the design, tying everything together.',
    meaning: 'Resilience: the strength to stay rooted during change, and the willingness to keep growing.',
    role: 'The background layer. It passes behind every other illustration and holds the meanings together.',
    palette: [WHITE, BLACK],
    paletteNote: 'Black and white only.',
    node: { x: 50, y: 88 },
  },
  {
    id: 'reflection',
    theme: 'Reflection',
    motif: 'Mother Nature',
    image: imgMother,
    alt: 'Original Mother Nature artwork — a serene profile in spectrum colour, enclosed by engraved botanical forms',
    source: 'Concept — facing towards myself.',
    meaning: 'An inward-facing moment: the human figure and the natural world meeting in one form.',
    role: 'The highest point of the composition, and the only area allowed full colour.',
    palette: [
      { hex: '#5E2791', name: 'Violet' },
      { hex: '#3B4BA7', name: 'Blue' },
      { hex: '#5FC232', name: 'Green' },
      { hex: '#ED1D24', name: 'Red' },
      { hex: '#EFEE0E', name: 'Yellow' },
      WHITE,
      BLACK,
    ],
    paletteNote: 'Only around the face of Mother Nature.',
    node: { x: 26, y: 16 },
  },
  {
    id: 'harmony',
    theme: 'Harmony',
    motif: 'The Eye of Peace',
    image: imgEye,
    alt: 'Original Eye of Peace artwork — an engraved eye whose iris holds a peace symbol in violet and green',
    source:
      'Behind the tree is the Eye of Peace — a symbol of clarity and intention. It reflects what I want most in life: calm, balance, and understanding.',
    meaning: 'Clarity and intention — and an implied message to the viewer: I come in peace.',
    role: 'The focal point. It sits at the centre of the sleeve, behind the tree.',
    palette: [
      { hex: '#5E2791', name: 'Violet' },
      WHITE,
      { hex: '#5FC232', name: 'Green' },
    ],
    paletteNote: 'Black and white, with secondary colour on the iris, pupil and sclera.',
    node: { x: 74, y: 44 },
  },
  {
    id: 'eternity',
    theme: 'Eternity',
    motif: 'The Doves of Infinity',
    image: imgDoves,
    alt: 'Original Doves of Infinity artwork — two engraved doves bound by an infinity ribbon',
    source: 'To me, they represent the idea of soulmates, not just in love, but in any bond that feels timeless.',
    meaning: 'A connection that continues beyond a single lifetime.',
    role: 'The lowest motif, flying through the branches towards the forearm.',
    palette: [WHITE, BLACK],
    paletteNote: 'Black and white only.',
    node: { x: 28, y: 66 },
  },
];

export interface PaletteGroup {
  id: string;
  label: string;
  swatches: Swatch[];
  body: string;
}

/** Sampled in 2026 from the source artwork and photographs — not part of the original brief. */
export const PALETTE: PaletteGroup[] = [
  {
    id: 'mono',
    label: 'Black & white',
    swatches: [
      { hex: '#020202', name: 'Obsidian' },
      { hex: '#151714', name: 'Ink' },
      { hex: '#EEF0EC', name: 'Bone' },
    ],
    body: 'The tree, the doves and the eye are drawn in black and white. Monochrome is what keeps a sleeve made of separate symbols reading as one continuous piece.',
  },
  {
    id: 'graphite',
    label: 'Graphite tones',
    swatches: [
      { hex: '#232222', name: 'Charcoal' },
      { hex: '#4C4C4D', name: 'Graphite' },
      { hex: '#747576', name: 'Lead' },
      { hex: '#9C9C9C', name: 'Ash' },
      { hex: '#C4C3C2', name: 'Silver' },
    ],
    body: 'Between the extremes, an engraved mid-tone range carries the form: canopy, feathers, eyelashes. These steps are what read as depth once the work sits on a curved arm.',
  },
  {
    id: 'skin',
    label: 'Skin & negative space',
    swatches: [
      { hex: '#9C4436', name: 'Skin, warm light' },
      { hex: '#C16B41', name: 'Highlight' },
      { hex: '#17161A', name: 'Shadow' },
    ],
    body: 'On skin, the lightest value is the skin itself. Sampled from the photographs of the current tattoo, these tones are the negative space the black-and-grey work is designed around.',
  },
  {
    id: 'violet-green',
    label: 'Violet & green',
    swatches: [
      { hex: '#7B3670', name: 'Iris violet' },
      { hex: '#6F954D', name: 'Iris green' },
      { hex: '#4D8D49', name: 'Deep green' },
    ],
    body: 'Colour enters at the iris only. Violet and green turn the peace symbol into the one point the eye returns to.',
  },
  {
    id: 'spectrum',
    label: 'Spectrum accents',
    swatches: [
      { hex: '#933D8C', name: 'Magenta' },
      { hex: '#555A9D', name: 'Indigo' },
      { hex: '#71A2D1', name: 'Sky' },
      { hex: '#4AA8AC', name: 'Teal' },
      { hex: '#3F9A3C', name: 'Leaf' },
      { hex: '#B2B75A', name: 'Lime' },
      { hex: '#AB8153', name: 'Ochre' },
      { hex: '#904947', name: 'Clay' },
    ],
    body: 'The full spectrum is held back for the face of Mother Nature — the inward-facing motif. Everywhere else, colour would compete; here it marks meaning.',
  },
];

export interface Angle {
  src: string;
  label: string;
  alt: string;
}

/** Stage 1 digital mock-ups from the 2025 concept document, ordered as a walk around the figure. */
export const ANGLES: Angle[] = [
  { src: imgFigure, label: 'Full figure', alt: 'Digital mock-up: full figure in a bucket hat, the sleeve on the left arm' },
  { src: imgShoulderDark, label: 'Shoulder', alt: 'Digital mock-up: the sleeve from the shoulder down, low light' },
  { src: imgFront, label: 'Front', alt: 'Digital mock-up: front view of the upper arm and forearm' },
  { src: imgViolet, label: 'Outer arm', alt: 'Digital mock-up: outer arm against a violet backdrop, Mother Nature at the shoulder' },
  { src: imgUpperLight, label: 'Upper arm', alt: 'Digital mock-up: close view of the upper arm with the Eye of Peace' },
  { src: imgInner, label: 'Inner arm', alt: 'Digital mock-up: the inner arm, eye and Mother Nature in sequence' },
  { src: imgRaised, label: 'Raised arm', alt: 'Digital mock-up: arm raised, showing the doves at the forearm' },
];

export const COMPOSITE = imgComposite;
