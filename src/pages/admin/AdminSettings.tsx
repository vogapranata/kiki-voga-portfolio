import React, { useState } from 'react';
import { Save, Settings, Globe, Shield, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ImageUpload } from '../../components/ui/ImageUpload';

export const AdminSettings: React.FC = () => {
  const { settings, updateSettings, isOnlineSupabase, showToast, refreshData } = useApp();

  const [siteName, setSiteName] = useState(settings.site_name || settings.website_name || 'Kiki Voga Pranata');
  const [myName, setMyName] = useState(settings.my_name);
  const [jobTitleId, setJobTitleId] = useState(settings.job_title_id);
  const [jobTitleEn, setJobTitleEn] = useState(settings.job_title_en);
  const [email, setEmail] = useState(settings.email);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [location, setLocation] = useState(settings.location);
  const [accentColor, setAccentColor] = useState(settings.accent_color);
  const [instagram, setInstagram] = useState(settings.social_instagram || '');
  const [linkedin, setLinkedin] = useState(settings.social_linkedin || '');
  const [behance, setBehance] = useState(settings.social_behance || '');
  const [dribbble, setDribbble] = useState(settings.social_dribbble || '');
  const [github, setGithub] = useState(settings.social_github || '');
  const [logoUrl, setLogoUrl] = useState(settings.logo_url || '');
  const [faviconUrl, setFaviconUrl] = useState(settings.favicon_url || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    updateSettings({
      site_name: siteName,
      my_name: myName,
      job_title_id: jobTitleId,
      job_title_en: jobTitleEn,
      email,
      whatsapp,
      location,
      accent_color: accentColor,
      social_instagram: instagram,
      social_linkedin: linkedin,
      social_behance: behance,
      social_dribbble: dribbble,
      social_github: github,
      logo_url: logoUrl,
      favicon_url: faviconUrl,
    });

    showToast('Pengaturan website berhasil disimpan!', 'success');
  };

  const handleRefreshCloud = async () => {
    await refreshData();
    showToast('Data terbaru berhasil dimuat ulang dari Supabase.', 'success');
  };

  return (
    <div id="admin-settings-view" className="space-y-8 max-w-4xl pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Pengaturan Website & Identitas
          </h1>
          <p className="text-xs text-neutral-500">
            Nama pemilik, informasi kontak resmi, profil media sosial, dan status database.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Pengaturan</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* SECTION 1: IDENTITY */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            1. Profil & Identitas Personal
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={myName}
                onChange={(e) => setMyName(e.target.value)}
                placeholder="Kiki Voga Pranata"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Nama Brand / Website
              </label>
              <input
                type="text"
                required
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Kiki Voga Pranata"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Judul Profesi (Indonesia)
              </label>
              <input
                type="text"
                required
                value={jobTitleId}
                onChange={(e) => setJobTitleId(e.target.value)}
                placeholder="Digital Creative & Web Designer"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Professional Title (English)
              </label>
              <input
                type="text"
                required
                value={jobTitleEn}
                onChange={(e) => setJobTitleEn(e.target.value)}
                placeholder="Digital Creative & Web Designer"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              Lokasi Domisili
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Yogyakarta, Indonesia"
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* SECTION 2: DIRECT CONTACT */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            2. Kontak Langsung
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Alamat Email Kontak
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kvogap@gmail.com"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Nomor WhatsApp (dengan kode negara)
              </label>
              <input
                type="text"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+62 851-5690-3490"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: SOCIAL MEDIA */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            3. Akun Media Sosial & Profil Kreatif
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Instagram URL
              </label>
              <input
                type="url"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="https://instagram.com/kikivoga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="https://linkedin.com/in/kikivoga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Behance URL
              </label>
              <input
                type="url"
                value={behance}
                onChange={(e) => setBehance(e.target.value)}
                placeholder="https://behance.net/kikivoga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                GitHub URL
              </label>
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/kikivoga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                Dribbble URL
              </label>
              <input
                type="url"
                value={dribbble}
                onChange={(e) => setDribbble(e.target.value)}
                placeholder="https://dribbble.com/kikivoga"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: BRAND ASSETS */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <div>
            <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
              4. Logo, Favicon & Warna Aksen
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Logo akan dipakai di navbar jika diisi. Favicon akan dipakai sebagai ikon tab browser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUpload
              label="Logo Navbar"
              helperText="PNG/JPG/WebP. Gunakan logo horizontal atau monogram dengan background transparan."
              value={logoUrl}
              onChange={setLogoUrl}
              aspectRatio="auto"
            />

            <ImageUpload
              label="Favicon / Ikon Tab Browser"
              helperText="Gunakan ikon persegi sederhana agar tetap terbaca pada ukuran kecil."
              value={faviconUrl}
              onChange={setFaviconUrl}
              aspectRatio="square"
            />
          </div>

          <div className="space-y-2 max-w-sm">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              Warna Aksen Utama
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={accentColor || '#2563EB'}
                onChange={(e) => setAccentColor(e.target.value)}
                className="h-11 w-14 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                placeholder="#2563EB"
                className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-mono focus:outline-none focus:border-blue-500"
              />
            </div>
            <p className="text-[11px] text-neutral-500">
              Saat ini komponen inti tetap memakai sistem biru bawaan; nilai ini disimpan untuk pengembangan tema berikutnya.
            </p>
          </div>
        </div>

        {/* Storage status & reset */}
        <div className="p-8 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
              Status Database Penyimpanan
            </h3>
            <p className="text-xs text-neutral-500">
              {isOnlineSupabase
                ? 'Terhubung dengan Supabase PostgreSQL & Storage Cloud.'
                : 'Supabase belum dikonfigurasi. Tambahkan environment variable sebelum deployment.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefreshCloud}
            className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-100 flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Muat Ulang dari Cloud</span>
          </button>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Pengaturan</span>
          </button>
        </div>
      </form>
    </div>
  );
};
