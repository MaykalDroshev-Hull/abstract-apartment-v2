'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface RoomPhotoCarouselProps {
  images: string[];
  altBase: string;
  badge?: string;
  title: string;
  heightClass?: string;
  compactCaption?: boolean;
}

export function RoomPhotoCarousel({
  images,
  altBase,
  badge,
  title,
  heightClass = 'h-64 sm:h-72',
  compactCaption = false,
}: RoomPhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = images.length;

  const goPrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    },
    [total]
  );

  const goNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev + 1) % total);
    },
    [total]
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, goPrev, goNext]);

  const currentSrc = images[currentIndex] || images[0];

  return (
    <>
      <div
        className={`relative ${heightClass} w-full overflow-hidden group cursor-pointer bg-zinc-900`}
        onClick={() => setLightboxOpen(true)}
      >
        <Image
          src={currentSrc}
          alt={`${altBase} (${currentIndex + 1}/${total})`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Gradient scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top-right counter & enlarge button */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {total > 1 && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums bg-black/60 backdrop-blur-md text-white">
              {currentIndex + 1} / {total}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxOpen(true);
            }}
            aria-label={`Enlarge ${title}`}
            className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 backdrop-blur-md text-white transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Left / Right navigation arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous photo of ${title}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-lg bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs flex items-center justify-center transition-all opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next photo of ${title}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-lg bg-black/55 hover:bg-black/80 text-white backdrop-blur-xs flex items-center justify-center transition-all opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Bottom Caption & Progress Bars */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          {compactCaption ? (
            <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-black/60 backdrop-blur-md text-white mb-2">
              {title}
            </span>
          ) : (
            <div className="mb-2">
              {badge && (
                <p className="text-xs font-medium text-white/85 mb-0.5">
                  {badge}
                </p>
              )}
              <h3 className="text-xl md:text-2xl font-serif font-bold text-white text-balance drop-shadow-xs">
                {title}
              </h3>
            </div>
          )}

          {total > 1 && (
            <div className="flex items-center gap-1.5" role="tablist" aria-label={`${title} photos`}>
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={`${title} photo ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-sm transition-all ${
                    idx === currentIndex
                      ? 'w-6 bg-white'
                      : 'w-2.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative max-w-5xl w-full max-h-[82vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[68vh] sm:h-[75vh]">
              <Image
                src={currentSrc}
                alt={`${altBase} (${currentIndex + 1}/${total})`}
                fill
                className="object-contain"
                sizes="95vw"
                priority
              />
            </div>
            <div className="mt-3 text-center text-white">
              <p className="text-sm sm:text-base font-serif font-semibold">
                {title}
              </p>
              <p className="text-xs text-white/70 tabular-nums mt-0.5">
                {currentIndex + 1} / {total}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
