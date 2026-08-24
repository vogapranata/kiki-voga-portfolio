import React, { useRef, useState } from 'react';
import { Film, Image as ImageIcon, Loader2, Upload } from 'lucide-react';
import { uploadProjectMediaFile } from '../../lib/supabase';
import { useApp } from '../../context/AppContext';

export interface UploadedGalleryMedia {
  url: string;
  dimensions: string;
  size: number;
  name: string;
  mimeType: string;
  mediaType: 'image' | 'video';
}

interface GalleryMediaUploadProps {
  onUpload: (items: UploadedGalleryMedia[]) => void;
}

export const GalleryMediaUpload: React.FC<GalleryMediaUploadProps> = ({
  onUpload,
}) => {
  const { addMediaAsset, showToast } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const processFiles = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (!list.length) return;

    setUploading(true);
    setProgress(5);

    const uploaded: UploadedGalleryMedia[] = [];

    for (let index = 0; index < list.length; index++) {
      const file = list[index];

      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        showToast(`${file.name} bukan gambar atau video yang didukung.`, 'error');
        continue;
      }

      try {
        const result = await uploadProjectMediaFile(file);
        uploaded.push(result);

        addMediaAsset({
          name: result.name,
          url: result.url,
          file_size: result.size,
          dimensions: result.dimensions,
          mime_type: result.mimeType,
        });

        setProgress(Math.round(((index + 1) / list.length) * 100));
      } catch (error) {
        const message =
          error instanceof Error ? error.message : `Gagal mengunggah ${file.name}`;
        showToast(message, 'error');
      }
    }

    if (uploaded.length) {
      onUpload(uploaded);
      const videoCount = uploaded.filter((item) => item.mediaType === 'video').length;
      const imageCount = uploaded.length - videoCount;
      showToast(
        `${uploaded.length} media berhasil diunggah (${imageCount} foto, ${videoCount} video).`,
        'success',
      );
    }

    setUploading(false);
    setProgress(0);

    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          if (event.dataTransfer.files) processFiles(event.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`min-h-[170px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-all ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
            : 'border-neutral-300 dark:border-neutral-700 bg-neutral-50/70 dark:bg-neutral-900/40 hover:border-blue-400'
        }`}
      >
        {uploading ? (
          <>
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-3" />
            <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              Mengunggah media… {progress}%
            </p>
            <div className="mt-3 w-44 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-10 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                <ImageIcon className="w-4 h-4" />
              </span>
              <span className="w-10 h-10 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
                <Film className="w-4 h-4" />
              </span>
            </div>

            <p className="text-xs font-bold text-neutral-900 dark:text-white">
              Tarik foto / video ke sini atau pilih file
            </p>

            <p className="text-[11px] text-neutral-500 mt-1 max-w-md">
              Foto: JPG/PNG/WebP (otomatis dikompresi). Video: MP4/WebM/MOV,
              maksimal 50 MB per file.
            </p>

            <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-600">
              <Upload className="w-3.5 h-3.5" />
              Pilih Media
            </span>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/mp4,video/webm,video/quicktime"
        multiple
        className="hidden"
        onChange={(event) => {
          if (event.target.files) processFiles(event.target.files);
        }}
      />
    </div>
  );
};
