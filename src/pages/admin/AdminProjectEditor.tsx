import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  Eye,
  Plus,
  Trash2,
  Image as ImageIcon,
  Check,
  Star,
  Globe,
  MoveUp,
  MoveDown,
  Layers,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Project, GalleryItem, ProjectMetric } from '../../types';
import { ImageUpload } from '../../components/ui/ImageUpload';
import { GalleryMediaUpload, UploadedGalleryMedia } from '../../components/ui/GalleryMediaUpload';

interface AdminProjectEditorProps {
  projectId: string | null; // null for new project
  onBack: () => void;
  onPreview: (slug: string) => void;
}

export const AdminProjectEditor: React.FC<AdminProjectEditorProps> = ({
  projectId,
  onBack,
  onPreview,
}) => {
  const { projects, categories, addProject, updateProject, showToast } = useApp();

  const isEditing = Boolean(projectId);
  const existingProject = projects.find((p) => p.id === projectId);

  // Active language tab for bilingual fields
  const [activeLangTab, setActiveLangTab] = useState<'id' | 'en'>('id');

  // Form State
  const [slug, setSlug] = useState('');
  const [titleId, setTitleId] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [shortDescId, setShortDescId] = useState('');
  const [shortDescEn, setShortDescEn] = useState('');
  const [client, setClient] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [categoryId, setCategoryId] = useState('');
  const [roleId, setRoleId] = useState('');
  const [roleEn, setRoleEn] = useState('');
  const [servicesInput, setServicesInput] = useState('');
  const [toolsInput, setToolsInput] = useState('');
  const [accentColor, setAccentColor] = useState('#2563EB');
  const [externalUrl, setExternalUrl] = useState('');
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);

  // Case Study Sections
  const [overviewId, setOverviewId] = useState('');
  const [overviewEn, setOverviewEn] = useState('');
  const [challengeId, setChallengeId] = useState('');
  const [challengeEn, setChallengeEn] = useState('');
  const [objectiveId, setObjectiveId] = useState('');
  const [objectiveEn, setObjectiveEn] = useState('');
  const [strategyId, setStrategyId] = useState('');
  const [strategyEn, setStrategyEn] = useState('');
  const [creativeDirId, setCreativeDirId] = useState('');
  const [creativeDirEn, setCreativeDirEn] = useState('');
  const [processId, setProcessId] = useState('');
  const [processEn, setProcessEn] = useState('');
  const [solutionId, setSolutionId] = useState('');
  const [solutionEn, setSolutionEn] = useState('');
  const [resultId, setResultId] = useState('');
  const [resultEn, setResultEn] = useState('');
  const [keyTakeawaysId, setKeyTakeawaysId] = useState('');
  const [keyTakeawaysEn, setKeyTakeawaysEn] = useState('');

  // Media & Gallery
  const [coverImage, setCoverImage] = useState('');
  const [thumbnailImage, setThumbnailImage] = useState('');
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [metrics, setMetrics] = useState<ProjectMetric[]>([]);

  // SEO
  const [seoTitleId, setSeoTitleId] = useState('');
  const [seoTitleEn, setSeoTitleEn] = useState('');
  const [seoDescId, setSeoDescId] = useState('');
  const [seoDescEn, setSeoDescEn] = useState('');

  // Populate when editing
  useEffect(() => {
    if (existingProject) {
      setSlug(existingProject.slug);
      setTitleId(existingProject.title_id);
      setTitleEn(existingProject.title_en);
      setShortDescId(existingProject.short_description_id);
      setShortDescEn(existingProject.short_description_en);
      setClient(existingProject.client);
      setYear(existingProject.year);
      setCategoryId(existingProject.category_id);
      setRoleId(existingProject.role_id);
      setRoleEn(existingProject.role_en);
      setServicesInput(existingProject.services.join(', '));
      setToolsInput(existingProject.tools.join(', '));
      setAccentColor(existingProject.accent_color || '#2563EB');
      setExternalUrl(existingProject.external_url || '');
      setPublished(existingProject.published);
      setFeatured(existingProject.featured);

      setOverviewId(existingProject.overview_id || '');
      setOverviewEn(existingProject.overview_en || '');
      setChallengeId(existingProject.challenge_id || '');
      setChallengeEn(existingProject.challenge_en || '');
      setObjectiveId(existingProject.objective_id || '');
      setObjectiveEn(existingProject.objective_en || '');
      setStrategyId(existingProject.strategy_id || '');
      setStrategyEn(existingProject.strategy_en || '');
      setCreativeDirId(existingProject.creative_direction_id || '');
      setCreativeDirEn(existingProject.creative_direction_en || '');
      setProcessId(existingProject.process_id || '');
      setProcessEn(existingProject.process_en || '');
      setSolutionId(existingProject.solution_id || '');
      setSolutionEn(existingProject.solution_en || '');
      setResultId(existingProject.result_id || '');
      setResultEn(existingProject.result_en || '');
      setKeyTakeawaysId(existingProject.key_takeaways_id || '');
      setKeyTakeawaysEn(existingProject.key_takeaways_en || '');

      setCoverImage(existingProject.cover_image);
      setThumbnailImage(existingProject.thumbnail_image);
      setGallery(existingProject.gallery || []);
      setMetrics(existingProject.metrics || []);

      setSeoTitleId(existingProject.seo_title_id || '');
      setSeoTitleEn(existingProject.seo_title_en || '');
      setSeoDescId(existingProject.seo_description_id || '');
      setSeoDescEn(existingProject.seo_description_en || '');
    } else {
      // Default category
      if (categories.length > 0) {
        setCategoryId(categories[0].id);
      }
      setCoverImage('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1600&q=80');
      setThumbnailImage('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80');
    }
  }, [existingProject, categories]);

  // Auto generate slug from English/Indonesian title if blank
  const handleTitleChange = (val: string, lang: 'id' | 'en') => {
    if (lang === 'id') {
      setTitleId(val);
      if (!isEditing && !slug) {
        setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
      }
    } else {
      setTitleEn(val);
      if (!isEditing && !slug && !titleId) {
        setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
      }
    }
  };

  // Gallery handlers
  const handleAddGalleryMedia = (uploaded: UploadedGalleryMedia[]) => {
    const newItems: GalleryItem[] = uploaded.map((item, idx) => ({
      id: `gal-${Date.now()}-${idx}`,
      url: item.url,
      media_type: item.mediaType,
      mime_type: item.mimeType,
      aspect_ratio: 'portrait',
      col_span: 1,
      sort_order: gallery.length + idx + 1,
    }));

    setGallery((prev) => [...prev, ...newItems]);
  };

  const updateGalleryItem = (id: string, updates: Partial<GalleryItem>) => {
    setGallery((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
  };

  const removeGalleryItem = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  };

  // Metrics handlers
  const addMetric = () => {
    setMetrics((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        value: '100+',
        label_id: 'Pertumbuhan',
        label_en: 'Growth',
      },
    ]);
  };

  const updateMetric = (id: string, updates: Partial<ProjectMetric>) => {
    setMetrics((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
  };

  const removeMetric = (id: string) => {
    setMetrics((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!titleId.trim() && !titleEn.trim()) {
      showToast('Judul proyek wajib diisi', 'error');
      return;
    }

    const cleanSlug = (slug || titleEn || titleId)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const selectedCategoryObj = categories.find((c) => c.id === categoryId);

    const projectPayload = {
      slug: cleanSlug,
      title_id: titleId || titleEn,
      title_en: titleEn || titleId,
      short_description_id: shortDescId || shortDescEn,
      short_description_en: shortDescEn || shortDescId,
      client: client.trim() || 'Client Project',
      year: year.trim() || '2024',
      category_id: categoryId || 'cat-1',
      category_name: selectedCategoryObj?.name_en || 'Design',
      role_id: roleId || roleEn || 'Lead Designer',
      role_en: roleEn || roleId || 'Lead Designer',
      services: servicesInput.split(',').map((s) => s.trim()).filter(Boolean),
      tools: toolsInput.split(',').map((s) => s.trim()).filter(Boolean),
      accent_color: accentColor,
      external_url: externalUrl.trim() || undefined,
      published,
      status: (published ? 'published' : 'draft') as 'published' | 'draft',
      featured,
      sort_order: existingProject?.sort_order || 1,

      overview_id: overviewId,
      overview_en: overviewEn,
      challenge_id: challengeId,
      challenge_en: challengeEn,
      objective_id: objectiveId,
      objective_en: objectiveEn,
      strategy_id: strategyId,
      strategy_en: strategyEn,
      creative_direction_id: creativeDirId,
      creative_direction_en: creativeDirEn,
      process_id: processId,
      process_en: processEn,
      solution_id: solutionId,
      solution_en: solutionEn,
      result_id: resultId,
      result_en: resultEn,
      key_takeaways_id: keyTakeawaysId,
      key_takeaways_en: keyTakeawaysEn,

      cover_image: coverImage,
      thumbnail_image: thumbnailImage || coverImage,
      gallery,
      metrics,

      seo_title_id: seoTitleId,
      seo_title_en: seoTitleEn,
      seo_description_id: seoDescId,
      seo_description_en: seoDescEn,
    };

    if (isEditing && projectId) {
      updateProject(projectId, projectPayload);
    } else {
      addProject(projectPayload);
    }

    onBack();
  };

  return (
    <div id="admin-project-editor" className="space-y-8 pb-16">
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-700 dark:text-neutral-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display font-extrabold text-2xl text-neutral-900 dark:text-white">
              {isEditing ? `Edit: ${titleId || titleEn}` : 'Tambah Proyek Baru'}
            </h1>
            <p className="text-xs text-neutral-500">
              Formulir lengkap studi kasus, media visual, dan konfigurasi SEO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {slug && (
            <button
              type="button"
              onClick={() => onPreview(slug)}
              className="px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-900 dark:text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>Pratinjau</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Proyek</span>
          </button>
        </div>
      </div>

      {/* Language Switcher Tabs for Content */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-neutral-900 dark:text-white">
            Pilih Bahasa Konten:
          </span>
        </div>

        <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveLangTab('id')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLangTab === 'id'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            🇮🇩 Bahasa Indonesia
          </button>
          <button
            type="button"
            onClick={() => setActiveLangTab('en')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLangTab === 'en'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            🇬🇧 English
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* SECTION 1: BASIC INFORMATION */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            1. Informasi Dasar Proyek
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title (ID / EN) */}
            {activeLangTab === 'id' ? (
              <div className="space-y-1.5">
                <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                  Judul Proyek (Indonesia) *
                </label>
                <input
                  type="text"
                  required
                  value={titleId}
                  onChange={(e) => handleTitleChange(e.target.value, 'id')}
                  placeholder="e.g. Kalasan Padel Court"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                  Project Title (English) *
                </label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => handleTitleChange(e.target.value, 'en')}
                  placeholder="e.g. Kalasan Padel Court"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            )}

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                URL Slug (/work/[slug]) *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="kalasan-padel-court"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono"
              />
            </div>
          </div>

          {/* Short Description */}
          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Deskripsi Singkat (ID)' : 'Short Description (EN)'}
            </label>
            <textarea
              rows={2}
              value={activeLangTab === 'id' ? shortDescId : shortDescEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setShortDescId(e.target.value) : setShortDescEn(e.target.value)
              }
              placeholder="Ringkasan 1-2 kalimat untuk kartu portofolio dan header..."
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Nama Klien
              </label>
              <input
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                placeholder="e.g. Kalasan Sports Club"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Tahun Proyek
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2024"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Kategori
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name_id} / {c.name_en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Peran / Role (ID)' : 'Role / Position (EN)'}
              </label>
              <input
                type="text"
                value={activeLangTab === 'id' ? roleId : roleEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setRoleId(e.target.value) : setRoleEn(e.target.value)
                }
                placeholder="e.g. Lead Visual Designer & Web Developer"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Layanan (Pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={servicesInput}
                onChange={(e) => setServicesInput(e.target.value)}
                placeholder="Brand Strategy, UI/UX Design, Web Development"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Tools Digunakan (Pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={toolsInput}
                onChange={(e) => setToolsInput(e.target.value)}
                placeholder="Figma, Adobe Illustrator, React, Tailwind CSS"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Link Proyek Langsung (Opsional)
              </label>
              <input
                type="url"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://kalasanpadel.com"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Status & Featured Toggles */}
          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-neutral-900 dark:text-white">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span>Publikasikan Proyek (Live)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-neutral-900 dark:text-white">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded"
              />
              <span>Tampilkan di Beranda (Featured)</span>
            </label>
          </div>
        </div>

        {/* SECTION 2: EDITORIAL CASE STUDY CONTENT */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              2. Konten Studi Kasus Editorial
            </h2>
            <span className="text-xs font-accent uppercase text-blue-600 font-bold">
              Tab Aktif: {activeLangTab === 'id' ? 'Bahasa Indonesia' : 'English'}
            </span>
          </div>

          {/* Overview */}
          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Gambaran Umum (Overview ID)' : 'Overview (EN)'}
            </label>
            <textarea
              rows={3}
              value={activeLangTab === 'id' ? overviewId : overviewEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setOverviewId(e.target.value) : setOverviewEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Challenge & Objective */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Tantangan (Challenge ID)' : 'The Challenge (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? challengeId : challengeEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setChallengeId(e.target.value) : setChallengeEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Tujuan & Sasaran (Objective ID)' : 'Objectives (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? objectiveId : objectiveEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setObjectiveId(e.target.value) : setObjectiveEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Strategy & Creative Direction */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Strategi Pendekatan (Strategy ID)' : 'Strategy (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? strategyId : strategyEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setStrategyId(e.target.value) : setStrategyEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Direksi Kreatif (Creative Direction ID)' : 'Creative Direction (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? creativeDirId : creativeDirEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setCreativeDirId(e.target.value) : setCreativeDirEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Process & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Proses Kerja (Process ID)' : 'The Process (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? processId : processEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setProcessId(e.target.value) : setProcessEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Solusi Eksekusi (Solution ID)' : 'Solution & Execution (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? solutionId : solutionEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setSolutionId(e.target.value) : setSolutionEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Results & Key Takeaways */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Hasil & Dampak (Result ID)' : 'Final Result & Impact (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? resultId : resultEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setResultId(e.target.value) : setResultEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Pelajaran Utama (Key Takeaways ID)' : 'Key Takeaways (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? keyTakeawaysId : keyTakeawaysEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setKeyTakeawaysId(e.target.value) : setKeyTakeawaysEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: COVER & THUMBNAIL IMAGES */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            3. Gambar Utama & Thumbnail
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ImageUpload
              label="Cover Image (Header Penuh)"
              value={coverImage}
              onChange={setCoverImage}
              aspectRatio="video"
            />

            <ImageUpload
              label="Thumbnail Image (Kartu Portofolio)"
              value={thumbnailImage}
              onChange={setThumbnailImage}
              aspectRatio="video"
            />
          </div>
        </div>
        {/* SECTION 4: MIXED MEDIA GALLERY MANAGER */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <div>
            <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              4. Galeri Dokumentasi Visual
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Upload foto atau video. Tampilan publik menggunakan kartu portrait rasio 4:5 dengan gaya floating editorial.
            </p>
          </div>

          <GalleryMediaUpload onUpload={handleAddGalleryMedia} />

          {gallery.length > 0 && (
            <div className="space-y-4 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Media Galeri ({gallery.length})
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((g, idx) => {
                  const isVideo =
                    g.media_type === 'video' ||
                    g.mime_type?.startsWith('video/') ||
                    /\.(mp4|webm|mov|m4v)(?:$|\?)/i.test(g.url);

                  return (
                    <div
                      key={g.id}
                      className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 space-y-3"
                    >
                      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                        {isVideo ? (
                          <video
                            src={g.url}
                            muted
                            playsInline
                            controls
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={g.url}
                            alt="Gallery"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        )}

                        <span className="absolute top-2 left-2 px-2 py-1 rounded-full bg-black/60 text-white text-[9px] font-bold uppercase">
                          {isVideo ? 'Video' : 'Foto'} · 4:5
                        </span>

                        <button
                          type="button"
                          onClick={() => removeGalleryItem(g.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700"
                          title="Hapus media"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-neutral-500">
                          Keterangan Media ({activeLangTab.toUpperCase()}):
                        </label>
                        <input
                          type="text"
                          value={
                            activeLangTab === 'id'
                              ? g.caption_id || ''
                              : g.caption_en || ''
                          }
                          onChange={(e) =>
                            activeLangTab === 'id'
                              ? updateGalleryItem(g.id, { caption_id: e.target.value })
                              : updateGalleryItem(g.id, { caption_en: e.target.value })
                          }
                          placeholder={isVideo ? 'Caption video...' : 'Caption foto...'}
                          className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs"
                        />
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-neutral-500">
                        <span>Urutan #{idx + 1}</span>
                        <span>{g.media_type || (isVideo ? 'video' : 'image')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>


        {/* SECTION 5: CUSTOM METRICS BUILDER */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
                5. Metrik Kinerja Kustom (Opsional)
              </h2>
              <p className="text-xs text-neutral-500">
                Hanya tampil jika diisi (misal: "450+ Sesi", "98/100 Speed Score")
              </p>
            </div>

            <button
              type="button"
              onClick={addMetric}
              className="px-3.5 py-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-900 dark:text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Metrik</span>
            </button>
          </div>

          {metrics.length === 0 ? (
            <p className="text-xs text-neutral-400 italic">
              Belum ada metrik kustom ditambahkan untuk proyek ini.
            </p>
          ) : (
            <div className="space-y-3">
              {metrics.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center"
                >
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-500">
                      Nilai Metrik
                    </label>
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => updateMetric(m.id, { value: e.target.value })}
                      placeholder="e.g. 120K+"
                      className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-500">
                      Label (ID)
                    </label>
                    <input
                      type="text"
                      value={m.label_id}
                      onChange={(e) => updateMetric(m.id, { label_id: e.target.value })}
                      placeholder="Jangkauan Sosial"
                      className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-500">
                      Label (EN)
                    </label>
                    <input
                      type="text"
                      value={m.label_en}
                      onChange={(e) => updateMetric(m.id, { label_en: e.target.value })}
                      placeholder="Social Reach"
                      className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs"
                    />
                  </div>

                  <div className="flex items-center justify-end pt-3 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => removeMetric(m.id)}
                      className="p-2 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50"
                      title="Hapus metrik"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECTION 6: SEO METADATA */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            6. Metadata SEO Proyek
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Judul SEO (ID)' : 'SEO Title (EN)'}
              </label>
              <input
                type="text"
                value={activeLangTab === 'id' ? seoTitleId : seoTitleEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setSeoTitleId(e.target.value) : setSeoTitleEn(e.target.value)
                }
                placeholder="Kalasan Padel Court — Case Study | Kiki Voga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Deskripsi Meta SEO (ID)' : 'Meta Description (EN)'}
              </label>
              <input
                type="text"
                value={activeLangTab === 'id' ? seoDescId : seoDescEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setSeoDescId(e.target.value) : setSeoDescEn(e.target.value)
                }
                placeholder="Studi kasus desain identitas brand dan perancangan website..."
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Bottom Save Button */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-bold hover:bg-neutral-200"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Proyek Sekarang</span>
          </button>
        </div>
      </form>
    </div>
  );
};
