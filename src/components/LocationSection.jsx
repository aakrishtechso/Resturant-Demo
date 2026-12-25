import { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, Navigation, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/restaurant.js';

export function LocationSection() {
  const [showMapNotice, setShowMapNotice] = useState(false);

  useEffect(() => {
    if (!showMapNotice) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowMapNotice(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showMapNotice]);

  return (
    <section id="contact" className="bg-[#F8F5EF] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Details */}
          <div className="lg:col-span-5 flex flex-col justify-between reveal">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-3.5">
                VISIT US
              </p>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#292520]">
                Come Find Your Happy Place.
              </h2>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#5B5147] max-w-[44ch]">
                Location, contact number, and map details below are sample
                placeholders ready to be replaced with your restaurant’s real
                address and Google Maps link.
              </p>

              <div className="mt-9 divide-y divide-[#292520]/10 border-y border-[#292520]/10">
                <div className="py-5 flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#654735] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.12em] text-[#827568]">
                      Address Placeholder
                    </p>
                    <p className="mt-1 text-[15px] text-[#292520] leading-relaxed">
                      {BRAND_CONFIG.addressPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Clock
                    className="w-5 h-5 text-[#654735] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.12em] text-[#827568]">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-[15px] text-[#292520] tabular-nums">
                      {BRAND_CONFIG.hoursSummary}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#827568]">
                      {BRAND_CONFIG.lastOrderNote}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#654735] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.12em] text-[#827568]">
                      Contact Number Placeholder
                    </p>
                    <p className="mt-1 text-[15px] text-[#292520] tabular-nums">
                      {BRAND_CONFIG.phonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-[#654735] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.12em] text-[#827568]">
                      Email Placeholder
                    </p>
                    <p className="mt-1 text-[15px] text-[#292520]">
                      {BRAND_CONFIG.emailPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowMapNotice(true)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#493426] text-[#F8F5EF] text-[13.5px] font-medium rounded-full hover:bg-[#35251B] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
              >
                <Navigation className="w-4 h-4" strokeWidth={1.75} />
                <span>Get Directions</span>
              </button>
            </div>
          </div>

          {/* Right: Tasteful Architectural Map Placeholder */}
          <div className="lg:col-span-7 flex reveal reveal-delay-1">
            <div className="relative w-full min-h-[380px] lg:min-h-full rounded-[22px] overflow-hidden bg-[#EAE1D5] border border-[#292520]/10 flex flex-col items-center justify-center p-8">
              {/* Subtle SVG Architectural Street Grid Motif */}
              <svg
                viewBox="0 0 800 560"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
                aria-hidden="true"
              >
                <rect width="800" height="560" fill="#EAE1D5" />
                <g stroke="#C8B9A6" strokeWidth="1.5" fill="none">
                  <path d="M-20 120 Q 220 150 420 90 T 820 140" />
                  <path d="M-20 280 Q 200 240 410 295 T 820 245" />
                  <path d="M-20 430 Q 260 390 480 445 T 820 410" />
                  <path d="M140 -20 L 180 580" />
                  <path d="M310 -20 Q 340 240 290 580" />
                  <path d="M510 -20 Q 470 250 540 580" />
                  <path d="M680 -20 L 650 580" />
                </g>
                <g stroke="#D9CEC0" strokeWidth="12" fill="none" opacity="0.65">
                  <path d="M-20 220 L 820 340" />
                  <path d="M395 -20 L 425 580" />
                </g>
                <circle
                  cx="412"
                  cy="275"
                  r="64"
                  fill="#DFD3C3"
                  opacity="0.45"
                />
                <circle
                  cx="412"
                  cy="275"
                  r="112"
                  fill="none"
                  stroke="#B8A692"
                  strokeDasharray="4 6"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Center Locator Card */}
              <div className="relative z-10 max-w-[360px] w-full bg-[#F8F5EF]/95 backdrop-blur-sm rounded-[18px] p-7 text-center border border-[#292520]/10 shadow-[0_18px_45px_rgba(41,37,32,0.08)]">
                <div className="w-12 h-12 rounded-full bg-[#493426] text-[#F8F5EF] inline-flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#827568]">
                  GOOGLE MAPS PLACEHOLDER
                </p>
                <h3 className="font-serif text-[26px] font-medium text-[#292520] mt-1.5">
                  The Urban Kitchen
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#5B5147] mt-2">
                  No real street address or live map pin is attached to this
                  demo preview. Connect your Google Maps embed here upon launch.
                </p>
                <button
                  type="button"
                  onClick={() => setShowMapNotice(true)}
                  className="mt-5 text-[13px] font-medium text-[#493426] underline underline-offset-4 hover:text-[#654735] cursor-pointer"
                >
                  Preview Map Setup Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Demo Directions Notice Modal */}
      {showMapNotice && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#292520]/50 backdrop-blur-xs"
          onClick={() => setShowMapNotice(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-notice-title"
        >
          <div
            className="relative max-w-[440px] w-full bg-[#F8F5EF] rounded-[20px] p-7 shadow-2xl border border-[#292520]/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowMapNotice(false)}
              aria-label="Close notice"
              className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#EAE1D5] inline-flex items-center justify-center text-[#292520] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#654735] mb-2">
              DEMO PREVIEW NOTICE
            </p>
            <h3
              id="map-notice-title"
              className="font-serif text-[28px] font-medium text-[#292520] leading-tight"
            >
              Google Maps Placeholder
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5B5147]">
              This showcase uses fictional branding and does not point to a real
              restaurant location. In your live website, the{' '}
              <strong className="font-medium text-[#292520]">
                Get Directions
              </strong>{' '}
              button links straight to your verified Google Maps pin.
            </p>
            <button
              type="button"
              onClick={() => setShowMapNotice(false)}
              className="mt-6 w-full py-3 rounded-full bg-[#493426] text-[#F8F5EF] text-[13.5px] font-medium hover:bg-[#35251B] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
