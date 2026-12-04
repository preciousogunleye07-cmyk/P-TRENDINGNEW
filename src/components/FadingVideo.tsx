import React, { useEffect, useRef, useState } from 'react';

interface FadingVideoProps {
  src?: string | string[];
  reverseSrc?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const FadingVideo = ({
  src,
  reverseSrc,
  className,
  style,
}: FadingVideoProps) => {
  const forwardRef = useRef<HTMLVideoElement>(null);
  const reverseRef = useRef<HTMLVideoElement>(null);

  const [activeMode, setActiveMode] = useState<'forward' | 'reverse'>('forward');

  const forwardSource = Array.isArray(src) ? src[0] : src;
  const reverseSource = reverseSrc;

  useEffect(() => {
    const fv = forwardRef.current;
    const rv = reverseRef.current;
    if (!fv) return;

    let initialIntroDone = false;
    let lastScrollY = window.scrollY;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;
    let currentMode: 'forward' | 'reverse' = 'forward';

    // Set muted and inline playback properties for guaranteed browser autoplay
    fv.muted = true;
    fv.defaultMuted = true;
    fv.playsInline = true;
    fv.loop = false;

    if (rv) {
      rv.muted = true;
      rv.defaultMuted = true;
      rv.playsInline = true;
      rv.loop = false;
    }

    // Initial forward playback from start to end
    const startInitialPlayback = () => {
      fv.muted = true;
      fv.play().catch(() => {
        const unlock = () => {
          fv.muted = true;
          fv.play().catch(() => {});
          window.removeEventListener('click', unlock);
          window.removeEventListener('touchstart', unlock);
        };
        window.addEventListener('click', unlock, { once: true });
        window.addEventListener('touchstart', unlock, { once: true });
      });
    };

    startInitialPlayback();

    // When forward video reaches the end of the intro
    const handleForwardTimeUpdate = () => {
      if (!initialIntroDone && Number.isFinite(fv.duration) && fv.duration > 0) {
        if (fv.currentTime >= fv.duration - 0.08) {
          fv.pause();
          fv.currentTime = Math.max(0, fv.duration - 0.02);
          initialIntroDone = true;
          if (rv) {
            rv.currentTime = 0;
          }
        }
      }
    };

    const handleForwardEnded = () => {
      fv.pause();
      initialIntroDone = true;
      if (rv) rv.currentTime = 0;
    };

    fv.addEventListener('timeupdate', handleForwardTimeUpdate);
    fv.addEventListener('ended', handleForwardEnded);
    fv.addEventListener('canplay', startInitialPlayback);

    const getSafeDuration = (v: HTMLVideoElement) =>
      Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 4.933333;

    // Sync between forward and reverse videos precisely based on frame duration
    const syncVideos = (toMode: 'forward' | 'reverse') => {
      if (!rv || !fv) return;

      if (toMode === 'reverse' && currentMode === 'forward') {
        const rvDur = getSafeDuration(rv);
        const cur = Number.isFinite(fv.currentTime) ? fv.currentTime : 0;
        const targetTime = Math.max(0, Math.min(rvDur - 0.02, rvDur - cur));
        if (Math.abs(rv.currentTime - targetTime) > 0.08) {
          rv.currentTime = targetTime;
        }
        currentMode = 'reverse';
        setActiveMode('reverse');
      } else if (toMode === 'forward' && currentMode === 'reverse') {
        const fvDur = getSafeDuration(fv);
        const cur = Number.isFinite(rv.currentTime) ? rv.currentTime : 0;
        const targetTime = Math.max(0, Math.min(fvDur - 0.02, fvDur - cur));
        if (Math.abs(fv.currentTime - targetTime) > 0.08) {
          fv.currentTime = targetTime;
        }
        currentMode = 'forward';
        setActiveMode('forward');
      }
    };

    // Scroll & Motion Trigger: As the user scrolls, reverse the video smoothly
    const handleScrollMotion = (deltaY: number) => {
      if (!rv || !fv) return;

      // Scrolling takes precedence over initial intro
      initialIntroDone = true;

      if (deltaY > 0) {
        // Scrolling DOWN: Reverse the video
        syncVideos('reverse');
        if (!fv.paused) fv.pause();

        // If reverse video reached the end, wrap to loop cleanly while scrolling
        if (rv.currentTime >= getSafeDuration(rv) - 0.05) {
          rv.currentTime = 0;
        }

        // Adjust speed slightly to feel responsive to scroll intensity
        const speed = Math.min(1.8, Math.max(1.0, 1.0 + Math.abs(deltaY) / 50));
        rv.playbackRate = speed;

        if (rv.paused) {
          rv.play().catch(() => {});
        }

        // Smooth stop once scrolling settles
        if (pauseTimer) clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => {
          if (rv && !rv.paused) {
            rv.pause();
          }
        }, 220);

      } else if (deltaY < 0) {
        // Scrolling UP: Play forward back towards the seated end pose
        syncVideos('forward');
        if (!rv.paused) rv.pause();

        if (fv.currentTime >= getSafeDuration(fv) - 0.05) {
          fv.currentTime = 0;
        }

        const speed = Math.min(1.8, Math.max(1.0, 1.0 + Math.abs(deltaY) / 50));
        fv.playbackRate = speed;

        if (fv.paused) {
          fv.play().catch(() => {});
        }

        if (pauseTimer) clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => {
          if (fv && !fv.paused) {
            fv.pause();
          }
        }, 220);
      }
    };

    // Window scroll listener (works with all scroll mechanisms)
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (Math.abs(delta) >= 1) {
        handleScrollMotion(delta);
      }
    };

    // Mouse wheel listener (gives instant pre-scroll reactivity)
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) >= 2) {
        handleScrollMotion(e.deltaY);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      fv.removeEventListener('timeupdate', handleForwardTimeUpdate);
      fv.removeEventListener('ended', handleForwardEnded);
      fv.removeEventListener('canplay', startInitialPlayback);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [forwardSource, reverseSource]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* Forward Video (Intro on load & re-advance on scroll up) */}
      <video
        ref={forwardRef}
        src={forwardSource}
        className={`${className} absolute inset-0 ${
          activeMode === 'forward' ? 'opacity-100 z-10' : 'opacity-0 z-0'
        }`}
        style={style}
        autoPlay
        muted
        playsInline
        preload="auto"
      />

      {/* Reverse Video (Butter-smooth reverse playback whenever scrolling down) */}
      {reverseSource && (
        <video
          ref={reverseRef}
          src={reverseSource}
          className={`${className} absolute inset-0 ${
            activeMode === 'reverse' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={style}
          muted
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
};
export default FadingVideo;
