import { GalleryEntry, GalleryItem } from '../types';

export function getGallerySrc(entry: GalleryEntry): string {
  if (!entry) return '';
  return typeof entry === 'string' ? entry : entry.src || '';
}

export function getGalleryCaption(entry: GalleryEntry): string {
  if (!entry) return '';
  if (typeof entry !== 'string' && entry.caption) {
    return entry.caption;
  }
  const src = getGallerySrc(entry);
  const rawName = src.split('/').pop()?.split('?')[0] || '';
  const cleaned = rawName
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/^g-(lexi|tache|logoforge|os|ov)-/i, '')
    .replace(/-(desktop|mobile)$/i, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function getGalleryDevice(entry: GalleryEntry): 'desktop' | 'mobile' {
  if (!entry) return 'desktop';
  if (typeof entry !== 'string' && entry.device) {
    return entry.device;
  }
  const src = getGallerySrc(entry).toLowerCase();
  if (src.includes('-mobile')) return 'mobile';
  return 'desktop';
}

export function normalizeGalleryItem(entry: GalleryEntry): GalleryItem {
  return {
    src: getGallerySrc(entry),
    caption: getGalleryCaption(entry),
    device: getGalleryDevice(entry),
    ...(typeof entry !== 'string' && entry.group ? { group: entry.group } : {}),
  };
}
