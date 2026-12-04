import React, { useState, useRef } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  ArrowLeft,
  RotateCcw,
  Search,
  Check,
  X,
  FileText,
  Layers,
  Copy,
  Upload,
  Lock,
  Key,
  AlertCircle,
  ShieldCheck,
  Images,
} from 'lucide-react';
import { GalleryItem, Project, ProjectCategory, ProjectFeature, ProjectStatus } from '../types';
import { PORTFOLIO_CATEGORIES } from '../data';
import { addProject, updateProject, deleteProject, resetToDefaults } from '../lib/projectStorage';
import { storeMediaFile, readFileAsDataUrl } from '../lib/mediaStorage';
import { getGalleryCaption, getGallerySrc, normalizeGalleryItem } from '../lib/galleryUtils';
import BlogCaseStudy from './BlogCaseStudy';

interface EditorPanelProps {
  projects: Project[];
  onBackToSite: () => void;
  onOpenToast: (text: string, type: 'success' | 'info' | 'error') => void;
  onProjectsChanged: () => void;
}

const CATEGORY_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'product-engineering', label: 'Product Engineering' },
  { id: 'product-engineer', label: 'Product Engineer' },
  { id: 'web-development', label: 'Web Developer' },
  { id: 'video-editing', label: 'Video Editor' },
  { id: 'brand-logo-design', label: 'Brand & Logo Design' },
  { id: 'education', label: 'Educator' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'thumbnail-design', label: 'Thumbnail Designer' },
];

const MASTER_PASSCODE = 'precious'; // Private master studio passcode

