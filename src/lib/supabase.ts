import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Client-side image compressor:
 * Converts any uploaded image (JPEG, PNG, HEIC) to an optimized WebP format
 * resized to a max bounding box (default: 2200px) with quality ~0.85
 */
export async function optimizeImage(file: File, maxWidth = 2200, maxHeight = 2200, quality = 0.85): Promise<{
  blob: Blob;
  dimensions: string;
  originalSize: number;
  optimizedSize: number;
  dataUrl: string;
}> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let width = img.naturalWidth;
      let height = img.naturalHeight;

      // Scale down proportionally if larger than max
      if (width > maxWidth || height > maxHeight) {
        if (width / height > maxWidth / maxHeight) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error('Canvas 2D context not available'));
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);

      // Check webp support, fallback to jpeg
      const mimeType = 'image/webp';
      const dataUrl = canvas.toDataURL(mimeType, quality);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Image optimization blob generation failed'));
            return;
          }
          resolve({
            blob,
            dimensions: `${width}x${height}`,
            originalSize: file.size,
            optimizedSize: blob.size,
            dataUrl,
          });
        },
        mimeType,
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Failed to load image for processing'));
    };

    img.src = objectUrl;
  });
}

/**
 * Robust Upload Function:
 * Uploads to Supabase Storage bucket 'portfolio-media' if configured,
 * otherwise converts to local persistent media object URL.
 */
export async function uploadMediaFile(file: File, bucket = 'portfolio-media'): Promise<{
  url: string;
  name: string;
  size: number;
  dimensions: string;
}> {
  const optimized = await optimizeImage(file);
  const cleanName = file.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const now = new Date();
  const folder = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  const fileName = `${folder}/${cleanName}-${crypto.randomUUID()}.webp`;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(fileName, optimized.blob, {
          contentType: 'image/webp',
          cacheControl: '31536000',
          upsert: false,
        });

      if (error) {
        throw new Error(`Supabase Storage upload gagal: ${error.message}`);
      }

      const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(data.path);

      return {
        url: publicData.publicUrl,
        name: fileName,
        size: optimized.optimizedSize,
        dimensions: optimized.dimensions,
      };
    } catch (err) {
      throw err instanceof Error ? err : new Error('Upload ke Supabase Storage gagal.');
    }
  }

  // Local-only fallback for development when Supabase is intentionally not configured.
  return {
    url: optimized.dataUrl,
    name: fileName,
    size: optimized.optimizedSize,
    dimensions: optimized.dimensions,
  };
}


/** Delete a file from the portfolio-media bucket when the URL belongs to this Supabase project. */
export async function deleteMediaByPublicUrl(url: string, bucket = 'portfolio-media'): Promise<void> {
  if (!isSupabaseConfigured || !supabase || !url) return;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const index = url.indexOf(marker);
  if (index === -1) return;
  const path = decodeURIComponent(url.slice(index + marker.length));
  if (!path) return;
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw error;
}

export async function uploadDocumentFile(file: File, bucket = 'portfolio-media'): Promise<{ url: string; name: string; size: number }> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase belum dikonfigurasi.');
  }
  if (file.type !== 'application/pdf') {
    throw new Error('File CV harus berformat PDF.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Ukuran PDF maksimal 10 MB.');
  }
  const safeBase = file.name.replace(/\.pdf$/i, '').toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const path = `documents/${safeBase}-${crypto.randomUUID()}.pdf`;
  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: 'application/pdf',
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;
  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(data.path);
  return { url: publicData.publicUrl, name: data.path, size: file.size };
}

/**
 * Upload mixed project gallery media.
 * Images keep using the existing WebP optimizer.
 * Videos are uploaded without transcoding, so compress/export them before upload
 * for the best loading performance.
 */
export async function uploadProjectMediaFile(
  file: File,
  bucket = 'portfolio-media'
): Promise<{
  url: string;
  name: string;
  size: number;
  dimensions: string;
  mimeType: string;
  mediaType: 'image' | 'video';
}> {
  if (file.type.startsWith('image/')) {
    const image = await uploadMediaFile(file, bucket);
    return {
      ...image,
      mimeType: 'image/webp',
      mediaType: 'image',
    };
  }

  if (!file.type.startsWith('video/')) {
    throw new Error('Format media tidak didukung.');
  }

  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Upload video membutuhkan Supabase Storage yang aktif.');
  }

  const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Gunakan video MP4, WebM, atau MOV.');
  }

  const maxVideoSize = 50 * 1024 * 1024;
  if (file.size > maxVideoSize) {
    throw new Error(`Video ${file.name} melebihi batas 50 MB.`);
  }

  const dimensions = await new Promise<string>((resolve) => {
    const video = document.createElement('video');
    const objectUrl = URL.createObjectURL(file);

    video.preload = 'metadata';
    video.muted = true;

    video.onloadedmetadata = () => {
      const result =
        video.videoWidth && video.videoHeight
          ? `${video.videoWidth}x${video.videoHeight}`
          : 'video';
      URL.revokeObjectURL(objectUrl);
      resolve(result);
    };

    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve('video');
    };

    video.src = objectUrl;
  });

  const extension =
    file.name.split('.').pop()?.toLowerCase() ||
    (file.type === 'video/webm' ? 'webm' : file.type === 'video/quicktime' ? 'mov' : 'mp4');

  const cleanName = file.name
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-');

  const now = new Date();
  const folder = `videos/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  const path = `${folder}/${cleanName}-${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    cacheControl: '31536000',
    upsert: false,
  });

  if (error) {
    throw new Error(`Upload video gagal: ${error.message}`);
  }

  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(data.path);

  return {
    url: publicData.publicUrl,
    name: data.path,
    size: file.size,
    dimensions,
    mimeType: file.type,
    mediaType: 'video',
  };
}

