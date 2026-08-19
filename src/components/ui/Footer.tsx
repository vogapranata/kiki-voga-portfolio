import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, Github, Linkedin, Instagram, Dribbble } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, settings } = useApp();

  const getWhatsAppLink = (phone: string, text: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  const defaultWaMsg =
    language === 'id'
      ? 'Halo Mas Kiki, saya tertarik untuk mendiskusikan proyek baru.'
      : 'Hello Kiki, I would like to discuss a new project with you.';

  return (
    <footer
      id="main-footer"
      className="border-t border-neutral-200 dark:border-neutral-800 bg-[#F7F6F2] dark:bg-[#0A0B0D] pt-16 pb-12 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-200/80 dark:border-neutral-800/80">
          {/* Col 1: Identity */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white tracking-tight">
              {settings.my_name.toUpperCase()}
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm max-w-sm leading-relaxed">
              {language === 'id' ? settings.job_title_id : settings.job_title_en}
            </p>
            <p className="text-xs text-neutral-500 font-accent">
              {settings.location}
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              {language === 'id' ? 'Navigasi' : 'Navigation'}
            </p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <button
                  onClick={() => { onNavigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {language === 'id' ? 'Beranda' : 'Home'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onNavigate('/work'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {language === 'id' ? 'Karya & Studi Kasus' : 'Work & Case Studies'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onNavigate('/about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {language === 'id' ? 'Tentang Saya' : 'About Me'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onNavigate('/resume'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {language === 'id' ? 'Resume & Keahlian' : 'Resume & Skills'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => { onNavigate('/contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {language === 'id' ? 'Hubungi Saya' : 'Contact Me'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect & Socials */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              {language === 'id' ? 'Terhubung Langsung' : 'Connect Direct'}
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${settings.email}`}
                className="group flex items-center justify-between p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-900 dark:text-white hover:border-blue-500 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>{settings.email}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={getWhatsAppLink(settings.whatsapp, defaultWaMsg)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs font-semibold text-emerald-900 dark:text-emerald-300 hover:border-emerald-500 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp ({settings.whatsapp})</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-blue-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.linkedin && (
                <a
                  href={settings.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-blue-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {settings.github && (
                <a
                  href={settings.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-blue-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {settings.dribbble && (
                <a
                  href={settings.dribbble}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-blue-600 transition-colors"
                  aria-label="Dribbble"
                >
                  <Dribbble className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-500">
          <p>
            © {new Date().getFullYear()} {settings.my_name}.{' '}
            {language === 'id' ? settings.footer_text_id : settings.footer_text_en}
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => { onNavigate('/admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors text-[11px]"
            >
              CMS Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
