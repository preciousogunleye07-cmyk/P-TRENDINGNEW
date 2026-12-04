import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';
import { Project } from '../types';
import { getGallerySrc } from '../lib/galleryUtils';
import ProjectGallery from './ProjectGallery';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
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
        <ul key={idx} className="list-disc pl-5 space-y-2 text-sm text-stone-300 font-light leading-relaxed">
          {block.items.map((item, bIdx) => (
            <li key={bIdx}>{item}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="text-sm text-stone-300 font-light leading-relaxed">
        {block.text}
      </p>
    );
  });
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  const cat = (project.category || '').toLowerCase();
  const isGreatMan = project.id === 'great-man-artist';
  const isWood = project.id === 'wood-ecommerce';
  const isBark = project.id === 'bark-ecommerce';
  const isBlackRising = project.id === 'black-rising';
  const isProductEngineering = cat.includes('product');

  const accentHex =
    isGreatMan || isBlackRising
      ? '#F97316'
      : isWood || isProductEngineering
      ? '#10B981'
      : isBark
      ? '#F59E0B'
      : '#EC4899';

  const firstGallerySrc = project.gallery?.[0] ? getGallerySrc(project.gallery[0]) : undefined;
  const coverImage = project.imageUrl || firstGallerySrc;
  const stackItems = project.stack?.length ? project.stack : project.tools || [];
  const hasMetaBlock = Boolean(
    project.client || project.role || project.timeline || stackItems.length > 0
  );
  const hasFeatures = Boolean(project.features && project.features.length > 0);
  const hasDeliverables = Boolean(project.deliverables && project.deliverables.length > 0);
  const hasSecurityNotes = Boolean(project.securityNotes && project.securityNotes.length > 0);
  const hasScreens = Boolean(project.gallery && project.gallery.length > 0);
  const metaParts = [project.status, project.year, project.client].filter(Boolean);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl cursor-pointer"
          id="modal-backdrop"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.12 }}
          className="relative bg-[#0E0E0E] border border-white/10 rounded-2xl w-full max-w-5xl h-[88vh] md:h-[82vh] overflow-hidden flex flex-col z-10 shadow-2xl"
          id="modal-window"
        >
          {/* Top Sticky Header */}
          <div className="p-4 sm:p-6 md:px-8 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-md z-20">
            <div className="flex items-center gap-3 min-w-0 text-xs text-stone-400">
              {metaParts.length > 0 ? (
                <span className="truncate">{metaParts.join(' · ')}</span>
              ) : (
                <span className="truncate">{project.title}</span>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Close Case Study"
              id="close-modal-button"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Main Scrollable Content */}
          <div className="flex-grow overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 sm:p-6 md:p-8">
              {/* Left Column: Media & Role / Timeline / Stack */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-0">
                {(project.videoUrl || coverImage) && (
                  <div className="aspect-[16/10] w-full rounded-xl border border-white/10 bg-[#080808] overflow-hidden">
                    {project.videoUrl ? (
                      <video
                        src={project.videoUrl}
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
                )}

                {hasMetaBlock && (
                  <div className="bg-white/[0.02] border border-white/10 rounded-xl p-5 space-y-4">
                    <h4 className="text-white text-sm font-semibold">
                      Role, timeline & stack
                    </h4>

                    <div className="space-y-3 divide-y divide-white/5 text-sm">
                      {project.client && (
                        <div className="flex justify-between items-start py-1.5 gap-3">
                          <span className="text-stone-500 text-xs">Client</span>
                          <span className="text-white font-medium text-right text-xs sm:text-sm">
                            {project.client}
                          </span>
                        </div>
                      )}
                      {project.role && (
                        <div className="flex justify-between items-start py-1.5 pt-2 gap-3">
                          <span className="text-stone-500 text-xs">Role</span>
                          <span className="text-white font-medium text-right text-xs sm:text-sm">
                            {project.role}
                          </span>
                        </div>
                      )}
                      {project.timeline && (
                        <div className="flex justify-between items-start py-1.5 pt-2 gap-3">
                          <span className="text-stone-500 text-xs">Timeline</span>
                          <span className="text-white font-medium text-right text-xs sm:text-sm">
                            {project.timeline}
                          </span>
                        </div>
                      )}
                    </div>

                    {stackItems.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-1">
                        <span className="text-stone-500 text-xs block">Stack</span>
                        <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                          {stackItems.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="bg-white/[0.02] border border-white/10 rounded-xl p-4 text-center"
                      >
                        <div className="text-base sm:text-lg font-bold text-white mb-1">
                          {metric.value}
                        </div>
                        <div className="text-xs text-stone-400">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Hero > Overview > Problem > Approach > Key Features > Security > Screens > Outcome */}
              <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-4">
                <div className="space-y-3">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-black tracking-tight text-white">
                    {project.title}
                  </h1>
                  {project.tagline && (
                    <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
                      {project.tagline}
                    </p>
                  )}
                  {project.liveUrl && (
                    <div className="pt-1">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-stone-950 hover:bg-stone-200 text-xs font-semibold transition-colors"
                      >
                        <span>Visit live site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                {project.description && project.description.trim() && (
                  <div className="space-y-2.5 pt-3 border-t border-white/10">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Overview
                    </h3>
                    <p className="text-stone-300 text-sm leading-relaxed font-light whitespace-pre-line">
                      {project.description}
                    </p>
                  </div>
                )}

                {project.challenge && project.challenge.trim() && (
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Problem
                    </h3>
                    <p className="text-stone-300 text-sm leading-relaxed font-light whitespace-pre-line">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && project.solution.trim() && (
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Approach
                    </h3>
                    <div className="space-y-3">{renderApproachContent(project.solution)}</div>
                  </div>
                )}

                {(hasFeatures || hasDeliverables) && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Key features
                    </h3>

                    {hasFeatures && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {project.features!.map((feat, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-1"
                          >
                            <h4 className="text-xs sm:text-sm font-semibold text-white">
                              {feat.title}
                            </h4>
                            {feat.text && (
                              <p className="text-xs text-stone-400 font-light leading-relaxed">
                                {feat.text}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {hasDeliverables && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-stone-300 text-xs font-light list-disc pl-5">
                        {project.deliverables.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {hasSecurityNotes && (
                  <div className="p-5 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/25 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                      <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                        Security & access control
                      </h3>
                    </div>
                    <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-stone-200 font-light leading-relaxed">
                      {project.securityNotes!.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasScreens && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Screens
                    </h3>
                    <ProjectGallery
                      images={project.gallery!}
                      title={project.title}
                      accentHex={accentHex}
                    />
                  </div>
                )}

                {project.outcome && project.outcome.trim() && (
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <h3 className="text-lg font-bold font-sans tracking-tight text-white">
                      Outcome / what I learned
                    </h3>
                    <p className="text-stone-300 text-sm leading-relaxed font-light whitespace-pre-line">
                      {project.outcome}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Sticky Footer */}
          <div className="p-4 border-t border-white/10 bg-black/40 backdrop-blur-md flex flex-col sm:flex-row gap-3 items-center justify-between z-20">
            <div className="text-xs text-stone-400 text-center sm:text-left">
              Precious Ogunleye
            </div>
            <button
              onClick={() => {
                onClose();
                const contactEl = document.getElementById('contact');
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-xs font-bold tracking-wide bg-white text-stone-950 hover:bg-stone-200 transition-colors cursor-pointer"
            >
              Discuss a project
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
