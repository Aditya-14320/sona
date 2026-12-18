import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  LayoutGrid,
  X,
} from 'lucide-react';
import { PHOTO_ITEMS } from '../data/content';
import { SectionHeading } from './SectionHeading';
import { SmartPhoto } from './SmartPhoto';

export function PhotoGallery() {
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % PHOTO_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + PHOTO_ITEMS.length) % PHOTO_ITEMS.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? PHOTO_ITEMS[lightboxIndex] : null;
  const currentCarousel = PHOTO_ITEMS[carouselIndex];

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="-mb-14 md:-mb-20">
          <SectionHeading
            eyebrow="Scrapbook Prints"
            title="Our Photo"
            italicAccent="Gallery"
            subtitle="Warm Polaroids pulled straight from my favorite days with you. Click any print to open it full screen."
          />
        </div>

        {/* Clean underline switcher */}
        <div className="editorial-pill relative z-10 inline-flex shrink-0 self-start rounded-full p-1 md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition ${
              viewMode === 'grid'
                ? 'bg-[#e8c9ad] text-[#1a080f]'
                : 'text-[#e8d5cc]/70 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Prints
          </button>
          <button
            type="button"
            onClick={() => setViewMode('carousel')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.2em] uppercase transition ${
              viewMode === 'carousel'
                ? 'bg-[#e8c9ad] text-[#1a080f]'
                : 'text-[#e8d5cc]/70 hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            Filmstrip
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-12"
          >
            {PHOTO_ITEMS.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                initial={{ opacity: 0, y: 30, rotate: photo.tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                className="polaroid-paper group relative mx-auto w-full max-w-lg cursor-pointer rounded-[3px] p-3.5 pb-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c9ad]"
              >
                {/* Warm translucent gold masking tape */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rotate-[-1.2deg] rounded-[1px] bg-[#e8c9ad]/55 shadow-sm backdrop-blur-sm"
                />

                <div className="relative overflow-hidden rounded-[2px]">
                  <SmartPhoto
                    src={photo.src}
                    alt={photo.alt}
                    aspectClass="aspect-[16/10]"
                    backdrop="polaroid"
                  />
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/26">
                    <span className="flex h-11 w-11 scale-75 items-center justify-center rounded-full border border-[#fff6f1]/50 bg-black/45 text-[#fff6f1] opacity-0 backdrop-blur-md transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-between gap-4 px-1">
                  <div>
                    <p className="font-hand text-2xl leading-tight font-semibold text-[#3a1622] sm:text-[1.7rem]">
                      {photo.caption}
                    </p>
                    <p className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#844c56] uppercase">
                      {photo.date}
                    </p>
                  </div>
                  <span className="shrink-0 font-serif text-xs tracking-[0.2em] text-[#9e6e68] uppercase">
                    IMG_{String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="carousel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-4xl"
          >
            {/* Active big frame with arrows */}
            <div className="flex items-center justify-center gap-4 sm:gap-7">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setCarouselIndex(
                    (prev) => (prev - 1 + PHOTO_ITEMS.length) % PHOTO_ITEMS.length
                  )
                }
                className="editorial-pill flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6e3d3] transition hover:border-[#e8c9ad]/60 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="w-full max-w-2xl">
                <AnimatePresence mode="wait">
                  <motion.button
                    key={currentCarousel.id}
                    type="button"
                    onClick={() => setLightboxIndex(carouselIndex)}
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -28 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="polaroid-paper group relative w-full cursor-pointer rounded-[3px] p-4 pb-7 text-left"
                  >
                    <SmartPhoto
                      src={currentCarousel.src}
                      alt={currentCarousel.alt}
                      aspectClass="aspect-[16/10]"
                      backdrop="polaroid"
                      loading="eager"
                    />
                    <div className="mt-4 flex items-end justify-between gap-4 px-1">
                      <div>
                        <p className="font-hand text-3xl font-semibold text-[#3a1622]">
                          {currentCarousel.caption}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium tracking-[0.22em] text-[#844c56] uppercase">
                          {currentCarousel.date}
                        </p>
                      </div>
                      <span className="shrink-0 font-serif text-sm text-[#844c56]">
                        {carouselIndex + 1} / {PHOTO_ITEMS.length}
                      </span>
                    </div>
                  </motion.button>
                </AnimatePresence>
              </div>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setCarouselIndex((prev) => (prev + 1) % PHOTO_ITEMS.length)
                }
                className="editorial-pill flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6e3d3] transition hover:border-[#e8c9ad]/60 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Filmstrip Thumbnails */}
            <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-4">
              {PHOTO_ITEMS.map((photo, idx) => {
                const isActive = idx === carouselIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setCarouselIndex(idx)}
                    className={`cursor-pointer overflow-hidden border p-1 transition ${
                      isActive
                        ? 'border-[#e8c9ad] bg-[#2a0c18] opacity-100'
                        : 'border-[#e8c9ad]/15 bg-black/40 opacity-50 hover:opacity-85'
                    }`}
                  >
                    <SmartPhoto
                      src={photo.src}
                      alt={photo.alt}
                      aspectClass="aspect-[16/10]"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060204]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="editorial-pill fixed top-5 right-5 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#f6e3d3] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="fixed top-6 left-6 z-50 font-serif text-xs tracking-[0.28em] text-[#e8c9ad]/75 uppercase">
              Print {lightboxIndex + 1} of {PHOTO_ITEMS.length}
            </div>

            <div
              className="flex w-full max-w-5xl items-center justify-center gap-4 sm:gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex(
                    (prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + PHOTO_ITEMS.length) % PHOTO_ITEMS.length
                  )
                }
                className="editorial-pill hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6e3d3] hover:text-white sm:flex"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.figure
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex max-h-[84dvh] flex-col items-center"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[68dvh] w-auto border border-[#e8c9ad]/25 object-contain shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
                />
                <figcaption className="mt-5 text-center">
                  <p className="font-hand text-3xl text-[#fff6f1] sm:text-4xl">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.24em] text-[#e8c9ad]/65 uppercase">
                    {activePhoto.date}
                  </p>
                </figcaption>
              </motion.figure>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % PHOTO_ITEMS.length
                  )
                }
                className="editorial-pill hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f6e3d3] hover:text-white sm:flex"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
