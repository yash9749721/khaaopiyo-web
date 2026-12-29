import { useEffect, useRef, useState } from 'react';
import { OptimizedImage } from '../ui';

const LOGO_SRC = '/images/logo-full-transparent.png';
const AUDIO_SRC = '/media/hero-intro-sfx.mp3';

// Deterministic warm golden bokeh particles orbiting the logo during morph
const BOKEH_DOTS = [
  { top: '28%', left: '24%', size: 12, delay: '0.28s', bx: '-36px', by: '-44px' },
  { top: '22%', left: '66%', size: 16, delay: '0.32s', bx: '42px', by: '-38px' },
  { top: '42%', left: '16%', size: 9, delay: '0.42s', bx: '-52px', by: '-18px' },
  { top: '38%', left: '78%', size: 14, delay: '0.36s', bx: '48px', by: '-24px' },
  { top: '62%', left: '20%', size: 18, delay: '0.46s', bx: '-42px', by: '28px' },
  { top: '66%', left: '74%', size: 11, delay: '0.40s', bx: '46px', by: '32px' },
  { top: '76%', left: '36%', size: 13, delay: '0.50s', bx: '-24px', by: '42px' },
  { top: '78%', left: '62%', size: 10, delay: '0.44s', bx: '28px', by: '38px' },
  { top: '18%', left: '46%', size: 8, delay: '0.38s', bx: '12px', by: '-46px' },
  { top: '52%', left: '84%', size: 12, delay: '0.48s', bx: '56px', by: '8px' },
  { top: '50%', left: '12%', size: 10, delay: '0.52s', bx: '-48px', by: '14px' },
  { top: '30%', left: '54%', size: 7, delay: '0.35s', bx: '22px', by: '-34px' },
];

/**
 * Transparent-background KHAAOPIYO logo intro that physically morphs into the live hero.
 * - Uses warm sunlit ivory-to-kraft radial palette so maroon, forest-green, and golden-cup
 *   ink colors stay razor-sharp with zero background box.
 * - Animates golden swirling steam arcs + bokeh sparkles, then morphs the logo smoothly
 *   toward the top-left header mark as the backdrop dissolves into the dark-espresso Hero.
 * - Plays original SFX via Web Audio API (most reliable unlock on iOS Safari / Android Chrome)
 *   with zero visible audio buttons; if mobile OS blocks un-tapped autoplay, unlocks silently
 *   on the visitor's very first touch/click/keypress.
 */
