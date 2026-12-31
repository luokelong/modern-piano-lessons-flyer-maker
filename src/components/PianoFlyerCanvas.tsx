import React from 'react';
import type {
  HostTier,
  PaperConfig,
  PianoStyle,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp monochrome flyer with subtle piano-key backdrop',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#D9D9D9]'],
  },
  {
    id: 'warm-ivory',
    name: 'Warm Ivory & Brass',
    description: 'Archival ivory sheet with espresso ink & brass accents',
    isPro: true,
    swatchClasses: ['bg-[#FBF7F0]', 'bg-[#261E1A]', 'bg-[#B08238]'],
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    description: 'Pearl-white recital layout with deep navy & gold details',
    isPro: true,
    swatchClasses: ['bg-[#F8FAFC]', 'bg-[#13294B]', 'bg-[#C49A45]'],
  },
  {
    id: 'sage-studio',
    name: 'Sage Studio',
    description: 'Soft eucalyptus paper with forest charcoal & sage motifs',
    isPro: true,
    swatchClasses: ['bg-[#F4F7F4]', 'bg-[#1F352A]', 'bg-[#769581]'],
  },
];

interface FlyerVectorPalette {
  pageFill: string;
  headingFill: string;
  taglineFill: string;
  bodyFill: string;
  mutedFill: string;
  calloutFill: string;
  calloutRule: string;
  pianoBody: string;
  pianoPanel: string;
  pianoTrim: string;
  keyWhite: string;
  keyDivider: string;
  keyFront: string;
  pedalFill: string;
  clefPrimary: string;
  clefAccent: string;
  backdropKeyFill: string;
  backdropLine: string;
  bannerFill: string;
  bannerStroke: string;
  bannerCtaFill: string;
  bannerContactFill: string;
  cutLineStroke: string;
  tabTextFill: string;
  tabMutedFill: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headingFill: '#111111',
    taglineFill: '#2B2B2B',
    bodyFill: '#111111',
    mutedFill: '#4A4A4A',
    calloutFill: '#333333',
    calloutRule: '#888888',
    pianoBody: '#141414',
    pianoPanel: '#222222',
    pianoTrim: '#404040',
    keyWhite: '#FFFFFF',
    keyDivider: '#9A9A9A',
    keyFront: '#D4D4D4',
    pedalFill: '#262626',
    clefPrimary: '#1A1A1A',
    clefAccent: '#555555',
    backdropKeyFill: '#EAEAEA',
    backdropLine: '#E3E3E3',
    bannerFill: '#FFFFFF',
    bannerStroke: '#111111',
    bannerCtaFill: '#111111',
    bannerContactFill: '#222222',
    cutLineStroke: '#737373',
    tabTextFill: '#141414',
    tabMutedFill: '#555555',
  },
  'warm-ivory': {
    pageFill: '#FBF7F0',
    headingFill: '#261E1A',
    taglineFill: '#5C4A3E',
    bodyFill: '#261E1A',
    mutedFill: '#6B5647',
    calloutFill: '#8F6424',
    calloutRule: '#C79F59',
    pianoBody: '#261E1A',
    pianoPanel: '#382D27',
    pianoTrim: '#6E5746',
    keyWhite: '#FFFDF9',
    keyDivider: '#B5A695',
    keyFront: '#E2D6C5',
    pedalFill: '#B08238',
    clefPrimary: '#B08238',
    clefAccent: '#6E5746',
    backdropKeyFill: '#F1E8D9',
    backdropLine: '#E8DCC8',
    bannerFill: '#FFFDF9',
    bannerStroke: '#B08238',
    bannerCtaFill: '#261E1A',
    bannerContactFill: '#4A3A30',
    cutLineStroke: '#A68D6A',
    tabTextFill: '#261E1A',
    tabMutedFill: '#6B5647',
  },
  'midnight-navy': {
    pageFill: '#F8FAFC',
    headingFill: '#13294B',
    taglineFill: '#3B5275',
    bodyFill: '#13294B',
    mutedFill: '#4D6485',
    calloutFill: '#9B752B',
    calloutRule: '#C49A45',
    pianoBody: '#13294B',
    pianoPanel: '#1D3B68',
    pianoTrim: '#486896',
    keyWhite: '#FFFFFF',
    keyDivider: '#9EB0C9',
    keyFront: '#D3DCE8',
    pedalFill: '#C49A45',
    clefPrimary: '#C49A45',
    clefAccent: '#3B5275',
    backdropKeyFill: '#E8EEF6',
    backdropLine: '#DCE5F1',
    bannerFill: '#FFFFFF',
    bannerStroke: '#13294B',
    bannerCtaFill: '#13294B',
    bannerContactFill: '#2E4566',
    cutLineStroke: '#7A8FA8',
    tabTextFill: '#13294B',
    tabMutedFill: '#4D6485',
  },
  'sage-studio': {
    pageFill: '#F4F7F4',
    headingFill: '#1F352A',
    taglineFill: '#446152',
    bodyFill: '#1F352A',
    mutedFill: '#4E6A5B',
    calloutFill: '#3B6650',
    calloutRule: '#8AA995',
    pianoBody: '#1F352A',
    pianoPanel: '#2B4739',
    pianoTrim: '#577867',
    keyWhite: '#FFFFFF',
    keyDivider: '#A3B8AB',
    keyFront: '#D4E0D8',
    pedalFill: '#769581',
    clefPrimary: '#5D806B',
    clefAccent: '#8AA995',
    backdropKeyFill: '#E4ECE6',
    backdropLine: '#D7E2DA',
    bannerFill: '#FFFFFF',
    bannerStroke: '#1F352A',
    bannerCtaFill: '#1F352A',
    bannerContactFill: '#3A5446',
    cutLineStroke: '#769581',
    tabTextFill: '#1F352A',
    tabMutedFill: '#4E6A5B',
  },
};

