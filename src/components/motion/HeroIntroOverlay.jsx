import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';

const SESSION_KEY = 'khaaopiyo_intro_seen_v1';
const VIDEO_SRC = '/media/hero-intro.mp4';
const POSTER_SRC = '/media/hero-intro-poster.jpg';
const AUDIO_SRC = '/media/hero-intro-sfx.mp3';

function shouldAutoPlayIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

/**
 * Full-screen cinematic logo-to-hero intro transition with exact original sound effects.
 * - Plays once automatically per session (muted fallback if browser blocks unmuted autoplay).
 * - Exposes `replayKey` so users can tap "Play Intro" anytime to watch with full audio.
 * - Cross-fades smoothly into the real interactive Header + HeroSection around 1.25s
 *   while letting the full 4s chai-pour / swirl audio tail finish naturally.
 */
export default function HeroIntroOverlay({ replayKey = 0 }) {
  const [active, setActive] = useState(() => shouldAutoPlayIntro());
  const [fading, setFading] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);

  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const fadeStartedRef = useRef(false);
  const unmountTimerRef = useRef(null);
  const failsafeTimerRef = useRef(null);
  const prevReplayKeyRef = useRef(replayKey);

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
    markIntroSeen();
    setFading(true);
    unmountTimerRef.current = window.setTimeout(() => {
      setActive(false);
      setFading(false);
    }, 680);
  }, []);

  const handleSkip = useCallback(() => {
    clearTimers();
    try {
      videoRef.current?.pause();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    } catch {
      // Ignore media pause errors
    }
    markIntroSeen();
    setFading(false);
    setActive(false);
  }, [clearTimers]);

  const startPlayback = useCallback(
    async ({ fromUserGesture = false } = {}) => {
      clearTimers();
      fadeStartedRef.current = false;
      setFading(false);
      setActive(true);

      const video = videoRef.current;
      const audio = audioRef.current;

      if (video) {
        video.currentTime = 0;
        video.muted = true; // Video stream has no audio; SFX track handles sound cleanly
        video.play().catch(() => {
          beginFadeOut();
        });
      }

      if (audio) {
        audio.currentTime = 0;
        audio.muted = audioMuted && !fromUserGesture;
        try {
          await audio.play();
          setSoundBlocked(false);
        } catch {
          // Browser blocked unmuted autoplay until user interacts
          setSoundBlocked(true);
        }
      }

      // Guaranteed exit even if a mobile browser throttles video events
      failsafeTimerRef.current = window.setTimeout(() => {
        beginFadeOut();
      }, 2800);
    },
    [audioMuted, beginFadeOut, clearTimers]
  );

  // Trigger initial autoplay on first visit per session
  useEffect(() => {
    if (!active) return undefined;
    // Let refs attach on initial render frame
    const raf = window.requestAnimationFrame(() => {
      startPlayback({ fromUserGesture: false });
    });
    return () => {
      window.cancelAnimationFrame(raf);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Trigger replay with sound when user clicks "Play Intro" button (user gesture unlocks audio!)
  useEffect(() => {
    if (replayKey === prevReplayKeyRef.current) return;
    prevReplayKeyRef.current = replayKey;
    setAudioMuted(false);
    setActive(true);
    setFading(false);
    const raf = window.requestAnimationFrame(() => {
      startPlayback({ fromUserGesture: true });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [replayKey, startPlayback]);

  // Allow Escape key to dismiss intro immediately
  useEffect(() => {
    if (!active) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, handleSkip]);

  const handleEnableSoundAndRestart = () => {
    setAudioMuted(false);
    setSoundBlocked(false);
    startPlayback({ fromUserGesture: true });
  };

  const handleTimeUpdate = (event) => {
    if (event.currentTarget.currentTime >= 1.25) {
      beginFadeOut();
    }
  };

  // Keep <audio> mounted outside the overlay fade so the full 4s SFX tail plays seamlessly
  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" aria-hidden="true" />

      {active && (
        <div
          role="presentation"
          className={`fixed inset-0 z-50 bg-[#F7F1E7] flex items-center justify-center transition-opacity duration-[650ms] ease-out ${
            fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={beginFadeOut}
            onError={beginFadeOut}
            aria-hidden="true"
            className={`w-full h-full object-contain sm:object-cover transition-transform duration-[700ms] ease-out ${
              fading ? 'scale-[1.03]' : 'scale-100'
            }`}
          />

          {/* Subtle warm ivory corner controls */}
          <div className="fixed bottom-5 inset-x-0 px-md flex items-center justify-center gap-sm z-10">
            {soundBlocked && (
              <button
                type="button"
                onClick={handleEnableSoundAndRestart}
                className="inline-flex items-center gap-xs rounded-full bg-espresso-brown/90 hover:bg-espresso-brown text-ivory-cream px-md py-sm font-body text-label-sm shadow-lg backdrop-blur-md transition-transform active:scale-[0.97]"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Tap for Sound</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSkip}
              aria-label="Skip intro animation"
              className="inline-flex items-center gap-xs rounded-full bg-pure-white/85 hover:bg-pure-white border border-warm-oat-border text-espresso-brown px-md py-sm font-body text-label-sm shadow-sm backdrop-blur-md transition-colors"
            >
              {audioMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-cocoa-gray" aria-hidden="true" />
              ) : (
                <X className="w-3.5 h-3.5 text-cocoa-gray" aria-hidden="true" />
              )}
              <span>Skip Intro</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