export default function EditorPanel({
  projects,
  onBackToSite,
  onOpenToast,
  onProjectsChanged,
}: EditorPanelProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('precious_studio_editor_auth') === 'true';
  });
  const [passcodeAttempt, setPasscodeAttempt] = useState('');
  const [authError, setAuthError] = useState('');

  // Editor View State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  // Form State - Core
  const [formCategory, setFormCategory] = useState<ProjectCategory>('product-engineering');
  const [formTitle, setFormTitle] = useState('');
  const [formTagline, setFormTagline] = useState('');
  const [formBadge, setFormBadge] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formYear, setFormYear] = useState(`${new Date().getFullYear()}`);
  const [formStatus, setFormStatus] = useState<ProjectStatus | ''>('');
  const [formLiveUrl, setFormLiveUrl] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formTimeline, setFormTimeline] = useState('');
  const [formReadTime, setFormReadTime] = useState('4 min read');

  // Form State - Media & Gallery
  const [formMediaType, setFormMediaType] = useState<'image' | 'video'>('image');
  const [formMediaSource, setFormMediaSource] = useState<'upload' | 'url'>('upload');
  const [formMediaUrl, setFormMediaUrl] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [formGallery, setFormGallery] = useState<GalleryItem[]>([]);
  const [newGalleryUrlInput, setNewGalleryUrlInput] = useState('');

  // Form State - Narrative & Rich Sections
  const [formDescription, setFormDescription] = useState('');
  const [formChallenge, setFormChallenge] = useState('');
  const [formSolution, setFormSolution] = useState('');
  const [formOutcome, setFormOutcome] = useState('');

  // Form State - Stack, Features, Security Notes, Deliverables, Metrics
  const [formStack, setFormStack] = useState<string[]>([]);
  const [newStackInput, setNewStackInput] = useState('');
  const [formFeatures, setFormFeatures] = useState<ProjectFeature[]>([]);
  const [newFeatureTitle, setNewFeatureTitle] = useState('');
  const [newFeatureText, setNewFeatureText] = useState('');
  const [formSecurityNotes, setFormSecurityNotes] = useState<string[]>([]);
  const [newSecurityNoteInput, setNewSecurityNoteInput] = useState('');
  const [formDeliverables, setFormDeliverables] = useState<string[]>([]);
  const [newDeliverableInput, setNewDeliverableInput] = useState('');
  const [formMetrics, setFormMetrics] = useState<{ label: string; value: string }[]>([]);
  const [newMetricValue, setNewMetricValue] = useState('');
  const [newMetricLabel, setNewMetricLabel] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);

  // Handle Passcode verification
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeAttempt.trim().toLowerCase() === MASTER_PASSCODE) {
      setIsAuthenticated(true);
      localStorage.setItem('precious_studio_editor_auth', 'true');
      setAuthError('');
      onOpenToast('Studio access granted. Welcome, Precious.', 'success');
    } else {
      setAuthError('Incorrect studio passcode. Please try again.');
      onOpenToast('Invalid passcode', 'error');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('precious_studio_editor_auth');
    onOpenToast('Studio session locked.', 'info');
  };

  // Filter projects
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const openNewProjectModal = () => {
    setEditingProject(null);
    setFormCategory('product-engineering');
    setFormTitle('');
    setFormTagline('');
    setFormBadge('PRODUCT ENGINEERING');
    setFormClient('Personal product');
    setFormYear(`${new Date().getFullYear()}`);
    setFormStatus('Concept');
    setFormLiveUrl('');
    setFormRole('Product designer & full-stack developer');
    setFormTimeline('');
    setFormMediaType('image');
    setFormMediaSource('upload');
    setFormMediaUrl('');
    setUploadedFileName('');
    setUploadedFileSize('');
    setFormGallery([]);
    setNewGalleryUrlInput('');
    setFormReadTime('4 min read');
    setFormDescription('');
    setFormChallenge('');
    setFormSolution('');
    setFormOutcome('');
    setFormStack([]);
    setNewStackInput('');
    setFormFeatures([]);
    setNewFeatureTitle('');
    setNewFeatureText('');
    setFormSecurityNotes([]);
    setNewSecurityNoteInput('');
    setFormDeliverables([]);
    setNewDeliverableInput('');
    setFormMetrics([]);
    setIsModalOpen(true);
  };

  const openEditModal = (p: Project) => {
    setEditingProject(p);
    setFormCategory((p.category as ProjectCategory) || 'product-engineering');
    setFormTitle(p.title);
    setFormTagline(p.tagline);
    setFormBadge(p.badge || '');
    setFormClient(p.client || '');
    setFormYear(p.year || `${new Date().getFullYear()}`);
    setFormStatus(p.status || '');
    setFormLiveUrl(p.liveUrl || '');
    setFormRole(p.role || '');
    setFormTimeline(p.timeline || '');

    if (p.videoUrl) {
      setFormMediaType('video');
      setFormMediaUrl(p.videoUrl);
      setFormMediaSource(p.videoUrl.startsWith('data:') || p.videoUrl.startsWith('blob:') ? 'upload' : 'url');
    } else {
      const firstGallerySrc = p.gallery?.[0] ? getGallerySrc(p.gallery[0]) : '';
      const cover = p.imageUrl || firstGallerySrc || '';
      setFormMediaType('image');
      setFormMediaUrl(cover);
      setFormMediaSource(cover.startsWith('data:') || cover.startsWith('blob:') ? 'upload' : 'url');
    }

    setFormGallery((p.gallery || []).map(normalizeGalleryItem));
    setNewGalleryUrlInput('');
    setUploadedFileName('');
    setUploadedFileSize('');
    setFormReadTime(p.readTime || '4 min read');
    setFormDescription(p.description || '');
    setFormChallenge(p.challenge || '');
    setFormSolution(p.solution || '');
    setFormOutcome(p.outcome || '');
    setFormStack(p.stack?.length ? p.stack : p.tools || []);
    setNewStackInput('');
    setFormFeatures(p.features || []);
    setNewFeatureTitle('');
    setNewFeatureText('');
    setFormSecurityNotes(p.securityNotes || []);
    setNewSecurityNoteInput('');
    setFormDeliverables(p.deliverables || []);
    setNewDeliverableInput('');
    setFormMetrics(p.metrics || []);
    setIsModalOpen(true);
  };

  const readOrStoreFile = async (file: File): Promise<string> => {
    if (file.size > 2.5 * 1024 * 1024) {
      const uniqueKey = `media_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9]/g, '_')}`;
      return storeMediaFile(uniqueKey, file);
    }
    return readFileAsDataUrl(file);
  };

  // Direct File Upload handler (Cover Image or Video)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadedFileName(file.name);
    setUploadedFileSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);

    const isVideoFile = file.type.startsWith('video/');
    setFormMediaType(isVideoFile ? 'video' : 'image');

    try {
      const url = await readOrStoreFile(file);
      setFormMediaUrl(url);
      if (!isVideoFile && !formGallery.some((item) => item.src === url)) {
        const newItem: GalleryItem = {
          src: url,
          caption: getGalleryCaption(file.name),
          device: 'desktop',
        };
        setFormGallery((prev) => (prev.length === 0 ? [newItem] : [newItem, ...prev]));
      }
      onOpenToast(`Loaded file: ${file.name}`, 'success');
    } catch (err) {
      console.error('File read error:', err);
      const blobUrl = URL.createObjectURL(file);
      setFormMediaUrl(blobUrl);
      onOpenToast('File uploaded successfully', 'success');
    } finally {
      setIsUploading(false);
    }
  };

  // Gallery multi-image upload handler
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedItems: GalleryItem[] = [];
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        const url = await readOrStoreFile(file);
        uploadedItems.push({
          src: url,
          caption: getGalleryCaption(file.name),
          device: file.name.toLowerCase().includes('mobile') ? 'mobile' : 'desktop',
        });
      }
      if (uploadedItems.length > 0) {
        setFormGallery((prev) => [...prev, ...uploadedItems]);
        if (!formMediaUrl && formMediaType === 'image') {
          setFormMediaUrl(uploadedItems[0].src);
        }
        onOpenToast(`Added ${uploadedItems.length} gallery image(s)`, 'success');
      }
    } catch (err) {
      console.error('Gallery upload error:', err);
      onOpenToast('Could not load one or more images', 'error');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const normalizeWebUrl = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (
      !trimmed.startsWith('http://') &&
      !trimmed.startsWith('https://') &&
      !trimmed.startsWith('data:') &&
      !trimmed.startsWith('blob:') &&
      !trimmed.startsWith('/') &&
      !trimmed.startsWith('./')
    ) {
      if (trimmed.includes('.') || trimmed.startsWith('www.')) {
        return `https://${trimmed}`;
      }
    }
    return trimmed;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      onOpenToast('Please provide a job title', 'error');
      return;
    }

    const cleanMedia = normalizeWebUrl(formMediaUrl);
    const cleanLiveUrl = normalizeWebUrl(formLiveUrl);

    const isVideo =
      Boolean(cleanMedia) &&
      (formMediaType === 'video' ||
        cleanMedia.endsWith('.mp4') ||
        cleanMedia.endsWith('.webm') ||
        cleanMedia.endsWith('.mov') ||
        cleanMedia.includes('videotourl.com'));

    const cleanedGallery = formGallery
      .map((g) => ({
        src: g.src.trim(),
        caption: g.caption?.trim() || undefined,
        device: g.device || 'desktop',
      }))
      .filter((g) => g.src.length > 0);
    const resolvedImage = !isVideo
      ? cleanMedia || cleanedGallery[0]?.src || undefined
      : cleanedGallery[0]?.src || undefined;

    const payload: Partial<Project> = {
      title: formTitle.trim(),
      category: formCategory,
      tagline: formTagline.trim(),
      badge: formBadge.trim() || 'CASE STUDY',
      client: formClient.trim() || 'Personal product',
      year: formYear.trim() || `${new Date().getFullYear()}`,
      status: formStatus || undefined,
      liveUrl: cleanLiveUrl || undefined,
      role: formRole.trim() || undefined,
      timeline: formTimeline.trim() || undefined,
      stack: formStack.filter((s) => s.trim().length > 0),
      tools: formStack.filter((s) => s.trim().length > 0),
      readTime: formReadTime.trim() || '4 min read',
      description: formDescription.trim(),
      challenge: formChallenge.trim(),
      solution: formSolution.trim(),
      outcome: formOutcome.trim() || undefined,
      features: formFeatures.filter((f) => f.title.trim().length > 0),
      securityNotes: formSecurityNotes.filter((n) => n.trim().length > 0),
      deliverables: formDeliverables.filter((d) => d.trim().length > 0),
      metrics: formMetrics.filter((m) => m.label.trim().length > 0),
      gallery: cleanedGallery,
      videoUrl: isVideo ? cleanMedia : undefined,
      imageUrl: resolvedImage,
    };

    if (editingProject) {
      updateProject(editingProject.id, payload);
      onOpenToast(`Updated "${formTitle}" successfully!`, 'success');
    } else {
      addProject(payload as Omit<Project, 'id'>);
      onOpenToast(`Created "${formTitle}" successfully!`, 'success');
    }

    setIsModalOpen(false);
    onProjectsChanged();
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteProject(id);
      onOpenToast(`Deleted job "${title}"`, 'info');
      onProjectsChanged();
    }
  };

  const handleDuplicate = (p: Project) => {
    const copyTitle = `${p.title} (Copy)`;
    addProject({
      ...p,
      title: copyTitle,
      id: `${p.id}-copy-${Date.now().toString(36).slice(-4)}`,
    });
    onOpenToast(`Duplicated job as "${copyTitle}"`, 'success');
    onProjectsChanged();
  };

  const handleResetDefaults = () => {
    if (
      window.confirm(
        'Reset all portfolio jobs to original default showcases? Any custom edits will be reverted.'
      )
    ) {
      resetToDefaults();
      onOpenToast('Portfolio reset to default showcase data', 'info');
      onProjectsChanged();
    }
  };

  // Stack helpers
  const addStackItem = () => {
    if (newStackInput.trim()) {
      const items = newStackInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      setFormStack([...formStack, ...items]);
      setNewStackInput('');
    }
  };

  // Feature helpers
  const addFeature = () => {
    if (newFeatureTitle.trim()) {
      setFormFeatures([
        ...formFeatures,
        { title: newFeatureTitle.trim(), text: newFeatureText.trim() },
      ]);
      setNewFeatureTitle('');
      setNewFeatureText('');
    }
  };

  // Security note helpers
  const addSecurityNote = () => {
    if (newSecurityNoteInput.trim()) {
      setFormSecurityNotes([...formSecurityNotes, newSecurityNoteInput.trim()]);
      setNewSecurityNoteInput('');
    }
  };

  // Gallery URL helper
  const addGalleryUrl = () => {
    const url = normalizeWebUrl(newGalleryUrlInput);
    if (url) {
      setFormGallery([
        ...formGallery,
        {
          src: url,
          caption: getGalleryCaption(url),
          device: url.toLowerCase().includes('mobile') ? 'mobile' : 'desktop',
        },
      ]);
      setNewGalleryUrlInput('');
    }
  };

  // Deliverables helpers
  const addDeliverable = () => {
    if (newDeliverableInput.trim()) {
      setFormDeliverables([...formDeliverables, newDeliverableInput.trim()]);
      setNewDeliverableInput('');
    }
  };

  // Metrics helpers
  const addMetric = () => {
    if (newMetricValue.trim() && newMetricLabel.trim()) {
      setFormMetrics([...formMetrics, { value: newMetricValue.trim(), label: newMetricLabel.trim() }]);
      setNewMetricValue('');
      setNewMetricLabel('');
    }
  };

  // Passcode Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0C0C0C] text-[#FAF6F0] flex flex-col items-center justify-center p-6 selection:bg-white selection:text-black">
        <div className="w-full max-w-md bg-[#111111] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-emerald-500/80 blur-md rounded-full" />

          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-emerald-400">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black font-sans tracking-tight text-white">
              Studio Access
            </h2>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              This management panel is private and restricted to authorized studio personnel.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-stone-400 mb-2 font-bold">
                Master Passcode
              </label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                <input
                  type="password"
                  required
                  autoFocus
                  placeholder="Enter studio passcode..."
                  value={passcodeAttempt}
                  onChange={(e) => {
                    setPasscodeAttempt(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 tracking-wider"
                />
              </div>
              {authError && (
                <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-white text-stone-950 hover:bg-stone-200 font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg"
            >
              Authenticate & Open Studio
            </button>
          </form>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-stone-500">
            <button
              onClick={onBackToSite}
              className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Site</span>
            </button>
            <span className="font-mono text-[10px] text-stone-600">PASSCODE: precious</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#FAF6F0] font-sans">
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#0E0E0E]/95 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 rounded-lg transition-all cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Exit to Live Website</span>
            </button>
            <div className="hidden sm:block h-5 w-[1px] bg-white/10" />
            <div>
              <h1 className="text-sm font-bold text-white uppercase tracking-wider">
                Portfolio Studio Editor
              </h1>
              <p className="text-[11px] text-stone-400 font-light">
                Private management: add/edit case studies, security notes & screenshots
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={handleResetDefaults}
              className="text-xs text-stone-400 hover:text-white hover:bg-white/5 border border-white/10 px-3.5 py-2.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
              title="Reset all jobs to default showcase"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset Defaults</span>
            </button>

            <button
              onClick={openNewProjectModal}
              className="text-xs uppercase font-bold tracking-widest bg-white text-stone-950 hover:bg-stone-200 px-5 py-2.5 rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Add Job</span>
            </button>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-stone-400 hover:text-white transition-all cursor-pointer"
              title="Lock / Sign Out of Studio"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 md:py-12">
        <div className="space-y-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                type="text"
                placeholder="Search jobs by title, client, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="text-xs font-mono text-stone-400">
              Showing <span className="text-white font-bold">{filteredProjects.length}</span> of{' '}
              {projects.length} jobs
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-b border-white/10 pb-2.5">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs pb-2 -mb-[11px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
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

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-dashed border-white/10 p-8">
            <Layers className="w-10 h-10 text-stone-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No jobs found</h3>
            <p className="text-xs text-stone-400 mb-6 max-w-sm mx-auto">
              No portfolio jobs match your current search or category filter.
            </p>
            <button
              onClick={openNewProjectModal}
              className="text-xs uppercase font-bold tracking-widest bg-white text-stone-950 px-5 py-2.5 rounded-lg cursor-pointer"
            >
              Create New Job
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => {
              const categoryMatch = CATEGORY_OPTIONS.find((c) => c.id === p.category);
              const categoryName = categoryMatch ? categoryMatch.label : p.category;
              const firstGallerySrc = p.gallery?.[0] ? getGallerySrc(p.gallery[0]) : undefined;
              const coverImage = p.imageUrl || firstGallerySrc;

              return (
                <div
                  key={p.id}
                  className="bg-white/[0.02] border border-white/10 hover:border-white/20 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 group shadow-md"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-black/60 border border-white/10">
                      {p.videoUrl ? (
                        <video
                          src={p.videoUrl}
                          muted
                          loop
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : coverImage ? (
                        <img
                          src={coverImage}
                          alt={p.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-4 text-center bg-white/[0.03]">
                          <span className="text-lg font-black text-white/80">{p.title}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2 text-xs text-stone-400">
                      <span>{categoryName}</span>
                      <span>{[p.status, p.year].filter(Boolean).join(' · ')}</span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-stone-100 line-clamp-1">
                      {p.title}
                    </h3>

                    <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-2 mb-4">
                      {p.tagline}
                    </p>

                    <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-stone-500 font-mono mb-4">
                      <span>
                        Client: <strong className="text-stone-300 font-normal">{p.client}</strong>
                      </span>
                      <span>{p.gallery?.length || 0} Gallery</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
                    <button
                      onClick={() => setPreviewProject(p)}
                      className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                      title="Preview Blog Style Case Study"
                    >
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Preview</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleDuplicate(p)}
                        className="p-1.5 text-stone-400 hover:text-white hover:bg-white/10 rounded-lg transition-all cursor-pointer"
                        title="Duplicate Job"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => openEditModal(p)}
                        className="p-1.5 text-stone-400 hover:text-white hover:bg-white/10 rounded-lg transition-all cursor-pointer"
                        title="Edit Job Details"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDelete(p.id, p.title)}
                        className="p-1.5 text-stone-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all cursor-pointer"
                        title="Delete Job"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Job Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#0E0E0E] border border-white/10 rounded-3xl p-6 sm:p-8 my-8 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Edit2 className="w-4 h-4 text-emerald-400" />
                  {editingProject ? `Edit: ${editingProject.title}` : 'Add New Portfolio Job'}
                </h2>
                <p className="text-xs text-stone-400">
                  Update case study metadata, role, stack, security notes, and screenshots
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-stone-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} noValidate className="space-y-6">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Lexi"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Categorisation *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProjectCategory)}
                    className="w-full bg-[#161616] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                  Tagline / Deck *
                </label>
                <input
                  type="text"
                  required
                  value={formTagline}
                  onChange={(e) => setFormTagline(e.target.value)}
                  placeholder="A one-sentence summary of what the product does."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                />
              </div>

              {/* Status, Live URL & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as ProjectStatus | '')}
                    className="w-full bg-[#161616] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  >
                    <option value="">None</option>
                    <option value="Live">Live</option>
                    <option value="In beta">In beta</option>
                    <option value="Concept">Concept</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Live URL
                  </label>
                  <input
                    type="text"
                    value={formLiveUrl}
                    onChange={(e) => setFormLiveUrl(e.target.value)}
                    placeholder="https://getorbitapp.com.ng"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Timeline
                  </label>
                  <input
                    type="text"
                    value={formTimeline}
                    onChange={(e) => setFormTimeline(e.target.value)}
                    placeholder="e.g. 6 weeks / Q1 2026"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Role, Client, Year, Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    My Role
                  </label>
                  <input
                    type="text"
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    placeholder="e.g. Product designer & full-stack developer"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={formClient}
                    onChange={(e) => setFormClient(e.target.value)}
                    placeholder="e.g. Personal product"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Year
                  </label>
                  <input
                    type="text"
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                    placeholder="2026"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Badge / Tag
                  </label>
                  <input
                    type="text"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="e.g. PRODUCT ENGINEERING"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Stack tags */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-stone-400">
                  Stack (Technologies & Tools)
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formStack.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-white flex items-center gap-1.5"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => setFormStack(formStack.filter((_, i) => i !== idx))}
                        className="text-stone-400 hover:text-red-400 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newStackInput}
                    onChange={(e) => setNewStackInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addStackItem();
                      }
                    }}
                    placeholder="Add stack item(s) separated by comma (e.g. React, TypeScript, Firebase)"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addStackItem}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-xl text-white cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Cover Media Upload */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Upload className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                      Cover Media (Image or Video)
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => setFormMediaSource('upload')}
                      className={`pb-0.5 border-b transition-colors cursor-pointer ${
                        formMediaSource === 'upload'
                          ? 'text-white font-semibold border-white'
                          : 'text-stone-400 hover:text-white border-transparent'
                      }`}
                    >
                      Direct File Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormMediaSource('url')}
                      className={`pb-0.5 border-b transition-colors cursor-pointer ${
                        formMediaSource === 'url'
                          ? 'text-white font-semibold border-white'
                          : 'text-stone-400 hover:text-white border-transparent'
                      }`}
                    >
                      External URL
                    </button>
                  </div>
                </div>

                {formMediaSource === 'upload' ? (
                  <div className="space-y-3">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-white/15 hover:border-emerald-400/50 rounded-2xl p-5 text-center cursor-pointer bg-black/30 hover:bg-white/[0.02] transition-all group"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,video/mp4,video/webm"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <div className="w-10 h-10 rounded-xl bg-white/5 group-hover:bg-emerald-400/10 border border-white/10 flex items-center justify-center mx-auto mb-2 text-stone-400 group-hover:text-emerald-400 transition-colors">
                        <Upload className="w-4 h-4" />
                      </div>
                      <p className="text-xs font-semibold text-white mb-0.5">
                        Click to upload cover image or video
                      </p>
                      <p className="text-[10px] text-stone-400 font-mono">
                        PNG, JPG, WebP, GIF, SVG, MP4/WebM
                      </p>
                      {uploadedFileName && (
                        <div className="mt-2.5 inline-flex items-center gap-2 text-emerald-400 text-xs font-mono">
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            {uploadedFileName} ({uploadedFileSize})
                          </span>
                        </div>
                      )}
                    </div>

                    {formMediaUrl && (
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={formMediaUrl}
                          onChange={(e) => setFormMediaUrl(e.target.value)}
                          placeholder="Media path or URL"
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                        />
                        <button
                          type="button"
                          onClick={() => setFormMediaUrl('')}
                          className="px-3 py-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-xs text-stone-400 hover:text-red-300 cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-mono text-stone-400 mb-1">
                      Paste Asset URL (Image or MP4)
                    </label>
                    <input
                      type="text"
                      value={formMediaUrl}
                      onChange={(e) => setFormMediaUrl(e.target.value)}
                      placeholder="https://.../asset.mp4 or .png"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                    />
                  </div>
                )}

                {formMediaUrl && (
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/10 max-h-48 shadow-lg">
                    {formMediaType === 'video' ? (
                      <video
                        src={formMediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={formMediaUrl}
                        alt="Asset Preview"
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Multi-Screenshot Gallery Editor */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Images className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                      Screenshot Gallery ({formGallery.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => galleryFileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-white text-stone-950 text-[11px] font-bold uppercase tracking-wider cursor-pointer hover:bg-stone-200 transition-all"
                  >
                    + Upload Screenshots
                  </button>
                  <input
                    ref={galleryFileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="hidden"
                  />
                </div>

                {formGallery.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {formGallery.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3"
                      >
                        <div className="w-20 aspect-[16/10] rounded-lg overflow-hidden bg-black flex-shrink-0">
                          <img
                            src={item.src}
                            alt={item.caption || `Gallery ${idx + 1}`}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <input
                            type="text"
                            value={item.caption || ''}
                            onChange={(e) => {
                              const next = [...formGallery];
                              next[idx] = { ...item, caption: e.target.value };
                              setFormGallery(next);
                            }}
                            placeholder="Screen caption"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
                          />
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <select
                              value={item.device || 'desktop'}
                              onChange={(e) => {
                                const next = [...formGallery];
                                next[idx] = {
                                  ...item,
                                  device: e.target.value as 'desktop' | 'mobile',
                                };
                                setFormGallery(next);
                              }}
                              className="bg-[#161616] border border-white/10 rounded px-2 py-0.5 text-stone-300"
                            >
                              <option value="desktop">Desktop</option>
                              <option value="mobile">Mobile</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => setFormGallery(formGallery.filter((_, i) => i !== idx))}
                              className="text-stone-400 hover:text-red-400 cursor-pointer"
                              title="Remove screenshot"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newGalleryUrlInput}
                    onChange={(e) => setNewGalleryUrlInput(e.target.value)}
                    placeholder="Or paste an image URL to add to gallery"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addGalleryUrl}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-xl text-white cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              {/* Case Study Narrative Sections */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  Case Study Story Sections
                </h3>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Overview
                  </label>
                  <textarea
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="High-level overview of the product..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Problem
                  </label>
                  <textarea
                    rows={3}
                    value={formChallenge}
                    onChange={(e) => setFormChallenge(e.target.value)}
                    placeholder="What problem did users or the business face?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Approach
                  </label>
                  <textarea
                    rows={4}
                    value={formSolution}
                    onChange={(e) => setFormSolution(e.target.value)}
                    placeholder="How did you design and engineer the solution?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">
                    Outcome / What I Learned
                  </label>
                  <textarea
                    rows={3}
                    value={formOutcome}
                    onChange={(e) => setFormOutcome(e.target.value)}
                    placeholder="Optional factual outcomes or engineering/security takeaways..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-3">
                <label className="block text-xs font-mono uppercase tracking-wider text-stone-400">
                  Key Features ({formFeatures.length})
                </label>
                {formFeatures.length > 0 && (
                  <div className="space-y-2">
                    {formFeatures.map((f, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-white">{f.title}</div>
                          {f.text && <div className="text-stone-400 mt-0.5">{f.text}</div>}
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormFeatures(formFeatures.filter((_, i) => i !== idx))}
                          className="text-stone-500 hover:text-red-400 cursor-pointer flex-shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                  <input
                    type="text"
                    value={newFeatureTitle}
                    onChange={(e) => setNewFeatureTitle(e.target.value)}
                    placeholder="Feature title"
                    className="sm:col-span-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={newFeatureText}
                    onChange={(e) => setNewFeatureText(e.target.value)}
                    placeholder="Short explanation"
                    className="sm:col-span-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-xl text-white cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Security & Access Control Notes */}
              <div className="space-y-3 p-4 rounded-2xl bg-emerald-500/[0.04] border border-emerald-500/20">
                <label className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Security & Access Control Notes ({formSecurityNotes.length})</span>
                </label>
                {formSecurityNotes.length > 0 && (
                  <div className="space-y-2">
                    {formSecurityNotes.map((note, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-start justify-between gap-3 text-xs text-stone-200"
                      >
                        <span>{note}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setFormSecurityNotes(formSecurityNotes.filter((_, i) => i !== idx))
                          }
                          className="text-stone-500 hover:text-red-400 cursor-pointer flex-shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSecurityNoteInput}
                    onChange={(e) => setNewSecurityNoteInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSecurityNote();
                      }
                    }}
                    placeholder="Add security / access control note and press Enter"
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addSecurityNote}
                    className="px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-xs font-semibold rounded-xl text-emerald-300 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Deliverables tags */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-stone-400">
                  Deliverables (Optional)
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formDeliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-white flex items-center gap-1.5"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setFormDeliverables(formDeliverables.filter((_, i) => i !== idx))
                        }
                        className="text-stone-400 hover:text-red-400 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newDeliverableInput}
                    onChange={(e) => setNewDeliverableInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addDeliverable();
                      }
                    }}
                    placeholder="Add deliverable and press Enter"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addDeliverable}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-xl text-white cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Factual Metrics */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-stone-400">
                  Factual Highlights / Specs (Optional)
                </label>
                {formMetrics.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    {formMetrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-emerald-400">{m.value}</div>
                          <div className="text-[10px] text-stone-400">{m.label}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFormMetrics(formMetrics.filter((_, i) => i !== idx))}
                          className="text-stone-500 hover:text-red-400 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMetricValue}
                    onChange={(e) => setNewMetricValue(e.target.value)}
                    placeholder="Value (e.g. Web + Android)"
                    className="w-1/3 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={newMetricLabel}
                    onChange={(e) => setNewMetricLabel(e.target.value)}
                    placeholder="Label (e.g. Platforms)"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={addMetric}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-xl text-white cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-lg text-xs text-stone-400 hover:text-white hover:bg-white/5 border border-transparent cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-6 py-2.5 rounded-lg text-xs uppercase font-bold tracking-widest bg-white text-stone-950 hover:bg-stone-200 transition-all shadow-lg cursor-pointer"
                >
                  {editingProject ? 'Save Changes' : 'Create Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Blog Style Preview Modal */}
      {previewProject && (
        <BlogCaseStudy
          project={previewProject}
          allProjects={projects}
          onClose={() => setPreviewProject(null)}
          onSelectProject={(p) => setPreviewProject(p)}
          onOpenToast={onOpenToast}
          onOpenConsultation={onBackToSite}
        />
      )}
    </div>
  );
}
