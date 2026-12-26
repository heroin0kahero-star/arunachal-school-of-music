import { useEffect, useRef, useState } from 'react';

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], summary, label[for]';
const INPUT_SELECTOR = 'input, textarea, select';

export function SketchCursor() {
  const [enabled, setEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const feTurbRef = useRef<SVGFETurbulenceElement | null>(null);
  const feDispRef = useRef<SVGFEDisplacementMapElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();

    finePointer.addEventListener?.('change', update);
    reducedMotion.addEventListener?.('change', update);
    return () => {
      finePointer.removeEventListener?.('change', update);
      reducedMotion.removeEventListener?.('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let visible = false;
    let isHovering = false;
    let isOnPrimary = false;
    let isInput = false;
    let isPressed = false;

    const state = {
      tx: -100,
      ty: -100,
      rx: -100,
      ry: -100,
      scale: 1,
      targetScale: 1,
      opacity: 0,
      targetOpacity: 0,
      dotOpacity: 0.9,
      targetDotOpacity: 0.9,
      strokeWidth: 1.35,
      targetStrokeWidth: 1.35,
    };

    // Sketch 017 turbulence distortion burst state
    let distortStart = 0;
    let distortActive = false;
    const DISTORT_DURATION = 560; // ms

    const triggerDistortion = () => {
      distortStart = performance.now();
      distortActive = true;
    };

    const setCursorTarget = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const inputEl = el?.closest(INPUT_SELECTOR);
      const interactiveEl = el?.closest(INTERACTIVE_SELECTOR);
      const primaryEl = el?.closest('[data-cursor="primary"]');

      isInput = Boolean(inputEl);
      isOnPrimary = Boolean(primaryEl);

      const nextHover = Boolean(interactiveEl) && !isInput;
      if (nextHover && !isHovering) {
        triggerDistortion();
      }
      isHovering = nextHover;

      if (isInput) {
        state.targetOpacity = 0.14;
        state.targetScale = 0.72;
        state.targetDotOpacity = 0;
        state.targetStrokeWidth = 1.1;
      } else if (isHovering) {
        state.targetOpacity = visible ? 1 : 0;
        state.targetScale = isPressed ? 1.24 : 1.5;
        state.targetDotOpacity = 0;
        state.targetStrokeWidth = 1.2;
      } else {
        state.targetOpacity = visible ? 0.92 : 0;
        state.targetScale = isPressed ? 0.82 : 1;
        state.targetDotOpacity = visible ? 0.9 : 0;
        state.targetStrokeWidth = 1.35;
      }

      if (circleRef.current) {
        circleRef.current.setAttribute('stroke', isOnPrimary ? '#111110' : '#C8A25A');
      }
      if (dotRef.current) {
        dotRef.current.setAttribute('fill', isOnPrimary ? '#111110' : '#C8A25A');
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      state.tx = e.clientX;
      state.ty = e.clientY;
      if (!visible) {
        visible = true;
        state.rx = e.clientX;
        state.ry = e.clientY;
        state.targetOpacity = isInput ? 0.14 : 0.92;
      }
      setCursorTarget(e.target);
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      setCursorTarget(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      triggerDistortion();
      setCursorTarget(e.target);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = false;
      setCursorTarget(e.target);
    };

    const onMouseLeave = () => {
      visible = false;
      state.targetOpacity = 0;
      state.targetDotOpacity = 0;
    };

    const onMouseEnter = () => {
      visible = true;
      state.targetOpacity = isInput ? 0.14 : isHovering ? 1 : 0.92;
      state.targetDotOpacity = isHovering || isInput ? 0 : 0.9;
    };

    const render = (now: number) => {
      state.rx = lerp(state.rx, state.tx, 0.2);
      state.ry = lerp(state.ry, state.ty, 0.2);
      state.scale = lerp(state.scale, state.targetScale, 0.18);
      state.opacity = lerp(state.opacity, state.targetOpacity, 0.18);
      state.dotOpacity = lerp(state.dotOpacity, state.targetDotOpacity, 0.2);
      state.strokeWidth = lerp(state.strokeWidth, state.targetStrokeWidth, 0.18);

      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${state.rx.toFixed(2)}px, ${state.ry.toFixed(2)}px, 0) translate(-50%, -50%)`;
        rootRef.current.style.opacity = state.opacity.toFixed(3);
      }

      if (circleRef.current) {
        circleRef.current.setAttribute('r', (21 * state.scale).toFixed(2));
        circleRef.current.setAttribute('stroke-width', state.strokeWidth.toFixed(2));
      }

      if (dotRef.current) {
        dotRef.current.style.opacity = state.dotOpacity.toFixed(3);
      }

      // Sketch 017 feTurbulence + feDisplacementMap organic ripple on hover / press
      if (distortActive && feDispRef.current && feTurbRef.current) {
        const elapsed = now - distortStart;
        if (elapsed >= DISTORT_DURATION) {
          distortActive = false;
          feDispRef.current.setAttribute('scale', '0');
          if (circleRef.current) {
            circleRef.current.style.filter = 'none';
          }
        } else {
          const p = elapsed / DISTORT_DURATION;
          const wave = Math.sin(p * Math.PI);
          const displacement = (wave * 26).toFixed(2);
          const freq = (0.045 + Math.sin(p * Math.PI * 2) * 0.015).toFixed(4);
          feDispRef.current.setAttribute('scale', displacement);
          feTurbRef.current.setAttribute('baseFrequency', `${freq} ${freq}`);
          if (circleRef.current) {
            circleRef.current.style.filter = 'url(#asm-sketch-cursor-filter)';
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[60] pointer-events-none opacity-0 will-change-transform"
    >
      <svg
        ref={svgRef}
        width="120"
        height="120"
        viewBox="0 0 120 120"
        className="block overflow-visible"
      >
        <defs>
          <filter
            id="asm-sketch-cursor-filter"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              ref={feTurbRef}
              type="fractalNoise"
              baseFrequency="0.05 0.05"
              numOctaves="1"
              seed="4"
              result="warp"
            />
            <feDisplacementMap
              ref={feDispRef}
              xChannelSelector="R"
              yChannelSelector="G"
              scale="0"
              in="SourceGraphic"
              in2="warp"
            />
          </filter>
        </defs>
        <circle
          ref={circleRef}
          cx="60"
          cy="60"
          r="21"
          fill="none"
          stroke="#C8A25A"
          strokeWidth="1.35"
        />
        <circle ref={dotRef} cx="60" cy="60" r="2.2" fill="#C8A25A" />
      </svg>
    </div>
  );
}
