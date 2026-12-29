import { useCallback, useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/media/hero-intro.mp4';
const POSTER_SRC = '/media/hero-intro-poster.jpg';
const AUDIO_SRC = '/media/hero-intro-sfx.mp3';

/**
 * Full-screen dark-espresso logo-to-hero intro transition with exact original sound effects.
 * - Dark background (#180B06) with soft feathered radial mask so the logo & swirls fit
 *   any laptop/desktop/phone screen cleanly without harsh box edges or cropping.
 * - Plays on every load of the storefront (no sessionStorage block, no audio/replay buttons).
 * - Attempts unmuted audio immediately; if the browser's autoplay policy blocks sound until
 *   the first interaction, silently unlocks & plays the SFX on the visitor's very first
 *   tap, click, or keypress — with zero visible button clutter.
 * - Cross-fades seamlessly into the live interactive dark-espresso HeroSection.
 */
export default function HeroIntroOverlay() {
  const [active, setActive] = useState(true);
  const [fading, setFading] = useState(false);

  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const fadeStartedRef = useRef(false);
  const audioPlayedRef = useRef(false);
  const unmountTimerRef = useRef(null);
  const failsafeTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (unmountTimerRef.current) {
      window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = null;
    }
    if (failsafeTimerRef.current) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
  }, []);

  const beginFadeOut = useCallback(() => {
    if (fadeStartedRef.current) return;
    fadeStartedRef.current = true;
    setFading(true);
    unmountTimerRef.current = window.setTimeout(() => {
      setActive(false);
      setFading(false);
    }, 700);
  }, []);

  const tryPlayAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || audioPlayedRef.current) return true;
    try {
      audio.currentTime = 0;
      await audio.play();
      audioPlayedRef.current = true;
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    let gestureAttached = false;
    const unlockEvents = ['pointerdown', 'touchstart', 'keydown'];

    const removeGestureListeners = () => {
      if (!gestureAttached) return;
      gestureAttached = false;
      unlockEvents.forEach((evt) => window.removeEventListener(evt, onFirstGesture));
    };

    const onFirstGesture = () => {
      removeGestureListeners();
      tryPlayAudio();
    };

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = true; // Visual stream only; full 4s original SFX lives in <audio>
      video.play().catch(() => {
        // If autoplay video is completely restricted, still fade cleanly to Hero
        beginFadeOut();
      });
    }

    // Attempt immediate unmuted audio playback; fall back silently to first user gesture
    tryPlayAudio().then((played) => {
      if (!played && !audioPlayedRef.current) {
        gestureAttached = true;
        unlockEvents.forEach((evt) =>
          window.addEventListener(evt, onFirstGesture, { once: true, passive: true })
        );
      }
    });

    // Failsafe so slow networks never trap the user on the overlay
    failsafeTimerRef.current = window.setTimeout(() => {
      beginFadeOut();
    }, 4000);

    return () => {
      clearTimers();
      removeGestureListeners();
    };
  }, [beginFadeOut, clearTimers, tryPlayAudio]);

  const handleTimeUpdate = (event) => {
    if (event.currentTarget.currentTime >= 1.12) {
      beginFadeOut();
    }
  };

  // Keep <audio> mounted outside overlay fade so the full 4s SFX tail plays over the Hero
  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" aria-hidden="true" />

      {active && (
        <div
          role="presentation"
          className={`fixed inset-0 z-50 bg-[#180B06] flex items-center justify-center p-md sm:p-xl transition-opacity duration-700 ease-out ${
            fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Warm ambient espresso glow framing the logo cleanly on dark ground */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(211,82,44,0.16) 0%, rgba(24,11,6,0) 72%)',
            }}
          />

          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            muted
            playsInline
            autoPlay
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={beginFadeOut}
            onError={beginFadeOut}
            aria-hidden="true"
            className={`relative z-10 w-full h-full max-w-[92vw] max-h-[86vh] object-contain transition-transform duration-700 ease-out ${
              fading ? 'scale-[1.04]' : 'scale-100'
            }`}
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 84% 90% at 50% 50%, black 68%, rgba(0,0,0,0.45) 88%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 84% 90% at 50% 50%, black 68%, rgba(0,0,0,0.45) 88%, transparent 100%)',
            }}
          />
        </div>
      )}
    </>
  );
}
