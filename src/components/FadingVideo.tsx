import React, { useEffect, useRef } from 'react';

export const FadingVideo = ({ src, className, style }: { src: string | string[], className?: string, style?: React.CSSProperties }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    
    v.style.opacity = '0';
    v.style.transition = 'opacity 0.6s ease-in-out';
    
    const handleLoaded = () => {
      v.style.opacity = '1';
    };
    
    v.addEventListener('loadeddata', handleLoaded);
    
    // Trigger loaded check if already complete
    if (v.readyState >= 2) {
      handleLoaded();
    }
    
    let rAFId: number;
    let currentScrollY = window.scrollY;
    let interpolatedTime = v.currentTime;

    const updateLoop = () => {
      if (!v) return;

      const actualScrollY = window.scrollY;
      const height = window.innerHeight || 800;
      
      // Smoothly interpolate scroll value for parallax & opacity
      currentScrollY += (actualScrollY - currentScrollY) * 0.15;
      if (Math.abs(actualScrollY - currentScrollY) < 0.1) {
        currentScrollY = actualScrollY;
      }

      // Parallax translation
      const yOffset = currentScrollY * 0.35;
      // Calculate opacity fade out as user scrolls down
      const opacity = Math.max(0, 1 - (currentScrollY / height) * 1.2);

      v.style.transform = `translate3d(0, ${yOffset}px, 0) scale(1.05)`;
      v.style.opacity = `${opacity}`;

      if (v.duration && !isNaN(v.duration)) {
        if (actualScrollY < 5) {
          // At the top: let it play forward automatically to show walking & sitting down
          if (v.currentTime < v.duration - 0.1) {
            if (v.paused) {
              v.play().catch(() => {});
            }
          } else {
            // Reached the end (fully sat down) -> pause at the end
            if (!v.paused) {
              v.pause();
            }
          }
          // Sync our interpolated time with the playing video's actual time
          interpolatedTime = v.currentTime;
        } else {
          // Off the top: absolutely map video time in reverse to scroll position
          // At top (ratio = 0) -> end of video (v.duration - sitting down)
          // Scrolled down (ratio = 1) -> start of video (0 - standing up and walking away)
          if (!v.paused) {
            v.pause();
          }
          
          // Ratio of scroll: 0 at top, 1 when scrolled off the hero section
          const ratio = Math.min(Math.max(currentScrollY / height, 0), 1);
          const targetTime = (1 - ratio) * v.duration;
          
          // Smoothly interpolate current time to prevent laggy seeking
          interpolatedTime += (targetTime - interpolatedTime) * 0.15;
          
          if (Math.abs(v.currentTime - interpolatedTime) > 0.01) {
            v.currentTime = Math.min(Math.max(interpolatedTime, 0), v.duration - 0.05);
          }
        }
      }

      rAFId = requestAnimationFrame(updateLoop);
    };

    rAFId = requestAnimationFrame(updateLoop);
    
    return () => {
      if (v) {
        v.removeEventListener('loadeddata', handleLoaded);
      }
      cancelAnimationFrame(rAFId);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={Array.isArray(src) ? src[0] : src}
      className={className}
      style={{
        ...style,
        willChange: 'transform, opacity',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
      autoPlay
      muted
      playsInline
      preload="auto"
    />
  );
};


