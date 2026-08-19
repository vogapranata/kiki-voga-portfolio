import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Palette, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ServiceOffering } from '../../types';
import { IconRenderer } from '../../components/ui/IconRenderer';

export const AdminServices: React.FC = () => {
  const { services, addService, updateService, deleteService } = useApp();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [titleId, setTitleId] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descId, setDescId] = useState('');
  const [descEn, setDescEn] = useState('');
  const [icon, setIcon] = useState('Layers');
  const [itemsIdInput, setItemsIdInput] = useState('');
  const [itemsEnInput, setItemsEnInput] = useState('');

  const handleStartEdit = (srv: ServiceOffering) => {
    setEditingId(srv.id);
    setTitleId(srv.title_id);
    setTitleEn(srv.title_en);
    setDescId(srv.description_id);
    setDescEn(srv.description_en);
    setIcon(srv.icon);
    setItemsIdInput(srv.items_id.join(', '));
    setItemsEnInput(srv.items_en.join(', '));
    setIsAdding(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleId.trim() || !titleEn.trim()) return;

    const payload = {
      title_id: titleId,
      title_en: titleEn,
      description_id: descId,
      description_en: descEn,
      icon,
      items_id: itemsIdInput.split(',').map((s) => s.trim()).filter(Boolean),
      items_en: itemsEnInput.split(',').map((s) => s.trim()).filter(Boolean),
      sort_order: services.length + 1,
    };

    if (editingId) {
      updateService(editingId, payload);
      setEditingId(null);
    } else {
      addService(payload);
      setIsAdding(false);
    }

    setTitleId('');
    setTitleEn('');
    setDescId('');
    setDescEn('');
    setItemsIdInput('');
    setItemsEnInput('');
  };

  return (
    <div id="admin-services-view" className="space-y-8 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
            Layanan & Penawaran Jasa
          </h1>
          <p className="text-xs text-neutral-500">
            Daftar paket layanan yang ditampilkan pada bagian Expertise di Beranda.
          </p>
        </div>

        {!isAdding && !editingId && (
          <button
            onClick={() => {
              setIsAdding(true);
              setTitleId('');
              setTitleEn('');
              setDescId('');
              setDescEn('');
              setIcon('Layers');
              setItemsIdInput('');
              setItemsEnInput('');
            }}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Layanan</span>
          </button>
        )}
      </div>

      {/* Form */}
      {(isAdding || editingId) && (
        <form
          onSubmit={handleSave}
          className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm"
        >
          <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
            {editingId ? 'Edit Layanan' : 'Tambah Layanan Baru'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Judul Layanan (ID) *
              </label>
              <input
                type="text"
                required
                value={titleId}
                onChange={(e) => setTitleId(e.target.value)}
                placeholder="Identitas Brand & Desain"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Service Title (EN) *
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Brand Identity & Design"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Nama Icon Lucide
              </label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="Layers, Compass, Megaphone, Code..."
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-mono focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Deskripsi (ID)
              </label>
              <textarea
                rows={2}
                value={descId}
                onChange={(e) => setDescId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Description (EN)
              </label>
              <textarea
                rows={2}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Daftar Item / Cakupan (ID, pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={itemsIdInput}
                onChange={(e) => setItemsIdInput(e.target.value)}
                placeholder="Logo System, Visual Identity, Brand Guidelines"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-accent uppercase font-bold text-neutral-600 dark:text-neutral-300">
                Scope Items (EN, separated by comma)
              </label>
              <input
                type="text"
                value={itemsEnInput}
                onChange={(e) => setItemsEnInput(e.target.value)}
                placeholder="Logo System, Visual Identity, Brand Guidelines"
                className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs focus:outline-none"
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
              className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-400"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan Layanan</span>
            </button>
          </div>
        </form>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3 relative shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center">
                <IconRenderer name={srv.icon} className="w-5 h-5" />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleStartEdit(srv)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-blue-50 dark:hover:bg-blue-950/50 hover:text-blue-600"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteService(srv.id)}
                  className="p-1.5 rounded-lg text-neutral-500 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
              {srv.title_id} / {srv.title_en}
            </h3>

            <p className="text-xs text-neutral-500 line-clamp-2">{srv.description_id}</p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {srv.items_id.map((it, iIdx) => (
                <span
                  key={iIdx}
                  className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
