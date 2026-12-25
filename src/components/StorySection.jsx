import { RESTAURANT_IMAGES } from '../data/restaurant.js';
import { SafeImage } from './SafeImage.jsx';

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Fresh Ingredients',
    description:
      'Seasonal produce, artisanal cheeses, and aromatic whole spices chosen each morning for honest flavour.',
  },
  {
    number: '02',
    title: 'Crafted With Love',
    description:
      'Every sauce, dough, and brew is patiently prepared from scratch in our sunlit open kitchen.',
  },
  {
    number: '03',
    title: 'Memorable Experiences',
    description:
      'Warm hospitality, soft acoustics, and comforting plates designed to bring people closer around the table.',
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="bg-[#EAE1D5] py-20 md:py-28 border-y border-[#292520]/8"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Staggered Editorial Dual Imagery */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5 items-end reveal">
            <div className="col-span-7 overflow-hidden rounded-[18px] bg-[#DFD3C3] aspect-[4/5] group shadow-[0_12px_32px_rgba(41,37,32,0.06)]">
              <SafeImage
                src={RESTAURANT_IMAGES.interior}
                alt="Warm ivory dining room interior at The Urban Kitchen with light oak tables and linen curtains"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>

            <div className="col-span-5 space-y-4">
              <div className="overflow-hidden rounded-[18px] bg-[#DFD3C3] aspect-[4/5] group shadow-[0_12px_32px_rgba(41,37,32,0.06)]">
                <SafeImage
                  src={RESTAURANT_IMAGES.chefKitchen}
                  alt="Chef hands garnishing a seasonal dish with delicate herbs in The Urban Kitchen open kitchen"
                  objectPosition="55% 25%"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <p className="text-[12px] leading-relaxed text-[#654735] pr-1">
                From calm morning light to lively evening dinners, every corner
                feels unhurried.
              </p>
            </div>
          </div>

          {/* Right: Editorial Narrative & Highlights */}
          <div className="lg:col-span-6 reveal reveal-delay-1">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-4">
              OUR STORY
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#292520]">
              More Than Just Good Food.
            </h2>

            <p className="mt-6 text-[15.5px] md:text-[16.5px] leading-[1.75] text-[#4A423A] max-w-[54ch]">
              At The Urban Kitchen, we believe great food brings people
              together. From comforting classics to exciting new flavours, every
              dish is prepared with care, quality ingredients and a passion for
              good taste.
            </p>

            {/* Three Refined Highlights separated by hairline dividers */}
            <div className="mt-10 divide-y divide-[#292520]/12 border-t border-b border-[#292520]/12">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="py-5 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 font-serif text-[17px] italic text-[#654735] tabular-nums">
                    {item.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-serif text-[23px] font-medium text-[#292520] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#5B5147] max-w-[48ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
