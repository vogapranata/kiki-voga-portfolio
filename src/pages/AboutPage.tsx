import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Sparkles, Heart, Compass, Lightbulb } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { language, settings, about, skillCapabilities } = useApp();

  return (
    <div id="about-page" className="min-h-screen pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-12 space-y-20">
      {/* Header */}
      <div className="space-y-4">
        <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
          {language === 'id' ? 'Tentang Saya' : 'About Me'}
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.1]">
          {language === 'id' ? about.headline_id : about.headline_en}
        </h1>
      </div>

      {/* Grid: Image + Biography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl overflow-hidden aspect-[4/5] border border-neutral-200 dark:border-neutral-800 shadow-xl bg-neutral-100 dark:bg-neutral-900">
            <img
              src={about.image_url}
              alt={settings.my_name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quick info card */}
          <div className="p-6 rounded-2xl bg-neutral-100/60 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-3 text-xs">
            <div className="flex justify-between">
              <span className="text-neutral-500 font-accent uppercase">
                {language === 'id' ? 'Lokasi' : 'Location'}
              </span>
              <span className="font-bold text-neutral-900 dark:text-white">{settings.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 font-accent uppercase">
                {language === 'id' ? 'Status' : 'Availability'}
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {language === 'id' ? 'Menerima Proyek' : 'Available for Work'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500 font-accent uppercase">
                {language === 'id' ? 'Spesialisasi' : 'Specialization'}
              </span>
              <span className="font-bold text-neutral-900 dark:text-white">Design & Web</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8 text-neutral-700 dark:text-neutral-300">
          <div className="space-y-4">
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Biografi & Perjalanan' : 'Biography & Background'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {language === 'id' ? about.bio_id : about.bio_en}
            </p>
          </div>

          {/* Creative Philosophy */}
          <div className="p-8 rounded-3xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 space-y-3">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 text-xs font-accent uppercase tracking-wider font-bold">
              <Lightbulb className="w-4 h-4" />
              <span>{language === 'id' ? 'Filosofi Desain' : 'Creative Philosophy'}</span>
            </div>
            <p className="font-display font-bold text-lg sm:text-xl text-blue-950 dark:text-blue-200">
              "{language === 'id' ? about.philosophy_id : about.philosophy_en}"
            </p>
          </div>

          {/* Working Approach */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-white text-xs font-accent uppercase tracking-wider font-bold">
              <Compass className="w-4 h-4 text-blue-600" />
              <span>{language === 'id' ? 'Pendekatan Kerja' : 'Working Approach'}</span>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {language === 'id' ? about.approach_id : about.approach_en}
            </p>
          </div>

          {/* Personal Interests */}
          <div className="space-y-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-2 text-neutral-900 dark:text-white text-xs font-accent uppercase tracking-wider font-bold">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>{language === 'id' ? 'Ketertarikan & Inspirasi' : 'Interests & Inspiration'}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(language === 'id' ? about.interests_id : about.interests_en).map((item, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-xs font-medium text-neutral-800 dark:text-neutral-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-6 flex items-center gap-4">
            <button
              onClick={() => onNavigate('/work')}
              className="px-6 py-3 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm"
            >
              <span>{language === 'id' ? 'Lihat Portofolio Karya' : 'View Portfolio Projects'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/resume')}
              className="px-6 py-3 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs font-bold hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors"
            >
              <span>{language === 'id' ? 'Lihat Resume' : 'View Resume'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
