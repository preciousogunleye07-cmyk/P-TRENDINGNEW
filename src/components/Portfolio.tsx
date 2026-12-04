import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { PORTFOLIO_CATEGORIES } from '../data';
import { getStoredProjects, subscribeToProjectUpdates } from '../lib/projectStorage';
import { getGallerySrc } from '../lib/galleryUtils';
import BlogCaseStudy from './BlogCaseStudy';
import { ArrowRight } from 'lucide-react';

interface PortfolioProps {
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
  onScrollToElement?: (id: string) => void;
}

export default function Portfolio({ onOpenToast, onScrollToElement }: PortfolioProps) {
  const [projects, setProjects] = useState<Project[]>(getStoredProjects());
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    setProjects(getStoredProjects());
    const unsubscribe = subscribeToProjectUpdates((updated) => {
      setProjects(updated);
    });
    return () => unsubscribe();
  }, []);

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="work" className="py-24 md:py-32 bg-[#0C0C0C] border-b border-white/5 text-[#FAF6F0] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 pt-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white mb-4"
          >
            PORTFOLIO.
          </motion.h2>
          <p className="text-xs sm:text-sm text-stone-400 max-w-xl mx-auto font-light leading-relaxed">
            Click any showcase below to read the full case study breakdown.
          </p>
        </div>

        {/* Plain Text Filter Tabs (active underlined, zero pills, zero count bubbles) */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-white/10 pb-3 mb-14">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs sm:text-sm pb-2 -mb-[13px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-white font-semibold border-white'
                    : 'text-stone-400 hover:text-white border-transparent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const firstGallerySrc = project.gallery?.[0]
                ? getGallerySrc(project.gallery[0])
                : undefined;
              const coverImage = project.imageUrl || firstGallerySrc;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 cursor-pointer"
                  id={`portfolio-project-${project.id}`}
                >
                  {/* Media Preview Card (natural 16:10, object-cover, zero overlays/badges) */}
                  <div className="relative overflow-hidden aspect-[16/10] mb-5 border border-white/10 rounded-xl flex-shrink-0 bg-[#121212]">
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

                  {/* Text descriptions */}
                  <div className="flex flex-col flex-grow text-left">
                    <h3 className="text-xl font-sans font-bold text-white transition-colors duration-300 mb-2 group-hover:text-stone-100">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed mb-5 line-clamp-2">
                      {project.tagline}
                    </p>

                    <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between text-xs text-stone-400">
                      <span>
                        {project.client} · {project.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-stone-300 group-hover:text-white transition-colors">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Reader Overlay */}
      <BlogCaseStudy
        project={selectedProject}
        allProjects={projects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
        onOpenToast={onOpenToast}
        onOpenConsultation={() => {
          setSelectedProject(null);
          if (onScrollToElement) {
            onScrollToElement('contact');
          }
        }}
      />
    </section>
  );
}
export { Portfolio };
