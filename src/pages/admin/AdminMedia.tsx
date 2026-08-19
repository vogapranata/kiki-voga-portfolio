import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Copy,
  Trash2,
  Check,
  Search,
  ExternalLink,
  Plus,
  Maximize2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ImageUpload } from '../../components/ui/ImageUpload';
import { MediaAsset } from '../../types';

export const AdminMedia: React.FC = () => {
  const { media, deleteMediaAsset, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);

  const filteredMedia = media.filter((m) => {
    if (search.trim()) {
      return (
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.url.toLowerCase().includes(search.toLowerCase())
      );
    }
    return true;
  });

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showToast('Tautan URL media disalin ke clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleMultipleUpload = () => {
    // ImageUpload automatically registers successfully uploaded files in Media Library.
  };


  return (
    <div id="admin-media-view" className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
          Media & Asset Library
        </h1>
        <p className="text-xs text-neutral-500">
          Kelola seluruh gambar, thumbnail, dan aset visual dengan optimasi kompresi WebP otomatis.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-xs">
        <h3 className="font-display font-bold text-base text-neutral-900 dark:text-white">
          Unggah Gambar Baru
        </h3>
        <ImageUpload
          multiple
          label="Tarik & Lepas Gambar ke sini (Mendukung Multi-Upload)"
          onMultipleUpload={handleMultipleUpload}
          aspectRatio="auto"
          onChange={() => {}}
        />
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama aset media..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none"
          />
        </div>

        <span className="text-xs text-neutral-500 font-accent">
          Total {filteredMedia.length} Aset
        </span>
      </div>

      {/* Media Grid */}
      {filteredMedia.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500">
          Belum ada aset media yang diunggah.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia.map((asset) => (
            <div
              key={asset.id}
              className="group relative rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs flex flex-col justify-between"
            >
              <div
                onClick={() => setPreviewAsset(asset)}
                className="relative aspect-square bg-neutral-100 dark:bg-neutral-800 cursor-pointer overflow-hidden"
              >
                <img
                  src={asset.url}
                  alt={asset.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>

              <div className="p-2.5 space-y-1.5 bg-white dark:bg-neutral-900">
                <p className="text-[11px] font-bold text-neutral-900 dark:text-white truncate">
                  {asset.name}
                </p>

                <div className="flex items-center justify-between pt-1 border-t border-neutral-100 dark:border-neutral-800 text-neutral-500">
                  <button
                    onClick={() => handleCopyUrl(asset.url, asset.id)}
                    className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                    title="Salin URL"
                  >
                    {copiedId === asset.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    onClick={() => deleteMediaAsset(asset.id)}
                    className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/50 text-red-500"
                    title="Hapus Aset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Preview */}
      {previewAsset && (
        <div
          onClick={() => setPreviewAsset(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-2xl"
          >
            <div className="rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 max-h-[60vh] flex items-center justify-center">
              <img
                src={previewAsset.url}
                alt={previewAsset.name}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-neutral-900 dark:text-white">
                  {previewAsset.name}
                </p>
                <p className="text-[11px] text-neutral-500 truncate max-w-md font-mono">
                  {previewAsset.url}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyUrl(previewAsset.url, previewAsset.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin URL</span>
                </button>
                <button
                  onClick={() => setPreviewAsset(null)}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-xs font-bold text-neutral-700 dark:text-neutral-300"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
