import { Star } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '../data/restaurant.js';

export function ReviewsSection() {
  return (
    <section className="bg-[#EAE1D5] py-20 md:py-28 border-y border-[#292520]/8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14 reveal">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-3.5">
              GUEST IMPRESSIONS
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#292520]">
              Good Food. Happier People.
            </h2>
          </div>

          <p className="text-[13.5px] leading-[1.6] text-[#6E6155] max-w-[38ch]">
            Illustrative demo reviews displaying how authentic guest feedback
            appears within this restaurant showcase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {DEMO_TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              className={`bg-[#F8F5EF] rounded-[20px] p-7 sm:p-8 border border-[#292520]/8 flex flex-col justify-between reveal reveal-delay-${idx + 1}`}
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#654735] mb-6"
                  aria-label={`${item.rating} out of 5 stars (sample rating)`}
                >
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#654735]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="font-serif text-[23px] sm:text-[25px] leading-[1.35] text-[#292520]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-[#292520]/10">
                <p className="text-[14px] font-semibold text-[#292520]">
                  {item.author}
                </p>
                <div className="mt-1 flex items-center gap-2 text-[12px] text-[#827568]">
                  <span>{item.occasion}</span>
                  <span aria-hidden="true">·</span>
                  <span>Illustrative Demo Review</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
