import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, ArrowUpRight, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { language, setLanguage, theme, toggleTheme, settings } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label_id: 'Beranda', label_en: 'Home' },
    { path: '/work', label_id: 'Karya', label_en: 'Work' },
    { path: '/about', label_id: 'Tentang', label_en: 'About' },
    { path: '/resume', label_id: 'Resume', label_en: 'Resume' },
    { path: '/contact', label_id: 'Kontak', label_en: 'Contact' },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-[#F7F6F2]/90 dark:bg-[#0E0F12]/90 backdrop-blur-md border-b border-neutral-200/70 dark:border-neutral-800/70 shadow-xs'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => handleNavClick('/')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            {settings.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings.site_name || settings.website_name || settings.my_name}
                className="h-8 md:h-9 w-auto max-w-[160px] object-contain"
              />
            ) : (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 group-hover:scale-125 transition-transform duration-300" />
                <span className="font-display font-extrabold text-lg md:text-xl tracking-tight text-neutral-900 dark:text-white">
                  KIKI VOGA
                </span>
              </>
            )}
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-neutral-200/50 dark:bg-neutral-800/50 p-1 rounded-full backdrop-blur-sm border border-neutral-200/60 dark:border-neutral-700/50">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? (currentPath || '/') === '/'
                  : (currentPath || '').startsWith(link.path);

              return (
                <button
                  key={link.path}
                  id={`nav-link-${link.path.replace('/', '') || 'home'}`}
                  onClick={() => handleNavClick(link.path)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-neutral-900 dark:text-white bg-white dark:bg-neutral-900 shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  {language === 'id' ? link.label_id : link.label_en}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-neutral-200/60 dark:bg-neutral-800/60 p-0.5 rounded-full border border-neutral-300/60 dark:border-neutral-700/60 text-xs font-bold">
              <button
                id="lang-btn-id"
                onClick={() => setLanguage('id')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  language === 'id'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                id="lang-btn-en"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  language === 'en'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark / Light Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-neutral-200/60 dark:bg-neutral-800/60 border border-neutral-300/60 dark:border-neutral-700/60 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-700" />
              )}
            </button>

            {/* Primary CTA */}
            <button
              id="nav-cta-btn"
              onClick={() => handleNavClick('/contact')}
              className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-bold tracking-wide transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm"
            >
              <span>{language === 'id' ? 'Mari Kolaborasi' : "Let's Work Together"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-theme-toggle"
              onClick={toggleTheme}
              className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-neutral-200/80 dark:bg-neutral-800 text-neutral-900 dark:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 pt-24 px-6 bg-[#F7F6F2] dark:bg-[#0E0F12] flex flex-col justify-between pb-12 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  onClick={() => handleNavClick(link.path)}
                  className={`text-left text-2xl font-display font-extrabold tracking-tight ${
                    currentPath === link.path
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-neutral-900 dark:text-white'
                  }`}
                >
                  {language === 'id' ? link.label_id : link.label_en}
                </motion.button>
              ))}
            </div>

            <div className="space-y-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {language === 'id' ? 'Bahasa' : 'Language'}
                </span>
                <div className="flex items-center gap-1 bg-neutral-200 dark:bg-neutral-800 p-1 rounded-full">
                  <button
                    onClick={() => setLanguage('id')}
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      language === 'id' ? 'bg-blue-600 text-white' : 'text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      language === 'en' ? 'bg-blue-600 text-white' : 'text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <button
                onClick={() => handleNavClick('/contact')}
                className="w-full py-3.5 rounded-full bg-blue-600 text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2"
              >
                <span>{language === 'id' ? 'Mari Kolaborasi' : "Let's Work Together"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
