import { ArrowRight } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurant.js';
import { SafeImage } from './SafeImage.jsx';

export function HighlightSection() {
  return (
    <section className="bg-[#2D231C] text-[#F8F5EF] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 reveal">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#D8C7B4] mb-4">
              GATHER AROUND THE TABLE
            </p>
            <h2 className="font-serif text-[clamp(2.3rem,4.1vw,3.5rem)] font-medium leading-[1.06] text-[#F8F5EF]">
              Something Delicious Is Waiting.
            </h2>
            <p className="mt-6 text-[15.5px] md:text-[16.5px] leading-[1.72] text-[#E6DBD0]/85 max-w-[44ch]">
              Good food deserves a special moment. Bring your friends, gather
              your family and make every visit memorable.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#F8F5EF] text-[#292520] text-[13.5px] font-medium tracking-[0.02em] rounded-full hover:bg-[#EAE1D5] active:scale-[0.98] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAE1D5]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 reveal reveal-delay-1">
            <div className="relative rounded-[22px] overflow-hidden aspect-[16/10] bg-[#3B2E24] group shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
              <SafeImage
                src={RESTAURANT_IMAGES.margheritaPizza}
                alt="Freshly baked wood-fired sourdough Margherita pizza straight from the oven at The Urban Kitchen"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#292520]/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
