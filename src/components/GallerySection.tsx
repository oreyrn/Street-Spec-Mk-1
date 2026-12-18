import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/streetSpecData';

interface GallerySectionProps {
  previewOnly?: boolean;
  onViewAllClick?: () => void;
}

const VEHICLE_FILTERS: ('All' | GalleryPhoto['vehicle'])[] = [
  'All',
  'BMW 320d',
  'Audi A1',
  'Toyota Yaris',
  'Equipment',
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  previewOnly = false,
  onViewAllClick,
}) => {
  const [activeFilter, setActiveFilter] = useState<'All' | GalleryPhoto['vehicle']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredPhotos =
    activeFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.vehicle === activeFilter);

  const displayedPhotos = previewOnly ? filteredPhotos.slice(0, 8) : filteredPhotos;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#0E1215] border-b border-[#1E262D] py-[72px] md:py-[120px]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
              Completed Customer Vehicles
            </p>
            <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance]">
              Real Driveways. Real Results.
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#9AA5B4] max-w-[60ch] mt-3">
              Every photo below was shot outdoors on site — from a white BMW 320d M Sport and
              Audi A1 to an everyday Toyota Yaris. Tap any photo to inspect full-size.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter gallery by vehicle"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#050607] border border-[#1E262D] rounded-[4px] self-start lg:self-end"
          >
            {VEHICLE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={isActive}
                  className={`h-[38px] px-3.5 rounded-[2px] text-[13px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2EC4F1] text-[#050607]'
                      : 'text-[#9AA5B4] hover:text-white'
                  }`}
                >
                  {filter === 'All' ? 'All Work' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry columns preserving natural portrait aspect ratios (3 cols desktop, 2 cols mobile, 12px gap) */}
        <div className="max-w-[1440px] mx-auto columns-2 lg:columns-3 gap-[12px]">
          {displayedPhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="break-inside-avoid mb-[12px] group relative overflow-hidden rounded-[4px] bg-[#050607]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open full view: ${photo.caption}`}
                className="block w-full text-left cursor-pointer relative overflow-hidden"
              >
                <div className={`w-full ${photo.aspectClass} overflow-hidden bg-[#050607]`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition || 'center center' }}
                    className="w-full h-full object-cover transition-transform duration-400 md:group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Subtle bottom scrim caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050607]/90 via-[#050607]/35 to-transparent"
                />
                <figcaption className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2 text-[12px] md:text-[13px] text-white">
                  <span className="font-medium leading-snug">{photo.caption}</span>
                  <Expand
                    className="w-4 h-4 text-[#2EC4F1] shrink-0 opacity-80 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        {previewOnly && onViewAllClick && filteredPhotos.length > displayedPhotos.length && (
          <div className="max-w-[1200px] mx-auto mt-10 flex justify-center">
            <button
              type="button"
              onClick={onViewAllClick}
              className="inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] border-[1.5px] border-white text-white text-[14px] font-semibold uppercase tracking-[0.06em] hover:border-[#2EC4F1] hover:text-[#2EC4F1] transition-colors cursor-pointer"
            >
              View full gallery ({GALLERY_PHOTOS.length} photos)
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal (object-contain, dark overlay rgba(5,6,7,.95)) */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.caption}
          className="fixed inset-0 z-50 bg-[#050607]/95 flex flex-col justify-between p-4 md:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 50) {
              setLightboxIndex(
                (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
              );
            } else if (delta < -50) {
              setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
            }
            touchStartX.current = null;
          }}
        >
          {/* Lightbox Header */}
          <div className="flex items-center justify-between gap-4 text-white">
            <div className="text-[14px]">
              <span className="font-semibold">{currentPhoto.vehicle}</span>
              <span className="mx-2 text-[#9AA5B4]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#9AA5B4] tabular-nums">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-[44px] h-[44px] rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white flex items-center justify-center hover:border-[#2EC4F1] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                )
              }
              aria-label="Previous image"
              className="hidden sm:flex absolute left-0 md:left-4 z-10 w-[48px] h-[48px] rounded-[4px] border border-[#1E262D] bg-[#0E1215]/90 text-white items-center justify-center hover:border-[#2EC4F1] cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-full max-w-full object-contain rounded-[4px]"
              referrerPolicy="no-referrer"
            />

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
              }
              aria-label="Next image"
              className="hidden sm:flex absolute right-0 md:right-4 z-10 w-[48px] h-[48px] rounded-[4px] border border-[#1E262D] bg-[#0E1215]/90 text-white items-center justify-center hover:border-[#2EC4F1] cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption & Touch Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#1E262D] pt-4">
            <p className="text-[14px] md:text-[15px] text-white text-center sm:text-left">
              {currentPhoto.caption}
            </p>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                  )
                }
                className="h-[44px] px-5 rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white text-[13px] font-semibold uppercase"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                }
                className="h-[44px] px-5 rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white text-[13px] font-semibold uppercase"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
