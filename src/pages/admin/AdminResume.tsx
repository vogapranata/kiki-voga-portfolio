import React, { useRef, useState } from 'react';
import { Save, FileText, Upload, ExternalLink, Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { uploadDocumentFile } from '../../lib/supabase';

export const AdminResume: React.FC = () => {
  const { settings, updateSettings, showToast } = useApp();
  const [cvUrl, setCvUrl] = useState(settings.cv_url || '');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({ cv_url: cvUrl });
    showToast('CV berhasil diperbarui!', 'success');
  };

  const handlePdfUpload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const uploaded = await uploadDocumentFile(file);
      setCvUrl(uploaded.url);
      updateSettings({ cv_url: uploaded.url });
      showToast('PDF CV berhasil diunggah ke Supabase Storage.', 'success');
    } catch (error: any) {
      showToast(error?.message || 'Gagal mengunggah PDF CV.', 'error');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div id="admin-resume-view" className="space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display font-extrabold text-2xl md:text-3xl text-neutral-900 dark:text-white">
          Pengaturan Resume & Dokumen CV
        </h1>
        <p className="text-xs text-neutral-500">
          Upload PDF CV langsung ke cloud atau gunakan URL PDF eksternal.
        </p>
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-xs">
        <div className="space-y-2">
          <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
            Upload CV PDF
          </label>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="w-full min-h-28 rounded-2xl border-2 border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/60 flex flex-col items-center justify-center gap-2 text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:border-blue-500 disabled:opacity-60"
          >
            {uploading ? <Loader2 className="w-5 h-5 animate-spin text-blue-600" /> : <Upload className="w-5 h-5 text-blue-600" />}
            <span>{uploading ? 'Mengunggah PDF…' : 'Pilih File PDF (maks. 10 MB)'}</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => void handlePdfUpload(e.target.files?.[0])}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-accent uppercase font-bold text-neutral-700 dark:text-neutral-300">
            Atau URL File PDF CV
          </label>
          <input
            type="url"
            value={cvUrl}
            onChange={(e) => setCvUrl(e.target.value)}
            placeholder="https://.../cv.pdf"
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {cvUrl && (
          <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-neutral-900 dark:text-white">Curriculum Vitae (PDF)</p>
                <p className="text-[10px] text-neutral-500 truncate">{cvUrl}</p>
              </div>
            </div>
            <a href={cvUrl} target="_blank" rel="noreferrer" className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-xs font-bold flex items-center gap-1 text-neutral-800 dark:text-neutral-200 shrink-0">
              <span>Buka</span><ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button type="submit" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-md">
            <Save className="w-4 h-4" />
            <span>Simpan URL CV</span>
          </button>
        </div>
      </form>
    </div>
  );
};
