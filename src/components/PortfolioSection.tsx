import { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { ContentDictionary, PortfolioItem } from '../data/content';

interface PortfolioSectionProps {
  content: ContentDictionary['portfolio'];
}

export function PortfolioSection({ content }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<'all' | 'events' | 'industrial'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems =
    filter === 'all'
      ? content.items
      : content.items.filter((item) => item.filterKey === filter);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="bg-[#F5F8FA] border-b border-[#E5EAF0] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0B7A72] tracking-wide">
              {content.kicker}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B2545] leading-tight">
              {content.heading}
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Portfolio filter"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E5EAF0] self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {content.filters.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setFilter(tab.key);
                  setLightboxIndex(null);
                }}
                className={`px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#0B2545] text-white'
                    : 'text-[#64748B] hover:text-[#0B2545]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="mt-10 rounded-2xl bg-[#0B2545] text-white p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex items-baseline gap-4">
            <span className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[#5EEAD4] tabular-nums">
              {content.highlightNumber}
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold leading-snug">
              {content.highlightTitle}
            </span>
          </div>
          <p className="lg:col-span-8 text-sm sm:text-base text-white/80 leading-relaxed lg:border-l lg:border-white/15 lg:pl-8">
            {content.highlightDescription}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-[#E5EAF0] rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative w-full aspect-[16/10] overflow-hidden bg-[#0B2545] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
                  aria-label={`${item.title} — open lightbox`}
                >
                  {!failedImages[item.id] ? (
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(item.id)}
                      className={`w-full h-full object-cover ${item.imagePositionClass ?? 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-white text-sm font-medium text-center">
                      {item.title}
                    </div>
                  )}
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0B2545]/80 text-white flex items-center justify-center opacity-90 group-hover:bg-[#13A89E] transition-colors">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                {item.caption && (
                  <p className="px-4 sm:px-6 pt-3 text-xs sm:text-sm font-medium text-[#64748B] border-b border-[#E5EAF0] pb-3 bg-[#F8FAFC]">
                    {item.caption}
                  </p>
                )}

                <div className="p-4 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0B7A72]">
                      {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.locationDate}</span>
                  </div>

                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0B2545]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#172B3A]">
                    {item.organizer}
                  </p>
                  <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                    {item.summary}
                  </p>

                  {item.isPlaceholderNote && (
                    <p className="mt-3 text-xs italic text-[#64748B]">
                      {item.isPlaceholderNote}
                    </p>
                  )}
                </div>
              </div>

              {item.externalUrl && item.externalLabel && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-2">
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#0B7A72] transition-colors"
                  >
                    <span>{item.externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B2545]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5EAF0]">
              <div className="min-w-0 pr-4">
                <p className="text-xs font-semibold text-[#0B7A72] truncate">
                  {activeItem.category} · {activeItem.locationDate}
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#0B2545] truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={content.lightboxClose}
                className="w-10 h-10 rounded-lg border border-[#E5EAF0] text-[#0B2545] hover:bg-[#F5F8FA] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#071930] aspect-[16/10] w-full flex items-center justify-center">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label={content.lightboxPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B2545]/85 text-white hover:bg-[#13A89E] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label={content.lightboxNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B2545]/85 text-white hover:bg-[#13A89E] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white">
              <p className="text-sm font-semibold text-[#0B2545]">
                {activeItem.organizer}
              </p>
              <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                {activeItem.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
