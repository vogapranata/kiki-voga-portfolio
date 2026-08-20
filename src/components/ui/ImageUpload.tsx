import React, { useState, useRef } from 'react';
import { Upload, X, Check, Image as ImageIcon, Loader2, RefreshCw } from 'lucide-react';
import { uploadMediaFile } from '../../lib/supabase';
import { useApp } from '../../context/AppContext';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  helperText?: string;
  multiple?: boolean;
  onMultipleUpload?: (urls: { url: string; dimensions: string; size: number; name: string }[]) => void;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'auto';
  className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  label = 'Upload Image',
  helperText = 'WebP, JPG, or PNG (Auto-compressed to WebP max 2200px)',
  multiple = false,
  onMultipleUpload,
  aspectRatio = 'video',
  className = '',
}) => {
  const { addMediaAsset, showToast } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const processFiles = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    setErrorMessage(null);
    setUploadProgress(10);

    const fileArray = Array.from(files).slice(0, 12);
    if (files.length > 12) {
      showToast('Maksimal 12 gambar per sekali upload. File selebihnya dilewati.', 'info');
    }
    const uploadedResults: { url: string; dimensions: string; size: number; name: string }[] = [];

    try {
      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        if (!file.type.startsWith('image/')) {
          showToast(`File "${file.name}" bukan format gambar`, 'error');
          continue;
        }

        if (file.size > 25 * 1024 * 1024) {
          showToast(`File "${file.name}" terlalu besar. Maksimal 25 MB sebelum optimasi.`, 'error');
          continue;
        }

        try {
          const result = await uploadMediaFile(file);
          uploadedResults.push(result);

          // Also register into Media Library
          addMediaAsset({
            name: result.name,
            url: result.url,
            file_size: result.size,
            dimensions: result.dimensions,
            mime_type: 'image/webp',
          });

          setUploadProgress(Math.round(((i + 1) / fileArray.length) * 100));
        } catch (err: any) {
          console.error('Error uploading file:', file.name, err);
          showToast(`Gagal mengunggah ${file.name}`, 'error');
        }
      }

      if (uploadedResults.length > 0) {
        if (multiple && onMultipleUpload) {
          onMultipleUpload(uploadedResults);
          showToast(`${uploadedResults.length} gambar berhasil dioptimasi & diunggah`, 'success');
        } else {
          onChange(uploadedResults[0].url);
          showToast('Gambar berhasil diunggah & dioptimasi ke WebP', 'success');
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal memproses gambar');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const aspectClass =
    aspectRatio === 'square'
      ? 'aspect-square'
      : aspectRatio === 'portrait'
      ? 'aspect-[3/4]'
      : aspectRatio === 'auto'
      ? 'min-h-[140px]'
      : 'aspect-[16/9]';

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
          {label}
        </label>
      )}

      {value && !multiple ? (
        <div className={`relative group rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 ${aspectClass}`}>
          <img
            src={value}
            alt="Uploaded preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-medium flex items-center gap-1.5 backdrop-blur-sm transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Ganti
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2 rounded-lg bg-red-500/80 hover:bg-red-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Hapus
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30'
              : 'border-neutral-300 dark:border-neutral-700 hover:border-blue-400 bg-neutral-50/60 dark:bg-neutral-900/40'
          } ${aspectClass}`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
              <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Mengoptimasi & mengunggah WebP... {uploadProgress > 0 ? `${uploadProgress}%` : ''}
              </div>
              <div className="w-36 h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-neutral-200/80 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mb-2">
                <Upload className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                Tarik gambar ke sini atau <span className="text-blue-600 dark:text-blue-400 underline">pilih file</span>
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
                {helperText}
              </p>
            </>
          )}
        </div>
      )}

      {errorMessage && (
        <p className="text-xs text-red-500 font-medium">{errorMessage}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          if (e.target.files) {
            processFiles(e.target.files);
          }
        }}
      />
    </div>
  );
};
