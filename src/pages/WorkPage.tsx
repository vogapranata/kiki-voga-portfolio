import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowUpRight, Filter, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const { language, projects, categories } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => p.published)
      .filter((p) => {
        if (selectedCategory !== 'all' && p.category_id !== selectedCategory) {
          return false;
        }
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const title = (language === 'id' ? p.title_id : p.title_en).toLowerCase();
          const desc = (language === 'id' ? p.short_description_id : p.short_description_en).toLowerCase();
          const client = p.client.toLowerCase();
          const servicesMatch = p.services.some((s) => s.toLowerCase().includes(query));
          return title.includes(query) || desc.includes(query) || client.includes(query) || servicesMatch;
        }
        return true;
      });
  }, [projects, selectedCategory, searchQuery, language]);

  return (
    <div id="work-page" className="min-h-screen pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* Header */}
      <div className="space-y-4 mb-12">
        <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
          {language === 'id' ? 'Arsip Karya' : 'Portfolio Archives'}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-neutral-900 dark:text-white tracking-tight">
          {language === 'id' ? 'Semua Proyek & Karya' : 'Selected Work & Projects'}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          {language === 'id'
            ? 'Eksplorasi proyek desain identitas brand, kampanye pemasaran digital, tata letak grafis, dan pengembangan web.'
            : 'Exploration of brand identity design, digital marketing campaigns, editorial graphics, and full-stack web experiences.'}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-12 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 shadow-xs'
                : 'bg-neutral-200/60 dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            {language === 'id' ? 'Semua Kategori' : 'All Categories'} ({projects.filter((p) => p.published).length})
          </button>

          {categories.map((cat) => {
            const count = projects.filter((p) => p.published && p.category_id === cat.id).length;
            if (count === 0) return null;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 shadow-xs'
                    : 'bg-neutral-200/60 dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {language === 'id' ? cat.name_id : cat.name_en} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'id' ? 'Cari proyek, klien, layanan...' : 'Search projects, clients...'}
            className="w-full pl-9 pr-8 py-2 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            {language === 'id' ? 'Tidak ada proyek yang sesuai' : 'No matching projects found'}
          </p>
          <p className="text-xs text-neutral-500">
            {language === 'id' ? 'Coba ubah kata kunci atau filter kategori Anda.' : 'Try adjusting your search query or category filter.'}
          </p>
          <button
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="px-4 py-2 rounded-full bg-neutral-200 dark:bg-neutral-800 text-xs font-bold text-neutral-900 dark:text-white mt-2"
          >
            {language === 'id' ? 'Reset Filter' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence>
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                data-cursor="project"
                onClick={() => onNavigate(`/work/${proj.slug}`)}
                className="group cursor-pointer rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <img
                      src={proj.thumbnail_image || proj.cover_image}
                      alt={language === 'id' ? proj.title_id : proj.title_en}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider">
                        {proj.category_name || 'Project'}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-8 space-y-3">
                    <div className="flex items-center justify-between text-xs text-neutral-500 font-accent font-semibold">
                      <span>{proj.client}</span>
                      <span>{proj.year}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {language === 'id' ? proj.title_id : proj.title_en}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-300 text-xs leading-relaxed line-clamp-2">
                      {language === 'id' ? proj.short_description_id : proj.short_description_en}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.services.slice(0, 3).map((srv, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-[10px] font-medium text-neutral-600 dark:text-neutral-400"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-8 pb-8 pt-2 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-bold text-blue-600 dark:text-blue-400">
                  <span>{language === 'id' ? 'Buka Studi Kasus' : 'Explore Case Study'}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
