import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GalleryEntry, GalleryItem } from '../types';
import { normalizeGalleryItem } from '../lib/galleryUtils';

interface ProjectGalleryProps {
  images: GalleryEntry[];
  title: string;
  accentHex?: string;
}

interface GalleryGroupProps {
  items: GalleryItem[];
  title: string;
  groupTitle?: string;
  accentHex: string;
}

function GalleryGroupView({
  items,
  title,
  groupTitle,
  accentHex,
}: GalleryGroupProps) {
  const desktopItems = items.filter((item) => item.device !== 'mobile');
  const mobileItems = items.filter((item) => item.device === 'mobile');

  const hasDesktop = desktopItems.length > 0;
  const hasMobile = mobileItems.length > 0;

  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>(
    hasDesktop ? 'desktop' : 'mobile'
  );
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setDesktopIndex(0);
    setLightboxIndex(null);
    setViewMode(hasDesktop ? 'desktop' : 'mobile');
  }, [items, title, groupTitle, hasDesktop]);

  const activeList = viewMode === 'mobile' && hasMobile ? mobileItems : desktopItems;
  const desktopTotal = desktopItems.length;

  const goDesktopPrev = () => {
    if (desktopTotal <= 1) return;
    setDesktopIndex((prev) => (prev === 0 ? desktopTotal - 1 : prev - 1));
  };

  const goDesktopNext = () => {
    if (desktopTotal <= 1) return;
    setDesktopIndex((prev) => (prev === desktopTotal - 1 ? 0 : prev + 1));
  };

  const goLightboxPrev = () => {
    if (lightboxIndex === null || activeList.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? activeList.length - 1 : prev - 1
    );
  };

  const goLightboxNext = () => {
    if (lightboxIndex === null || activeList.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? null : prev === activeList.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        goLightboxPrev();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        goLightboxNext();
      }
    };

    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [lightboxIndex, activeList.length]);

  if (items.length === 0) return null;

  const safeDesktopIndex = Math.min(desktopIndex, Math.max(0, desktopTotal - 1));
  const currentDesktop = desktopItems[safeDesktopIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleSliderTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goDesktopNext();
      else goDesktopPrev();
    }
    touchStartX.current = null;
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goLightboxNext();
      else goLightboxPrev();
    }
    touchStartX.current = null;
  };

  const activeLightboxItem =
    lightboxIndex !== null && activeList[lightboxIndex] ? activeList[lightboxIndex] : null;

  const headingLabel = groupTitle ? `${title} · ${groupTitle}` : title;

  return (
    <div className="space-y-4">
      {groupTitle && (
        <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
          {groupTitle}
        </h3>
      )}

      {/* Clean Bar: Desktop / Mobile plain text toggle + full-screen link */}
      {(hasMobile || viewMode === 'desktop') && (
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2.5">
          {hasDesktop && hasMobile ? (
            <div
              className="flex items-center gap-6"
              role="tablist"
              aria-label={`${headingLabel} device view`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'desktop'}
                onClick={() => setViewMode('desktop')}
                className={`text-xs sm:text-sm pb-2 -mb-[11px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'desktop'
                    ? 'text-white font-semibold border-white'
                    : 'text-stone-400 hover:text-white border-transparent'
                }`}
              >
                Desktop
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'mobile'}
                onClick={() => setViewMode('mobile')}
                className={`text-xs sm:text-sm pb-2 -mb-[11px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'mobile'
                    ? 'text-white font-semibold border-white'
                    : 'text-stone-400 hover:text-white border-transparent'
                }`}
              >
                Mobile
              </button>
            </div>
          ) : (
            <span className="text-xs text-stone-400">
              {desktopTotal} {desktopTotal === 1 ? 'screen' : 'screens'}
            </span>
          )}

          {viewMode === 'desktop' && currentDesktop && (
            <button
              type="button"
              onClick={() => setLightboxIndex(safeDesktopIndex)}
              className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full screen</span>
            </button>
          )}
        </div>
      )}

      {/* Desktop Slider View */}
      {viewMode === 'desktop' && currentDesktop && (
        <div className="space-y-3">
          <div
            className="relative rounded-2xl border border-white/10 bg-[#080808] overflow-hidden select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleSliderTouchEnd}
          >
            <div
              onClick={() => setLightboxIndex(safeDesktopIndex)}
              className="relative aspect-[16/10] w-full bg-[#080808] cursor-zoom-in overflow-hidden flex items-center justify-center"
            >
              <img
                src={currentDesktop.src}
                alt={`${headingLabel} — ${currentDesktop.caption || `screen ${safeDesktopIndex + 1}`}`}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {desktopTotal > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goDesktopPrev();
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-black/75 hover:bg-black border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer z-10 shadow-lg"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goDesktopNext();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-black/75 hover:bg-black border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer z-10 shadow-lg"
                  aria-label="Next screen"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Caption + Counter */}
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="text-stone-200 font-medium">
              {currentDesktop.caption || `Screen ${safeDesktopIndex + 1}`}
            </span>
            {desktopTotal > 1 && (
              <span className="text-stone-500 font-mono tabular-nums flex-shrink-0">
                {safeDesktopIndex + 1} / {desktopTotal}
              </span>
            )}
          </div>

          {/* Clickable Thumbnail Strip */}
          {desktopTotal > 1 && (
            <div className="flex items-start gap-3 overflow-x-auto pb-2">
              {desktopItems.map((item, idx) => {
                const isSelected = idx === safeDesktopIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setDesktopIndex(idx)}
                    className={`flex-shrink-0 w-28 sm:w-32 text-left space-y-1.5 transition-opacity cursor-pointer ${
                      isSelected ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                    }`}
                  >
                    <div
                      className="aspect-[16/10] w-full rounded-lg overflow-hidden border bg-[#080808]"
                      style={
                        isSelected
                          ? { borderColor: accentHex, boxShadow: `0 0 0 1px ${accentHex}` }
                          : { borderColor: 'rgba(255,255,255,0.1)' }
                      }
                    >
                      <img
                        src={item.src}
                        alt={item.caption || `${headingLabel} thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain bg-[#080808]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {item.caption && (
                      <div className="text-[11px] text-stone-400 truncate">
                        {item.caption}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Mobile Side-by-Side Phone Frames View */}
      {viewMode === 'mobile' && hasMobile && (
        <div className="flex items-start gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {mobileItems.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="flex-shrink-0 w-[195px] sm:w-[215px] snap-start flex flex-col items-center gap-2.5 text-center group cursor-zoom-in"
            >
              <div className="w-full rounded-[28px] border-[3px] border-white/15 group-hover:border-white/35 bg-[#050505] p-1.5 shadow-2xl overflow-hidden transition-all">
                <img
                  src={item.src}
                  alt={`${headingLabel} mobile — ${item.caption || `screen ${idx + 1}`}`}
                  className="w-full h-auto block rounded-[20px]"
                  referrerPolicy="no-referrer"
                />
              </div>
              {item.caption && (
                <span className="text-xs text-stone-300 font-medium">
                  {item.caption}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox Overlay */}
      {lightboxIndex !== null && activeLightboxItem && (
        <div
          className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleLightboxTouchEnd}
        >
          {/* Lightbox Header */}
          <div
            className="flex items-center justify-between gap-3 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                {headingLabel}
                {activeLightboxItem.caption ? ` — ${activeLightboxItem.caption}` : ''}
              </h4>
              <p className="text-[11px] font-mono tabular-nums text-stone-400">
                {lightboxIndex + 1} / {activeList.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer flex-shrink-0"
              aria-label="Close full-screen view"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Lightbox Main Image */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.src}
              alt={`${headingLabel} — ${activeLightboxItem.caption || `screen ${lightboxIndex + 1}`}`}
              className={`max-w-full max-h-[75vh] object-contain shadow-2xl ${
                activeLightboxItem.device === 'mobile'
                  ? 'rounded-[24px] border-2 border-white/15'
                  : 'rounded-lg'
              }`}
              referrerPolicy="no-referrer"
            />

            {activeList.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goLightboxPrev}
                  className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/80 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goLightboxNext}
                  className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/80 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next screen"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Lightbox Thumbnail Strip */}
          {activeList.length > 1 && (
            <div
              className="flex items-center justify-center gap-2 overflow-x-auto pb-1 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {activeList.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`${
                    item.device === 'mobile' ? 'w-10 aspect-[9/16]' : 'w-14 sm:w-16 aspect-[16/10]'
                  } rounded-md overflow-hidden border bg-[#080808] transition-opacity cursor-pointer flex-shrink-0 ${
                    idx === lightboxIndex ? 'opacity-100' : 'border-white/15 opacity-50 hover:opacity-90'
                  }`}
                  style={
                    idx === lightboxIndex
                      ? { borderColor: accentHex, boxShadow: `0 0 0 1px ${accentHex}` }
                      : undefined
                  }
                >
                  <img
                    src={item.src}
                    alt={item.caption || `Thumb ${idx + 1}`}
                    className={`w-full h-full ${
                      item.device === 'mobile' ? 'object-cover' : 'object-contain'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProjectGallery({
  images,
  title,
  accentHex = '#10B981',
}: ProjectGalleryProps) {
  const normalized: GalleryItem[] = (images || []).map(normalizeGalleryItem);
  if (normalized.length === 0) return null;

  const hasGroups = normalized.some((item) => Boolean(item.group));

  if (!hasGroups) {
    return (
      <GalleryGroupView
        items={normalized}
        title={title}
        accentHex={accentHex}
      />
    );
  }

  // Group items preserving appearance order (e.g. "Website", then "Operations portal")
  const groupOrder: string[] = [];
  const grouped = new Map<string, GalleryItem[]>();

  for (const item of normalized) {
    const key = item.group || 'Screens';
    if (!grouped.has(key)) {
      grouped.set(key, []);
      groupOrder.push(key);
    }
    grouped.get(key)!.push(item);
  }

  return (
    <div className="space-y-10">
      {groupOrder.map((groupKey, idx) => (
        <div
          key={groupKey}
          className={idx > 0 ? 'pt-8 border-t border-white/10' : ''}
        >
          <GalleryGroupView
            items={grouped.get(groupKey)!}
            title={title}
            groupTitle={groupKey}
            accentHex={accentHex}
          />
        </div>
      ))}
    </div>
  );
}
