import React from 'react';
import { ArrowDown } from 'lucide-react';
import { FadingVideo } from './FadingVideo';
import TextType from './TextType';
import heroForwardVideo from '../assets/videos/hero-forward.mp4';
import heroReverseVideo from '../assets/videos/hero-reverse.mp4';

interface HeroProps {
  onScrollToElement?: (elementId: string) => void;
  onNavigate?: (path: string) => void;
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
}

export function Hero({ onScrollToElement, onNavigate }: HeroProps) {
  const handleWork = () => {
    if (onNavigate) {
      onNavigate('/work');
    } else if (onScrollToElement) {
      onScrollToElement('work');
    }
  };

  const handleContact = () => {
    if (onNavigate) {
      onNavigate('/contact');
    } else if (onScrollToElement) {
      onScrollToElement('contact');
    }
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0C0C0C] text-[#FAF6F0]">
      {/* Immersive video backdrop */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black">
        <FadingVideo
          src={heroForwardVideo}
          reverseSrc={heroReverseVideo}
          className="w-full h-full object-cover pointer-events-none opacity-100"
        />
      </div>

      {/* Pure text container with no background blur, overlay, or badge pills */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full h-full flex flex-col justify-center z-10 pt-20">
        <div className="max-w-3xl space-y-6 md:space-y-8">
          {/* Heading */}
          <h1 className="font-sans font-black tracking-tight text-white text-4xl sm:text-5xl md:text-6xl lg:text-[71px] leading-[1.1] lg:leading-[81.2px]">
            CREATIVE <br />
            <TextType
              text={[
                "PRODUCT ENGINEER.",
                "WEB DEVELOPER.",
                "VIDEO EDITOR.",
                "BRAND & LOGO DESIGNER.",
                "TECH EDUCATOR.",
                "GRAPHIC DESIGNER.",
                "THUMBNAIL DESIGNER."
              ]}
              as="span"
              className="italic font-light text-white opacity-95"
              typingSpeed={70}
              pauseDuration={2000}
              deletingSpeed={40}
              showCursor={true}
              cursorCharacter="|"
              cursorClassName="text-white font-light"
            />
          </h1>

          {/* Tagline */}
          <p className="text-xs sm:text-sm md:text-base text-stone-300 max-w-xl font-light leading-relaxed font-sans">
            Product Engineer, Fullstack Web Developer, Video Editor, Brand & Logo Designer, Tech Educator, Graphic Designer, and High-CTR Thumbnail Designer. Engineering performant web architectures, responsive applications, cohesive brand systems, and high-impact digital media with precision.
          </p>

          {/* Call-to-action cluster */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto">
            <button
              onClick={handleWork}
              className="group flex items-center justify-center gap-3 bg-white text-stone-950 hover:bg-white/90 font-bold tracking-[0.15em] text-[11px] uppercase px-8 py-3.5 sm:py-4 rounded-lg transition-all duration-300 shadow-sm w-full sm:w-auto cursor-pointer"
            >
              Explore Portfolio
              <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={handleContact}
              className="flex items-center justify-center gap-3 border border-white/25 hover:border-white bg-white/5 hover:bg-white/10 text-white font-semibold tracking-[0.15em] text-[11px] uppercase px-8 py-3.5 sm:py-4 rounded-lg transition-all duration-300 w-full sm:w-auto cursor-pointer"
            >
              Discuss Next Project
            </button>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div
        onClick={handleWork}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-60 cursor-pointer hover:opacity-100 transition-opacity text-white"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium mb-1">Explore Work</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </div>
    </section>
  );
}
export default Hero;
