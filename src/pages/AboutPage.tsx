import React from 'react';
import { ArrowRight } from 'lucide-react';
import { philosophyPillars } from '../data';
import { Capabilities } from '../components/Capabilities';
import { ClientsMarquee } from '../components/ClientsMarquee';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const tools = [
    { name: 'TypeScript / React', category: 'Web Development' },
    { name: 'Next.js & Node.js', category: 'Product Engineering' },
    { name: 'Tailwind CSS & Tokens', category: 'Frontend Architecture' },
    { name: 'Figma & Design Systems', category: 'UI/UX & Product Design' },
    { name: 'Adobe Premiere & AE', category: 'Video Editing & Motion' },
    { name: 'Photoshop & Blender 3D', category: 'Thumbnail & Graphic Design' },
    { name: 'Illustrator & InDesign', category: 'Brand & Editorial Identity' },
    { name: 'LMS & Workshop Frameworks', category: 'Tech Education' },
  ];

  return (
    <div className="pt-28 pb-32 bg-[#0C0C0C] min-h-screen text-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-24">
        {/* Bio & Intro Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-white leading-[1.1]">
              PRECIOUS OGUNLEYE.
            </h1>
            <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed">
              Fullstack Web Developer and Creative Director. Bridging engineering precision, performant React/Next.js architectures, modern brand systems, and cinematic art direction.
            </p>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
              Engineering fullstack web solutions—from database schemas and access control to fluid animations and brand identity frameworks.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('/contact')}
                className="px-7 py-3.5 rounded-lg bg-white text-stone-950 font-bold text-xs uppercase tracking-widest hover:bg-stone-200 transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Initiate Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('/work')}
                className="px-7 py-3.5 rounded-lg border border-white/20 hover:border-white text-white font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span>View Portfolio</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white font-sans">
                  Precious Ogunleye
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  Fullstack Web Developer & Creative Director
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500">Core Focus:</span>
                  <span className="text-stone-300 font-medium text-right">Web Development & Product Engineering</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500">Security Focus:</span>
                  <span className="text-stone-300 font-medium text-right">Auth, Firestore Rules & Data Isolation</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500">Delivery:</span>
                  <span className="text-stone-300 font-medium text-right">Global / Remote Execution</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Section */}
        <section className="space-y-12 pt-12 border-t border-white/5">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-white">
              The Four Design Laws
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {philosophyPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all space-y-4"
              >
                <div className="text-xl font-mono font-bold text-stone-500">
                  {pillar.num}
                </div>
                <h3 className="text-xl font-sans font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities Section */}
        <div className="rounded-2xl overflow-hidden border border-white/10">
          <Capabilities />
        </div>

        {/* Technical Frameworks & Tools Grid */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold font-sans text-white">
              Instruments of Execution
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {tools.map((t, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center">
                <div className="text-sm font-bold text-white mb-1">{t.name}</div>
                <div className="text-xs text-stone-500">{t.category}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Client Marquee & Testimonials */}
        <div className="rounded-2xl overflow-hidden">
          <ClientsMarquee />
        </div>

        {/* Ready Banner */}
        <div className="p-10 rounded-2xl bg-white text-stone-950 text-center space-y-4 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-black font-sans tracking-tight">
            START YOUR COLLABORATION
          </h3>
          <p className="text-xs sm:text-sm text-stone-700 max-w-md mx-auto font-light">
            Have a project in product engineering, branding, video editing, or tech education?
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="px-8 py-3.5 rounded-lg bg-stone-950 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Go to Consultation Page →
          </button>
        </div>
      </div>
    </div>
  );
}
