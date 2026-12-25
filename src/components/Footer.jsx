import { useState } from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/restaurant.js';
import { WhatsAppIcon } from './Icons.jsx';

export function Footer() {
  const [socialToast, setSocialToast] = useState(null);

  const handleSocialPlaceholder = (platform) => {
    setSocialToast(
      `${platform} link placeholder — connect your restaurant’s profile before launch.`
    );
    window.setTimeout(() => setSocialToast(null), 3500);
  };

  return (
    <footer className="bg-[#292520] text-[#EAE1D5] pt-16 md:pt-20 pb-24 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F8F5EF]/10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex flex-col">
              <span className="font-serif text-[26px] font-semibold tracking-[0.07em] text-[#F8F5EF] leading-none">
                THE URBAN KITCHEN
              </span>
              <span className="text-[11px] tracking-[0.2em] text-[#C8B9A6] mt-2">
                {BRAND_CONFIG.tagline}
              </span>
            </a>

            <p className="mt-5 text-[14.5px] leading-[1.7] text-[#C8B9A6] max-w-[38ch]">
              Thoughtfully crafted plates, comforting coffee, and warm
              hospitality designed to make every gathering feel effortlessly at
              home.
            </p>

            <p className="mt-6 font-serif italic text-[20px] text-[#F8F5EF]">
              {BRAND_CONFIG.footerTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#C8B9A6] mb-5">
              EXPLORE
            </h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a
                  href="#home"
                  className="text-[#EAE1D5] hover:text-[#F8F5EF] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="text-[#EAE1D5] hover:text-[#F8F5EF] transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#menu"
                  className="text-[#EAE1D5] hover:text-[#F8F5EF] transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-[#EAE1D5] hover:text-[#F8F5EF] transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-[#EAE1D5] hover:text-[#F8F5EF] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#C8B9A6] mb-5">
              CONTACT & HOURS
            </h3>
            <div className="space-y-3 text-[14px] text-[#EAE1D5]/90 leading-relaxed">
              <p>{BRAND_CONFIG.addressPlaceholder}</p>
              <p className="tabular-nums">{BRAND_CONFIG.phonePlaceholder}</p>
              <p>{BRAND_CONFIG.emailPlaceholder}</p>
              <p className="pt-2 text-[#C8B9A6] text-[13px] tabular-nums">
                {BRAND_CONFIG.hoursSummary}
              </p>
            </div>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#C8B9A6] mb-5">
              CONNECT
            </h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Instagram')}
                aria-label="Instagram placeholder link"
                className="w-10 h-10 rounded-full border border-[#F8F5EF]/20 text-[#EAE1D5] hover:bg-[#F8F5EF] hover:text-[#292520] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Facebook')}
                aria-label="Facebook placeholder link"
                className="w-10 h-10 rounded-full border border-[#F8F5EF]/20 text-[#EAE1D5] hover:bg-[#F8F5EF] hover:text-[#292520] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Facebook className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire on WhatsApp"
                className="w-10 h-10 rounded-full border border-[#1F6B45]/60 bg-[#1F6B45]/25 text-[#AEE3C6] hover:bg-[#1F6B45] hover:text-[#F8F5EF] inline-flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
            {socialToast && (
              <p
                role="status"
                className="mt-4 text-[12px] leading-snug text-[#D8C7B4]"
              >
                {socialToast}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#A89A8C]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights
            reserved.
          </p>
          <p className="text-center sm:text-right">
            Illustrative Demo Website · Fictional branding, sample prices &
            reviews
          </p>
        </div>
      </div>
    </footer>
  );
}