const SERIF_FONT = '"Times", Georgia, serif';
const SANS_FONT = '"Helvetica", Arial, sans-serif';

const BLACK_KEY_OFFSETS = new Set([0, 1, 3, 4, 5]);

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function fitFontSize(
  text: string,
  baseSize: number,
  maxWidthPt: number,
  avgCharWidthFactor: number,
  minSize: number
): number {
  const length = Math.max(1, text.length);
  const estimated = length * baseSize * avgCharWidthFactor;
  if (estimated <= maxWidthPt) {
    return baseSize;
  }
  return Math.max(minSize, (maxWidthPt / (length * avgCharWidthFactor)));
}

interface PianoBackdropProps {
  widthPt: number;
  yStart: number;
  stripHeight: number;
  blackKeyHeight: number;
  fromBottom?: boolean;
  palette: FlyerVectorPalette;
}

function PianoKeyBackdrop({
  widthPt,
  yStart,
  stripHeight,
  blackKeyHeight,
  fromBottom = false,
  palette,
}: PianoBackdropProps) {
  const whiteCount = 14;
  const whiteW = widthPt / whiteCount;
  const blackW = whiteW * 0.56;
  const blackY = fromBottom ? yStart : yStart;
  const borderY = fromBottom ? yStart : yStart + stripHeight;

  return (
    <g>
      {Array.from({ length: whiteCount - 1 }, (_, idx) => {
        const x = (idx + 1) * whiteW;
        return (
          <line
            key={`wk-${idx}`}
            x1={x}
            y1={yStart}
            x2={x}
            y2={yStart + stripHeight}
            stroke={palette.backdropLine}
            strokeWidth={0.9}
          />
        );
      })}
      <line
        x1={0}
        y1={borderY}
        x2={widthPt}
        y2={borderY}
        stroke={palette.backdropLine}
        strokeWidth={0.9}
      />
      {Array.from({ length: whiteCount - 1 }, (_, idx) => {
        if (!BLACK_KEY_OFFSETS.has(idx % 7)) {
          return null;
        }
        const bx = (idx + 1) * whiteW - blackW / 2;
        return (
          <rect
            key={`bk-${idx}`}
            x={bx}
            y={blackY}
            width={blackW}
            height={blackKeyHeight}
            rx={1.5}
            fill={palette.backdropKeyFill}
          />
        );
      })}
    </g>
  );
}

