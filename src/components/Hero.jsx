import { ArrowDownRight } from 'lucide-react';
import { BRAND_CONFIG, RESTAURANT_IMAGES } from '../data/restaurant.js';
import { SafeImage } from './SafeImage.jsx';

export function Hero({ onReserveClick }) {
  return (
    <section
      id="home"
      className="relative bg-[#F8F5EF] pt-24 md:pt-28 pb-16 md:pb-24 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-6">
                A LITTLE TASTE OF HAPPINESS
              </p>

              <h1 className="font-serif text-[clamp(2.75rem,5.2vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#292520] text-balance">
                Where Every Bite Feels Like{' '}
                <em className="italic font-normal text-[#654735]">Home.</em>
              </h1>

              <p className="mt-7 text-[15.5px] md:text-[16.5px] leading-[1.7] text-[#5B5147] max-w-[46ch]">
                Discover thoughtfully crafted flavours, fresh ingredients and
                unforgettable moments at The Urban Kitchen.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#493426] text-[#F8F5EF] text-[13.5px] font-medium tracking-[0.02em] rounded-full hover:bg-[#35251B] active:scale-[0.98] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={onReserveClick}
                  className="inline-flex items-center justify-center px-7 py-3.5 border border-[#493426]/30 text-[#292520] text-[13.5px] font-medium tracking-[0.02em] rounded-full hover:bg-[#EAE1D5] hover:border-[#493426]/50 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
                >
                  Book a Table
                </button>
              </div>
            </div>

            {/* Quiet Bottom Editorial Strip */}
            <div className="mt-12 lg:mt-16 pt-6 border-t border-[#292520]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#827568]">
              <span>{BRAND_CONFIG.hoursSummary}</span>
              <span aria-hidden="true" className="text-[#827568]/50">
                ·
              </span>
              <span>Illustrative Demo Showcase</span>
            </div>
          </div>

          {/* Right Photography Column */}
          <div className="lg:col-span-7 relative flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[540px] rounded-[20px] md:rounded-[24px] overflow-hidden bg-[#EAE1D5] group shadow-[0_18px_50px_rgba(41,37,32,0.08)]">
              <SafeImage
                src={RESTAURANT_IMAGES.heroTable}
                alt="Sunlit gourmet dining table at The Urban Kitchen with handmade pasta, blistered flatbread, olives, and fresh greens"
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              {/* Soft bottom gradient for crisp caption legibility */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#292520]/60 via-[#292520]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-[#F8F5EF]">
                <div>
                  <p className="font-serif text-[20px] md:text-[22px] leading-tight">
                    Seasonal Plates & Warm Table Service
                  </p>
                  <p className="text-[12px] text-[#F8F5EF]/80 mt-0.5">
                    Freshly prepared daily in our kitchen
                  </p>
                </div>
                <span className="hidden sm:inline text-[11px] tracking-[0.16em] text-[#F8F5EF]/85 whitespace-nowrap">
                  Afternoon Table
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
