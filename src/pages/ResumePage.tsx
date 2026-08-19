import React from 'react';
import { motion } from 'motion/react';
import { Download, FileText, Briefcase, GraduationCap, Award, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ResumePageProps {
  onNavigate: (path: string) => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
  const { language, settings, experiences, education, skillCapabilities, skillTools } = useApp();

  return (
    <div id="resume-page" className="min-h-screen pt-32 pb-24 max-w-5xl mx-auto px-6 md:px-12 space-y-16">
      {/* Header and Download Button */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2">
          <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
            {language === 'id' ? 'Kurikulum Vitae' : 'Curriculum Vitae'}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-neutral-900 dark:text-white tracking-tight">
            {language === 'id' ? 'Resume & Keahlian' : 'Resume & Capabilities'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
            {settings.my_name} · {language === 'id' ? settings.job_title_id : settings.job_title_en}
          </p>
        </div>

        {settings.cv_url && (
          <a
            href={settings.cv_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md active:scale-98 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{language === 'id' ? 'Unduh PDF CV' : 'Download CV (PDF)'}</span>
          </a>
        )}
      </div>

      {/* SECTION 1: PROFESSIONAL EXPERIENCE */}
      <section className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Pengalaman Kerja' : 'Professional Experience'}
            </h2>
            <p className="text-xs text-neutral-500">
              {language === 'id' ? 'Riwayat karir & kontribusi' : 'Career trajectory & responsibilities'}
            </p>
          </div>
        </div>

        <div className="space-y-6 border-l-2 border-neutral-200 dark:border-neutral-800 ml-5 pl-6 sm:pl-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative space-y-2 group">
              <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-[#F7F6F2] dark:ring-[#0E0F12]" />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
                  {language === 'id' ? exp.position_id : exp.position_en}
                </h3>
                <span className="text-xs font-accent text-neutral-500">
                  {exp.period}
                </span>
              </div>

              <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {exp.company} <span className="text-neutral-400 font-normal">· {exp.location}</span>
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pt-1">
                {language === 'id' ? exp.description_id : exp.description_en}
              </p>

              {((language === 'id' ? exp.highlights_id : exp.highlights_en) || []).length > 0 && (
                <ul className="space-y-1 pt-2">
                  {(language === 'id' ? exp.highlights_id : exp.highlights_en)!.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: EDUCATION */}
      <section className="space-y-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Pendidikan' : 'Education'}
            </h2>
            <p className="text-xs text-neutral-500">
              {language === 'id' ? 'Latar belakang akademis' : 'Academic background'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-2 shadow-xs"
            >
              <span className="text-xs font-accent text-neutral-500">{edu.period}</span>
              <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
                {language === 'id' ? edu.degree_id : edu.degree_en}
              </h3>
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                {language === 'id' ? edu.field_id : edu.field_en}
              </p>
              <p className="text-xs text-neutral-500">{edu.institution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SKILLS STRUCTURE (Separated: Capabilities vs Tools) */}
      <section className="space-y-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        {/* Capabilities */}
        <div className="space-y-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Keahlian Profesional (Capabilities)' : 'Professional Capabilities'}
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              {language === 'id'
                ? 'Disiplin dan kompetensi strategis'
                : 'Core design, marketing, and web strategy disciplines'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCapabilities.map((sk) => (
              <div
                key={sk.id}
                className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-neutral-900 dark:text-white">
                    {language === 'id' ? sk.name_id : sk.name_en}
                  </span>
                  <span className="text-[10px] font-accent uppercase text-neutral-400">
                    {sk.category}
                  </span>
                </div>
                {sk.proficiency && (
                  <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${sk.proficiency}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="space-y-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-neutral-900 dark:text-white">
              {language === 'id' ? 'Perangkat Lunak & Tools' : 'Software & Technical Tools'}
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              {language === 'id'
                ? 'Aplikasi & ekosistem teknis yang digunakan'
                : 'Production software and technical development stack'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {skillTools.map((tl) => (
              <span
                key={tl.id}
                className="px-4 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-bold text-neutral-800 dark:text-neutral-200 shadow-xs"
              >
                {tl.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: LANGUAGES */}
      <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-blue-600" />
          <h2 className="font-display font-bold text-xl text-neutral-900 dark:text-white">
            {language === 'id' ? 'Bahasa' : 'Languages'}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex justify-between">
            <span className="font-bold text-neutral-900 dark:text-white">Bahasa Indonesia</span>
            <span className="text-neutral-500">{language === 'id' ? 'Penutur Asli (Native)' : 'Native'}</span>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex justify-between">
            <span className="font-bold text-neutral-900 dark:text-white">English</span>
            <span className="text-neutral-500">{language === 'id' ? 'Profesional Kerja' : 'Professional Working'}</span>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <div className="p-8 rounded-3xl bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-display font-bold text-xl text-white">
            {language === 'id' ? 'Tertarik berdiskusi lebih lanjut?' : 'Interested in working together?'}
          </h3>
          <p className="text-xs text-neutral-400">
            {language === 'id' ? 'Silakan hubungi saya untuk jadwal konsultasi.' : 'Reach out to schedule a discovery call.'}
          </p>
        </div>

        <button
          onClick={() => onNavigate('/contact')}
          className="px-6 py-3 rounded-full bg-white text-neutral-950 text-xs font-bold flex items-center gap-2 hover:bg-neutral-200 transition-colors shrink-0"
        >
          <span>{language === 'id' ? 'Kirim Pesan' : 'Contact Me'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
