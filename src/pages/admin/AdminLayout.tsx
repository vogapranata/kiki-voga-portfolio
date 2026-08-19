import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Tags,
  Palette,
  Briefcase,
  GraduationCap,
  Sparkles,
  Wrench,
  Users,
  MessageSquareQuote,
  UserCheck,
  FileText,
  Mail,
  Image as ImageIcon,
  Search,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sun,
  Moon,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdminLayoutProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onNavigatePublic: (path: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  onNavigatePublic,
  children,
}) => {
  const { logout, theme, toggleTheme, messages, isOnlineSupabase, settings } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects / Karya', icon: FolderKanban },
    { id: 'categories', label: 'Kategori Proyek', icon: Tags },
    { id: 'services', label: 'Layanan & Jasa', icon: Palette },
    { id: 'experience', label: 'Pengalaman Kerja', icon: Briefcase },
    { id: 'education', label: 'Pendidikan', icon: GraduationCap },
    { id: 'skills', label: 'Keahlian (Capabilities)', icon: Sparkles },
    { id: 'tools', label: 'Software Tools', icon: Wrench },
    { id: 'clients', label: 'Klien & Brand', icon: Users },
    { id: 'testimonials', label: 'Testimonial', icon: MessageSquareQuote },
    { id: 'hero-about', label: 'Hero & Tentang Saya', icon: UserCheck },
    { id: 'resume', label: 'Resume & CV PDF', icon: FileText },
    { id: 'messages', label: 'Pesan Masuk (Inbox)', icon: Mail, badge: unreadCount },
    { id: 'media', label: 'Media Library', icon: ImageIcon },
    { id: 'seo', label: 'Pengaturan SEO', icon: Search },
    { id: 'settings', label: 'Pengaturan Website', icon: Settings },
  ];

  return (
    <div id="admin-cms-app" className="min-h-screen bg-neutral-100 dark:bg-[#0A0B0D] flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={`fixed md:sticky top-0 left-0 bottom-0 z-50 w-72 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Logo / Header */}
          <div className="p-6 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <div>
              <h2 className="font-display font-extrabold text-base text-neutral-900 dark:text-white tracking-tight">
                KIKI VOGA CMS
              </h2>
              <p className="text-[11px] text-neutral-500 font-accent">
                {isOnlineSupabase ? 'Supabase Database' : 'Persistent Storage'}
              </p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-none">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id || (item.id === 'projects' && (currentTab || '').startsWith('project'));

              return (
                <button
                  key={item.id}
                  id={`admin-nav-${item.id}`}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-red-500 text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Footer User & Actions */}
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
            <button
              onClick={() => onNavigatePublic('/')}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Lihat Website Publik</span>
              </div>
              <ChevronRight className="w-3 h-3 opacity-60" />
            </button>

            <button
              onClick={logout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar (Logout)</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-accent text-neutral-500">
              <span>Admin CMS</span>
              <span>/</span>
              <span className="font-bold text-neutral-900 dark:text-white capitalize">
                {currentTab.replace('-', ' ')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-blue-600 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onNavigatePublic('/')}
              className="px-3 py-1.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold flex items-center gap-1.5 shadow-xs hover:opacity-90"
            >
              <span>Website</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </header>

        {/* Dynamic CMS View */}
        <main className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