function UprightPianoVector({ palette }: { palette: FlyerVectorPalette }) {
  const whiteKeys = 28;
  const topLeftX = 42;
  const topRightX = 258;
  const botLeftX = 34;
  const botRightX = 266;
  const keyTopY = 105;
  const keyBotY = 123;
  const blackBotY = 115.5;
  const topStep = (topRightX - topLeftX) / whiteKeys;
  const botStep = (botRightX - botLeftX) / whiteKeys;

  return (
    <g>
      {/* Top crown lid bevel & overhang */}
      <polygon points="34,11 266,11 275,20 25,20" fill={palette.pianoPanel} />
      <rect x={23} y={20} width={254} height={7} rx={1} fill={palette.pianoBody} />

      {/* Upper cabinet body */}
      <rect x={29} y={27} width={242} height={77} fill={palette.pianoBody} />
      {/* Subtle architectural recessed upper panel */}
      <rect x={42} y={35} width={216} height={44} fill={palette.pianoPanel} />
      <rect
        x={47}
        y={40}
        width={206}
        height={34}
        fill="none"
        stroke={palette.pianoTrim}
        strokeWidth={0.8}
      />

      {/* Music desk / fallboard face */}
      <rect x={36} y={85} width={228} height={17} fill={palette.pianoPanel} />
      <rect x={44} y={98} width={212} height={3.5} fill={palette.pianoTrim} />

      {/* Keybed cheek slope & front beam */}
      <polygon points="29,102 271,102 286,120 14,120" fill={palette.pianoBody} />
      <rect x={14} y={120} width={272} height={17} rx={1} fill={palette.pianoBody} />
      <line
        x1={16}
        y1={128.5}
        x2={284}
        y2={128.5}
        stroke={palette.pianoTrim}
        strokeWidth={0.75}
      />

      {/* Ivory perspective keyboard */}
      <polygon
        points={`${topLeftX},${keyTopY} ${topRightX},${keyTopY} ${botRightX},${keyBotY} ${botLeftX},${keyBotY}`}
        fill={palette.keyWhite}
      />
      {Array.from({ length: whiteKeys - 1 }, (_, i) => {
        const tx = topLeftX + (i + 1) * topStep;
        const bx = botLeftX + (i + 1) * botStep;
        return (
          <line
            key={`uwk-${i}`}
            x1={tx}
            y1={keyTopY}
            x2={bx}
            y2={keyBotY}
            stroke={palette.keyDivider}
            strokeWidth={0.65}
          />
        );
      })}
      {Array.from({ length: whiteKeys - 1 }, (_, i) => {
        if (!BLACK_KEY_OFFSETS.has(i % 7)) {
          return null;
        }
        const tx = topLeftX + (i + 1) * topStep;
        const bxMid =
          tx +
          ((botLeftX + (i + 1) * botStep - tx) * (blackBotY - keyTopY)) /
            (keyBotY - keyTopY);
        const halfTop = topStep * 0.3;
        const halfBot = botStep * 0.31;
        return (
          <polygon
            key={`ubk-${i}`}
            points={`${tx - halfTop},${keyTopY} ${tx + halfTop},${keyTopY} ${bxMid + halfBot},${blackBotY} ${bxMid - halfBot},${blackBotY}`}
            fill={palette.pianoBody}
          />
        );
      })}
      {/* White key front drop */}
      <rect
        x={botLeftX}
        y={keyBotY}
        width={botRightX - botLeftX}
        height={3.2}
        fill={palette.keyFront}
      />

      {/* Lower cabinet & recessed knee panel */}
      <rect x={37} y={137} width={226} height={57} fill={palette.pianoBody} />
      <rect x={50} y={144} width={200} height={42} fill={palette.pianoPanel} />

      {/* Left & right vertical console legs */}
      <rect x={22} y={137} width={10} height={58} fill={palette.pianoBody} />
      <line
        x1={27}
        y1={140}
        x2={27}
        y2={192}
        stroke={palette.pianoTrim}
        strokeWidth={1}
      />
      <rect x={268} y={137} width={10} height={58} fill={palette.pianoBody} />
      <line
        x1={273}
        y1={140}
        x2={273}
        y2={192}
        stroke={palette.pianoTrim}
        strokeWidth={1}
      />

      {/* Base plinth molding */}
      <rect x={37} y={191} width={226} height={6} fill={palette.pianoBody} />

      {/* Tapered feet */}
      <polygon points="20,195 41,195 33,210 16,210" fill={palette.pianoBody} />
      <polygon points="259,195 280,195 284,210 267,210" fill={palette.pianoBody} />

      {/* Three foot pedals */}
      <polygon points="134,197 139,197 138,208 132,208" fill={palette.pedalFill} />
      <polygon points="148,197 152,197 152.5,208 147.5,208" fill={palette.pedalFill} />
      <polygon points="161,197 166,197 168,208 162,208" fill={palette.pedalFill} />
    </g>
  );
}

