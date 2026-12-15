import type { BrandGuide } from '../../components/brand/BrandGuidelines';
import wordmark from '../../../imports/DiversionAudio-guidelines/wordmark-mask.png';
import imgFlag from '../../../imports/DiversionAudio-4/5076c920b44bfc19718193c5c9d3d5986930647f.png';
import imgPlacard from '../../../imports/DiversionAudio-4/af601e4409469c0bbed2c6dedc02618c64526c06.png';
import imgTee from '../../../imports/DiversionAudio-4/2279679ffd7397c799a28fac535f100bec52299d.webp';
import imgBooth from '../../../imports/DiversionAudio-4/19c5a640c9e29697cb9cbc71687502f5fbe08a50.webp';
import imgNeon from '../../../imports/DiversionAudio-1/25baab767008e412ec6080c8489a5ead9a84c86a.webp';
import imgStage from '../../../imports/DiversionAudio-1/546fb9410db4c7084440748ba320462c76e6a1cb.webp';
import imgHaze from '../../../imports/DiversionAudio-1/333e331023b62674cf332c805e83fca54fef8c45.webp';

export const DIVERSION_GUIDE: BrandGuide = {
  name: 'Diversion',
  mark: wordmark,
  ratio: 2400 / 456,
  clearSpace: 0.48,
  clearSpaceRule:
    'X is the height of the letterforms inside the frame. Keep at least X clear on every side of the logo, measured from the outer edge of the frame — including the chevron that breaks out at the top and the hook below it. Nothing else enters that space: no type, image edges or other marks.',
  provenance:
    'The logo, its secondary monogram and the colourways below come from the original 2024 identity artwork. The rules — clear space, minimum size, misuse, print values and supporting type — were written in 2026 from that artwork and from how the identity has been produced at events. They were not part of the original commission.',
  overview: [
    { label: 'Who it is for', text: 'A London Drum & Bass collective running underground nights, with a presence on festival sites including Boomtown Fair and club nights including Volks.' },
    { label: 'Positioning', text: 'Of the scene, not decorating it. The identity sits alongside the label marks the audience already knows — bold, single-colour and confident at any size.' },
    { label: 'The idea', text: 'Diversion means redirecting people back to the music. The chevron that cuts through the frame, and the hook that turns back on itself, guide the eye back into the word.' },
  ],
  principles: [
    { title: 'One colour, full strength', text: 'The mark is always a single flat colour on a contrasting field — amber and black first. No tints, gradients or outlines.' },
    { title: 'The frame is the brand', text: 'Letters and frame are one unit. The frame carries the movement; the letters carry the name. Neither is used without the other.' },
    { title: 'Built for distance', text: 'It has to read across a festival field, on a DJ booth in haze and at avatar size. Simplicity was chosen over detail so it survives every one of those.' },
  ],
  variants: [
    { label: 'Black on amber — primary', fg: '#000000', bg: '#FFBA00', kind: 'original' },
    { label: 'Amber on black — reversed', fg: '#FFBA00', bg: '#000000', kind: 'original' },
    { label: 'White on black — mono', fg: '#FFFFFF', bg: '#000000', kind: 'original' },
    { label: 'Black on white — mono', fg: '#000000', bg: '#FFFFFF', kind: 'original' },
  ],
  minSize: {
    digitalPx: 120,
    print: '30 mm',
    note: 'Below these widths the gap between frame and letters fills in. For smaller spaces — favicons, wristbands, stickers — use the DVS monogram instead.',
  },
  colours: [
    { name: 'Diversion Amber', role: 'Primary', hex: '#FFBA00', rgb: '255 186 0', cmyk: '0 27 100 0', dark: false },
    { name: 'Black', role: 'Primary', hex: '#000000', rgb: '0 0 0', cmyk: '60 40 40 100', dark: true },
    { name: 'White', role: 'Secondary', hex: '#FFFFFF', rgb: '255 255 255', cmyk: '0 0 0 0', dark: false },
  ],
  colourNote:
    'Amber is sampled from the master logo artwork; the 2024 colour tests also tried a deeper orange and a lemon yellow before amber was used. CMYK values are calculated conversions (rich black for large solid areas) and should be proofed before any print run. Click a swatch to copy its HEX.',
  type: [
    { role: 'Wordmark', className: "font-['Barlow_Semi_Condensed',sans-serif] font-semibold uppercase text-[34px] md:text-[56px] tracking-[0.08em] leading-none text-gray-500", sample: 'Diversion wordmark', spec: 'Custom lettering · artwork only', kind: 'original', mark: true },
    { role: 'Headline', className: "font-['Barlow_Semi_Condensed',sans-serif] font-semibold uppercase text-[40px] md:text-[72px] tracking-[0.02em] leading-[0.9]", sample: 'Diversion presents', spec: 'Barlow Semi Condensed · SemiBold · caps', kind: 'retrospective' },
    { role: 'Line-up & info', className: "font-['Rajdhani',sans-serif] font-bold uppercase text-[22px] md:text-[32px] tracking-[0.18em] leading-[1.2]", sample: 'Sat 14 · Doors 22:00 · Volks', spec: 'Rajdhani · Bold · tracked caps', kind: 'retrospective' },
    { role: 'Body', className: "font-['Lato',sans-serif] font-light text-[17px] md:text-[20px] leading-[1.6] text-gray-300 normal-case", sample: 'Underground Drum & Bass, jungle and the people who keep it going.', spec: 'Lato · Light · sentence case', kind: 'retrospective' },
  ],
  elements: [
    { title: 'The breakout chevron', text: 'The V pushes up through the frame. It is the most energetic part of the mark and can be used on its own as a directional cue — pointing to a stage, a door or a ticket link.', focus: 0.28 },
    { title: 'The return hook', text: 'Under the S the frame breaks and turns back on itself: the “diversion”. Used as a motif, it signals a turn — a change of room, a next event, a swipe.', focus: 0.75 },
    { title: 'Hazard stripe', text: 'Event placards were finished with a black-and-amber hazard border — a natural extension of the palette that reads as signage from a distance.', image: imgPlacard, alt: 'Diversion placard with a hazard-stripe border at Boomtown Fair' },
  ],
  imagery: [
    { title: 'Low light, one colour', text: 'Photograph the scene as it is: haze, darkness and a single dominant lighting colour. The logo should appear in the scene — on a booth, a flag, a shirt — rather than laid over it.' },
    { title: 'People over production', text: 'Crowd hands, DJs mid-mix and MCs on the mic. Faces can stay in shadow; the energy matters more than the portrait.' },
    { title: 'Daylight on site', text: 'At festivals, use the sky and the site architecture. Amber holds its own against blue sky and festival colour, so let the flag or placard sit in frame.' },
    { title: 'Avoid', text: 'Stock rave imagery, heavy filters, lens flare added in post, and images where the mark is too small to recognise.' },
  ],
  applications: [
    { src: imgBooth, alt: 'Illuminated Diversion logo on the DJ booth fascia', label: 'Stage — booth fascia', context: 'Back-lit panel · club night', kind: 'photograph', frameClassName: 'aspect-square' },
    { src: imgNeon, alt: 'Diversion logo as an LED sign above the dance floor', label: 'Environmental — LED sign', context: 'Club night', kind: 'photograph' },
    { src: imgTee, alt: 'DJ wearing an amber Diversion T-shirt', label: 'Merchandise — T-shirt', context: 'Black on amber print', kind: 'photograph' },
    { src: imgFlag, alt: 'Diversion flag flying at Boomtown Fair', label: 'Festival — flag', context: 'Boomtown Fair', kind: 'photograph' },
    { src: imgPlacard, alt: 'Diversion placard with QR code at Boomtown Fair', label: 'Print — placard', context: 'Boomtown Fair', kind: 'photograph' },
    { src: imgStage, alt: 'MC on stage in front of the Diversion booth', label: 'Stage — in use', context: 'Club night', kind: 'photograph' },
    { src: imgHaze, alt: 'DJ under amber light with the Diversion booth panel', label: 'Stage — in haze', context: 'Club night', kind: 'photograph' },
  ],
};