export default function HeroIntroOverlay() {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'morph' | 'done'
  const sfxPlayedRef = useRef(false);

  // Audio playback via Web Audio API with HTMLAudioElement fallback
  useEffect(() => {
    let cancelled = false;
    let audioCtx = null;
    let audioBuffer = null;
    let fallbackAudio = null;

    const unlockEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];

    const removeListeners = () => {
      unlockEvents.forEach((evt) => window.removeEventListener(evt, handleFirstGesture));
    };

    const playWithWebAudio = () => {
      if (!audioCtx || !audioBuffer || sfxPlayedRef.current) return false;
      try {
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        if (audioCtx.state !== 'running') return false;
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start(0);
        sfxPlayedRef.current = true;
        removeListeners();
        return true;
      } catch {
        return false;
      }
    };

    const playFallback = async () => {
      if (!fallbackAudio || sfxPlayedRef.current) return false;
      try {
        fallbackAudio.currentTime = 0;
        await fallbackAudio.play();
        sfxPlayedRef.current = true;
        removeListeners();
        return true;
      } catch {
        return false;
      }
    };

    function handleFirstGesture() {
      if (sfxPlayedRef.current) {
        removeListeners();
        return;
      }
      if (!playWithWebAudio()) {
        playFallback();
      }
    }

    // Prepare fallback <audio>
    try {
      fallbackAudio = new Audio(AUDIO_SRC);
      fallbackAudio.preload = 'auto';
      fallbackAudio.playsInline = true;
    } catch {
      fallbackAudio = null;
    }

    // Prepare Web Audio API context & decode buffer
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      try {
        audioCtx = new AudioCtx();
        fetch(AUDIO_SRC)
          .then((res) => (res.ok ? res.arrayBuffer() : null))
          .then((buf) => (buf && audioCtx ? audioCtx.decodeAudioData(buf) : null))
          .then((decoded) => {
            if (cancelled || !decoded) return;
            audioBuffer = decoded;
            if (!playWithWebAudio()) {
              playFallback();
            }
          })
          .catch(() => {
            if (!cancelled) playFallback();
          });
      } catch {
        playFallback();
      }
    } else {
      playFallback();
    }

    // Silent unlock on first physical interaction (required by iOS Safari / Android Chrome)
    unlockEvents.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { passive: true })
    );

    // Clean up listener after generous window so it doesn't linger forever
    const cleanupTimer = window.setTimeout(() => {
      removeListeners();
    }, 15000);

    return () => {
      cancelled = true;
      window.clearTimeout(cleanupTimer);
      removeListeners();
      if (fallbackAudio) {
        try {
          fallbackAudio.pause();
        } catch {
          // Ignore pause errors
        }
      }
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
    };
  }, []);

  // Morph sequence timeline (60fps GPU-composited)
  useEffect(() => {
    const morphTimer = window.setTimeout(() => {
      setPhase('morph');
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1900);

    return () => {
      window.clearTimeout(morphTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isMorphing = phase === 'morph';

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`fixed inset-0 z-50 overflow-hidden flex items-center justify-center transition-opacity duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isMorphing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        // Warm sunlit ivory → toasted kraft radial gradient matching site palette
        // Gives crisp contrast to maroon wordmark, forest-green emblem & golden biscuit cup
        background:
          'radial-gradient(ellipse 85% 78% at 50% 45%, #FFFBF5 0%, #F7ECDC 42%, #E8D2B5 78%, #D8BA97 100%)',
      }}
    >
      {/* Warm golden aura breathing behind the biscuit cup */}
      <div
        className="pointer-events-none absolute w-[min(78vw,520px)] h-[min(78vw,520px)] rounded-full blur-3xl transition-transform duration-700 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(193,69,33,0.20) 0%, rgba(255,237,232,0.45) 45%, transparent 72%)',
          transform: isMorphing ? 'scale(1.65)' : 'scale(1)',
        }}
      />

      {/* Expanding golden ripple ring leading the morph into the Hero */}
      <div className="intro-ring-pulse pointer-events-none absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border-2 border-terracotta-orange/45 opacity-0" />

      {/* Graceful golden swirling steam ribbons orbiting the transparent logo */}
      <svg
        viewBox="0 0 400 400"
        className="intro-swirl-group pointer-events-none absolute w-[min(92vw,540px)] h-[min(92vw,540px)]"
        fill="none"
      >
        <defs>
          <linearGradient id="kp-gold-ribbon-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="42%" stopColor="#F5C98B" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#C14521" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kp-gold-ribbon-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="78%" stopColor="#CFAF8E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M65 250 C 40 120, 175 40, 290 95 C 365 130, 360 250, 265 320 C 195 370, 95 340, 82 260"
          stroke="url(#kp-gold-ribbon-1)"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="intro-swirl-path"
        />
        <path
          d="M335 160 C 350 285, 225 360, 115 305 C 45 270, 50 145, 145 85 C 215 40, 305 70, 322 145"
          stroke="url(#kp-gold-ribbon-2)"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="intro-swirl-path"
          style={{ animationDelay: '0.28s' }}
        />
      </svg>

      {/* Floating warm golden bokeh sparkles */}
      {BOKEH_DOTS.map((dot, idx) => (
        <span
          key={idx}
          className="intro-bokeh-dot pointer-events-none absolute rounded-full opacity-0"
          style={{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
            '--bx': dot.bx,
            '--by': dot.by,
            background:
              'radial-gradient(circle, rgba(255,251,245,0.95) 0%, rgba(230,174,98,0.75) 55%, transparent 100%)',
            boxShadow: '0 0 12px rgba(230,174,98,0.55)',
          }}
        />
      ))}

      {/* Razor-sharp transparent KHAAOPIYO logo that morphs up-left toward the header */}
      <div
        className={`relative z-10 flex items-center justify-center transition-[transform,opacity,filter] duration-[780ms] ease-[cubic-bezier(0.32,0,0.2,1)] ${
          isMorphing ? 'intro-logo-morph-target' : ''
        }`}
      >
        <div className="intro-logo-in">
          <OptimizedImage
            src={LOGO_SRC}
            alt="KHAAOPIYO"
            width={606}
            height={720}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-[min(64vw,290px)] sm:w-[min(42vw,340px)] h-auto object-contain drop-shadow-[0_18px_38px_rgba(43,22,14,0.14)] select-none pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
