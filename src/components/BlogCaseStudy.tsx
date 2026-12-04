import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Share2,
  Check,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { Project } from '../types';
import { getGallerySrc } from '../lib/galleryUtils';
import ProjectGallery from './ProjectGallery';

interface BlogCaseStudyProps {
  project: Project | null;
  allProjects?: Project[];
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
  onOpenConsultation?: () => void;
}

function renderApproachContent(text: string) {
  const lines = text.split('\n');
  const blocks: Array<{ type: 'p'; text: string } | { type: 'ul'; items: string[] }> = [];
  let currentBullets: string[] = [];

  const flushBullets = () => {
    if (currentBullets.length > 0) {
      blocks.push({ type: 'ul', items: currentBullets });
      currentBullets = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushBullets();
      continue;
    }
    if (line.startsWith('• ') || line.startsWith('- ')) {
      currentBullets.push(line.slice(2).trim());
    } else {
      flushBullets();
      blocks.push({ type: 'p', text: line });
    }
  }
  flushBullets();

  return blocks.map((block, idx) => {
    if (block.type === 'ul') {
      return (
        <ul key={idx} className="list-disc pl-5 space-y-2.5 text-sm sm:text-base text-stone-300 font-light leading-relaxed">
          {block.items.map((item, bIdx) => (
            <li key={bIdx}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="text-sm sm:text-base leading-relaxed font-light text-stone-300">
        {block.text}
      </p>
    );
  });
}

export default function BlogCaseStudy({
  project,
  allProjects = [],
  onClose,
  onSelectProject,
  onOpenToast,
  onOpenConsultation,
}: BlogCaseStudyProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock background scroll when reading case study
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      if (containerRef.current) {
        containerRef.current.scrollTop = 0;
      }
      setScrollProgress(0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  // Track reading scroll progress
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const totalHeight = el.scrollHeight - el.clientHeight;
    if (totalHeight > 0) {
      const progress = (el.scrollTop / totalHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    }
  };

  // Keyboard navigation: Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const categoryId = (project.category || '').toLowerCase();
  const isVideo = categoryId.includes('video');
  const isBrand = categoryId.includes('brand') || categoryId.includes('logo');
  const isProductEngineering = categoryId === 'product-engineering';
  const isProduct = categoryId.includes('product');
  const isWeb = categoryId.includes('web');
  const isEdu = categoryId.includes('education');
  const isGraphic = categoryId.includes('graphic');
  const isThumbnail = categoryId.includes('thumbnail');

  let accentHex = '#EC4899';
  let categoryLabel = 'Case Study';

  if (isProductEngineering) {
    accentHex = '#10B981';
    categoryLabel = 'Product Engineering';
  } else if (isWeb) {
    accentHex = '#06B6D4';
    categoryLabel = 'Web Development';
  } else if (isProduct) {
    accentHex = '#10B981';
    categoryLabel = 'Product Engineering & Design';
  } else if (isThumbnail) {
    accentHex = '#A855F7';
    categoryLabel = 'Thumbnail Design';
  } else if (isBrand) {
    accentHex = '#F97316';
    categoryLabel = 'Brand & Logo Design';
  } else if (isGraphic) {
    accentHex = '#38BDF8';
    categoryLabel = 'Graphic Design';
  } else if (isVideo) {
    accentHex = '#EC4899';
    categoryLabel = 'Video Editing';
  } else if (isEdu) {
    accentHex = '#F59E0B';
    categoryLabel = 'Education';
  }

  const firstGallerySrc = project.gallery?.[0] ? getGallerySrc(project.gallery[0]) : undefined;
  const coverImage = project.imageUrl || firstGallerySrc;
  const stackItems = project.stack?.length ? project.stack : project.tools || [];
  const hasMetaBlock = Boolean(
    project.role?.trim() || project.timeline?.trim() || stackItems.length > 0
  );
  const hasFeatures = Boolean(project.features && project.features.length > 0);
  const hasDeliverables = Boolean(project.deliverables && project.deliverables.length > 0);
  const hasSecurityNotes = Boolean(project.securityNotes && project.securityNotes.length > 0);
  const hasScreens = Boolean(project.gallery && project.gallery.length > 0);

  const metaParts = [project.status, project.year, project.client].filter(Boolean);

  // Find next and previous projects
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects.length > 1
      ? currentIndex > 0
        ? allProjects[currentIndex - 1]
        : allProjects[allProjects.length - 1]
      : null;
  const nextProject =
    allProjects.length > 1
      ? currentIndex >= 0 && currentIndex < allProjects.length - 1
        ? allProjects[currentIndex + 1]
        : allProjects[0]
      : null;

  const handleShare = () => {
    const url =
      window.location.origin +
      window.location.pathname +
      `?project=${encodeURIComponent(project.id)}`;
    navigator.clipboard.writeText(url).then(() => {
      setIsCopied(true);
      if (onOpenToast) {
        onOpenToast('Case study link copied to clipboard!', 'success');
      }
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0C0C0C]/95 backdrop-blur-2xl">
        {/* Top Reading Progress Bar */}
        <div className="fixed top-0 left-0 right-0 h-0.5 bg-white/10 z-[60]">
          <div
            className="h-full transition-all duration-150 ease-out"
            style={{
              width: `${scrollProgress}%`,
              backgroundColor: accentHex,
            }}
          />
        </div>

        {/* Sticky Top Bar */}
        <header className="fixed top-0 left-0 right-0 h-16 bg-[#0E0E0E]/95 backdrop-blur-md border-b border-white/10 z-[55] flex items-center justify-between px-4 sm:px-8 gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-xs font-medium text-stone-300 hover:text-white transition-colors cursor-pointer group flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back</span>
              <span className="hidden md:inline">to Portfolio</span>
            </button>
            <div className="hidden md:flex items-center gap-2 pl-4 border-l border-white/10 min-w-0 text-xs">
              <span className="text-stone-400 flex-shrink-0">{categoryLabel}</span>
              <span className="text-stone-600">/</span>
              <span className="font-medium text-white truncate max-w-[260px]">
                {project.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-stone-300 underline underline-offset-4 transition-colors"
              >
                <span>Live site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-white transition-colors cursor-pointer"
              title="Share case study"
            >
              {isCopied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="w-full h-full pt-16 overflow-y-auto custom-scrollbar selection:bg-white selection:text-black"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12 md:py-16">
            {/* 1. HERO (plain small status/year/client line, title, tagline, live link) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 mb-10"
            >
              {metaParts.length > 0 && (
                <p className="text-xs sm:text-sm text-stone-400 font-normal">
                  {metaParts.join(' · ')}
                </p>
              )}

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-sans tracking-tight text-white leading-[1.12] break-words">
                {project.title}
              </h1>

              {project.tagline && (
                <p className="text-base sm:text-lg md:text-xl text-stone-300 font-light leading-relaxed font-sans max-w-3xl">
                  {project.tagline}
                </p>
              )}

              {project.liveUrl && (
                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-stone-950 hover:bg-stone-200 font-semibold text-xs tracking-wide transition-colors"
                  >
                    <span>Visit live site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>

            {/* Hero Cover Media (natural 16:10, object-cover, zero overlays/badges) */}
            {(project.videoUrl || coverImage) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="my-8 rounded-2xl border border-white/10 bg-[#080808] overflow-hidden shadow-2xl"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {project.videoUrl ? (
                    <video
                      src={project.videoUrl}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={coverImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </motion.div>
            )}

            {/* Metrics Block (only if factual metrics exist) */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-8">
                {project.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center flex flex-col justify-center"
                  >
                    <div
                      className="text-lg sm:text-xl font-bold font-sans tracking-tight break-words"
                      style={{ color: accentHex }}
                    >
                      {m.value}
                    </div>
                    <div className="text-xs text-stone-400 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Structured Case Study Sections */}
            <article className="space-y-12 text-stone-300 font-sans leading-relaxed">
              {/* 2. OVERVIEW */}
              {project.description && project.description.trim() && (
                <section className="space-y-3 pt-4 border-t border-white/10">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Overview
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed font-light text-stone-300 whitespace-pre-line">
                    {project.description}
                  </p>
                </section>
              )}

              {/* 3. MY ROLE / TIMELINE / STACK */}
              {hasMetaBlock && (
                <section className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
                  <h2 className="text-lg sm:text-xl font-bold font-sans text-white tracking-tight">
                    My role, timeline & stack
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    {project.role && project.role.trim() && (
                      <div>
                        <span className="text-xs text-stone-500 block mb-1">Role</span>
                        <span className="font-medium text-white">{project.role}</span>
                      </div>
                    )}

                    {project.timeline && project.timeline.trim() && (
                      <div>
                        <span className="text-xs text-stone-500 block mb-1">Timeline</span>
                        <span className="font-medium text-white">{project.timeline}</span>
                      </div>
                    )}
                  </div>

                  {stackItems.length > 0 && (
                    <div className="pt-3 border-t border-white/10 text-sm">
                      <span className="text-xs text-stone-500 block mb-1">Stack</span>
                      <p className="text-stone-200 font-normal leading-relaxed">
                        {stackItems.join(', ')}
                      </p>
                    </div>
                  )}
                </section>
              )}

              {/* 4. PROBLEM */}
              {project.challenge && project.challenge.trim() && (
                <section className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Problem
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed font-light text-stone-300 whitespace-pre-line">
                    {project.challenge}
                  </p>
                </section>
              )}

              {/* 5. APPROACH */}
              {project.solution && project.solution.trim() && (
                <section className="space-y-3">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Approach
                  </h2>
                  <div className="space-y-4">{renderApproachContent(project.solution)}</div>
                </section>
              )}

              {/* 6. KEY FEATURES (clean 2-column grid of title + text, no icons in pills) */}
              {(hasFeatures || hasDeliverables) && (
                <section className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Key features
                  </h2>

                  {hasFeatures && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.features!.map((feat, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5"
                        >
                          <h3 className="text-sm font-semibold text-white">{feat.title}</h3>
                          {feat.text && (
                            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
                              {feat.text}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {hasDeliverables && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 list-disc pl-5 text-sm text-stone-300 font-light">
                      {project.deliverables.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {/* 7. SECURITY & ACCESS CONTROL */}
              {hasSecurityNotes && (
                <section className="p-5 sm:p-7 rounded-2xl bg-emerald-500/[0.04] border border-emerald-500/25 space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                    <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                      Security & access control
                    </h2>
                  </div>

                  <ul className="list-disc pl-5 space-y-2.5 text-xs sm:text-sm text-stone-200 font-light leading-relaxed">
                    {project.securityNotes!.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* 8. SCREENS */}
              {hasScreens && (
                <section className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Screens
                  </h2>
                  <ProjectGallery
                    images={project.gallery!}
                    title={project.title}
                    accentHex={accentHex}
                  />
                </section>
              )}

              {/* 9. OUTCOME / WHAT I LEARNED */}
              {project.outcome && project.outcome.trim() && (
                <section className="space-y-3 pt-4 border-t border-white/10">
                  <h2 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                    Outcome / what I learned
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed font-light text-stone-300 whitespace-pre-line">
                    {project.outcome}
                  </p>
                </section>
              )}
            </article>

            {/* Author Card & Call-to-action */}
            <div className="my-14 p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-base font-bold text-white font-sans">
                  Precious Ogunleye
                </h3>
                <p className="text-xs sm:text-sm text-stone-400 font-light mt-1 max-w-md">
                  Product designer, full-stack developer, and application security builder.
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  if (onOpenConsultation) onOpenConsultation();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-lg text-xs font-bold tracking-wide bg-white text-stone-950 hover:bg-stone-200 transition-colors cursor-pointer flex-shrink-0"
              >
                Start a project discussion
              </button>
            </div>

            {/* Next / Prev Navigation */}
            {(prevProject || nextProject) && (
              <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-stretch justify-between gap-4">
                {prevProject && (
                  <button
                    onClick={() => {
                      if (onSelectProject) onSelectProject(prevProject);
                    }}
                    className="flex-1 p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 transition-colors text-left group cursor-pointer min-w-0"
                  >
                    <span className="text-xs text-stone-500 flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                      Previous
                    </span>
                    <div className="text-sm font-semibold text-white truncate">
                      {prevProject.title}
                    </div>
                  </button>
                )}

                {nextProject && (
                  <button
                    onClick={() => {
                      if (onSelectProject) onSelectProject(nextProject);
                    }}
                    className="flex-1 p-5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 transition-colors text-right group cursor-pointer min-w-0"
                  >
                    <span className="text-xs text-stone-500 flex items-center justify-end gap-1 mb-1">
                      Next
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="text-sm font-semibold text-white truncate">
                      {nextProject.title}
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
