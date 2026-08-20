import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Language,
  Theme,
  Project,
  ProjectCategory,
  ServiceItem,
  ExperienceItem,
  EducationItem,
  SkillCapability,
  SkillTool,
  ClientItem,
  TestimonialItem,
  ContactMessage,
  HeroContent,
  AboutContent,
  SiteSettings,
  SEOContent,
  MediaAsset,
  AdminUser,
  Category,
  ClientLogo,
  Testimonial,
  Experience,
  Education,
  ServiceOffering
} from '../types';
import {
  initialSiteSettings,
  initialHeroContent,
  initialAboutContent,
  initialCategories,
  initialProjects,
  initialServices,
  initialExperiences,
  initialEducation,
  initialSkillCapabilities,
  initialSkillTools,
  initialClients,
  initialTestimonials,
  initialMessages,
  initialMedia
} from '../data/initialData';
import { isSupabaseConfigured, supabase, deleteMediaByPublicUrl } from '../lib/supabase';
import {
  fetchSingletons,
  fetchCmsItems,
  upsertSingleton,
  upsertCmsItem,
  upsertCmsItems,
  deleteCmsItem,
  fetchMessages,
  createContactMessage,
  setContactMessageStatus,
  removeContactMessage,
  getAdminProfile,
  type CmsCollectionName,
} from '../lib/cmsDatabase';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Navigation & Routing
  currentPath: string;
  navigate: (path: string) => void;

  // Language & Theme
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;

  // Auth
  isAdmin: boolean;
  currentUser: AdminUser | null;
  user: AdminUser | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;

  // Data Collections
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;

  hero: HeroContent;
  updateHero: (newHero: Partial<HeroContent>) => void;

  about: AboutContent;
  updateAbout: (newAbout: Partial<AboutContent>) => void;

  seo: SEOContent;
  updateSEO: (newSEO: Partial<SEOContent>) => void;

  projects: Project[];
  getProjectBySlug: (slug: string) => Project | undefined;
  addProject: (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  reorderProjects: (orderedIds: string[]) => void;

  categories: ProjectCategory[];
  addCategory: (cat: Omit<ProjectCategory, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<ProjectCategory>) => void;
  deleteCategory: (id: string) => void;

  services: ServiceItem[];
  addService: (service: Omit<ServiceItem, 'id'>) => void;
  updateService: (id: string, updates: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;

  experiences: ExperienceItem[];
  addExperience: (exp: Omit<ExperienceItem, 'id'>) => void;
  updateExperience: (id: string, updates: Partial<ExperienceItem>) => void;
  deleteExperience: (id: string) => void;

  education: EducationItem[];
  addEducation: (edu: Omit<EducationItem, 'id'>) => void;
  updateEducation: (id: string, updates: Partial<EducationItem>) => void;
  deleteEducation: (id: string) => void;

  skillCapabilities: SkillCapability[];
  addSkillCapability: (skill: Omit<SkillCapability, 'id'>) => void;
  updateSkillCapability: (id: string, updates: Partial<SkillCapability>) => void;
  deleteSkillCapability: (id: string) => void;
  addCapability: (skill: Omit<SkillCapability, 'id'>) => void;
  updateCapability: (id: string, updates: Partial<SkillCapability>) => void;
  deleteCapability: (id: string) => void;

  skillTools: SkillTool[];
  addSkillTool: (tool: Omit<SkillTool, 'id'>) => void;
  updateSkillTool: (id: string, updates: Partial<SkillTool>) => void;
  deleteSkillTool: (id: string) => void;
  addTool: (tool: Omit<SkillTool, 'id'>) => void;
  updateTool: (id: string, updates: Partial<SkillTool>) => void;
  deleteTool: (id: string) => void;

  clients: ClientItem[];
  clientLogos: ClientItem[];
  addClient: (client: Omit<ClientItem, 'id'>) => void;
  updateClient: (id: string, updates: Partial<ClientItem>) => void;
  deleteClient: (id: string) => void;
  addClientLogo: (client: Omit<ClientItem, 'id'>) => void;
  updateClientLogo: (id: string, updates: Partial<ClientItem>) => void;
  deleteClientLogo: (id: string) => void;

  testimonials: TestimonialItem[];
  addTestimonial: (test: Omit<TestimonialItem, 'id'>) => void;
  updateTestimonial: (id: string, updates: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;

  messages: ContactMessage[];
  addMessage: (msg: Omit<ContactMessage, 'id' | 'created_at' | 'status'>) => Promise<boolean>;
  updateMessageStatus: (id: string, status: 'unread' | 'read' | 'archived') => void;
  deleteMessage: (id: string) => void;

  media: MediaAsset[];
  addMediaAsset: (asset: Omit<MediaAsset, 'id' | 'created_at'>) => void;
  deleteMediaAsset: (id: string) => void;

  toasts: ToastMessage[];
  toast: ToastMessage | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
  removeToast: (id: string) => void;

  // Supabase sync status
  isOnlineSupabase: boolean;
  authLoading: boolean;
  dataLoading: boolean;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_PREFIX = 'kvp_portfolio_';

function getPreference<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setPreference<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Preferences are non-critical.
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Routing State
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const navigate = (path: string) => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handlePop = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  // Theme & Language
  const [language, setLanguageState] = useState<Language>(() => getPreference<Language>('lang', 'id'));
  const [theme, setThemeState] = useState<Theme>(() => getPreference<Theme>('theme', 'light'));

  // Auth
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [dataLoading, setDataLoading] = useState<boolean>(isSupabaseConfigured);

  // Data collections use bundled defaults until Supabase finishes loading.
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [hero, setHero] = useState<HeroContent>(initialHeroContent);
  const [about, setAbout] = useState<AboutContent>(initialAboutContent);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [categories, setCategories] = useState<ProjectCategory[]>(initialCategories);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(initialExperiences);
  const [education, setEducation] = useState<EducationItem[]>(initialEducation);
  const [skillCapabilities, setSkillCapabilities] = useState<SkillCapability[]>(initialSkillCapabilities);
  const [skillTools, setSkillTools] = useState<SkillTool[]>(initialSkillTools);
  const [clients, setClients] = useState<ClientItem[]>(initialClients);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initialTestimonials);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [media, setMedia] = useState<MediaAsset[]>(initialMedia);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const hideToast = () => {
    if (toasts.length > 0) {
      removeToast(toasts[toasts.length - 1].id);
    }
  };

  const toast = toasts.length > 0 ? toasts[toasts.length - 1] : null;

  // Language & Theme effects
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setPreference('lang', lang);
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    setPreference('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Cloud data hydration
  const hydrateFromSupabase = async (includeAdminData = false) => {
    if (!isSupabaseConfigured || !supabase) {
      setDataLoading(false);
      return;
    }

    setDataLoading(true);
    try {
      const [singletons, rows] = await Promise.all([fetchSingletons(), fetchCmsItems()]);

      if (singletons.settings) {
        const raw = singletons.settings as SiteSettings;
        setSettings({
          ...initialSiteSettings,
          ...raw,
          site_name: raw.site_name || raw.website_name || initialSiteSettings.website_name,
          website_name: raw.website_name || raw.site_name || initialSiteSettings.website_name,
          social_instagram: raw.social_instagram || raw.instagram || initialSiteSettings.instagram,
          social_linkedin: raw.social_linkedin || raw.linkedin || initialSiteSettings.linkedin,
          social_github: raw.social_github || raw.github || initialSiteSettings.github,
          social_behance: raw.social_behance || raw.behance || initialSiteSettings.behance,
          social_dribbble: raw.social_dribbble || raw.dribbble || initialSiteSettings.dribbble,
        });
      }

      if (singletons.hero) {
        const raw = singletons.hero as HeroContent;
        setHero({
          ...initialHeroContent,
          ...raw,
          headline_id: raw.headline_id || raw.statement_id || initialHeroContent.statement_id,
          headline_en: raw.headline_en || raw.statement_en || initialHeroContent.statement_en,
          subheadline_id: raw.subheadline_id || raw.supporting_id || initialHeroContent.supporting_id,
          subheadline_en: raw.subheadline_en || raw.supporting_en || initialHeroContent.supporting_en,
          avatar_image: raw.avatar_image || raw.avatar_url || initialHeroContent.avatar_url,
          avatar_url: raw.avatar_url || raw.avatar_image || initialHeroContent.avatar_url,
        });
      }

      if (singletons.about) {
        const raw = singletons.about as AboutContent;
        setAbout({
          ...initialAboutContent,
          ...raw,
          interests_id: raw.interests_id || [],
          interests_en: raw.interests_en || [],
        });
      }

      const grouped = rows.reduce<Record<string, any[]>>((acc, row) => {
        (acc[row.collection] ||= []).push(row.data);
        return acc;
      }, {});

      const initialized = Boolean(singletons.app_meta?.initialized);
      const collectionsSeen = new Set(rows.map((row) => row.collection));
      const shouldApply = (name: string) => initialized || collectionsSeen.has(name as any);
      if (shouldApply('projects')) setProjects(grouped.projects || []);
      if (shouldApply('categories')) setCategories(grouped.categories || []);
      if (shouldApply('services')) setServices(grouped.services || []);
      if (shouldApply('experiences')) setExperiences(grouped.experiences || []);
      if (shouldApply('education')) setEducation(grouped.education || []);
      if (shouldApply('skill_capabilities')) setSkillCapabilities(grouped.skill_capabilities || []);
      if (shouldApply('skill_tools')) setSkillTools(grouped.skill_tools || []);
      if (shouldApply('clients')) setClients(grouped.clients || []);
      if (shouldApply('testimonials')) setTestimonials(grouped.testimonials || []);
      if (shouldApply('media')) setMedia(grouped.media || []);

      if (includeAdminData) {
        setMessages(await fetchMessages());
      } else {
        setMessages([]);
      }
    } catch (error: any) {
      console.error('Supabase hydration failed:', error);
      showToast(`Gagal memuat data cloud: ${error?.message || 'unknown error'}`, 'error');
    } finally {
      setDataLoading(false);
    }
  };

  const refreshData = async () => {
    await hydrateFromSupabase(Boolean(currentUser));
  };

  const persistError = (action: string, error: any) => {
    console.error(action, error);
    showToast(`${action}: ${error?.message || 'gagal tersambung ke database'}`, 'error');
  };

  // Authentication - Supabase Auth + allow-list table admin_users
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      setDataLoading(false);
      return;
    }

    let active = true;

    const applySession = async (userId?: string) => {
      if (!active) return;
      if (!userId) {
        setIsAdmin(false);
        setCurrentUser(null);
        setAuthLoading(false);
        await hydrateFromSupabase(false);
        return;
      }

      try {
        const profile = await getAdminProfile(userId);
        if (!profile) {
          await supabase.auth.signOut();
          if (!active) return;
          setIsAdmin(false);
          setCurrentUser(null);
          showToast('Akun ini tidak memiliki akses admin.', 'error');
          await hydrateFromSupabase(false);
        } else {
          if (!active) return;
          setIsAdmin(true);
          setCurrentUser(profile);
          await hydrateFromSupabase(true);
        }
      } catch (error) {
        persistError('Gagal memverifikasi admin', error);
        setIsAdmin(false);
        setCurrentUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      void applySession(data.session?.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      void applySession(session?.user.id);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, error: 'Supabase belum dikonfigurasi di environment variable.' };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: error.message };
      if (!data.user) return { success: false, error: 'Sesi login tidak ditemukan.' };

      const profile = await getAdminProfile(data.user.id);
      if (!profile) {
        await supabase.auth.signOut();
        return { success: false, error: 'Akun valid, tetapi belum terdaftar sebagai admin.' };
      }

      setIsAdmin(true);
      setCurrentUser(profile);
      await hydrateFromSupabase(true);
      showToast('Berhasil masuk ke CMS Admin!');
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error?.message || 'Autentikasi gagal.' };
    }
  };

  const logout = () => {
    if (supabase) void supabase.auth.signOut();
    setIsAdmin(false);
    setCurrentUser(null);
    showToast('Berhasil keluar dari sesi admin', 'info');
    navigate('/');
  };

  // Settings
  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings((prev) => {
      const updated = {
        ...prev,
        ...newSettings,
        site_name: newSettings.site_name || newSettings.website_name || prev.site_name || prev.website_name,
        website_name: newSettings.website_name || newSettings.site_name || prev.website_name || prev.site_name,
        social_instagram: newSettings.social_instagram ?? newSettings.instagram ?? prev.social_instagram ?? prev.instagram,
        instagram: newSettings.instagram ?? newSettings.social_instagram ?? prev.instagram ?? prev.social_instagram ?? '',
        social_linkedin: newSettings.social_linkedin ?? newSettings.linkedin ?? prev.social_linkedin ?? prev.linkedin,
        linkedin: newSettings.linkedin ?? newSettings.social_linkedin ?? prev.linkedin ?? prev.social_linkedin ?? '',
        social_github: newSettings.social_github ?? newSettings.github ?? prev.social_github ?? prev.github,
        github: newSettings.github ?? newSettings.social_github ?? prev.github ?? prev.social_github ?? '',
        social_behance: newSettings.social_behance ?? newSettings.behance ?? prev.social_behance ?? prev.behance,
        behance: newSettings.behance ?? newSettings.social_behance ?? prev.behance ?? prev.social_behance ?? '',
        social_dribbble: newSettings.social_dribbble ?? newSettings.dribbble ?? prev.social_dribbble ?? prev.dribbble,
        dribbble: newSettings.dribbble ?? newSettings.social_dribbble ?? prev.dribbble ?? prev.social_dribbble ?? '',
      };
      if (currentUser) void upsertSingleton('settings', updated).catch((e) => persistError('Gagal menyimpan pengaturan', e));
      return updated;
    });
    showToast('Pengaturan website berhasil disimpan');
  };

  // Hero
  const updateHero = (newHero: Partial<HeroContent>) => {
    setHero((prev) => {
      const updated = {
        ...prev,
        ...newHero,
        headline_id: newHero.headline_id || newHero.statement_id || prev.headline_id || prev.statement_id,
        statement_id: newHero.statement_id || newHero.headline_id || prev.statement_id || prev.headline_id,
        headline_en: newHero.headline_en || newHero.statement_en || prev.headline_en || prev.statement_en,
        statement_en: newHero.statement_en || newHero.headline_en || prev.statement_en || prev.headline_en,
        subheadline_id: newHero.subheadline_id || newHero.supporting_id || prev.subheadline_id || prev.supporting_id,
        supporting_id: newHero.supporting_id || newHero.subheadline_id || prev.supporting_id || prev.subheadline_id,
        subheadline_en: newHero.subheadline_en || newHero.supporting_en || prev.subheadline_en || prev.supporting_en,
        supporting_en: newHero.supporting_en || newHero.subheadline_en || prev.supporting_en || prev.subheadline_en,
        avatar_image: newHero.avatar_image || newHero.avatar_url || prev.avatar_image || prev.avatar_url,
        avatar_url: newHero.avatar_url || newHero.avatar_image || prev.avatar_url || prev.avatar_image,
      };
      if (currentUser) void upsertSingleton('hero', updated).catch((e) => persistError('Gagal menyimpan hero', e));
      return updated;
    });
  };

  // About
  const updateAbout = (newAbout: Partial<AboutContent>) => {
    setAbout((prev) => {
      const updated = {
        ...prev,
        ...newAbout,
        interests_id: newAbout.interests_id || prev.interests_id || [],
        interests_en: newAbout.interests_en || prev.interests_en || [],
      };
      if (currentUser) void upsertSingleton('about', updated).catch((e) => persistError('Gagal menyimpan about', e));
      return updated;
    });
  };

  // SEO
  const seo: SEOContent = {
    site_title_id: settings.default_seo_title_id || settings.website_name,
    site_title_en: settings.default_seo_title_en || settings.website_name,
    meta_description_id: settings.default_seo_desc_id || '',
    meta_description_en: settings.default_seo_desc_en || '',
    og_image_url: settings.og_image_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    keywords_id: settings.keywords_id || ['Desain Grafis', 'Web Desain', 'Branding', 'Kiki Voga Pranata'],
    keywords_en: settings.keywords_en || ['Graphic Design', 'Web Design', 'Branding', 'Kiki Voga Pranata'],
  };

  const updateSEO = (newSEO: Partial<SEOContent>) => {
    setSettings((prev) => {
      const updated = {
        ...prev,
        default_seo_title_id: newSEO.site_title_id || prev.default_seo_title_id,
        default_seo_title_en: newSEO.site_title_en || prev.default_seo_title_en,
        default_seo_desc_id: newSEO.meta_description_id || prev.default_seo_desc_id,
        default_seo_desc_en: newSEO.meta_description_en || prev.default_seo_desc_en,
        og_image_url: newSEO.og_image_url || prev.og_image_url,
        keywords_id: newSEO.keywords_id || prev.keywords_id,
        keywords_en: newSEO.keywords_en || prev.keywords_en,
      };
      if (currentUser) void upsertSingleton('settings', updated).catch((e) => persistError('Gagal menyimpan pengaturan', e));
      return updated;
    });
  };

  // Generic persistence helpers for authenticated CMS mutations.
  const saveCmsItem = (collection: CmsCollectionName, item: any, action: string) => {
    if (!currentUser) return;
    void upsertCmsItem(collection, item).catch((e) => persistError(action, e));
  };

  const removeCmsItem = (collection: CmsCollectionName, id: string, action: string) => {
    if (!currentUser) return;
    void deleteCmsItem(collection, id).catch((e) => persistError(action, e));
  };

  // Projects CRUD
  const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

  const addProject = (projectData: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => {
    const timestamp = new Date().toISOString();
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      created_at: timestamp,
      updated_at: timestamp,
    };
    setProjects((prev) => [newProject, ...prev]);
    saveCmsItem('projects', newProject, 'Gagal menyimpan proyek');
    showToast('Proyek baru berhasil ditambahkan!');
    return newProject;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const saved: Project = { ...target, ...updates, updated_at: new Date().toISOString() };
    setProjects((prev) => prev.map((p) => (p.id === id ? saved : p)));
    saveCmsItem('projects', saved, 'Gagal memperbarui proyek');
    showToast('Proyek berhasil diperbarui');
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    removeCmsItem('projects', id, 'Gagal menghapus proyek');
    showToast('Proyek berhasil dihapus', 'info');
  };

  const duplicateProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const now = new Date().toISOString();
    const duplicated: Project = {
      ...target,
      id: `proj-${Date.now()}`,
      title_id: `${target.title_id} (Salinan)`,
      title_en: `${target.title_en} (Copy)`,
      slug: `${target.slug}-copy-${Date.now().toString().slice(-4)}`,
      published: false,
      status: 'draft',
      created_at: now,
      updated_at: now,
    };
    setProjects((prev) => [duplicated, ...prev]);
    saveCmsItem('projects', duplicated, 'Gagal menduplikasi proyek');
    showToast('Proyek berhasil diduplikasi sebagai draf');
  };

  const reorderProjects = (orderedIds: string[]) => {
    const map = new Map<string, Project>(projects.map((p): [string, Project] => [p.id, p]));
    const reordered: Project[] = [];
    orderedIds.forEach((id, index) => {
      const item = map.get(id);
      if (item) reordered.push({ ...item, sort_order: index + 1, updated_at: new Date().toISOString() });
    });
    projects.forEach((p) => {
      if (!orderedIds.includes(p.id)) reordered.push(p);
    });
    setProjects(reordered);
    if (currentUser) void upsertCmsItems('projects', reordered).catch((e) => persistError('Gagal menyimpan urutan proyek', e));
    showToast('Urutan proyek berhasil disimpan');
  };

  // Categories
  const addCategory = (cat: Omit<ProjectCategory, 'id'>) => {
    const item: ProjectCategory = { ...cat, id: `cat-${Date.now()}` };
    setCategories((prev) => [...prev, item]);
    saveCmsItem('categories', item, 'Gagal menyimpan kategori');
    showToast('Kategori baru berhasil ditambahkan');
  };
  const updateCategory = (id: string, updates: Partial<ProjectCategory>) => {
    const target = categories.find((c) => c.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setCategories((prev) => prev.map((c) => (c.id === id ? item : c)));
    saveCmsItem('categories', item, 'Gagal memperbarui kategori');
    showToast('Kategori diperbarui');
  };
  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    removeCmsItem('categories', id, 'Gagal menghapus kategori');
    showToast('Kategori dihapus', 'info');
  };

  // Services
  const addService = (service: Omit<ServiceItem, 'id'>) => {
    const item: ServiceItem = { ...service, id: `serv-${Date.now()}` };
    setServices((prev) => [...prev, item]);
    saveCmsItem('services', item, 'Gagal menyimpan layanan');
    showToast('Layanan baru ditambahkan');
  };
  const updateService = (id: string, updates: Partial<ServiceItem>) => {
    const target = services.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setServices((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('services', item, 'Gagal memperbarui layanan');
    showToast('Layanan diperbarui');
  };
  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('services', id, 'Gagal menghapus layanan');
    showToast('Layanan dihapus', 'info');
  };

  // Experience
  const addExperience = (exp: Omit<ExperienceItem, 'id'>) => {
    const item: ExperienceItem = {
      ...exp,
      id: `exp-${Date.now()}`,
      current: exp.current || exp.period.toLowerCase().includes('sekarang') || exp.period.toLowerCase().includes('present'),
    };
    setExperiences((prev) => [item, ...prev]);
    saveCmsItem('experiences', item, 'Gagal menyimpan pengalaman');
    showToast('Pengalaman kerja ditambahkan');
  };
  const updateExperience = (id: string, updates: Partial<ExperienceItem>) => {
    const target = experiences.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setExperiences((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('experiences', item, 'Gagal memperbarui pengalaman');
    showToast('Pengalaman kerja diperbarui');
  };
  const deleteExperience = (id: string) => {
    setExperiences((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('experiences', id, 'Gagal menghapus pengalaman');
    showToast('Pengalaman kerja dihapus', 'info');
  };

  // Education
  const addEducation = (edu: Omit<EducationItem, 'id'>) => {
    const item: EducationItem = { ...edu, id: `edu-${Date.now()}` };
    setEducation((prev) => [item, ...prev]);
    saveCmsItem('education', item, 'Gagal menyimpan pendidikan');
    showToast('Pendidikan baru ditambahkan');
  };
  const updateEducation = (id: string, updates: Partial<EducationItem>) => {
    const target = education.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setEducation((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('education', item, 'Gagal memperbarui pendidikan');
    showToast('Pendidikan diperbarui');
  };
  const deleteEducation = (id: string) => {
    setEducation((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('education', id, 'Gagal menghapus pendidikan');
    showToast('Pendidikan dihapus', 'info');
  };

  // Capabilities
  const addSkillCapability = (skill: Omit<SkillCapability, 'id'>) => {
    const item: SkillCapability = { ...skill, id: `skill-${Date.now()}` };
    setSkillCapabilities((prev) => [...prev, item]);
    saveCmsItem('skill_capabilities', item, 'Gagal menyimpan capability');
    showToast('Keahlian ditambahkan');
  };
  const updateSkillCapability = (id: string, updates: Partial<SkillCapability>) => {
    const target = skillCapabilities.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setSkillCapabilities((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('skill_capabilities', item, 'Gagal memperbarui capability');
    showToast('Keahlian diperbarui');
  };
  const deleteSkillCapability = (id: string) => {
    setSkillCapabilities((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('skill_capabilities', id, 'Gagal menghapus capability');
    showToast('Keahlian dihapus', 'info');
  };

  // Tools
  const addSkillTool = (tool: Omit<SkillTool, 'id'>) => {
    const item: SkillTool = { ...tool, id: `tool-${Date.now()}` };
    setSkillTools((prev) => [...prev, item]);
    saveCmsItem('skill_tools', item, 'Gagal menyimpan tool');
    showToast('Perangkat lunak / tool ditambahkan');
  };
  const updateSkillTool = (id: string, updates: Partial<SkillTool>) => {
    const target = skillTools.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setSkillTools((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('skill_tools', item, 'Gagal memperbarui tool');
    showToast('Perangkat lunak diperbarui');
  };
  const deleteSkillTool = (id: string) => {
    setSkillTools((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('skill_tools', id, 'Gagal menghapus tool');
    showToast('Perangkat lunak dihapus', 'info');
  };

  // Clients
  const addClient = (client: Omit<ClientItem, 'id'>) => {
    const item: ClientItem = { ...client, id: `client-${Date.now()}` };
    setClients((prev) => [...prev, item]);
    saveCmsItem('clients', item, 'Gagal menyimpan klien');
    showToast('Klien baru ditambahkan');
  };
  const updateClient = (id: string, updates: Partial<ClientItem>) => {
    const target = clients.find((x) => x.id === id); if (!target) return;
    const item = { ...target, ...updates };
    setClients((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('clients', item, 'Gagal memperbarui klien');
    showToast('Klien diperbarui');
  };
  const deleteClient = (id: string) => {
    setClients((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('clients', id, 'Gagal menghapus klien');
    showToast('Klien dihapus', 'info');
  };

  // Testimonials
  const normalizeTestimonial = (test: TestimonialItem): TestimonialItem => ({
    ...test,
    person: test.person || test.client_name || 'Client',
    role: test.role || test.client_role || 'Partner',
    company: test.company || test.client_company || 'Company',
    photo_url: test.photo_url || test.client_avatar_url,
  });
  const addTestimonial = (test: Omit<TestimonialItem, 'id'>) => {
    const item = normalizeTestimonial({ ...test, id: `test-${Date.now()}` } as TestimonialItem);
    setTestimonials((prev) => [...prev, item]);
    saveCmsItem('testimonials', item, 'Gagal menyimpan testimonial');
    showToast('Testimonial baru ditambahkan');
  };
  const updateTestimonial = (id: string, updates: Partial<TestimonialItem>) => {
    const target = testimonials.find((x) => x.id === id); if (!target) return;
    const item = normalizeTestimonial({ ...target, ...updates });
    setTestimonials((prev) => prev.map((x) => (x.id === id ? item : x)));
    saveCmsItem('testimonials', item, 'Gagal memperbarui testimonial');
    showToast('Testimonial diperbarui');
  };
  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((x) => x.id !== id));
    removeCmsItem('testimonials', id, 'Gagal menghapus testimonial');
    showToast('Testimonial dihapus', 'info');
  };

  // Contact messages: public can INSERT; only admins can read/update/delete through RLS.
  const addMessage = async (msg: Omit<ContactMessage, 'id' | 'created_at' | 'status'>): Promise<boolean> => {
    if (!isSupabaseConfigured) {
      showToast('Form kontak belum terhubung ke database.', 'error');
      return false;
    }
    try {
await createContactMessage(msg);

if (currentUser) {
  const refreshedMessages = await fetchMessages();
  setMessages(refreshedMessages);
}

return true;
    } catch (e) {
      persistError('Gagal mengirim pesan', e);
      return false;
    }
  };
  const updateMessageStatus = (id: string, status: 'unread' | 'read' | 'archived') => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    if (currentUser) void setContactMessageStatus(id, status).catch((e) => persistError('Gagal memperbarui pesan', e));
    showToast(`Status pesan diubah ke ${status}`);
  };
  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (currentUser) void removeContactMessage(id).catch((e) => persistError('Gagal menghapus pesan', e));
    showToast('Pesan dihapus', 'info');
  };

  // Media library
  const addMediaAsset = (asset: Omit<MediaAsset, 'id' | 'created_at'>) => {
    const item: MediaAsset = {
      ...asset,
      id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      created_at: new Date().toISOString(),
      file_size: (asset as any).size_bytes || asset.file_size || 0,
    };
    setMedia((prev) => [item, ...prev]);
    saveCmsItem('media', item, 'Gagal menyimpan metadata media');
    showToast('Aset media berhasil diunggah');
  };
  const deleteMediaAsset = (id: string) => {
    const target = media.find((m) => m.id === id);
    if (!target) return;

    const url = target.url;
    const inUse = Boolean(
      url && (
        settings.logo_url === url || settings.favicon_url === url || settings.cv_url === url || settings.og_image_url === url ||
        hero.avatar_url === url || hero.avatar_image === url || about.image_url === url ||
        projects.some((p) => p.cover_image === url || p.thumbnail_image === url || p.gallery?.some((g) => g.url === url)) ||
        clients.some((c) => c.logo_url === url) ||
        testimonials.some((t) => t.photo_url === url || t.client_avatar_url === url)
      )
    );

    if (inUse) {
      showToast('Aset ini masih dipakai oleh konten website. Ganti/hapus referensinya terlebih dahulu.', 'error');
      return;
    }

    setMedia((prev) => prev.filter((m) => m.id !== id));
    removeCmsItem('media', id, 'Gagal menghapus metadata media');
    if (url && currentUser) {
      void deleteMediaByPublicUrl(url).catch((e) => console.warn('Storage delete skipped:', e));
    }
    showToast('Aset media dihapus', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        isAdmin,
        currentUser,
        user: currentUser,
        login,
        logout,
        settings,
        updateSettings,
        hero,
        updateHero,
        about,
        updateAbout,
        seo,
        updateSEO,
        projects,
        getProjectBySlug,
        addProject,
        updateProject,
        deleteProject,
        duplicateProject,
        reorderProjects,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        services,
        addService,
        updateService,
        deleteService,
        experiences,
        addExperience,
        updateExperience,
        deleteExperience,
        education,
        addEducation,
        updateEducation,
        deleteEducation,
        skillCapabilities,
        addSkillCapability,
        updateSkillCapability,
        deleteSkillCapability,
        addCapability: addSkillCapability,
        updateCapability: updateSkillCapability,
        deleteCapability: deleteSkillCapability,
        skillTools,
        addSkillTool,
        updateSkillTool,
        deleteSkillTool,
        addTool: addSkillTool,
        updateTool: updateSkillTool,
        deleteTool: deleteSkillTool,
        clients,
        clientLogos: clients,
        addClient,
        updateClient,
        deleteClient,
        addClientLogo: addClient,
        updateClientLogo: updateClient,
        deleteClientLogo: deleteClient,
        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        messages,
        addMessage,
        updateMessageStatus,
        deleteMessage,
        media,
        addMediaAsset,
        deleteMediaAsset,
        toasts,
        toast,
        showToast,
        hideToast,
        removeToast,
        isOnlineSupabase: isSupabaseConfigured,
        authLoading,
        dataLoading,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
