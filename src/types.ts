export type ProjectCategory =
  | 'product-engineering'
  | 'product-engineer'
  | 'web-development'
  | 'video-editing'
  | 'brand-logo-design'
  | 'education'
  | 'graphic-design'
  | 'thumbnail-design';

export type ProjectStatus = 'Live' | 'In beta' | 'Concept';

export interface ProjectFeature {
  title: string;
  text: string;
}

export interface GalleryItem {
  src: string;
  caption?: string;
  device?: 'desktop' | 'mobile';
  group?: string;
}

export type GalleryEntry = string | GalleryItem;

export interface Project {
  id: string;
  category: ProjectCategory | string;
  title: string;
  tagline: string;
  badge: string;
  iconName?: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics?: { label: string; value: string }[];
  client: string;
  year: string;
  videoUrl?: string;
  imageUrl?: string;
  // Extended fields for richer case studies
  readTime?: string;
  publishedDate?: string;
  role?: string;
  timeline?: string;
  stack?: string[];
  tools?: string[];
  liveUrl?: string;
  status?: ProjectStatus;
  features?: ProjectFeature[];
  securityNotes?: string[];
  gallery?: GalleryEntry[];
  outcome?: string;
  sections?: {
    heading: string;
    subheading?: string;
    content: string;
  }[];
}

export interface Pillar {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Client {
  name: string;
  sector: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}
