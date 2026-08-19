import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Tags } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Category } from '../../types';

export const AdminCategories: React.FC = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useApp();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nameId, setNameId] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [slug, setSlug] = useState('');

  const handleStartEdit = (cat: Category) => {
    setEditingId(cat.id);
    setNameId(cat.name_id);
    setNameEn(cat.name_en);
    setSlug(cat.slug);
    setIsAdding(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameId.trim() || !nameEn.trim()) return;

    const cleanSlug = (slug || nameEn || nameId).toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingId) {
      updateCategory(editingId, {
        name_id: nameId,
        name_en: nameEn,
        slug: cleanSlug,
      });
      setEditingId(null);
    } else {
      addCategory({
        name_id: nameId,
        name_en: nameEn,
        slug: cleanSlug,
        sort_order: categories.length + 1,
      });
      setIsAdding(false);
    }

    setNameId('');
    setNameEn('');
    setSlug('');
  };

  return (
    <div id="admin-categories-view" className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Kategori Proyek
          </h1>
          <p className="text-xs text-neutral-500">
            Digunakan untuk tab filter di halaman arsip karya dan tag pada kartu proyek.
          </p>
        </div>

        {!isAdding && !editingId && (
          <button
            onClick={() => {
              setIsAdding(true);
              setNameId('');
              setNameEn('');
              setSlug('');
            }}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Kategori</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {(isAdding || editingId) && (
        <form
          onSubmit={handleSave}
          className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
        >
          <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
            {editingId ? 'Edit Kategori' : 'Tambah Kategori Baru'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Nama (Indonesia) *
              </label>
              <input
                type="text"
                required
                value={nameId}
                onChange={(e) => setNameId(e.target.value)}
                placeholder="e.g. Desain Grafis"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Nama (English) *
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Graphic Design"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Slug URL
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="graphic-design"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-mono focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setEditingId(null);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>
          </div>
        </form>
      )}

      {/* Categories List */}
      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-xs">
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-4 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center">
                  <Tags className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900 dark:text-white">
                    {cat.name_id} / {cat.name_en}
                  </p>
                  <p className="text-[11px] text-neutral-500 font-mono">slug: {cat.slug}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleStartEdit(cat)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