function GrandPianoVector({ palette }: { palette: FlyerVectorPalette }) {
  const whiteKeys = 28;
  const kbX = 44;
  const kbW = 168;
  const kbY = 112;
  const kbH = 14;
  const keyStep = kbW / whiteKeys;

  return (
    <g>
      {/* Propped concert grand open lid */}
      <path
        d="M 44 86 C 72 52, 152 24, 246 15 C 258 14, 264 23, 254 32 L 220 64 C 192 84, 140 93, 48 93 Z"
        fill={palette.pianoBody}
      />
      <path
        d="M 58 86 C 88 59, 156 33, 238 25 C 242 25, 243 29, 238 33 L 212 58 C 186 76, 138 86, 58 86 Z"
        fill={palette.pianoPanel}
      />
      {/* Lid support sticks */}
      <line
        x1={214}
        y1={90}
        x2={231}
        y2={33}
        stroke={palette.pedalFill}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <line
        x1={194}
        y1={91}
        x2={204}
        y2={55}
        stroke={palette.pianoTrim}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Open geometric music rack */}
      <rect x={78} y={67} width={96} height={22} rx={1} fill={palette.pianoBody} />
      <rect x={85} y={72} width={82} height={12} fill={palette.pageFill} />
      <line
        x1={112}
        y1={72}
        x2={112}
        y2={84}
        stroke={palette.pianoBody}
        strokeWidth={2}
      />
      <line
        x1={140}
        y1={72}
        x2={140}
        y2={84}
        stroke={palette.pianoBody}
        strokeWidth={2}
      />

      {/* Rear tail leg */}
      <polygon points="246,118 260,118 256,196 250,196" fill={palette.pianoPanel} />
      <circle cx={253} cy={200} r={3.5} fill={palette.pedalFill} />

      {/* Curved grand case rim */}
      <path
        d="M 30 88 L 196 88 C 228 88, 250 79, 267 89 C 277 96, 275 113, 260 119 L 226 125 L 226 138 L 30 138 Z"
        fill={palette.pianoBody}
      />
      <path
        d="M 38 96 L 196 96 C 224 96, 244 89, 261 97"
        fill="none"
        stroke={palette.pianoTrim}
        strokeWidth={1}
      />

      {/* Keyboard cheeks & ivory keys */}
      <rect x={30} y={106} width={14} height={32} rx={1} fill={palette.pianoBody} />
      <rect x={212} y={106} width={14} height={32} rx={1} fill={palette.pianoBody} />
      <rect x={kbX} y={kbY} width={kbW} height={kbH} fill={palette.keyWhite} />
      {Array.from({ length: whiteKeys - 1 }, (_, i) => {
        const kx = kbX + (i + 1) * keyStep;
        return (
          <line
            key={`gwk-${i}`}
            x1={kx}
            y1={kbY}
            x2={kx}
            y2={kbY + kbH}
            stroke={palette.keyDivider}
            strokeWidth={0.6}
          />
        );
      })}
      {Array.from({ length: whiteKeys - 1 }, (_, i) => {
        if (!BLACK_KEY_OFFSETS.has(i % 7)) {
          return null;
        }
        const bx = kbX + (i + 1) * keyStep - keyStep * 0.3;
        return (
          <rect
            key={`gbk-${i}`}
            x={bx}
            y={kbY}
            width={keyStep * 0.6}
            height={8.5}
            fill={palette.pianoBody}
          />
        );
      })}
      <rect x={kbX} y={kbY + kbH} width={kbW} height={3} fill={palette.keyFront} />
      <rect x={30} y={129} width={196} height={9} fill={palette.pianoBody} />

      {/* Pedal lyre brace & columns */}
      <line
        x1={137}
        y1={184}
        x2={166}
        y2={138}
        stroke={palette.pianoPanel}
        strokeWidth={2.5}
      />
      <rect x={115} y={138} width={4} height={54} fill={palette.pianoBody} />
      <rect x={137} y={138} width={4} height={54} fill={palette.pianoBody} />
      <line
        x1={128}
        y1={138}
        x2={128}
        y2={190}
        stroke={palette.pedalFill}
        strokeWidth={1.6}
      />
      <rect x={110} y={189} width={36} height={9} rx={1.5} fill={palette.pianoBody} />
      <rect x={116} y={198} width={4} height={9} rx={1} fill={palette.pedalFill} />
      <rect x={126} y={198} width={4} height={9} rx={1} fill={palette.pedalFill} />
      <rect x={136} y={198} width={4} height={9} rx={1} fill={palette.pedalFill} />

      {/* Front concert legs & casters */}
      <polygon points="38,138 54,138 50,202 42,202" fill={palette.pianoBody} />
      <circle cx={46} cy={206} r={4} fill={palette.pedalFill} />
      <polygon points="202,138 218,138 214,202 206,202" fill={palette.pianoBody} />
      <circle cx={210} cy={206} r={4} fill={palette.pedalFill} />
    </g>
  );
}

