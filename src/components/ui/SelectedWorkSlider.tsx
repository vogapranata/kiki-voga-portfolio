import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Language, Project } from '../../types';

interface SelectedWorkSliderProps {
  projects: Project[];
  language: Language;
  onViewAll: () => void;
}

export const SelectedWorkSlider: React.FC<SelectedWorkSliderProps> = ({
  projects,
  language,
  onViewAll,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dragStartX = useRef<number | null>(null);

  const visibleProjects = useMemo(
    () =>
      projects
        .filter((project) => project.published && project.featured)
        .sort((a, b) => a.sort_order - b.sort_order),
    [projects],
  );

  useEffect(() => {
    if (activeIndex > visibleProjects.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, visibleProjects.length]);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  if (!visibleProjects.length) return null;

  const goPrev = () => {
    setActiveIndex((current) =>
      current === 0 ? visibleProjects.length - 1 : current - 1,
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === visibleProjects.length - 1 ? 0 : current + 1,
    );
  };

  const handlePointerDown = (event: React.PointerEvent) => {
    dragStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    if (dragStartX.current === null) return;

    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(delta) < 45) return;
    if (delta > 0) goPrev();
    else goNext();
  };

  return (
    <>
      <section
        id="selected-work-section"
        className="relative py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
            <div>
              <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                {language === 'id' ? 'Proyek Terpilih' : 'Curated Portfolio'}
              </span>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight mt-2">
                {language === 'id' ? 'Karya Pilihan' : 'Selected Work'}
              </h2>

              <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400 max-w-lg">
                {language === 'id'
                  ? 'Geser untuk melihat karya lainnya. Klik project untuk membuka preview tanpa meninggalkan halaman.'
                  : 'Slide through selected work. Click a project to preview it without leaving the page.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label={language === 'id' ? 'Project sebelumnya' : 'Previous project'}
                className="w-11 h-11 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label={language === 'id' ? 'Project berikutnya' : 'Next project'}
                className="w-11 h-11 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onViewAll}
                className="hidden sm:inline-flex items-center gap-2 ml-2 text-sm font-bold hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {language === 'id' ? 'Semua Proyek' : 'All Projects'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="relative select-none touch-pan-y"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartX.current = null;
            }}
          >
            <div className="relative min-h-[450px] sm:min-h-[520px] lg:min-h-[610px]">
              <AnimatePresence initial={false} mode="popLayout">
                {visibleProjects.map((project, index) => {
                  const offset = index - activeIndex;
                  const normalizedOffset =
                    offset > visibleProjects.length / 2
                      ? offset - visibleProjects.length
                      : offset < -visibleProjects.length / 2
                        ? offset + visibleProjects.length
                        : offset;

                  const isActive = normalizedOffset === 0;
                  const isNear = Math.abs(normalizedOffset) <= 1;

                  if (!isNear && visibleProjects.length > 3) return null;

                  return (
                    <motion.button
                      type="button"
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{
                        opacity: isActive ? 1 : 0.48,
                        scale: isActive ? 1 : 0.88,
                        x: `${normalizedOffset * 72}%`,
                        zIndex: isActive ? 20 : 10,
                      }}
                      exit={{ opacity: 0, scale: 0.88 }}
                      transition={{
                        type: 'spring',
                        stiffness: 230,
                        damping: 26,
                      }}
                      onClick={() => {
                        if (isActive) setSelectedProject(project);
                        else setActiveIndex(index);
                      }}
                      className="absolute inset-x-0 mx-auto w-[92%] sm:w-[80%] lg:w-[72%] text-left cursor-pointer"
                      data-cursor="project"
                    >
                      <div className="overflow-hidden rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur shadow-[0_24px_70px_rgba(20,30,60,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
                        <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                          <img
                            src={project.cover_image || project.thumbnail_image}
                            alt={language === 'id' ? project.title_id : project.title_en}
                            referrerPolicy="no-referrer"
                            draggable={false}
                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                          <div className="absolute top-4 left-4 flex items-center gap-2">
                            <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                              {project.category_name || 'Project'}
                            </span>
                          </div>

                          <div className="absolute left-5 right-5 bottom-5 sm:left-8 sm:right-8 sm:bottom-8 text-white">
                            <div className="flex items-end justify-between gap-4">
                              <div>
                                <p className="text-[11px] uppercase tracking-[0.18em] text-white/70 font-semibold mb-2">
                                  {project.client} · {project.year}
                                </p>

                                <h3 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl leading-tight">
                                  {language === 'id' ? project.title_id : project.title_en}
                                </h3>
                              </div>

                              <span className="hidden sm:inline-flex w-12 h-12 rounded-full bg-white text-neutral-950 items-center justify-center shrink-0">
                                <ExternalLink className="w-5 h-5" />
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl line-clamp-2">
                            {language === 'id'
                              ? project.short_description_id
                              : project.short_description_en}
                          </p>

                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                            {language === 'id' ? 'Klik untuk preview ↗' : 'Click to preview ↗'}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              {visibleProjects.map((project, index) => (
                <button
                  type="button"
                  key={project.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Project ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'w-8 bg-blue-600'
                      : 'w-2 bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={onViewAll}
              className="sm:hidden mt-8 mx-auto flex items-center gap-2 text-sm font-bold"
            >
              {language === 'id' ? 'Lihat Semua Proyek' : 'View All Projects'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={
              language === 'id'
                ? selectedProject.title_id
                : selectedProject.title_en
            }
          >
            <motion.button
              type="button"
              aria-label={language === 'id' ? 'Tutup preview' : 'Close preview'}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-950/70 backdrop-blur-md cursor-default"
            />

            <motion.div
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="relative z-10 w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-[28px] sm:rounded-[34px] bg-[#FBFBFA] dark:bg-[#111216] border border-white/30 dark:border-neutral-800 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute z-20 top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-black/65 text-white backdrop-blur flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label={language === 'id' ? 'Tutup' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[430px] lg:min-h-full overflow-hidden">
                  <img
                    src={selectedProject.cover_image || selectedProject.thumbnail_image}
                    alt={
                      language === 'id'
                        ? selectedProject.title_id
                        : selectedProject.title_en
                    }
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-5 p-6 sm:p-9 lg:p-10">
                  <div className="flex items-center justify-between gap-3 pr-12">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                      {selectedProject.category_name || 'Project'}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {selectedProject.year}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display font-extrabold text-3xl sm:text-4xl leading-tight text-neutral-900 dark:text-white">
                    {language === 'id'
                      ? selectedProject.title_id
                      : selectedProject.title_en}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                    {selectedProject.client}
                  </p>

                  <p className="mt-6 text-sm sm:text-base leading-7 text-neutral-600 dark:text-neutral-300">
                    {language === 'id'
                      ? selectedProject.overview_id ||
                        selectedProject.short_description_id
                      : selectedProject.overview_en ||
                        selectedProject.short_description_en}
                  </p>

                  {!!selectedProject.services?.length && (
                    <div className="mt-7">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-3">
                        Services
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.services.map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {!!selectedProject.tools?.length && (
                    <div className="mt-7">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-3">
                        Tools
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                        {selectedProject.tools.map((tool) => (
                          <span key={tool}>{tool}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {!!selectedProject.gallery?.length && (
                    <div className="mt-8 grid grid-cols-3 gap-2">
                      {selectedProject.gallery.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="aspect-square overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800"
                        >
                          <img
                            src={item.url}
                            alt=""
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedProject.external_url && (
                    <a
                      href={selectedProject.external_url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
                    >
                      {language === 'id' ? 'Buka Website' : 'Open Website'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
