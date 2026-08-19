import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Calendar, User, Layers, Wrench, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug, onNavigate }) => {
  const { language, projects } = useApp();

  const currentProject = projects.find((p) => p.slug.toLowerCase() === slug.toLowerCase());

  // Find next project in circular sequence
  const publishedProjects = projects.filter((p) => p.published);
  const currentIndex = publishedProjects.findIndex((p) => p.slug.toLowerCase() === slug.toLowerCase());
  const nextProject =
    currentIndex >= 0 && currentIndex < publishedProjects.length - 1
      ? publishedProjects[currentIndex + 1]
      : publishedProjects[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!currentProject) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32">
        <h1 className="font-display font-extrabold text-3xl text-neutral-900 dark:text-white">
          {language === 'id' ? 'Proyek Tidak Ditemukan' : 'Project Not Found'}
        </h1>
        <p className="text-sm text-neutral-500 mt-2 max-w-md">
          {language === 'id'
            ? 'Studi kasus yang Anda cari mungkin telah dipindahkan atau belum dipublikasikan.'
            : 'The case study you are looking for might have been moved or is currently in draft mode.'}
        </p>
        <button
          onClick={() => onNavigate('/work')}
          className="mt-6 px-6 py-3 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'id' ? 'Kembali ke Arsip Karya' : 'Back to All Work'}</span>
        </button>
      </div>
    );
  }

  const title = language === 'id' ? currentProject.title_id : currentProject.title_en;
  const shortDesc = language === 'id' ? currentProject.short_description_id : currentProject.short_description_en;
  const role = language === 'id' ? currentProject.role_id : currentProject.role_en;

  return (
    <article id={`project-case-study-${currentProject.slug}`} className="min-h-screen pt-28 pb-24">
      {/* Top Header & Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <button
          onClick={() => onNavigate('/work')}
          className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'id' ? 'Kembali ke Karya' : 'Back to Work'}</span>
        </button>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
              {currentProject.category_name || 'Project'}
            </span>
            <span className="text-xs font-accent text-neutral-500">
              {currentProject.year}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.1]">
            {title}
          </h1>

          <p className="text-base sm:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl leading-relaxed">
            {shortDesc}
          </p>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-xs">
            <div className="space-y-1">
              <p className="font-accent uppercase font-bold text-neutral-400 dark:text-neutral-500">
                {language === 'id' ? 'Klien' : 'Client'}
              </p>
              <p className="font-bold text-neutral-900 dark:text-white">{currentProject.client}</p>
            </div>

            <div className="space-y-1">
              <p className="font-accent uppercase font-bold text-neutral-400 dark:text-neutral-500">
                {language === 'id' ? 'Peran' : 'Role'}
              </p>
              <p className="font-bold text-neutral-900 dark:text-white">{role}</p>
            </div>

            <div className="space-y-1">
              <p className="font-accent uppercase font-bold text-neutral-400 dark:text-neutral-500">
                {language === 'id' ? 'Layanan' : 'Services'}
              </p>
              <p className="font-bold text-neutral-900 dark:text-white line-clamp-2">
                {currentProject.services.join(', ')}
              </p>
            </div>

            <div className="space-y-1">
              <p className="font-accent uppercase font-bold text-neutral-400 dark:text-neutral-500">
                {language === 'id' ? 'Tools' : 'Tools'}
              </p>
              <p className="font-bold text-neutral-900 dark:text-white line-clamp-2">
                {currentProject.tools.join(', ')}
              </p>
            </div>
          </div>

          {currentProject.external_url && (
            <div className="pt-2">
              <a
                href={currentProject.external_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold hover:opacity-90 transition-opacity"
              >
                <span>{language === 'id' ? 'Kunjungi Situs Langsung' : 'Visit Live Project'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Hero Cover Image */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="rounded-3xl overflow-hidden aspect-[16/9] border border-neutral-200 dark:border-neutral-800 shadow-2xl bg-neutral-100 dark:bg-neutral-900">
          <img
            src={currentProject.cover_image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Metrics Section (Only if provided) */}
      {currentProject.metrics && currentProject.metrics.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 md:px-12 mb-20">
          <div className="p-8 md:p-10 rounded-3xl bg-neutral-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {currentProject.metrics.map((m) => (
              <div key={m.id} className="space-y-1">
                <p className="font-display font-extrabold text-3xl md:text-4xl text-blue-600 dark:text-blue-400">
                  {m.value}
                </p>
                <p className="text-xs font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
                  {language === 'id' ? m.label_id : m.label_en}
                </p>
                {(m.subtext_id || m.subtext_en) && (
                  <p className="text-[11px] text-neutral-500">
                    {language === 'id' ? m.subtext_id : m.subtext_en}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Editorial Case Study Content Blocks */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-16 text-neutral-800 dark:text-neutral-200">
        {/* Overview */}
        {(currentProject.overview_id || currentProject.overview_en) && (
          <section className="space-y-4">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-tight">
              {language === 'id' ? 'Gambaran Umum' : 'Overview'}
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-neutral-600 dark:text-neutral-300 whitespace-pre-line">
              {language === 'id' ? currentProject.overview_id : currentProject.overview_en}
            </p>
          </section>
        )}

        {/* Challenge & Objective */}
        {(currentProject.challenge_id || currentProject.objective_id) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            {currentProject.challenge_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Tantangan' : 'The Challenge'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.challenge_id : currentProject.challenge_en}
                </p>
              </div>
            )}
            {currentProject.objective_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Tujuan & Sasaran' : 'Objectives'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.objective_id : currentProject.objective_en}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Strategy & Creative Direction */}
        {(currentProject.strategy_id || currentProject.creative_direction_id) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            {currentProject.strategy_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Strategi Pendekatan' : 'Strategic Approach'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.strategy_id : currentProject.strategy_en}
                </p>
              </div>
            )}
            {currentProject.creative_direction_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Direksi Kreatif' : 'Creative Direction'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.creative_direction_id : currentProject.creative_direction_en}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Process & Solution */}
        {(currentProject.process_id || currentProject.solution_id) && (
          <section className="space-y-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            {currentProject.process_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Proses Kerja' : 'The Process'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.process_id : currentProject.process_en}
                </p>
              </div>
            )}
            {currentProject.solution_id && (
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                  {language === 'id' ? 'Solusi Eksekusi' : 'Solution & Execution'}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                  {language === 'id' ? currentProject.solution_id : currentProject.solution_en}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Results & Key Takeaways */}
        {(currentProject.result_id || currentProject.key_takeaways_id) && (
          <section className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 space-y-4">
            {currentProject.result_id && (
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-blue-900 dark:text-blue-200">
                  {language === 'id' ? 'Hasil Akhir & Dampak' : 'Final Results & Impact'}
                </h3>
                <p className="text-xs md:text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
                  {language === 'id' ? currentProject.result_id : currentProject.result_en}
                </p>
              </div>
            )}
            {currentProject.key_takeaways_id && (
              <div className="space-y-2 pt-3 border-t border-blue-200/60 dark:border-blue-900/60">
                <p className="text-xs font-accent uppercase tracking-wider font-bold text-blue-700 dark:text-blue-400">
                  {language === 'id' ? 'Pelajaran Utama' : 'Key Takeaways'}
                </p>
                <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                  {language === 'id' ? currentProject.key_takeaways_id : currentProject.key_takeaways_en}
                </p>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Project Gallery */}
      {currentProject.gallery && currentProject.gallery.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 my-24 space-y-8">
          <div className="text-center mb-8">
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id' ? 'Galeri Dokumentasi Visual' : 'Visual Project Gallery'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentProject.gallery.map((g) => {
              const colClass =
                g.col_span === 3
                  ? 'md:col-span-3 aspect-[16/9]'
                  : g.col_span === 2
                  ? 'md:col-span-2 aspect-[16/10]'
                  : 'md:col-span-1 aspect-square';

              return (
                <div
                  key={g.id}
                  className={`rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 group relative ${colClass}`}
                >
                  <img
                    src={g.url}
                    alt="Gallery item"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {(g.caption_id || g.caption_en) && (
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {language === 'id' ? g.caption_id : g.caption_en}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* NEXT PROJECT FOOTER */}
      {nextProject && nextProject.id !== currentProject.id && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-16 border-t border-neutral-200 dark:border-neutral-800">
          <div
            onClick={() => onNavigate(`/work/${nextProject.slug}`)}
            className="group cursor-pointer rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 hover:shadow-xl transition-all"
          >
            <div className="space-y-3 text-center md:text-left">
              <span className="text-xs font-accent uppercase tracking-widest text-neutral-500 font-bold">
                {language === 'id' ? 'Proyek Selanjutnya' : 'Next Project'}
              </span>
              <h3 className="font-display font-extrabold text-2xl md:text-4xl text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {language === 'id' ? nextProject.title_id : nextProject.title_en}
              </h3>
              <p className="text-xs text-neutral-500">
                {nextProject.client} · {nextProject.category_name}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-28 h-20 rounded-xl overflow-hidden border border-neutral-300 dark:border-neutral-700 hidden sm:block">
                <img
                  src={nextProject.thumbnail_image || nextProject.cover_image}
                  alt={nextProject.title_en}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};
