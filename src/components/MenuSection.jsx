import { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  buildWhatsAppUrl,
} from '../data/restaurant.js';
import { CulinaryEmblem, WhatsAppIcon } from './Icons.jsx';
import { SafeImage } from './SafeImage.jsx';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedDish) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDish]);

  return (
    <section id="menu" className="bg-[#F8F5EF] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12 reveal">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-3.5">
              SIGNATURE MENU
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#292520]">
              A Menu Worth Falling For.
            </h2>
          </div>

          <p className="text-[13.5px] leading-[1.6] text-[#827568] max-w-[36ch]">
            All menu items and INR prices shown below are illustrative demo
            content crafted for preview purposes.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-10 border-b border-[#292520]/10"
        >
          {MENU_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((item) => item.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF] ${
                  isActive
                    ? 'bg-[#493426] text-[#F8F5EF]'
                    : 'bg-transparent text-[#5B5147] hover:bg-[#EAE1D5] hover:text-[#292520]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isActive ? 'text-[#F8F5EF]/75' : 'text-[#827568]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Uniform Editorial Menu Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedDish(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDish(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${item.name}, ₹${item.price}`}
              className="group flex flex-col bg-[#FAF8F3] rounded-[18px] overflow-hidden border border-[#292520]/8 hover:border-[#654735]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(41,37,32,0.07)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735]"
            >
              {/* Visual Frame: Authentic Photography or Fine-Dining Engraved Emblem Card */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE1D5]">
                {item.image ? (
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    objectPosition={item.imagePosition ?? 'center center'}
                    scale={item.imageScale}
                    origin={item.imageOrigin}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE8DD] via-[#EAE1D5] to-[#E3D8C9] text-[#654735] p-6 relative">
                    <div className="w-24 h-24 rounded-full border border-[#654735]/20 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <CulinaryEmblem
                        motif={item.motif ?? 'flatbread'}
                        className="w-12 h-12 text-[#654735]"
                      />
                    </div>
                    <span className="mt-4 text-[11px] tracking-[0.2em] text-[#827568]">
                      {item.servingNote ?? item.category}
                    </span>
                    <span className="font-serif italic text-[13px] text-[#654735]/75 mt-1">
                      Sample Dish Card
                    </span>
                  </div>
                )}
              </div>

              {/* Card Copy */}
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-center gap-2 text-[11.5px] text-[#827568] mb-2">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.dietary}</span>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[23px] font-medium text-[#292520] leading-snug group-hover:text-[#654735] transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-sans text-[15.5px] font-semibold text-[#493426] tabular-nums shrink-0">
                    ₹{item.price}
                  </span>
                </div>

                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B5147] flex-1">
                  {item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#292520]/8 flex items-center justify-between text-[12.5px] text-[#654735]">
                  <span className="font-medium">
                    {item.servingNote ?? 'Freshly Prepared'}
                  </span>
                  <span className="inline-flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity">
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#292520]/55 backdrop-blur-xs"
          onClick={() => setSelectedDish(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <div
            className="relative w-full max-w-[600px] bg-[#F8F5EF] rounded-[22px] overflow-hidden shadow-2xl border border-[#292520]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F8F5EF]/90 backdrop-blur-sm text-[#292520] hover:bg-[#EAE1D5] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE1D5]">
              {selectedDish.image ? (
                <SafeImage
                  src={selectedDish.image}
                  alt={selectedDish.imageAlt ?? selectedDish.name}
                  objectPosition={selectedDish.imagePosition ?? 'center center'}
                  scale={selectedDish.imageScale}
                  origin={selectedDish.imageOrigin}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE8DD] to-[#E2D6C5] text-[#654735]">
                  <div className="w-28 h-28 rounded-full border border-[#654735]/20 flex items-center justify-center">
                    <CulinaryEmblem
                      motif={selectedDish.motif ?? 'flatbread'}
                      className="w-14 h-14"
                    />
                  </div>
                  <span className="mt-4 text-xs tracking-[0.2em] text-[#827568]">
                    {selectedDish.servingNote ?? selectedDish.category}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-[#827568] mb-2">
                <span>{selectedDish.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedDish.dietary}</span>
                <span aria-hidden="true">·</span>
                <span>Illustrative Demo Price</span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h3
                  id="dish-modal-title"
                  className="font-serif text-[30px] font-medium text-[#292520] leading-tight"
                >
                  {selectedDish.name}
                </h3>
                <span className="font-sans text-[19px] font-semibold text-[#493426] tabular-nums shrink-0">
                  ₹{selectedDish.price}
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#4A423A]">
                {selectedDish.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello The Urban Kitchen! I'd like to enquire about a table and try the ${selectedDish.name} (₹${selectedDish.price}). Please share availability.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1F6B45] text-[#F8F5EF] text-[13.5px] font-medium rounded-full hover:bg-[#175335] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Ask About This Dish</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="inline-flex items-center justify-center px-6 py-3 border border-[#493426]/25 text-[#292520] text-[13.5px] font-medium rounded-full hover:bg-[#EAE1D5] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
