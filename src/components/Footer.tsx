import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [currentYear] = useState(() => new Date().getFullYear());

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0C0C] text-white py-16 md:py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="border-b border-white/10 pb-12">
          <div className="space-y-4 max-w-xl">
            <h3 className="text-2xl font-sans font-black tracking-tight text-white">
              PRECIOUS OGUNLEYE.
            </h3>
            <p className="text-white/60 text-xs font-sans leading-relaxed max-w-md font-light">
              Designing premium visual architectures, unified brand frameworks, and digital products with uncompromising attention to structure and craft.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-[11px] uppercase tracking-wider text-white/40 font-mono text-center sm:text-left">
            <span>© {currentYear} PRECIOUS OGUNLEYE. ALL RIGHTS RESERVED.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2.5 border border-white/20 hover:border-white text-[11px] uppercase tracking-widest font-bold px-5 py-2.5 rounded-lg transition-colors bg-white/5 hover:bg-white hover:text-[#0C0C0C] group text-white cursor-pointer"
          >
            Scroll to Top
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
export { Footer };
