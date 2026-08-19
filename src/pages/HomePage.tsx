import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, Sparkles, CheckCircle2, MessageCircle, Mail, Layers, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Marquee } from '../components/ui/Marquee';
import { IconRenderer } from '../components/ui/IconRenderer';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { language, settings, hero, about, projects, services, experiences, clients, testimonials } = useApp();

  const featuredProjects = projects.filter((p) => p.published && p.featured);
  const flagshipProject = featuredProjects[0] || projects.find((p) => p.published);

  const getWhatsAppLink = (phone: string, text: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  const defaultWaMsg =
    language === 'id'
      ? 'Halo Mas Kiki, saya tertarik untuk mendiskusikan proyek baru.'
      : 'Hello Kiki, I would like to discuss a new project with you.';

  return (
    <div id="home-page" className="min-h-screen">
      {/* SECTION 01: HERO */}
      <section
        id="hero-section"
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>{language === 'id' ? hero.badge_id : hero.badge_en}</span>
            </motion.div>

            {/* Name and Title */}
            <div className="space-y-1">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xs md:text-sm font-accent font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
              >
                {hero.name} · {language === 'id' ? hero.tagline_id : hero.tagline_en}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.08]"
              >
                {language === 'id' ? hero.statement_id : hero.statement_en}
              </motion.h1>
            </div>

            {/* Supporting Expertise */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl font-normal leading-relaxed"
            >
              {language === 'id' ? hero.supporting_id : hero.supporting_en}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                id="hero-view-work-btn"
                onClick={() => onNavigate('/work')}
                className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-blue-500/20 active:scale-98 flex items-center gap-2"
              >
                <span>{language === 'id' ? 'Lihat Karya' : 'View My Work'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-contact-btn"
                onClick={() => onNavigate('/contact')}
                className="px-7 py-3.5 rounded-full bg-neutral-200/80 dark:bg-neutral-800 hover:bg-neutral-300/80 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white font-bold text-sm tracking-wide transition-all active:scale-98 flex items-center gap-2"
              >
                <span>{language === 'id' ? 'Mari Kolaborasi' : "Let's Work Together"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Hero Visual Presentation */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-neutral-300/60 dark:border-neutral-800 group"
            >
              <img
                src={hero.avatar_url}
                alt={hero.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
                <p className="text-xs font-accent uppercase tracking-widest text-blue-400 font-bold">
                  {settings.location}
                </p>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl mt-1">
                  {settings.my_name}
                </h3>
                <p className="text-xs text-neutral-300 mt-1">
                  {language === 'id' ? settings.job_title_id : settings.job_title_en}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 02: MARQUEE */}
      <Marquee />

      {/* SECTION 03: SELECTED WORK */}
      <section id="selected-work-section" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id' ? 'Proyek Terpilih' : 'Curated Portfolio'}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight mt-2">
              {language === 'id' ? 'Karya Pilihan' : 'Selected Work'}
            </h2>
          </div>

          <button
            id="view-all-projects-btn"
            onClick={() => onNavigate('/work')}
            className="group inline-flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>{language === 'id' ? 'Lihat Semua Proyek' : 'View All Projects'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Alternating Editorial Project Grid */}
        <div className="space-y-16">
          {featuredProjects.map((proj, idx) => {
            const isFullWidth = idx % 3 === 0;

            return (
              <motion.div
                key={proj.id}
                id={`featured-project-${proj.slug}`}
                data-cursor="project"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                onClick={() => onNavigate(`/work/${proj.slug}`)}
                className={`group cursor-pointer rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-900/60 hover:shadow-xl transition-all duration-500 ${
                  isFullWidth ? 'grid grid-cols-1 lg:grid-cols-12 gap-8' : ''
                }`}
              >
                {/* Project Image Box */}
                <div
                  className={`relative overflow-hidden ${
                    isFullWidth ? 'lg:col-span-7 aspect-[16/10]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={proj.cover_image}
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

                {/* Project Info Box */}
                <div
                  className={`p-8 md:p-10 flex flex-col justify-between ${
                    isFullWidth ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 font-accent font-semibold">
                      <span>{proj.client}</span>
                      <span>{proj.year}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl md:text-3xl text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {language === 'id' ? proj.title_id : proj.title_en}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed line-clamp-3">
                      {language === 'id' ? proj.short_description_id : proj.short_description_en}
                    </p>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.services.slice(0, 3).map((srv, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md bg-neutral-200/80 dark:bg-neutral-800 text-[11px] font-medium text-neutral-700 dark:text-neutral-300"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:underline">
                    <span>{language === 'id' ? 'Buka Studi Kasus' : 'Explore Case Study'}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 04: EXPERTISE / WHAT I DO */}
      <section id="expertise-section" className="py-24 bg-neutral-200/40 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-xl mb-16 space-y-2">
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id' ? 'Keahlian & Layanan' : 'Expertise & Capabilities'}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight">
              {language === 'id' ? 'Apa yang Saya Kerjakan' : 'What I Do'}
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
              {language === 'id'
                ? 'Solusi terpadu dari strategi visual, pemasaran digital, hingga perancangan arsitektur web.'
                : 'Integrated creative solutions from visual strategy and marketing to full web design.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-white dark:bg-neutral-900/80 border border-neutral-200/80 dark:border-neutral-800 shadow-xs space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <IconRenderer name={srv.icon} className="w-6 h-6" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
                    {language === 'id' ? srv.title_id : srv.title_en}
                  </h3>

                  <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">
                    {language === 'id' ? srv.description_id : srv.description_en}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-neutral-100 dark:border-neutral-800 pt-4">
                  {(language === 'id' ? srv.items_id : srv.items_en).map((item, iIdx) => (
                    <li key={iIdx} className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED CASE STUDY PREVIEW */}
      {flagshipProject && (
        <section id="flagship-case-study-section" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
          <div className="rounded-3xl bg-neutral-900 text-white p-8 md:p-14 relative overflow-hidden border border-neutral-800">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
                  {language === 'id' ? 'Studi Kasus Unggulan' : 'Featured Case Study'}
                </span>

                <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                  {language === 'id' ? flagshipProject.title_id : flagshipProject.title_en}
                </h3>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                  {language === 'id' ? flagshipProject.overview_id : flagshipProject.overview_en}
                </p>

                {/* Challenge -> Strategy -> Result Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-800">
                  <div className="space-y-1">
                    <p className="text-[11px] font-accent uppercase text-blue-400 font-bold">
                      {language === 'id' ? 'Tantangan' : 'Challenge'}
                    </p>
                    <p className="text-xs text-neutral-300 line-clamp-3">
                      {language === 'id' ? flagshipProject.challenge_id : flagshipProject.challenge_en}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-accent uppercase text-blue-400 font-bold">
                      {language === 'id' ? 'Strategi' : 'Strategy'}
                    </p>
                    <p className="text-xs text-neutral-300 line-clamp-3">
                      {language === 'id' ? flagshipProject.strategy_id : flagshipProject.strategy_en}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-accent uppercase text-blue-400 font-bold">
                      {language === 'id' ? 'Hasil' : 'Result'}
                    </p>
                    <p className="text-xs text-neutral-300 line-clamp-3">
                      {language === 'id' ? flagshipProject.result_id : flagshipProject.result_en}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => onNavigate(`/work/${flagshipProject.slug}`)}
                    className="px-6 py-3 rounded-full bg-white text-neutral-950 font-bold text-xs tracking-wide hover:bg-neutral-200 transition-colors flex items-center gap-2"
                  >
                    <span>{language === 'id' ? 'Baca Studi Kasus Lengkap' : 'Read Full Case Study'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-neutral-700 shadow-2xl">
                  <img
                    src={flagshipProject.cover_image}
                    alt={flagshipProject.title_en}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 06: ABOUT PREVIEW */}
      <section id="about-preview-section" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-neutral-300 dark:border-neutral-800 shadow-lg">
              <img
                src={about.image_url}
                alt={settings.my_name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id' ? 'Tentang Kiki Voga' : 'About Kiki Voga'}
            </span>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight leading-tight">
              {language === 'id' ? about.headline_id : about.headline_en}
            </h2>

            <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-base leading-relaxed">
              {language === 'id' ? about.bio_id : about.bio_en}
            </p>

            {/* Stats row */}
            {about.stats && about.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                {about.stats.map((st, sIdx) => (
                  <div key={sIdx} className="space-y-1">
                    <p className="font-display font-extrabold text-2xl sm:text-3xl text-blue-600 dark:text-blue-400">
                      {st.value}
                    </p>
                    <p className="text-xs text-neutral-500 font-medium">
                      {language === 'id' ? st.label_id : st.label_en}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <span>{language === 'id' ? 'Selengkapnya Tentang Saya' : 'More About Me'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: EXPERIENCE PREVIEW */}
      <section id="experience-preview-section" className="py-24 bg-neutral-100/50 dark:bg-neutral-900/30 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
                {language === 'id' ? 'Perjalanan Profesional' : 'Career Timeline'}
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight mt-2">
                {language === 'id' ? 'Pengalaman Kerja' : 'Experience Preview'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <span>{language === 'id' ? 'Buka Resume Lengkap' : 'View Full Resume'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-6">
            {experiences.slice(0, 3).map((exp, idx) => (
              <div
                key={exp.id}
                className="p-6 md:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-1 md:max-w-xl">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
                      {language === 'id' ? exp.position_id : exp.position_en}
                    </h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        {language === 'id' ? 'Saat Ini' : 'Current'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {exp.company} · <span className="text-neutral-500 font-normal">{exp.location}</span>
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 pt-1 leading-relaxed">
                    {language === 'id' ? exp.description_id : exp.description_en}
                  </p>
                </div>

                <div className="text-xs font-accent font-semibold text-neutral-500 dark:text-neutral-400 shrink-0">
                  {exp.period}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: CLIENTS / BRANDS */}
      {clients && clients.length > 0 && (
        <section id="clients-section" className="py-20 max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12 space-y-1">
            <span className="text-xs font-accent uppercase tracking-widest text-neutral-500 font-bold">
              {language === 'id' ? 'Kolaborasi & Kepercayaan' : 'Trusted by Clients & Partners'}
            </span>
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Brand & Klien Terpilih' : 'Selected Clients & Brands'}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {clients.map((c) => (
              <div
                key={c.id}
                className="group p-6 rounded-2xl bg-neutral-100/60 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800 flex flex-col items-center justify-center text-center gap-3 transition-all hover:border-blue-500/50"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-neutral-800 p-2 shadow-xs">
                  <img
                    src={c.logo_url}
                    alt={c.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900 dark:text-white">
                    {c.name}
                  </p>
                  {c.category && (
                    <p className="text-[10px] text-neutral-500 mt-0.5">
                      {c.category}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 09: TESTIMONIALS (Hidden gracefully if empty) */}
      {testimonials && testimonials.length > 0 && (
        <section id="testimonials-section" className="py-20 max-w-7xl mx-auto px-6 md:px-12 border-t border-neutral-200 dark:border-neutral-800">
          <div className="max-w-xl mb-12 space-y-1">
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id' ? 'Testimoni' : 'Testimonials'}
            </span>
            <h2 className="font-display font-extrabold text-3xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Apa Kata Klien' : 'What Clients Say'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-6 flex flex-col justify-between shadow-xs"
              >
                <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 italic leading-relaxed">
                  "{language === 'id' ? t.quote_id : t.quote_en}"
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  {t.photo_url && (
                    <img
                      src={t.photo_url}
                      alt={t.person}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                      {t.person}
                    </h4>
                    <p className="text-[11px] text-neutral-500">
                      {t.role} · <span className="text-blue-600 dark:text-blue-400">{t.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 10: FINAL CTA */}
      <section id="final-cta-section" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="rounded-3xl bg-blue-600 text-white p-10 md:p-16 text-center space-y-6 relative overflow-hidden shadow-xl">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
              {language === 'id' ? 'Punya proyek menarik di pikiran Anda?' : 'Have a project in mind?'}
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              {language === 'id'
                ? 'Mari ciptakan karya yang berkarakter, fungsional, dan berkesan bersama-sama.'
                : "Let's create something worth remembering."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                id="cta-contact-btn"
                onClick={() => onNavigate('/contact')}
                className="px-8 py-4 rounded-full bg-white text-neutral-950 font-bold text-xs sm:text-sm tracking-wide hover:bg-neutral-100 transition-transform active:scale-98 shadow-md"
              >
                {language === 'id' ? 'Mulai Diskusi Proyek' : "Let's Work Together"}
              </button>

              <a
                id="cta-whatsapp-btn"
                href={getWhatsAppLink(settings.whatsapp, defaultWaMsg)}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm tracking-wide transition-transform active:scale-98 flex items-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Me</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
