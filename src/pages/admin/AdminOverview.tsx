import React from 'react';
import {
  FolderKanban,
  FileCheck,
  FileEdit,
  Star,
  Mail,
  ArrowRight,
  Plus,
  Image as ImageIcon,
  ExternalLink,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdminOverviewProps {
  onTabChange: (tab: string) => void;
  onEditProject: (projectId: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onTabChange, onEditProject }) => {
  const { projects, messages, media, settings } = useApp();

  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.published).length;
  const draftProjects = projects.filter((p) => !p.published).length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const unreadMessages = messages.filter((m) => m.status === 'unread').length;

  return (
    <div id="admin-overview-view" className="space-y-10">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Selamat Datang, {settings.my_name}
          </h1>
          <p className="text-xs text-neutral-500">
            Kelola konten portofolio, proyek studi kasus, pesan masuk, dan media aset Anda dalam satu tempat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            onClick={() => onTabChange('project-new')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Proyek Baru</span>
          </button>

          <button
            onClick={() => onTabChange('media')}
            className="px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-900 dark:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Upload Media</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Total Proyek</span>
            <FolderKanban className="w-4 h-4 text-blue-600" />
          </div>
          <p className="font-display font-extrabold text-2xl text-neutral-900 dark:text-white">
            {totalProjects}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Terpublikasi</span>
            <FileCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-display font-extrabold text-2xl text-emerald-600 dark:text-emerald-400">
            {publishedProjects}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Draf / Draft</span>
            <FileEdit className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-display font-extrabold text-2xl text-amber-600 dark:text-amber-400">
            {draftProjects}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Featured</span>
            <Star className="w-4 h-4 text-purple-600" />
          </div>
          <p className="font-display font-extrabold text-2xl text-purple-600 dark:text-purple-400">
            {featuredProjects}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Pesan Belum Dibaca</span>
            <Mail className="w-4 h-4 text-rose-600" />
          </div>
          <p className="font-display font-extrabold text-2xl text-rose-600 dark:text-rose-400">
            {unreadMessages}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[11px] font-accent uppercase font-bold">Aset Media</span>
            <ImageIcon className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
          </div>
          <p className="font-display font-extrabold text-2xl text-neutral-900 dark:text-white">
            {media.length}
          </p>
        </div>
      </div>

      {/* Grid: Recent Projects + Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Projects */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              Proyek Terbaru
            </h2>
            <button
              onClick={() => onTabChange('projects')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
            >
              <span>Kelola Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-11 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800 shrink-0 border border-neutral-200 dark:border-neutral-700">
                    <img
                      src={proj.thumbnail_image || proj.cover_image}
                      alt={proj.title_en}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-neutral-900 dark:text-white truncate">
                      {proj.title_id || proj.title_en}
                    </h3>
                    <p className="text-[11px] text-neutral-500 truncate">
                      {proj.client} · {proj.year}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      proj.published
                        ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {proj.published ? 'Published' : 'Draft'}
                  </span>

                  <button
                    onClick={() => onEditProject(proj.id)}
                    className="px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs font-bold hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              Pesan Masuk Terbaru
            </h2>
            <button
              onClick={() => onTabChange('messages')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:underline"
            >
              <span>Buka Inbox</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
                Belum ada pesan masuk.
              </div>
            ) : (
              messages.slice(0, 3).map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => onTabChange('messages')}
                  className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-1.5 cursor-pointer hover:border-blue-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-neutral-900 dark:text-white">
                      {msg.name}
                    </span>
                    {msg.status === 'unread' && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-extrabold uppercase">
                        Baru
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                    {msg.project_type}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
