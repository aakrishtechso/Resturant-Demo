import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from './data/restaurant.js';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { StorySection } from './components/StorySection.jsx';
import { MenuSection } from './components/MenuSection.jsx';
import { HighlightSection } from './components/HighlightSection.jsx';
import { GallerySection } from './components/GallerySection.jsx';
import { ReviewsSection } from './components/ReviewsSection.jsx';
import { LocationSection } from './components/LocationSection.jsx';
import { WhatsAppSection } from './components/WhatsAppSection.jsx';
import { Footer } from './components/Footer.jsx';
import { ReservationModal } from './components/ReservationModal.jsx';
import { WhatsAppIcon } from './components/Icons.jsx';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);

  // Subtle IntersectionObserver scroll reveal (compositor-only opacity + transform)
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    // Safety guarantee: ensure no element stays hidden if user jumps fast
    const fallbackTimer = window.setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
          el.classList.add('is-visible');
        }
      });
    }, 800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#292520] flex flex-col">
      <Navbar onReserveClick={() => setReservationOpen(true)} />

      <main className="flex-1">
        <Hero onReserveClick={() => setReservationOpen(true)} />
        <StorySection />
        <MenuSection />
        <HighlightSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <WhatsAppSection onReserveClick={() => setReservationOpen(true)} />
      </main>

      <Footer />

      {/* Slim Mobile Sticky Action Bar (54px + 64px top bar = 118px <= 15% of 812px viewport) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#F8F5EF]/95 backdrop-blur-md border-t border-[#292520]/10 px-4 py-2 flex items-center gap-2.5 h-[54px]">
        <button
          type="button"
          onClick={() => setReservationOpen(true)}
          className="flex-1 h-9 bg-[#493426] text-[#F8F5EF] text-[12.5px] font-medium rounded-full hover:bg-[#35251B] transition-colors whitespace-nowrap"
        >
          Reserve a Table
        </button>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-9 bg-[#1F6B45] text-[#F8F5EF] text-[12.5px] font-medium rounded-full hover:bg-[#175335] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
