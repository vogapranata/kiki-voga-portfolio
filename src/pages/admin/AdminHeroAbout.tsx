import React, { useState } from 'react';
import { Save, Globe, UserCheck, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ImageUpload } from '../../components/ui/ImageUpload';

export const AdminHeroAbout: React.FC = () => {
  const { hero, updateHero, about, updateAbout, showToast } = useApp();
  const [activeLangTab, setActiveLangTab] = useState<'id' | 'en'>('id');

  // Hero state
  const [taglineId, setTaglineId] = useState(hero.tagline_id);
  const [taglineEn, setTaglineEn] = useState(hero.tagline_en);
  const [headlineId, setHeadlineId] = useState(hero.headline_id);
  const [headlineEn, setHeadlineEn] = useState(hero.headline_en);
  const [subheadlineId, setSubheadlineId] = useState(hero.subheadline_id);
  const [subheadlineEn, setSubheadlineEn] = useState(hero.subheadline_en);
  const [avatarUrl, setAvatarUrl] = useState(hero.avatar_image);

  // About state
  const [aboutHeadlineId, setAboutHeadlineId] = useState(about.headline_id);
  const [aboutHeadlineEn, setAboutHeadlineEn] = useState(about.headline_en);
  const [bioId, setBioId] = useState(about.bio_id);
  const [bioEn, setBioEn] = useState(about.bio_en);
  const [philosophyId, setPhilosophyId] = useState(about.philosophy_id);
  const [philosophyEn, setPhilosophyEn] = useState(about.philosophy_en);
  const [approachId, setApproachId] = useState(about.approach_id);
  const [approachEn, setApproachEn] = useState(about.approach_en);
  const [aboutImageUrl, setAboutImageUrl] = useState(about.image_url);
  const [interestsIdInput, setInterestsIdInput] = useState(about.interests_id.join(', '));
  const [interestsEnInput, setInterestsEnInput] = useState(about.interests_en.join(', '));

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();

    updateHero({
      tagline_id: taglineId,
      tagline_en: taglineEn,
      headline_id: headlineId,
      headline_en: headlineEn,
      subheadline_id: subheadlineId,
      subheadline_en: subheadlineEn,
      avatar_image: avatarUrl,
    });

    updateAbout({
      headline_id: aboutHeadlineId,
      headline_en: aboutHeadlineEn,
      bio_id: bioId,
      bio_en: bioEn,
      philosophy_id: philosophyId,
      philosophy_en: philosophyEn,
      approach_id: approachId,
      approach_en: approachEn,
      image_url: aboutImageUrl,
      interests_id: interestsIdInput.split(',').map((s) => s.trim()).filter(Boolean),
      interests_en: interestsEnInput.split(',').map((s) => s.trim()).filter(Boolean),
    });

    showToast('Konten Hero & Tentang Saya berhasil diperbarui!', 'success');
  };

  return (
    <div id="admin-hero-about-view" className="space-y-8 max-w-5xl pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Hero & Profil Tentang Saya
          </h1>
          <p className="text-xs text-neutral-500">
            Sesuaikan teks pembuka Beranda, biografi editorial, filosofi, dan foto profil Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Perubahan</span>
        </button>
      </div>

      {/* Language Switcher */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-neutral-900 dark:text-white">
            Bahasa Pengeditan Aktif:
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

      <form onSubmit={handleSaveAll} className="space-y-10">
        {/* SECTION 1: HERO SECTION */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            1. Konten Hero (Halaman Utama)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Tagline Kecil (ID)' : 'Small Tagline (EN)'}
              </label>
              <input
                type="text"
                value={activeLangTab === 'id' ? taglineId : taglineEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setTaglineId(e.target.value) : setTaglineEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Headline Utama Hero (ID)' : 'Hero Main Headline (EN)'}
              </label>
              <input
                type="text"
                value={activeLangTab === 'id' ? headlineId : headlineEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setHeadlineId(e.target.value) : setHeadlineEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Subheadline / Paragraf Hero (ID)' : 'Hero Subheadline (EN)'}
            </label>
            <textarea
              rows={3}
              value={activeLangTab === 'id' ? subheadlineId : subheadlineEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setSubheadlineId(e.target.value) : setSubheadlineEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="max-w-md">
            <ImageUpload
              label="Avatar Hero (Foto Bundar)"
              value={avatarUrl}
              onChange={setAvatarUrl}
              aspectRatio="square"
            />
          </div>
        </div>

        {/* SECTION 2: ABOUT PAGE & BIO */}
        <div className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
          <h2 className="font-display font-bold text-lg text-neutral-900 dark:text-white">
            2. Konten Halaman Tentang Saya (/about)
          </h2>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Headline Halaman About (ID)' : 'About Page Headline (EN)'}
            </label>
            <input
              type="text"
              value={activeLangTab === 'id' ? aboutHeadlineId : aboutHeadlineEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setAboutHeadlineId(e.target.value) : setAboutHeadlineEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Biografi Lengkap (ID)' : 'Full Biography (EN)'}
            </label>
            <textarea
              rows={5}
              value={activeLangTab === 'id' ? bioId : bioEn}
              onChange={(e) =>
                activeLangTab === 'id' ? setBioId(e.target.value) : setBioEn(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Filosofi Desain (ID)' : 'Creative Philosophy (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? philosophyId : philosophyEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setPhilosophyId(e.target.value) : setPhilosophyEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
                {activeLangTab === 'id' ? 'Pendekatan Kerja (ID)' : 'Working Approach (EN)'}
              </label>
              <textarea
                rows={3}
                value={activeLangTab === 'id' ? approachId : approachEn}
                onChange={(e) =>
                  activeLangTab === 'id' ? setApproachId(e.target.value) : setApproachEn(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
              {activeLangTab === 'id' ? 'Ketertarikan Pribadi (ID, pisahkan koma)' : 'Personal Interests (EN)'}
            </label>
            <input
              type="text"
              value={activeLangTab === 'id' ? interestsIdInput : interestsEnInput}
              onChange={(e) =>
                activeLangTab === 'id'
                  ? setInterestsIdInput(e.target.value)
                  : setInterestsEnInput(e.target.value)
              }
              className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="max-w-md">
            <ImageUpload
              label="Foto Profil Editorial (Portrait / Halaman About)"
              value={aboutImageUrl}
              onChange={setAboutImageUrl}
              aspectRatio="square"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Semua Perubahan</span>
          </button>
        </div>
      </form>
    </div>
  );
};
