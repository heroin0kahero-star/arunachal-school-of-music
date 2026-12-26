import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

type Variant = 'primary' | 'secondary' | 'ghost-dark';
type FillPhase = 'idle' | 'enter' | 'exit';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  strength?: number;
  maxOffset?: number;
  className?: string;
  fullWidth?: boolean;
}

type MagneticLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

type MagneticNativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
  };

export type MagneticButtonProps = MagneticLinkProps | MagneticNativeButtonProps;

const VARIANT_CLASSES: Record<
  Variant,
  {
    deco: string;
    filler: string;
    text: string;
  }
> = {
  primary: {
    deco: 'bg-[#C8A25A] border border-[#C8A25A]',
    filler: 'bg-[#F2ECE1]',
    text: 'text-[#111110]',
  },
  secondary: {
    deco: 'bg-transparent border border-[rgba(242,236,225,0.24)] group-hover:border-[#C8A25A] group-focus-visible:border-[#C8A25A]',
    filler: 'bg-[#C8A25A]',
    text: 'text-[#F2ECE1] group-hover:text-[#111110] group-focus-visible:text-[#111110]',
  },
  'ghost-dark': {
    deco: 'bg-[#111110]/85 border border-[rgba(242,236,225,0.34)] backdrop-blur-sm group-hover:border-[#C8A25A] group-focus-visible:border-[#C8A25A]',
    filler: 'bg-[#C8A25A]',
    text: 'text-[#F2ECE1] group-hover:text-[#111110] group-focus-visible:text-[#111110]',
  },
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = 'primary',
    strength = 0.24,
    maxOffset = 10,
    className = '',
    fullWidth = false,
    ...rest
  } = props;

  const wrapperRef = useRef<HTMLElement | null>(null);
  const decoRef = useRef<HTMLSpanElement | null>(null);
  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const canMagnetizeRef = useRef(false);

  const physicsRef = useRef({
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    ix: 0,
    iy: 0,
    scale: 1,
    targetScale: 1,
  });

  const [fillPhase, setFillPhase] = useState<FillPhase>('idle');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      canMagnetizeRef.current = fine.matches && !reduced.matches;
    };
    sync();
    fine.addEventListener?.('change', sync);
    reduced.addEventListener?.('change', sync);
    return () => {
      fine.removeEventListener?.('change', sync);
      reduced.removeEventListener?.('change', sync);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const runLoop = () => {
    if (rafRef.current !== null) return;

    const step = () => {
      const p = physicsRef.current;
      p.cx = lerp(p.cx, p.tx, 0.16);
      p.cy = lerp(p.cy, p.ty, 0.16);
      p.ix = lerp(p.ix, p.tx * 1.42, 0.18);
      p.iy = lerp(p.iy, p.ty * 1.42, 0.18);
      p.scale = lerp(p.scale, p.targetScale, 0.16);

      if (decoRef.current) {
        decoRef.current.style.transform = `translate3d(${p.cx.toFixed(2)}px, ${p.cy.toFixed(2)}px, 0) scale(${p.scale.toFixed(3)})`;
      }
      if (textInnerRef.current) {
        textInnerRef.current.style.transform = `translate3d(${p.ix.toFixed(2)}px, ${p.iy.toFixed(2)}px, 0)`;
      }

      const settled =
        Math.abs(p.cx - p.tx) < 0.04 &&
        Math.abs(p.cy - p.ty) < 0.04 &&
        Math.abs(p.ix - p.tx * 1.42) < 0.04 &&
        Math.abs(p.iy - p.ty * 1.42) < 0.04 &&
        Math.abs(p.scale - p.targetScale) < 0.002;

      if (settled) {
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnetizeRef.current || e.pointerType === 'touch') return;
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    const clampOffset = (val: number) => Math.max(-maxOffset, Math.min(maxOffset, val));
    physicsRef.current.tx = clampOffset(dx * strength);
    physicsRef.current.ty = clampOffset(dy * strength);
    physicsRef.current.targetScale = 1.035;
    runLoop();
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'touch') {
      setFillPhase('enter');
    }
    if (canMagnetizeRef.current && e.pointerType !== 'touch') {
      physicsRef.current.targetScale = 1.035;
      runLoop();
    }
  };

  const handlePointerLeave = () => {
    setFillPhase((prev) => (prev === 'enter' ? 'exit' : 'idle'));
    physicsRef.current.tx = 0;
    physicsRef.current.ty = 0;
    physicsRef.current.targetScale = 1;
    if (canMagnetizeRef.current) {
      runLoop();
    }
  };

  const handleFillerTransitionEnd = () => {
    setFillPhase((prev) => (prev === 'exit' ? 'idle' : prev));
  };

  useEffect(() => () => stopLoop(), []);

  const styles = VARIANT_CLASSES[variant];
  const baseClass = `group relative inline-flex items-center justify-center rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C8A25A] ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  const content = (
    <>
      {/* Codrops MagneticButtons Demo 2: decorative outer frame + sweeping filler */}
      <span
        ref={decoRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden rounded-sm transition-colors duration-200 will-change-transform ${styles.deco}`}
      >
        <span
          onTransitionEnd={handleFillerTransitionEnd}
          className={`absolute -inset-px block will-change-transform ${styles.filler} ${
            fillPhase === 'enter'
              ? 'translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
              : fillPhase === 'exit'
                ? '-translate-y-[104%] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                : 'translate-y-[104%] group-focus-visible:translate-y-0 group-focus-visible:transition-transform group-focus-visible:duration-300'
          }`}
        />
      </span>

      {/* Codrops MagneticButtons Demo 2: inner parallax text layer */}
      <span
        className={`relative z-10 inline-flex items-center justify-center gap-2 transition-colors duration-200 ${styles.text}`}
      >
        <span
          ref={textInnerRef}
          className="inline-flex items-center justify-center gap-2 will-change-transform"
        >
          {children}
        </span>
      </span>
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const {
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
      href,
      ...anchorRest
    } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a
        ref={(node) => {
          wrapperRef.current = node;
        }}
        href={href}
        data-cursor={variant === 'primary' ? 'primary' : 'hover'}
        className={baseClass}
        onPointerMove={(e) => {
          handlePointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerEnter={(e) => {
          handlePointerEnter(e);
          onPointerEnter?.(e);
        }}
        onPointerLeave={(e) => {
          handlePointerLeave();
          onPointerLeave?.(e);
        }}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const {
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    type = 'button',
    ...buttonRest
  } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      ref={(node) => {
        wrapperRef.current = node;
      }}
      type={type}
      data-cursor={variant === 'primary' ? 'primary' : 'hover'}
      className={baseClass}
      onPointerMove={(e) => {
        handlePointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerEnter={(e) => {
        handlePointerEnter(e);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        handlePointerLeave();
        onPointerLeave?.(e);
      }}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
