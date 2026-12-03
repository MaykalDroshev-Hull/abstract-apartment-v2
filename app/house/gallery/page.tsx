'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/app/lib/translations';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  PhoneCall,
  Snowflake,
} from 'lucide-react';
import {
  MAIN_PHOTOS,
  WINTER_PHOTOS,
  ALL_PHOTOS,
  type GalleryCategory,
  type PhotoItem,
} from './photosData';

export default function HouseGalleryPage() {
  const { language } = useLanguage();
  const lang = (language === 'bg' || language === 'el' || language === 'en' ? language : 'en') as 'bg' | 'el' | 'en';
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxPhotos, setLightboxPhotos] = useState<PhotoItem[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const content = {
    bg: {
      eyebrow: 'ФОТОГАЛЕРИЯ',
      title: 'Как изглежда къщата? Пълна фотогалерия',
      subtitle: 'Разгледайте всички снимки от автентичния възрожденски уют, стаята с огнище, механата, просторните спални, зеления двор, барбекюто и СПА зоната.',
      enlargeLabel: 'Увеличи снимката',
      closeLabel: 'Затвори снимката',
      prevLabel: 'Предишна снимка',
      nextLabel: 'Следваща снимка',
      categories: {
        all: 'Всички снимки',
        exterior: 'Двор, BBQ & Фасада',
        pool: 'Басейн, Джакузи & Сауна',
        hearth: 'Механа & Огнище',
        interior: 'Спални, Коридор & Бани',
        winter: 'Зима & Сняг',
      },
      winterEyebrow: 'СПЕЦИАЛНА ЗИМНА СЕКЦИЯ',
      winterTitle: 'Как изглежда къщата през зимата? Снежна приказка в с. Голец',
      winterSubtitle: 'Парещо външно джакузи под падащия сняг, осветени каменни зидове, пелетно парно и топли панорамни гледки от стаите.',
      ctaTitle: 'Харесва ли ви това, което виждате?',
      ctaSubtitle: 'Резервирайте цялата къща за вашето следващо незабравимо бягство сред природата.',
      ctaReserve: 'Резервирай сега',
      ctaContact: 'Свържи се с нас',
    },
    el: {
      eyebrow: 'ΦΩΤΟΓΡΑΦΙΕΣ',
      title: 'Πώς είναι ο ξενώνας; Πλήρης συλλογή φωτογραφιών',
      subtitle: 'Εξερευνήστε όλες τις φωτογραφίες από την παραδοσιακή αρχιτεκτονική, το δωμάτιο με το τζάκι, την ταβέρνα, τα υπνοδωμάτια, τον κήπο και το σπα.',
      enlargeLabel: 'Μεγέθυνση φωτογραφίας',
      closeLabel: 'Κλείσιμο προβολής',
      prevLabel: 'Προηγούμενη φωτογραφία',
      nextLabel: 'Επόμενη φωτογραφία',
      categories: {
        all: 'Όλες οι φωτογραφίες',
        exterior: 'Κήπος, BBQ & Όψη',
        pool: 'Πισίνα, Τζακούζι & Σάουνα',
        hearth: 'Ταβέρνα & Τζάκι',
        interior: 'Δωμάτια & Μπάνια',
        winter: 'Χειμώνας & Χιόνι',
      },
      winterEyebrow: 'ΕΙΔΙΚΗ ΧΕΙΜΕΡΙΝΗ ΕΝΟΤΗΤΑ',
      winterTitle: 'Πώς είναι ο ξενώνας τον χειμώνα; Χειμωνιάτικο παραμύθι στο Γκόλετς',
      winterSubtitle: 'Αχνιστό εξωτερικό τζακούζι μέσα στο χιόνι, φωτισμένοι πέτρινοι τοίχοι και ζεστή θαλπωρή με θέα στο χιονισμένο τοπίο.',
      ctaTitle: 'Σας αρέσει αυτό που βλέπετε;',
      ctaSubtitle: 'Κάντε κράτηση για ολόκληρο το σπίτι για τις επόμενες διακοπές σας.',
      ctaReserve: 'Κράτηση',
      ctaContact: 'Επικοινωνία',
    },
    en: {
      eyebrow: 'PHOTO GALLERY',
      title: 'What Does the House Look Like? Full Photo Gallery',
      subtitle: 'Explore every photograph of our Bulgarian Revival estate: Hearth Room, mehana tavern, bedrooms, enclosed courtyard, covered BBQ pavilion, and four-season spa.',
      enlargeLabel: 'Click to enlarge',
      closeLabel: 'Close lightbox',
      prevLabel: 'Previous photo',
      nextLabel: 'Next photo',
      categories: {
        all: 'All Photos',
        exterior: 'Yard, BBQ & Facade',
        pool: 'Pool, Jacuzzi & Sauna',
        hearth: 'Mehana & Hearth',
        interior: 'Bedrooms & Baths',
        winter: 'Winter & Snow',
      },
      winterEyebrow: 'SPECIAL WINTER COLLECTION',
      winterTitle: 'What Is the House Like in Winter? Snow Wonderland in Golets',
      winterSubtitle: 'Steaming outdoor hot jacuzzi under falling snow, illuminated stone walls, automated pellet heating, and warm panoramic views across the white garden.',
      ctaTitle: 'Love What You See?',
      ctaSubtitle: 'Reserve the whole house for your family or friends retreat in the Balkan foothills.',
      ctaReserve: 'Book Now',
      ctaContact: 'Contact Hosts',
    },
  };

  const t = content[lang];

  const mainFilteredPhotos =
    activeCategory === 'all'
      ? MAIN_PHOTOS
      : activeCategory === 'winter'
      ? []
      : MAIN_PHOTOS.filter((p) => p.category === activeCategory);

  const showWinterSection = activeCategory === 'all' || activeCategory === 'winter';

  const openLightbox = (list: PhotoItem[], index: number) => {
    setLightboxPhotos(list);
    setActiveImageIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveImageIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setActiveImageIndex((prev) =>
      prev !== null && lightboxPhotos.length > 0 ? (prev + 1) % lightboxPhotos.length : null
    );
  }, [lightboxPhotos.length]);

  const prevImage = useCallback(() => {
    setActiveImageIndex((prev) =>
      prev !== null && lightboxPhotos.length > 0
        ? (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
        : null
    );
  }, [lightboxPhotos.length]);

  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [activeImageIndex, closeLightbox, nextImage, prevImage]);

  const categoryCounts: Record<GalleryCategory, number> = {
    all: ALL_PHOTOS.length,
    exterior: MAIN_PHOTOS.filter((p) => p.category === 'exterior').length,
    pool: MAIN_PHOTOS.filter((p) => p.category === 'pool').length,
    hearth: MAIN_PHOTOS.filter((p) => p.category === 'hearth').length,
    interior: MAIN_PHOTOS.filter((p) => p.category === 'interior').length,
    winter: WINTER_PHOTOS.length,
  };

  const renderPhotoCard = (
    photo: PhotoItem,
    idx: number,
    list: PhotoItem[],
    isWinterCard = false
  ) => (
    <div
      key={photo.id}
      role="button"
      tabIndex={0}
      aria-label={`${photo.title[lang]} – ${t.enlargeLabel}`}
      onClick={() => openLightbox(list, idx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(list, idx);
        }
      }}
      className={`group relative h-80 rounded-2xl overflow-hidden bg-zinc-200 cursor-pointer border shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        isWinterCard
          ? 'border-slate-300/90 focus-visible:ring-slate-600'
          : 'border-zinc-300/80 focus-visible:ring-[#5B7A3A]'
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        fill
        className={`object-cover ${photo.objectPosition || ''} group-hover:scale-[1.02] transition-transform duration-300 ease-out`}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
        <p className="font-serif font-bold text-base sm:text-lg text-white text-balance drop-shadow-xs mb-1.5">
          {photo.title[lang]}
        </p>
        <div className="flex items-center justify-between text-xs text-white/80">
          <span className="font-mono tabular-nums text-[11px] tracking-wider text-white/75">
            {String(idx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
          </span>
          <span className="inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[11px] font-medium">{t.enlargeLabel}</span>
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#F5F2ED] py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs font-bold tracking-widest uppercase text-[#5B7A3A] mb-3">
            {t.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-900 tracking-tight text-balance mb-4">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed text-pretty max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </header>

        {/* Cohesive Segmented Control with Mathematical Radius & Tabular Counts */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-zinc-200/70 border border-zinc-300/80 backdrop-blur-xs"
          >
            {(['all', 'exterior', 'pool', 'hearth', 'interior', 'winter'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                id={`gallery-tab-${cat}`}
                aria-selected={activeCategory === cat}
                aria-controls={cat === 'winter' ? 'gallery-winter-section' : 'gallery-photo-grid'}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveImageIndex(null);
                }}
                className={[
                  'inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all',
                  activeCategory === cat
                    ? cat === 'winter'
                      ? 'bg-slate-800 text-white shadow-xs'
                      : 'bg-[#5B7A3A] text-white shadow-xs'
                    : 'text-zinc-700 hover:text-zinc-900 hover:bg-white/60',
                ].join(' ')}
              >
                {cat === 'winter' && <Snowflake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{t.categories[cat]}</span>
                <span
                  className={[
                    'tabular-nums text-[11px] font-mono px-1.5 py-0.5 rounded-md',
                    activeCategory === cat
                      ? 'bg-black/20 text-white'
                      : 'bg-zinc-300/60 text-zinc-700',
                  ].join(' ')}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Gallery Grid (Summer, Interiors, Mehana, Spa, Exterior) */}
        {mainFilteredPhotos.length > 0 && (
          <section
            id="gallery-photo-grid"
            role="region"
            aria-label={t.title}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {mainFilteredPhotos.map((photo, idx) =>
              renderPhotoCard(photo, idx, mainFilteredPhotos, false)
            )}
          </section>
        )}

        {/* Dedicated Special Winter & Snow Section */}
        {showWinterSection && (
          <section
            id="gallery-winter-section"
            aria-labelledby="winter-section-heading"
            className="rounded-3xl bg-[#EBF0F4] border border-slate-300/90 p-6 sm:p-10 mb-16 shadow-xs"
          >
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-700 mb-3">
                <Snowflake className="w-4 h-4 text-slate-700" aria-hidden="true" />
                <span>{t.winterEyebrow}</span>
              </div>
              <h2
                id="winter-section-heading"
                className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight text-balance mb-3"
              >
                {t.winterTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-pretty max-w-2xl mx-auto">
                {t.winterSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WINTER_PHOTOS.map((photo, idx) =>
                renderPhotoCard(photo, idx, WINTER_PHOTOS, true)
              )}
            </div>
          </section>
        )}

        {/* Lightbox Modal */}
        {activeImageIndex !== null && lightboxPhotos[activeImageIndex] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhotos[activeImageIndex].title[lang]}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none"
          >
            {/* Top Bar with Index and Close */}
            <div className="w-full flex items-center justify-between max-w-7xl mx-auto z-20">
              <div className="font-mono text-xs sm:text-sm text-white/70 tabular-nums">
                <span className="text-white font-bold text-base sm:text-lg">
                  {String(activeImageIndex + 1).padStart(2, '0')}
                </span>{' '}
                /{' '}
                <span>{String(lightboxPhotos.length).padStart(2, '0')}</span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors border border-white/10"
                aria-label={t.closeLabel}
              >
                <span className="hidden sm:inline text-white/60 font-mono text-[11px]">ESC</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Center Stage with Previous/Next Controls */}
            <div className="relative w-full max-w-6xl mx-auto flex-1 flex items-center justify-center my-2 sm:my-4">
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-2 sm:left-4 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/40 hover:bg-black/60 border border-white/15 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
                aria-label={t.prevLabel}
              >
                <ChevronLeft className="w-6 h-6 -translate-x-[1px]" aria-hidden="true" />
              </button>

              <div className="relative w-full h-[62vh] sm:h-[70vh]">
                <Image
                  src={lightboxPhotos[activeImageIndex].src}
                  alt={lightboxPhotos[activeImageIndex].alt[lang]}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>

              <button
                type="button"
                onClick={nextImage}
                className="absolute right-2 sm:right-4 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/40 hover:bg-black/60 border border-white/15 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
                aria-label={t.nextLabel}
              >
                <ChevronRight className="w-6 h-6 translate-x-[1px]" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Caption Strip */}
            <div className="w-full max-w-3xl mx-auto z-20 text-center">
              <div className="px-5 py-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-white inline-block max-w-full">
                <p className="text-sm sm:text-base font-serif font-bold text-balance drop-shadow-xs">
                  {lightboxPhotos[activeImageIndex].title[lang]}
                </p>
                <p className="text-xs text-white/70 mt-0.5 text-pretty hidden sm:block">
                  {lightboxPhotos[activeImageIndex].alt[lang]}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Atmospheric Bottom CTA Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-zinc-900/10 shadow-xs">
          <div className="absolute inset-0">
            <Image
              src="/Images/House/courtyard-pool-dusk-wide.jpg"
              alt={t.title}
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/60"
            aria-hidden="true"
          />
          <div className="relative z-10 px-6 py-12 md:px-12 md:py-16 text-center max-w-2xl mx-auto text-white">
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white mb-3 text-balance drop-shadow-xs">
              {t.ctaTitle}
            </h2>
            <p className="text-white/85 text-sm sm:text-base max-w-xl mx-auto mb-8 text-pretty drop-shadow-xs">
              {t.ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/house/reserve"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B7A3A] text-white font-semibold text-sm hover:bg-[#4d6831] active:scale-[0.98] transition-all shadow-xs"
              >
                <span>{t.ctaReserve}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/house/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/30 bg-white/10 backdrop-blur-xs text-white font-semibold text-sm hover:bg-white/20 active:scale-[0.98] transition-all"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{t.ctaContact}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
