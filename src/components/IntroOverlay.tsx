import { useEffect, useMemo, useRef, useState } from 'react';
import Logo from './Logo';
import screwImage from '../assets/images/Screw tilt 1.svg';
import { introVideo, hasIntroVideo } from '../data/introMedia';

interface IntroOverlayProps {
  onFinish: () => void;
}

interface FallingScrew {
  left: number; // viewport-width %
  size: number; // px
  from: number; // starting translateY (vh, negative = above screen)
  to: number; // landing translateY (vh)
  rotFrom: number; // deg
  rotTo: number; // deg
  delay: number; // s
  duration: number; // s
}

const SCREW_COUNT = 16;

// Playback speed for the intro clip (< 1 = slower, more cinematic).
const VIDEO_PLAYBACK_RATE = 0.9;
// How long the footage plays (wall-clock seconds) before the fade begins.
const FOOTAGE_SECONDS = 1;
// Gentle video fade-out duration in ms. Keep in sync with the CSS class below.
const FADE_MS = 2400;

// Build a randomised set of falling screws once, so the animation looks
// organic but stays stable across re-renders.
function buildScrews(): FallingScrew[] {
  const rand = (min: number, max: number) => min + Math.random() * (max - min);
  return Array.from({ length: SCREW_COUNT }, () => {
    const rotFrom = rand(-90, 90);
    return {
      left: rand(4, 92),
      size: rand(26, 60),
      from: rand(-50, -20),
      to: rand(78, 102),
      rotFrom,
      rotTo: rotFrom + rand(180, 540),
      delay: rand(0, 1),
      duration: rand(1.3, 2),
    };
  });
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

export default function IntroOverlay({ onFinish }: IntroOverlayProps) {
  const [leaving, setLeaving] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [videoFaded, setVideoFaded] = useState(false);
  const screws = useMemo(buildScrews, []);
  const reducedMotion = useMemo(prefersReducedMotion, []);
  const useVideo = hasIntroVideo && !reducedMotion;
  const timers = useRef<number[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Schedule the overlay sliding away, then signal completion.
  const leave = useRef(() => {
    setLeaving(true);
    timers.current.push(window.setTimeout(() => onFinish(), 1000));
  }).current;

  useEffect(() => {
    // Lock scrolling and pin to the top while the intro plays.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    if (reducedMotion) {
      // Respect reduced motion: show the logo immediately, leave quickly.
      setShowLogo(true);
      timers.current.push(window.setTimeout(leave, 1400));
    } else if (!useVideo) {
      // CSS screw-fall fallback timeline.
      setShowLogo(true);
      timers.current.push(window.setTimeout(leave, 3800));
    }
    // When using video, timing is driven by the <video> events below.

    const captured = timers.current;
    return () => {
      captured.forEach((t) => window.clearTimeout(t));
      document.body.style.overflow = previousOverflow;
    };
  }, [reducedMotion, useVideo, leave]);

  // Kick off playback imperatively. Mobile browsers (esp. iOS) only autoplay a
  // video whose `muted` DOM *property* is true, and React doesn't reliably
  // reflect the `muted` attribute onto that property — so we set it here and
  // call play() ourselves. If autoplay is still blocked (e.g. iOS Low Power
  // Mode), fall back to the logo reveal instead of leaving the poster hanging.
  useEffect(() => {
    if (!useVideo) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        setShowLogo(true);
        timers.current.push(window.setTimeout(leave, 1600));
      });
    }
  }, [useVideo, leave]);

  // ---- Video event handlers ----
  function handleLoadedMetadata(e: React.SyntheticEvent<HTMLVideoElement>) {
    // Slow the clip down for a calmer, more cinematic feel.
    e.currentTarget.playbackRate = VIDEO_PLAYBACK_RATE;

    // Begin the fade + logo reveal after a short stretch of footage.
    const revealAt = Math.max(FOOTAGE_SECONDS * 1000, 300);
    timers.current.push(
      window.setTimeout(() => {
        setShowLogo(true);
        setVideoFaded(true);
      }, revealAt)
    );

    // Leave only once the gentle fade has fully completed, so the logo is
    // sitting cleanly on white before the overlay slides away.
    timers.current.push(window.setTimeout(leave, revealAt + FADE_MS));
  }

  function handleVideoEnd() {
    // Clip ended before the cap — reveal the logo and exit.
    setShowLogo(true);
    setVideoFaded(true);
    timers.current.push(window.setTimeout(leave, 500));
  }

  function handleVideoError() {
    // If the video fails, gracefully fall back to a quick logo reveal + exit.
    setShowLogo(true);
    timers.current.push(window.setTimeout(leave, 1600));
  }

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden bg-black transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? '-translate-y-full' : 'translate-y-0'
      }`}
      aria-hidden="true"
    >
      {useVideo ? (
        <>
          {/* Golden glow sits BEHIND the video, only revealed as it fades out */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,_#ffffff,_#fbf6e8_55%,_#f4ead0)]" />
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2400ms] ease-in-out ${
              videoFaded ? 'opacity-0' : 'opacity-100'
            }`}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster={introVideo.poster}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={handleVideoEnd}
            onError={handleVideoError}
          >
            {introVideo.webm && <source src={introVideo.webm} type="video/webm" />}
            {introVideo.mp4 && <source src={introVideo.mp4} type="video/mp4" />}
          </video>
        </>
      ) : (
        <>
          {/* Soft top-down lighting on the golden surface */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,_#ffffff,_#f4ead0)]" />

          {/* Falling screws */}
          {!reducedMotion &&
            screws.map((screw, i) => (
              <img
                key={i}
                src={screwImage}
                alt=""
                className="intro-screw pointer-events-none absolute top-0 drop-shadow-md"
                style={{
                  left: `${screw.left}%`,
                  width: `${screw.size}px`,
                  animationDelay: `${screw.delay}s`,
                  animationDuration: `${screw.duration}s`,
                  ['--from' as string]: `${screw.from}vh`,
                  ['--to' as string]: `${screw.to}vh`,
                  ['--rot-from' as string]: `${screw.rotFrom}deg`,
                  ['--rot-to' as string]: `${screw.rotTo}deg`,
                }}
              />
            ))}
        </>
      )}

      {/* Logo emerging from the background */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showLogo && (
          <div className="intro-logo flex flex-col items-center">
            <Logo className="h-72 w-72 object-contain drop-shadow-lg sm:h-96 sm:w-96" />
          </div>
        )}
      </div>
    </div>
  );
}