function TrebleClefVector({
  x,
  y,
  scale,
  rotation,
  palette,
}: {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  palette: FlyerVectorPalette;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Decorative keyboard-ribbon accent stroke behind lower spiral */}
      <path
        d="M 46 18 C 52 34, 34 52, 20 70 C 12 81, 14 98, 28 104 C 42 110, 60 100, 60 84"
        fill="none"
        stroke={palette.clefAccent}
        strokeWidth={6.5}
        strokeDasharray="1.8 2.4"
        strokeLinecap="butt"
      />
      {/* Main calligraphic G-clef spine & loops */}
      <path
        d="M 25 119 C 32 128, 46 125, 47 112 L 35 28 C 33 13, 44 6, 49 16 C 54 27, 42 45, 25 63 C 14 75, 13 94, 26 102 C 39 110, 58 101, 58 84 C 58 71, 47 63, 36 66 C 27 68, 25 78, 31 84 C 36 88, 43 85, 43 79"
        fill="none"
        stroke={palette.clefPrimary}
        strokeWidth={4.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Terminal dot at foot of treble clef */}
      <circle cx={24} cy={117} r={5.2} fill={palette.clefPrimary} />
    </g>
  );
}

export interface PianoFlyerCanvasProps {
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  instructor: string;
  skill1: string;
  skill2: string;
  skill3: string;
  schedule: string;
  showCallout: boolean;
  calloutText: string;
  ctaLabel: string;
  phone: string;
  contactHandle: string;
  pianoStyle: PianoStyle;
  showClefs: boolean;
  showKeyBackdrop: boolean;
  showTearOffStrip: boolean;
  tearOffTitle: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function PianoFlyerCanvas({
  headlineTop,
  headlineBottom,
  tagline,
  instructor,
  skill1,
  skill2,
  skill3,
  schedule,
  showCallout,
  calloutText,
  ctaLabel,
  phone,
  contactHandle,
  pianoStyle,
  showClefs,
  showKeyBackdrop,
  showTearOffStrip,
  tearOffTitle,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PianoFlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerW = widthPt - marginPt * 2;
  const centerX = widthPt / 2;
  const isA4 = paper.id === 'a4';

  const displayTop = clampText(headlineTop || 'PIANO', 22).toUpperCase();
  const displayBottom = clampText(headlineBottom || 'LESSONS', 22).toUpperCase();
  const displayTagline = clampText(
    tagline || 'Develop Your Piano Skills With Us!',
    64
  );
  const displayInstructor = clampText(
    instructor || 'WITH MRS. OLIVIA WILSON',
    48
  ).toUpperCase();

  const skillItems = [skill1, skill2, skill3]
    .map((item) => clampText(item, 26).toUpperCase())
    .filter(Boolean);
  const displaySkills =
    skillItems.length > 0
      ? skillItems.join('   –   ')
      : 'HARMONY LESSONS   –   IMPROVISATION   –   CHORD MASTERY';

  const displaySchedule = clampText(
    schedule || 'EVERY MONDAY & TUESDAY',
    48
  ).toUpperCase();

  const displayCallout = clampText(
    calloutText || 'All Ages & Levels  ·  First 30-Min Trial Lesson Free',
    64
  );

  const displayCta = clampText(ctaLabel || 'JOIN NOW', 18).toUpperCase();
  const displayPhone = clampText(phone || '(555) 234-8910', 24);
  const displayHandle = clampText(contactHandle || '@oliviapianostudio', 34);
  const displayTearOffTitle = clampText(
    tearOffTitle || 'Piano Lessons',
    28
  );

  // Adaptive layout geometry for US Letter vs A4 and Standard Poster vs Tear-Off Flyer
  const headlineSizeBase = showTearOffStrip ? 46 : 54;
  const headlineTopSize = fitFontSize(
    displayTop,
    headlineSizeBase,
    innerW - 24,
    0.78,
    24
  );
  const headlineBottomSize = fitFontSize(
    displayBottom,
    headlineSizeBase,
    innerW - 24,
    0.78,
    24
  );
  const taglineSize = fitFontSize(
    displayTagline,
    showTearOffStrip ? 15.5 : 17.5,
    innerW - 28,
    0.52,
    11.5
  );
  const instructorSize = fitFontSize(
    displayInstructor,
    showTearOffStrip ? 18.5 : 21,
    innerW - 24,
    0.62,
    13
  );
  const skillsSize = fitFontSize(
    displaySkills,
    showTearOffStrip ? 10.5 : 11.5,
    innerW - 18,
    0.63,
    8.5
  );
  const scheduleSize = fitFontSize(
    displaySchedule,
    showTearOffStrip ? 20.5 : 23.5,
    innerW - 24,
    0.64,
    14
  );
  const calloutSize = fitFontSize(
    displayCallout,
    showTearOffStrip ? 11 : 12,
    innerW - 60,
    0.53,
    9
  );

  // Vertical rhythm coordinates
  const topBackdropH = showTearOffStrip ? 86 : 106;
  const topBackdropBlackH = showTearOffStrip ? 54 : 68;
  const bottomBackdropH = 98;
  const bottomBackdropBlackH = 62;

  const yHeadline1 = showTearOffStrip ? (isA4 ? 96 : 88) : isA4 ? 112 : 104;
  const yHeadline2 = yHeadline1 + (showTearOffStrip ? 48 : 56);
  const yTagline = yHeadline2 + (showTearOffStrip ? 32 : 37);

  const pianoScale = showTearOffStrip
    ? isA4
      ? 0.88
      : 0.82
    : isA4
      ? 1.04
      : 0.98;
  const pianoWidth = 300 * pianoScale;
  const pianoHeight = 216 * pianoScale;
  const pianoX = centerX - pianoWidth / 2;
  const pianoY = yTagline + (showTearOffStrip ? (isA4 ? 22 : 16) : isA4 ? 30 : 24);

  const yInstructor =
    pianoY + pianoHeight + (showTearOffStrip ? (isA4 ? 32 : 26) : isA4 ? 42 : 34);
  const ySkills = yInstructor + (showTearOffStrip ? 24 : 29);
  const ySchedule = ySkills + (showTearOffStrip ? 32 : 39);
  const yCallout = ySchedule + (showTearOffStrip ? 24 : 30);

  // Bottom Tear-Off Strip geometry (inside safe margin)
  const tearOffTabCount = 6;
  const tearOffHeight = 104;
  const tearOffBottomY = heightPt - marginPt;
  const tearOffTopY = tearOffBottomY - tearOffHeight;
  const tearOffTabW = innerW / tearOffTabCount;

  // Bottom Capsule CTA Banner geometry
  const bannerW = Math.min(474, innerW - 8);
  const bannerH = showTearOffStrip ? 54 : 68;
  const bannerX = centerX - bannerW / 2;
  const bannerY = showTearOffStrip
    ? tearOffTopY - bannerH - 22
    : heightPt - marginPt - bannerH - (isA4 ? 26 : 18);
  const bannerMidY = bannerY + bannerH / 2;
  const bannerRadius = bannerH / 2;

  // Banner inner horizontal sizing
  const ctaFontSize = fitFontSize(
    displayCta,
    showTearOffStrip ? 18.5 : 22,
    bannerW * 0.34,
    0.66,
    13
  );
  const ctaStartX = bannerX + 28;
  const contactZoneLeft = bannerX + Math.min(182, bannerW * 0.39);
  const contactZoneRight = bannerX + bannerW - 24;
  const contactZoneW = Math.max(120, contactZoneRight - contactZoneLeft);

  const hasBothContacts = Boolean(displayPhone && displayHandle);
  const combinedContact = hasBothContacts
    ? `${displayPhone}    ${displayHandle}`
    : displayPhone || displayHandle;
  const contactFontSize = fitFontSize(
    combinedContact,
    showTearOffStrip ? 11.5 : 12.5,
    contactZoneW,
    0.55,
    9
  );
  const stackContactInBanner =
    hasBothContacts && combinedContact.length * 10 * 0.56 > contactZoneW;

  const clefScale = pianoScale * 0.86;
  const leftClefX = Math.max(innerX + 8, pianoX - 72 * pianoScale);
  const leftClefY = pianoY + 14 * pianoScale;
  const rightClefX = Math.min(
    widthPt - marginPt - 64 * clefScale,
    pianoX + pianoWidth + 8 * pianoScale
  );
  const rightClefY = pianoY + 86 * pianoScale;

  const watermarkY = heightPt - 14;

  const aspectClass = isA4 ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTop} ${displayBottom} Printable Flyer`}
      >
        {/* Full-bleed flat page background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle Top Piano Key Backdrop */}
        {showKeyBackdrop ? (
          <PianoKeyBackdrop
            widthPt={widthPt}
            yStart={0}
            stripHeight={topBackdropH}
            blackKeyHeight={topBackdropBlackH}
            palette={palette}
          />
        ) : null}

        {/* Subtle Bottom Piano Key Backdrop (hidden when Tear-Off Strip is active for clean cut guides) */}
        {showKeyBackdrop && !showTearOffStrip ? (
          <PianoKeyBackdrop
            widthPt={widthPt}
            yStart={heightPt - bottomBackdropH}
            stripHeight={bottomBackdropH}
            blackKeyHeight={bottomBackdropBlackH}
            fromBottom
            palette={palette}
          />
        ) : null}

        {/* Two-Line Editorial Serif Headline */}
        <text
          x={centerX}
          y={yHeadline1}
          fill={palette.headingFill}
          fontFamily={SERIF_FONT}
          fontSize={headlineTopSize}
          fontWeight={400}
          letterSpacing={6.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTop}
        </text>
        <text
          x={centerX}
          y={yHeadline2}
          fill={palette.headingFill}
          fontFamily={SERIF_FONT}
          fontSize={headlineBottomSize}
          fontWeight={400}
          letterSpacing={6.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayBottom}
        </text>

        {/* Tagline */}
        <text
          x={centerX}
          y={yTagline}
          fill={palette.taglineFill}
          fontFamily={SANS_FONT}
          fontSize={taglineSize}
          fontWeight={400}
          letterSpacing={0.5}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTagline}
        </text>

        {/* Flanking Stylized Musical Treble Clefs */}
        {showClefs ? (
          <g>
            <TrebleClefVector
              x={leftClefX}
              y={leftClefY}
              scale={clefScale}
              rotation={14}
              palette={palette}
            />
            <TrebleClefVector
              x={rightClefX}
              y={rightClefY}
              scale={clefScale}
              rotation={-12}
              palette={palette}
            />
          </g>
        ) : null}

        {/* Central Pure-Vector Piano Focal Illustration */}
        <g transform={`translate(${pianoX} ${pianoY}) scale(${pianoScale})`}>
          {pianoStyle === 'grand' ? (
            <GrandPianoVector palette={palette} />
          ) : (
            <UprightPianoVector palette={palette} />
          )}
        </g>

        {/* Instructor Name */}
        <text
          x={centerX}
          y={yInstructor}
          fill={palette.bodyFill}
          fontFamily={SANS_FONT}
          fontSize={instructorSize}
          fontWeight={700}
          letterSpacing={0.9}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayInstructor}
        </text>

        {/* Lesson Highlights / Curriculum */}
        <text
          x={centerX}
          y={ySkills}
          fill={palette.mutedFill}
          fontFamily={SANS_FONT}
          fontSize={skillsSize}
          fontWeight={400}
          letterSpacing={0.8}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displaySkills}
        </text>

        {/* Schedule Line */}
        <text
          x={centerX}
          y={ySchedule}
          fill={palette.bodyFill}
          fontFamily={SANS_FONT}
          fontSize={scheduleSize}
          fontWeight={700}
          letterSpacing={0.9}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displaySchedule}
        </text>

        {/* Optional Pricing / Trial Callout Line */}
        {showCallout && displayCallout ? (
          <g>
            <line
              x1={centerX - 180}
              y1={yCallout - 15}
              x2={centerX + 180}
              y2={yCallout - 15}
              stroke={palette.calloutRule}
              strokeWidth={0.65}
            />
            <text
              x={centerX}
              y={yCallout + 1}
              fill={palette.calloutFill}
              fontFamily={SERIF_FONT}
              fontSize={calloutSize}
              fontStyle="italic"
              fontWeight={400}
              letterSpacing={0.35}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displayCallout}
            </text>
          </g>
        ) : null}

        {/* Rounded Capsule CTA & Contact Banner */}
        <g>
          <rect
            x={bannerX}
            y={bannerY}
            width={bannerW}
            height={bannerH}
            rx={bannerRadius}
            ry={bannerRadius}
            fill={palette.bannerFill}
            stroke={palette.bannerStroke}
            strokeWidth={showTearOffStrip ? 5 : 6.5}
          />
          <text
            x={ctaStartX}
            y={bannerMidY + ctaFontSize * 0.34}
            fill={palette.bannerCtaFill}
            fontFamily={SANS_FONT}
            fontSize={ctaFontSize}
            fontWeight={700}
            letterSpacing={0.7}
            textAnchor="start"
            dominantBaseline="alphabetic"
          >
            {displayCta}
          </text>

          {stackContactInBanner ? (
            <g>
              <text
                x={contactZoneRight}
                y={bannerMidY - 3}
                fill={palette.bannerContactFill}
                fontFamily={SANS_FONT}
                fontSize={10.5}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {displayPhone}
              </text>
              <text
                x={contactZoneRight}
                y={bannerMidY + 12}
                fill={palette.mutedFill}
                fontFamily={SANS_FONT}
                fontSize={10}
                fontWeight={400}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {displayHandle}
              </text>
            </g>
          ) : (
            <text
              x={contactZoneRight}
              y={bannerMidY + contactFontSize * 0.34}
              fill={palette.bannerContactFill}
              fontFamily={SANS_FONT}
              fontSize={contactFontSize}
              fontWeight={400}
              letterSpacing={0.25}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {combinedContact}
            </text>
          )}
        </g>

        {/* Optional Cut-and-Tear Contact Strip at Bottom */}
        {showTearOffStrip ? (
          <g>
            <text
              x={centerX}
              y={tearOffTopY - 6}
              fill={palette.mutedFill}
              fontFamily={SANS_FONT}
              fontSize={7.5}
              fontWeight={400}
              letterSpacing={1.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              CUT ALONG DASHED LINES
            </text>
            {/* Horizontal top tear guide */}
            <line
              x1={innerX}
              y1={tearOffTopY}
              x2={innerX + innerW}
              y2={tearOffTopY}
              stroke={palette.cutLineStroke}
              strokeWidth={0.9}
              strokeDasharray="4 3"
            />
            {/* Bottom tab boundary hairline */}
            <line
              x1={innerX}
              y1={tearOffBottomY}
              x2={innerX + innerW}
              y2={tearOffBottomY}
              stroke={palette.backdropLine}
              strokeWidth={0.6}
            />

            {/* Vertical dashed cut lines & rotated contact tabs */}
            {Array.from({ length: tearOffTabCount + 1 }, (_, idx) => {
              const lineX = innerX + idx * tearOffTabW;
              const isOuter = idx === 0 || idx === tearOffTabCount;
              return (
                <line
                  key={`cut-${idx}`}
                  x1={lineX}
                  y1={tearOffTopY}
                  x2={lineX}
                  y2={tearOffBottomY}
                  stroke={isOuter ? palette.backdropLine : palette.cutLineStroke}
                  strokeWidth={isOuter ? 0.65 : 0.9}
                  strokeDasharray={isOuter ? undefined : '3.5 3'}
                />
              );
            })}

            {Array.from({ length: tearOffTabCount }, (_, idx) => {
              const tabCenterX = innerX + (idx + 0.5) * tearOffTabW;
              const tabCenterY = tearOffTopY + tearOffHeight / 2;
              const tabMaxTextW = tearOffHeight - 14;
              const tabTitleSize = fitFontSize(
                displayTearOffTitle,
                9,
                tabMaxTextW,
                0.56,
                7
              );
              const tabPhoneSize = fitFontSize(
                displayPhone,
                9.5,
                tabMaxTextW,
                0.56,
                7.2
              );
              const tabHandleSize = fitFontSize(
                displayHandle,
                7.8,
                tabMaxTextW,
                0.54,
                6.5
              );

              return (
                <g
                  key={`tab-${idx}`}
                  transform={`rotate(-90 ${tabCenterX} ${tabCenterY})`}
                >
                  <text
                    x={tabCenterX}
                    y={tabCenterY - (displayHandle ? 11 : 5)}
                    fill={palette.tabTextFill}
                    fontFamily={SANS_FONT}
                    fontSize={tabTitleSize}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {displayTearOffTitle}
                  </text>
                  <text
                    x={tabCenterX}
                    y={tabCenterY + (displayHandle ? 2 : 9)}
                    fill={palette.tabTextFill}
                    fontFamily={SANS_FONT}
                    fontSize={tabPhoneSize}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {displayPhone}
                  </text>
                  {displayHandle ? (
                    <text
                      x={tabCenterX}
                      y={tabCenterY + 14}
                      fill={palette.tabMutedFill}
                      fontFamily={SANS_FONT}
                      fontSize={tabHandleSize}
                      fontWeight={400}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {displayHandle}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (Free themes only) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={watermarkY}
            fill="#8F8F8F"
            fontFamily={SANS_FONT}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
