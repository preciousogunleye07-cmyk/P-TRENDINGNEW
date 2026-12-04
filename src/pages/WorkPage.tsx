import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { PORTFOLIO_CATEGORIES } from '../data';
import { getGallerySrc } from '../lib/galleryUtils';

interface WorkPageProps {
  projects: Project[];
  onNavigate: (path: string) => void;
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
}

export default function WorkPage({ projects, onNavigate }: WorkPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesQuery =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="pt-28 pb-32 bg-[#0C0C0C] min-h-screen text-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black font-sans tracking-tight text-white"
          >
            PORTFOLIO WORK.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-xl mx-auto"
          >
            Product engineering, brand systems, editorial graphic design, and motion direction. Select any project to read the case study.
          </motion.p>
        </div>

        {/* Filter Controls & Search */}
        <div className="space-y-8 mb-12">
          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search case studies by title, client, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-11 pr-10 py-3 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white/30 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Plain Text Filter Tabs (active underlined, no pills, no count bubbles) */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-white/10 pb-3">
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
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-24 text-center rounded-2xl border border-dashed border-white/10 p-8 max-w-md mx-auto">
            <p className="text-sm font-semibold text-white mb-2">No case studies found</p>
            <p className="text-xs text-stone-400 mb-6">
              Try selecting a different category or clearing your search term.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-lg bg-white text-stone-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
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
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    onClick={() => onNavigate(`/work/${project.id}`)}
                    className="group flex flex-col p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 cursor-pointer"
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

                    {/* Text Details */}
                    <div className="flex flex-col flex-grow text-left">
                      <h3 className="text-xl font-bold font-sans text-white transition-colors duration-300 mb-2 group-hover:text-stone-100">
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
        )}
      </div>
    </div>
  );
}
