import React, { useState } from 'react';
import { Save, Search, Globe, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ImageUpload } from '../../components/ui/ImageUpload';

export const AdminSEO: React.FC = () => {
  const { seo, updateSEO, showToast } = useApp();
  const [activeLangTab, setActiveLangTab] = useState<'id' | 'en'>('id');

  const [siteTitleId, setSiteTitleId] = useState(seo.site_title_id);
  const [siteTitleEn, setSiteTitleEn] = useState(seo.site_title_en);
  const [metaDescId, setMetaDescId] = useState(seo.meta_description_id);
  const [metaDescEn, setMetaDescEn] = useState(seo.meta_description_en);
  const [ogImageUrl, setOgImageUrl] = useState(seo.og_image_url);
  const [keywordsIdInput, setKeywordsIdInput] = useState(seo.keywords_id.join(', '));
  const [keywordsEnInput, setKeywordsEnInput] = useState(seo.keywords_en.join(', '));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    updateSEO({
      site_title_id: siteTitleId,
      site_title_en: siteTitleEn,
      meta_description_id: metaDescId,
      meta_description_en: metaDescEn,
      og_image_url: ogImageUrl,
      keywords_id: keywordsIdInput.split(',').map((s) => s.trim()).filter(Boolean),
      keywords_en: keywordsEnInput.split(',').map((s) => s.trim()).filter(Boolean),
    });

    showToast('Pengaturan SEO berhasil diperbarui!', 'success');
  };

  return (
    <div id="admin-seo-view" className="space-y-8 max-w-4xl pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Pengaturan SEO & Open Graph
          </h1>
          <p className="text-xs text-neutral-500">
            Optimasi mesin pencari Google, meta tag sosial media (Twitter & Facebook Open Graph).
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Pengaturan SEO</span>
        </button>
      </div>

      {/* Language Switcher */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-neutral-900 dark:text-white">
            Bahasa Pengeditan SEO:
          </span>
        </div>

        <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveLangTab('id')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLangTab === 'id'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            🇮🇩 Bahasa Indonesia
          </button>
          <button
            type="button"
            onClick={() => setActiveLangTab('en')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeLangTab === 'en'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            🇬🇧 English
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Judul Utama Situs / Meta Title (ID)' : 'Site Meta Title (EN)'}
            </label>
            <input
              type="text"
              value={activeLangTab === 'id' ? siteTitleId : siteTitleEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setSiteTitleId(e.target.value) : setSiteTitleEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Deskripsi Meta SEO (ID)' : 'Meta Description (EN)'}
            </label>
            <textarea
              rows={3}
              value={activeLangTab === 'id' ? metaDescId : metaDescEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setMetaDescId(e.target.value) : setMetaDescEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Kata Kunci SEO (ID, pisahkan koma)' : 'SEO Keywords (EN)'}
            </label>
            <input
              type="text"
              value={activeLangTab === 'id' ? keywordsIdInput : keywordsEnInput}
              onChange={(e) =>
                activeLangTab === 'id'
                  ? setKeywordsIdInput(e.target.value)
                  : setKeywordsEnInput(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
            />
          </div>

          <div className="max-w-md">
            <ImageUpload
              label="Open Graph Preview Banner (1200x630px)"
              value={ogImageUrl}
              onChange={setOgImageUrl}
              aspectRatio="video"
            />
          </div>
        </div>

        {/* Google SERP Preview simulator */}
        <div className="p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
          <p className="text-xs font-accent uppercase font-bold text-neutral-500">
            Pratinjau Hasil Pencarian Google (SERP Preview)
          </p>
          <div className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-1">
            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              https://kikivoga.com
            </p>
            <p className="text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer">
              {activeLangTab === 'id' ? siteTitleId : siteTitleEn}
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
              {activeLangTab === 'id' ? metaDescId : metaDescEn}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
