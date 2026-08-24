import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import type { GalleryItem, Language } from '../../types';

interface ProjectMediaGalleryProps {
  items: GalleryItem[];
  language: Language;
}

const isVideoItem = (item: GalleryItem) =>
  item.media_type === 'video' ||
  item.mime_type?.startsWith('video/') ||
  /\.(mp4|webm|mov|m4v)(?:$|\?)/i.test(item.url);

export const ProjectMediaGallery: React.FC<ProjectMediaGalleryProps> = ({
  items,
  language,
}) => {
  const sortedItems = useMemo(
    () => [...items].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0)),
    [items],
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 20, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 20, mass: 0.7 });
  const stageX = useTransform(smoothX, [-1, 1], [18, -18]);
  const stageY = useTransform(smoothY, [-1, 1], [10, -10]);
  const autoplayRef = useRef<number | null>(null);

  useEffect(() => {
    if (sortedItems.length <= 1) return;

    autoplayRef.current = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % sortedItems.length);
    }, 4200);

    return () => {
      if (autoplayRef.current) window.clearInterval(autoplayRef.current);
    };
  }, [sortedItems.length]);

  useEffect(() => {
    if (!lightboxItem) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxItem(null);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem]);

  if (!sortedItems.length) return null;

  const goPrev = () =>
    setActiveIndex((current) =>
      current === 0 ? sortedItems.length - 1 : current - 1,
    );

  const goNext = () =>
    setActiveIndex((current) => (current + 1) % sortedItems.length);

  const getCircularOffset = (index: number) => {
    let offset = index - activeIndex;
    if (offset > sortedItems.length / 2) offset -= sortedItems.length;
    if (offset < -sortedItems.length / 2) offset += sortedItems.length;
    return offset;
  };

  const resetAutoplay = () => {
    if (autoplayRef.current) window.clearInterval(autoplayRef.current);

    if (sortedItems.length > 1) {
      autoplayRef.current = window.setInterval(() => {
        setActiveIndex((current) => (current + 1) % sortedItems.length);
      }, 4200);
    }
  };

  return (
    <>
      <section className="relative max-w-[1500px] mx-auto my-24 overflow-hidden">
        <div className="px-6 md:px-12 mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-accent uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold">
              {language === 'id'
                ? 'Galeri Dokumentasi Visual'
                : 'Visual Project Gallery'}
            </span>
            <p className="mt-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl">
              {language === 'id'
                ? 'Foto dan video proyek dalam format editorial 4:5. Geser atau gunakan tombol untuk melihat media lainnya.'
                : 'Project photos and videos in an editorial 4:5 presentation. Swipe or use the controls to explore.'}
            </p>
          </div>

          {sortedItems.length > 1 && (
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  goPrev();
                  resetAutoplay();
                }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
                aria-label="Previous media"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  goNext();
                  resetAutoplay();
                }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
                aria-label="Next media"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div
          className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[570px] overflow-hidden"
          onPointerMove={(event) => {
            if (window.matchMedia('(pointer: coarse)').matches) return;
            const rect = event.currentTarget.getBoundingClientRect();
            pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
            pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
          }}
          onPointerLeave={() => {
            pointerX.set(0);
            pointerY.set(0);
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.06),transparent_60%)] dark:bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08),transparent_62%)] pointer-events-none" />

          <motion.div
            className="absolute inset-0"
            style={{ x: stageX, y: stageY }}
          >
            {sortedItems.map((item, index) => {
              const offset = getCircularOffset(index);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;
              const visible = absOffset <= 2 || sortedItems.length <= 4;

              if (!visible) return null;

              const xPercent = offset * 47;
              const yOffset =
                offset === 0
                  ? 0
                  : offset % 2 === 0
                    ? 35
                    : -18;
              const baseRotate = offset * 4.5;
              const scale = isActive ? 1 : absOffset === 1 ? 0.84 : 0.7;
              const opacity = isActive ? 1 : absOffset === 1 ? 0.72 : 0.32;

              return (
                <motion.button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    if (!isActive) {
                      setActiveIndex(index);
                      resetAutoplay();
                      return;
                    }
                    setLightboxItem(item);
                  }}
                  className="absolute left-1/2 top-1/2 w-[235px] sm:w-[300px] lg:w-[340px] aspect-[4/5] -ml-[117px] sm:-ml-[150px] lg:-ml-[170px] -mt-[147px] sm:-mt-[188px] lg:-mt-[213px] rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-800 shadow-[0_28px_70px_rgba(20,25,40,0.18)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.42)] group cursor-pointer"
                  initial={false}
                  animate={{
                    x: `${xPercent}%`,
                    y: yOffset,
                    rotate: baseRotate,
                    scale,
                    opacity,
                    zIndex: 20 - absOffset,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 24,
                    mass: 0.85,
                  }}
                  whileHover={
                    isActive
                      ? {
                          scale: 1.025,
                          rotate: baseRotate + 1.2,
                        }
                      : undefined
                  }
                  data-cursor="project"
                >
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      y: [0, isActive ? -7 : -4, 0],
                    }}
                    transition={{
                      duration: 5.5 + (index % 3),
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {isVideoItem(item) ? (
                      <>
                        <video
                          src={item.url}
                          poster={item.poster_url}
                          muted
                          loop
                          playsInline
                          autoPlay={isActive}
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 text-white backdrop-blur flex items-center justify-center">
                          <Play className="w-4 h-4 fill-current" />
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={
                          language === 'id'
                            ? item.caption_id || 'Dokumentasi proyek'
                            : item.caption_en || 'Project documentation'
                        }
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-transparent to-transparent" />

                    {(item.caption_id || item.caption_en) && (
                      <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                        <p className="text-white text-xs sm:text-sm font-semibold leading-relaxed">
                          {language === 'id'
                            ? item.caption_id
                            : item.caption_en || item.caption_id}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </motion.button>
              );
            })}
          </motion.div>

          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2 z-30">
            {sortedItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  resetAutoplay();
                }}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === index
                    ? 'w-8 bg-blue-600'
                    : 'w-1.5 bg-neutral-300 dark:bg-neutral-700'
                }`}
                aria-label={`Media ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="fixed inset-0 z-[10000] p-3 sm:p-6 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-default"
              aria-label="Close media"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 18 }}
              transition={{ type: 'spring', stiffness: 250, damping: 28 }}
              className="relative z-10 w-full max-w-[min(92vw,720px)] max-h-[92vh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute -top-1 right-0 sm:-right-14 sm:top-0 z-20 w-11 h-11 rounded-full bg-white/12 hover:bg-white/20 text-white backdrop-blur flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full max-h-[82vh] aspect-[4/5] rounded-[26px] overflow-hidden bg-neutral-950 shadow-2xl">
                {isVideoItem(lightboxItem) ? (
                  <video
                    src={lightboxItem.url}
                    poster={lightboxItem.poster_url}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <img
                    src={lightboxItem.url}
                    alt={
                      language === 'id'
                        ? lightboxItem.caption_id || 'Dokumentasi proyek'
                        : lightboxItem.caption_en || 'Project documentation'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-black"
                  />
                )}
              </div>

              {(lightboxItem.caption_id || lightboxItem.caption_en) && (
                <p className="mt-4 text-center text-xs sm:text-sm text-white/80 max-w-xl">
                  {language === 'id'
                    ? lightboxItem.caption_id
                    : lightboxItem.caption_en || lightboxItem.caption_id}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
