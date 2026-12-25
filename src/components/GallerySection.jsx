import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/restaurant.js';
import { SafeImage } from './SafeImage.jsx';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#F8F5EF] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-3.5">
              GALLERY
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#292520]">
              A Glimpse Into Our World.
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.6] text-[#827568] max-w-[38ch]">
            Select any photograph to view it closer — from our sunlit oak
            dining room to freshly plated seasonal dishes.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 reveal reveal-delay-1">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`${photo.spanClass} ${photo.aspectClass} relative group overflow-hidden rounded-[18px] bg-[#EAE1D5] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]`}
              aria-label={`Open gallery image: ${photo.title}`}
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                objectPosition={photo.objectPosition}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />

              {/* Hover Scrim & Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#292520]/75 via-[#292520]/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5 sm:p-6">
                <div className="text-[#F8F5EF] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-serif text-[22px] leading-tight">
                    {photo.title}
                  </p>
                  <p className="text-[12px] text-[#F8F5EF]/80 mt-0.5">
                    {photo.subtitle}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#F8F5EF]/20 backdrop-blur-sm text-[#F8F5EF] inline-flex items-center justify-center shrink-0">
                  <Expand className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#1F1A16]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#F8F5EF]/15 hover:bg-[#F8F5EF]/25 text-[#F8F5EF] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                  GALLERY_PHOTOS.length
              );
            }}
            aria-label="Previous image"
            className="hidden sm:inline-flex absolute left-6 w-12 h-12 rounded-full bg-[#F8F5EF]/15 hover:bg-[#F8F5EF]/25 text-[#F8F5EF] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label="Next image"
            className="hidden sm:inline-flex absolute right-6 w-12 h-12 rounded-full bg-[#F8F5EF]/15 hover:bg-[#F8F5EF]/25 text-[#F8F5EF] items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <div
            className="max-w-[1000px] w-full flex flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] rounded-[16px] overflow-hidden bg-[#292520] shadow-2xl">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="w-full flex items-center justify-between gap-4 text-[#F8F5EF] px-1">
              <div>
                <p className="font-serif text-[24px] leading-tight">
                  {activePhoto.title}
                </p>
                <p className="text-[13px] text-[#F8F5EF]/75 mt-0.5">
                  {activePhoto.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_PHOTOS.length) %
                        GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Previous image"
                  className="sm:hidden w-9 h-9 rounded-full bg-[#F8F5EF]/15 text-[#F8F5EF] inline-flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs tracking-[0.14em] text-[#F8F5EF]/75 tabular-nums">
                  {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Next image"
                  className="sm:hidden w-9 h-9 rounded-full bg-[#F8F5EF]/15 text-[#F8F5EF] inline-flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
