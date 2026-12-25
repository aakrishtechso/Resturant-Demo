import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../data/restaurant.js';
import { WhatsAppIcon } from './Icons.jsx';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onReserveClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#292520]/10 shadow-[0_1px_16px_rgba(41,37,32,0.05)]'
            : 'bg-[#F8F5EF]/90 backdrop-blur-sm border-b border-[#292520]/5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-[76px] flex items-center justify-between gap-6">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            className="flex flex-col shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8F5EF] rounded-sm"
          >
            <span className="font-serif text-[19px] md:text-[22px] font-semibold tracking-[0.08em] text-[#292520] leading-none whitespace-nowrap">
              THE URBAN KITCHEN
            </span>
            <span className="text-[10px] font-medium tracking-[0.2em] text-[#827568] mt-1 leading-none whitespace-nowrap">
              {BRAND_CONFIG.tagline}
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13.5px] font-medium text-[#4A423A] hover:text-[#292520] transition-colors whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#654735] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              title="Enquire on WhatsApp"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1F6B45]/25 text-[#1F6B45] hover:bg-[#1F6B45] hover:text-[#F8F5EF] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6B45]"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>

            <button
              type="button"
              onClick={onReserveClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#493426] text-[#F8F5EF] text-[13px] font-medium tracking-[0.02em] rounded-full hover:bg-[#35251B] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
            >
              Reserve a Table
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#292520] hover:bg-[#EAE1D5]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#292520]/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-full max-w-[340px] bg-[#F8F5EF] shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#292520]/10">
              <div className="flex flex-col">
                <span className="font-serif text-[19px] font-semibold tracking-[0.07em] text-[#292520]">
                  THE URBAN KITCHEN
                </span>
                <span className="text-[10px] tracking-[0.18em] text-[#827568] mt-0.5">
                  {BRAND_CONFIG.tagline}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#292520] hover:bg-[#EAE1D5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-[28px] text-[#292520] hover:text-[#654735] py-3 border-b border-[#292520]/8 transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-[#827568] text-sm font-sans">→</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="w-full py-3.5 px-6 bg-[#493426] text-[#F8F5EF] text-sm font-medium rounded-full hover:bg-[#35251B] transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 bg-[#1F6B45] text-[#F8F5EF] text-sm font-medium rounded-full hover:bg-[#175335] transition-colors inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
            <p className="text-center text-xs text-[#827568] pt-2">
              {BRAND_CONFIG.hoursSummary}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
