import { useEffect, useState } from 'react';
import { SUB, WORD } from './logoLetters';

/* Harmonized warm brass and obsidian conservatory palette */
const ACCENT = '#C8A25A';
const INK = '#111110';
const BLACK = '#111110';
const WHITE = '#F2ECE1';
const DIM = '#3B3730';
const OUTLINE = '#B0A899';

const FPS = 30;
export const LOOP_FRAMES = 255; // 8.5 s @ 30fps

/* Geometry in the coordinate space of the official vector artwork */
export const BEAM_1 = 'M365.6 182.6L418.4 215.6V239.4L365.6 206.4Z';
export const BEAM_2 = 'M365.6 221.2L418.4 254.2V277L365.6 244.2Z';
const BEAMS_C = { x: 392, y: 229.8 };
const NOTE_C = { x: 401.4, y: 254.5 };
const RING = { x: 398.4, y: 354.6, r: 229.5 };
const LOGO = { x: RING.x, y: RING.y, s: 1.6 };

const ringPoint = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(RING.x + RING.r * Math.cos(a)).toFixed(2)} ${(RING.y - RING.r * Math.sin(a)).toFixed(2)}`;
};

export const ARC_TOP = `M${ringPoint(174.6)}A${RING.r} ${RING.r} 0 0 1 ${ringPoint(5.4)}`;
export const ARC_BOTTOM = `M${ringPoint(-19.2)}A${RING.r} ${RING.r} 0 0 1 ${ringPoint(-160.8)}`;

/* Timing & interpolation helpers */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const out = (p: number) => 1 - Math.pow(1 - p, 3);
const easeIn = (p: number) => p * p * p;

type Camera = { x: number; y: number; s: number };
const view = (c: Camera) => `translate(540 540) scale(${c.s}) translate(${-c.x} ${-c.y})`;
const mix = (a: Camera, b: Camera, p: number): Camera => ({
  x: lerp(a.x, b.x, p),
  y: lerp(a.y, b.y, p),
  s: lerp(a.s, b.s, p),
});
const flip = (cx: number, cy: number, sx: number, sy = 1) =>
  `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`;

/* Vector primitives */
function NoteBody({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <rect x="365.6" y="182.6" width="8.6" height="126" />
      <ellipse cx="349" cy="317.4" rx="28.8" ry="16" transform="rotate(-33 349 317.4)" />
      <rect x="424.2" y="196" width="8.8" height="138" />
      <ellipse cx="451.5" cy="193" rx="30.8" ry="16.8" transform="rotate(-32 451.5 193)" />
    </g>
  );
}

function Note({ fill, beamFill }: { fill: string; beamFill?: string }) {
  const bFill = beamFill ?? fill;
  return (
    <g fill={fill}>
      <NoteBody fill={fill} />
      <path d={BEAM_1} fill={bFill} />
      <path d={BEAM_2} fill={bFill} />
    </g>
  );
}

function FullLogo({
  fill,
  noteFill,
  arcColor,
  t = 999,
  noteSx = 1,
}: {
  fill: string;
  noteFill?: string;
  arcColor?: string;
  t?: number;
  noteSx?: number;
}) {
  const drop = (RING.y - NOTE_C.y) * (1 - inOut(span(t, 0, 9)));
  const draw = out(span(t, 5, 24));
  const strokeColor = arcColor ?? fill;
  return (
    <g>
      <g transform={`translate(0 ${drop}) ${flip(NOTE_C.x, NOTE_C.y, noteSx)}`}>
        <Note fill={noteFill ?? fill} />
      </g>
      {WORD.map((d, i) => (t >= 6 + i ? <path key={i} d={d} fill={fill} fillRule="evenodd" /> : null))}
      {SUB.map((d, i) => (t >= 11 + i * 0.6 ? <path key={i} d={d} fill={fill} fillRule="evenodd" /> : null))}
      {draw > 0 &&
        [ARC_TOP, ARC_BOTTOM].map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth="3.8"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - draw}
          />
        ))}
    </g>
  );
}

function Lettering({ outline, fill }: { outline?: boolean; fill?: string }) {
  return (
    <g
      fill={outline ? 'none' : fill}
      stroke={outline ? OUTLINE : 'none'}
      strokeWidth={outline ? 1.6 : 0}
    >
      {WORD.map((d, i) => (
        <path key={i} d={d} fillRule="evenodd" vectorEffect="non-scaling-stroke" />
      ))}
    </g>
  );
}

/* Reusable static inline note crest for header & compact lockups */
export function BrandNoteMark({
  className = 'h-6 w-6',
  color = ACCENT,
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="315 166 172 178"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <Note fill={color} />
    </svg>
  );
}

/* Reusable static full circular crest for footer & settled emblem slots */
export function BrandCrest({
  className = 'h-24 w-24',
  noteColor = ACCENT,
  textColor = WHITE,
  arcColor = ACCENT,
}: {
  className?: string;
  noteColor?: string;
  textColor?: string;
  arcColor?: string;
}) {
  return (
    <svg
      viewBox="152 118 494 474"
      className={className}
      fill="none"
      role="img"
      aria-label="Arunachal School of Music circular crest"
    >
      <Note fill={noteColor} />
      {WORD.map((d, i) => (
        <path key={i} d={d} fill={textColor} fillRule="evenodd" />
      ))}
      {SUB.map((d, i) => (
        <path key={i} d={d} fill={textColor} fillRule="evenodd" />
      ))}
      <path d={ARC_TOP} stroke={arcColor} strokeWidth="3.8" strokeLinecap="round" />
      <path d={ARC_BOTTOM} stroke={arcColor} strokeWidth="3.8" strokeLinecap="round" />
    </svg>
  );
}

/* The 8.5 second choreographed sequence */
export function scene(t: number, returnToAccent = true) {
  // 1. Logo types on over the warm brass field.
  if (t < 60) {
    return {
      bg: ACCENT,
      art: (
        <g transform={view(LOGO)}>
          <FullLogo fill={INK} t={t} />
        </g>
      ),
    };
  }

  // 2. Camera drops into the wordmark as the beams lift into place over obsidian.
  if (t < 100) {
    const p = inOut(span(t, 60, 86));
    const lift = inOut(span(t, 66, 94));
    const cam = mix(LOGO, { x: BEAMS_C.x, y: 292, s: 2.35 }, p);
    const beamY = lerp(155, 0, lift);
    const outlineAlpha = out(span(t, 64, 80)) * (1 - span(t, 92, 100) * 0.45);
    const flash = t < 65 ? 1 - span(t, 60, 65) : 0;

    return {
      bg: flash > 0 ? ACCENT : BLACK,
      art: (
        <>
          {flash > 0 && (
            <rect x="-2000" y="-2000" width="5080" height="5080" fill={BLACK} opacity={1 - flash} />
          )}
          <g transform={view(cam)}>
            <g opacity={outlineAlpha}>
              <Lettering outline />
            </g>
            <g transform={`translate(0 ${beamY})`}>
              <path d={BEAM_1} fill={ACCENT} />
              <path d={BEAM_2} fill={WHITE} />
            </g>
          </g>
        </>
      ),
    };
  }

  // 3. Note stems and heads flip cleanly into view around the beams.
  if (t < 142) {
    const p = inOut(span(t, 100, 128));
    const cam = mix({ x: BEAMS_C.x, y: 292, s: 2.35 }, { x: NOTE_C.x, y: 288, s: 2.1 }, p);
    const flipP = out(span(t, 104, 124));
    const sx = Math.max(0.04, Math.abs(Math.cos((1 - flipP) * Math.PI * 0.5)));
    const noteTone = flipP < 0.55 ? WHITE : ACCENT;
    const beamMix = span(t, 118, 134);
    const lineAlpha = lerp(0.55, 0.25, p);

    return {
      bg: BLACK,
      art: (
        <g transform={view(cam)}>
          <g opacity={lineAlpha}>
            <Lettering outline />
          </g>
          <g transform={flip(NOTE_C.x, NOTE_C.y, sx)}>
            <NoteBody fill={noteTone} />
          </g>
          <path d={BEAM_1} fill={ACCENT} />
          <path d={BEAM_2} fill={beamMix > 0.5 ? ACCENT : WHITE} />
        </g>
      ),
    };
  }

  // 4. Camera pulls out to the full emblem as lettering fills and arcs draw closed.
  if (t < 186) {
    const p = inOut(span(t, 142, 168));
    const cam = mix({ x: NOTE_C.x, y: 288, s: 2.1 }, LOGO, p);
    const wipe = out(span(t, 144, 174));
    const subAlpha = out(span(t, 158, 178));
    const arcDraw = out(span(t, 150, 182));

    return {
      bg: BLACK,
      art: (
        <g transform={view(cam)}>
          <defs>
            <clipPath id="asm-wipe">
              <rect x="150" y="340" width={500 * wipe} height="100" />
            </clipPath>
          </defs>
          <g opacity={0.4 * (1 - wipe * 0.6)}>
            <Lettering outline />
          </g>
          <g clipPath="url(#asm-wipe)">
            <Lettering fill={WHITE} />
          </g>
          <g opacity={subAlpha}>
            {SUB.map((d, i) => (
              <path key={i} d={d} fill={WHITE} fillRule="evenodd" />
            ))}
          </g>
          <Note fill={ACCENT} />
          {arcDraw > 0 &&
            [ARC_TOP, ARC_BOTTOM].map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={ACCENT}
                strokeWidth="3.8"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - arcDraw}
              />
            ))}
        </g>
      ),
    };
  }

  // 5. Poised crest hold on obsidian with subtle brass pulse sweep.
  if (t < 224 || !returnToAccent) {
    const tilt = Math.sin(span(t, 186, 218) * Math.PI) * -2.2;
    const ringAlpha = lerp(0.55, 1, Math.sin(span(t, 186, 224) * Math.PI) * 0.5 + 0.5);
    const settleFade = !returnToAccent && t >= 224 ? 1 - span(t, 224, 255) * 0.08 : 1;

    return {
      bg: BLACK,
      art: (
        <g transform={view(LOGO)} opacity={settleFade}>
          <g transform={`rotate(${tilt.toFixed(2)} ${NOTE_C.x} ${NOTE_C.y})`}>
            <Note fill={ACCENT} />
          </g>
          {WORD.map((d, i) => (
            <path key={i} d={d} fill={WHITE} fillRule="evenodd" />
          ))}
          {SUB.map((d, i) => (
            <path key={i} d={d} fill={WHITE} fillRule="evenodd" />
          ))}
          <g opacity={ringAlpha}>
            <path d={ARC_TOP} fill="none" stroke={ACCENT} strokeWidth="3.8" strokeLinecap="round" />
            <path d={ARC_BOTTOM} fill="none" stroke={ACCENT} strokeWidth="3.8" strokeLinecap="round" />
          </g>
          {/* Subtle dim echo ring */}
          <circle
            cx={RING.x}
            cy={RING.y}
            r={RING.r + 12}
            fill="none"
            stroke={DIM}
            strokeWidth="1"
            opacity={0.55}
          />
        </g>
      ),
    };
  }

  // 6. Seamless loop transition back to brass field when looping is enabled.
  const p = easeIn(span(t, 224, 255));
  const radius = lerp(0, 820, p);
  return {
    bg: BLACK,
    art: (
      <g>
        <g transform={view(LOGO)}>
          <Note fill={ACCENT} />
          {WORD.map((d, i) => (
            <path key={i} d={d} fill={WHITE} fillRule="evenodd" />
          ))}
          {SUB.map((d, i) => (
            <path key={i} d={d} fill={WHITE} fillRule="evenodd" />
          ))}
          <path d={ARC_TOP} fill="none" stroke={ACCENT} strokeWidth="3.8" strokeLinecap="round" />
          <path d={ARC_BOTTOM} fill="none" stroke={ACCENT} strokeWidth="3.8" strokeLinecap="round" />
        </g>
      <defs>
        <clipPath id="asm-loop-clip">
          <circle cx="540" cy="540" r={radius} />
        </clipPath>
      </defs>
      <circle cx="540" cy="540" r={radius} fill={ACCENT} />
      <g clipPath="url(#asm-loop-clip)">
        <g transform={view(LOGO)}>
          <FullLogo fill={INK} t={999} />
        </g>
      </g>
      </g>
    ),
  };
}

interface ArunachalLogoProps {
  loop?: boolean;
  frame?: number;
  className?: string;
  onComplete?: () => void;
}

export default function ArunachalLogo({
  loop = false,
  frame,
  className = '',
  onComplete,
}: ArunachalLogoProps) {
  const [autoFrame, setAutoFrame] = useState(0);

  useEffect(() => {
    if (frame !== undefined) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setAutoFrame(206);
      if (!loop && onComplete) {
        const done = window.setTimeout(onComplete, 900);
        return () => window.clearTimeout(done);
      }
      return;
    }

    const start = performance.now();
    let rafId = 0;
    let finished = false;

    const tick = (now: number) => {
      const elapsedFrames = ((now - start) / 1000) * FPS;
      if (loop) {
        setAutoFrame(elapsedFrames % LOOP_FRAMES);
        rafId = window.requestAnimationFrame(tick);
      } else if (elapsedFrames >= LOOP_FRAMES) {
        setAutoFrame(LOOP_FRAMES - 1);
        if (!finished) {
          finished = true;
          onComplete?.();
        }
      } else {
        setAutoFrame(elapsedFrames);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [frame, loop, onComplete]);

  const currentFrame = frame ?? autoFrame;
  const { bg, art } = scene(currentFrame, loop);

  return (
    <svg
      viewBox="0 0 1080 1080"
      className={className}
      role="img"
      aria-label="Arunachal School of Music animated emblem"
      style={{ backgroundColor: bg }}
    >
      {art}
    </svg>
  );
}
