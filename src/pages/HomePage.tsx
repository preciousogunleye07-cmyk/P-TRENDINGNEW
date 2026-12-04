import React from 'react';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import { Project } from '../types';
import { getGallerySrc } from '../lib/galleryUtils';

interface HomePageProps {
  projects: Project[];
  onNavigate: (path: string) => void;
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
}

export default function HomePage({ projects, onNavigate, onOpenToast }: HomePageProps) {
  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="space-y-0">
      <Hero
        onNavigate={onNavigate}
        onOpenToast={onOpenToast || (() => {})}
      />

      {/* Selected Works Featured Grid */}
      <section className="py-24 md:py-32 bg-[#0C0C0C] border-b border-white/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white">
                CURATED WORK.
              </h2>
            </div>

            <button
              onClick={() => onNavigate('/work')}
              className="group inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-stone-200 hover:text-white border-b border-white/30 hover:border-white pb-1.5 transition-colors cursor-pointer w-fit"
            >
              <span>Explore All {projects.length} Case Studies</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => {
              const firstGallerySrc = project.gallery?.[0]
                ? getGallerySrc(project.gallery[0])
                : undefined;
              const coverImage = project.imageUrl || firstGallerySrc;

              return (
                <div
                  key={project.id}
                  onClick={() => onNavigate(`/work/${project.id}`)}
                  className="group flex flex-col p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-[#121212] border border-white/10">
                    {project.videoUrl ? (
                      <video
                        src={project.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : coverImage ? (
                      <img
                        src={coverImage}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-white/[0.03]">
                        <span className="text-2xl font-black tracking-tight text-white/90">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col flex-grow text-left">
                    <h3 className="text-xl font-bold font-sans text-white mb-2 group-hover:text-stone-100">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed line-clamp-2 mb-5">
                      {project.tagline}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs">
                      <span className="text-stone-400">{project.client}</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-stone-300 group-hover:text-white transition-colors">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cross-Disciplinary Offerings Overview */}
      <section className="py-24 bg-[#0A0A0A] border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-white leading-tight">
                Engineering authority <br />
                <span className="italic font-light opacity-90">through monolithic craft.</span>
              </h2>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                From high-conversion product engineering to tactile brand architectures and cinematic video direction, every asset follows strict proportions and architectural honesty.
              </p>
              <button
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-white border-b border-white/40 pb-1 hover:border-white transition-colors cursor-pointer"
              >
                <span>Read Full Philosophy & Bio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">01. Product Engineer</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  High-conversion web platforms, responsive design systems, and rapid checkout architectures.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">02. Web Developer</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Performant fullstack applications using React, Next.js, TypeScript, APIs, and modern styling.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">03. Video Editor</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Cinematic aerial video, rhythmic pacing, visual effects, and fluid digital showcases.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">04. Brand & Logo Designer</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Monumental corporate identities, custom typography, and physical-to-digital styleguides.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">05. Tech Educator</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Mentorship platforms, tech curriculum design, community building, and youth empowerment.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">06. Graphic Designer</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  Tactile editorial monographs, exhibition posters, spatial typography, and vectors.
                </p>
              </div>

              <div className="sm:col-span-2 p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                <h4 className="text-base font-bold text-white">07. Thumbnail Designer</h4>
                <p className="text-xs text-stone-400 font-light leading-relaxed">
                  High-CTR packaging for digital creators and brands, leveraging 3D lighting, focal facial cues, and clear visual hierarchy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Teaser Banner */}
      <section className="py-24 bg-[#0C0C0C] text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white">
            READY TO SHAPE YOUR NEXT DIGITAL MILESTONE?
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 font-light max-w-lg mx-auto leading-relaxed">
            Let's construct an uncompromising brand architecture or high-performance digital product tailored to your specific audience.
          </p>
          <div className="pt-4">
            <button
              onClick={() => onNavigate('/contact')}
              className="px-8 py-4 rounded-lg bg-white text-stone-950 hover:bg-stone-200 font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-xl inline-flex items-center gap-2"
            >
              <span>Schedule Project Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
