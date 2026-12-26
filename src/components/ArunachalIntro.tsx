import { useCallback, useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/assets/aistudio/Arunachal_logo_animation__1__b9c5a236.mp4';
const OPENING_YELLOW = '#FDD35A';
const MAIN_BLACK = '#000000';
const YELLOW_CUT_SECONDS = 2.0;
const FADE_MS = 500;

function shouldAutoPlay(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Full-screen intro playing the official Arunachal School of Music MP4 video
 * natively in its original yellow, black, and white palette on every open and reload.
 */
export default function ArunachalIntro() {
  const [visible, setVisible] = useState<boolean>(shouldAutoPlay);
  const [leaving, setLeaving] = useState<boolean>(false);
  const [bg, setBg] = useState<string>(OPENING_YELLOW);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const leavingRef = useRef<boolean>(false);

  const leave = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    videoRef.current?.pause();
  }, []);

  // Lock body scroll while the full-screen intro is active
  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  // Allow instant Escape dismissal
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') leave();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, leave]);

  // Start playback and keep the surrounding backdrop pixel-synced (#FDD35A → #000000)
  useEffect(() => {
    if (!visible) return;
    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;
    let cancelled = false;
    let fallbackTimer: number | null = null;

    const syncBackdrop = () => {
      if (cancelled || !videoRef.current) return;
      const t = videoRef.current.currentTime;
      const nextBg = t < YELLOW_CUT_SECONDS ? OPENING_YELLOW : MAIN_BLACK;
      setBg((prev) => (prev === nextBg ? prev : nextBg));
      if (!videoRef.current.paused && !videoRef.current.ended) {
        rafId = window.requestAnimationFrame(syncBackdrop);
      }
    };

    const startSync = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(syncBackdrop);
    };

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (!cancelled) startSync();
        })
        .catch(() => {
          // If autoplay is blocked by browser policy, dismiss cleanly instead of blocking the site
          if (!cancelled) leave();
        });
    } else {
      startSync();
    }

    // Safety guard in case the media stream stalls without firing ended/error
    fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !leavingRef.current) {
        leave();
      }
    }, 10500);

    video.addEventListener('play', startSync);
    video.addEventListener('playing', startSync);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      video.removeEventListener('play', startSync);
      video.removeEventListener('playing', startSync);
    };
  }, [visible, leave]);

  // Unmount cleanly after the opacity fade completes
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, FADE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Arunachal School of Music intro animation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483647,
        backgroundColor: bg,
        overflow: 'hidden',
        opacity: leaving ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease`,
        pointerEvents: leaving ? 'none' : 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={leave}
        onError={leave}
        aria-label="Arunachal School of Music animated logo"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          backgroundColor: 'transparent',
        }}
      />

      <button
        type="button"
        onClick={leave}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 20,
          minHeight: 44,
          padding: '10px 18px',
          cursor: 'pointer',
          background: 'rgba(0, 0, 0, 0.72)',
          color: '#FFFFFF',
          border: '1px solid rgba(255, 255, 255, 0.34)',
          borderRadius: 4,
          font: '600 12px system-ui, -apple-system, sans-serif',
          letterSpacing: '0.08em',
          backdropFilter: 'blur(4px)',
        }}
      >
        SKIP INTRO
      </button>
    </div>
  );
}