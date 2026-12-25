import { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/restaurant.js';
import { WhatsAppIcon } from './Icons.jsx';

const PARTY_SIZES = ['2 Guests', '4 Guests', '6 Guests', '8+ Guests'];
const TIME_SLOTS = ['12:30 PM', '2:00 PM', '7:30 PM', '9:00 PM'];
const OCCASIONS = ['Casual Dining', 'Family Dinner', 'Celebration'];

export function WhatsAppSection({ onReserveClick }) {
  const [partySize, setPartySize] = useState('4 Guests');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [occasion, setOccasion] = useState('Casual Dining');

  const customMessage = `Hello The Urban Kitchen! I'd like to enquire about reserving a table for ${partySize} around ${timeSlot} (${occasion}). Please share the available options.`;

  return (
    <section
      id="reserve"
      className="bg-[#EAE1D5] py-20 md:py-28 border-t border-[#292520]/8"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="bg-[#F8F5EF] rounded-[26px] border border-[#292520]/10 p-7 sm:p-10 lg:p-14 shadow-[0_18px_50px_rgba(41,37,32,0.05)] reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#1F6B45] mb-3.5">
                WHATSAPP TABLE ENQUIRY
              </p>
              <h2 className="font-serif text-[clamp(2.35rem,4.2vw,3.5rem)] font-medium leading-[1.06] text-[#292520]">
                Your Table Is Waiting.
              </h2>
              <p className="mt-5 text-[15.5px] md:text-[16.5px] leading-[1.72] text-[#5B5147] max-w-[44ch]">
                Planning a dinner, a family outing or a special celebration?
                We’d love to host you.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(customMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1F6B45] text-[#F8F5EF] text-[14px] font-medium rounded-full hover:bg-[#175335] active:scale-[0.98] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6B45] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onReserveClick}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-[#493426]/30 text-[#292520] text-[13.5px] font-medium rounded-full hover:bg-[#EAE1D5] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#654735]"
                >
                  Open Booking Form
                </button>
              </div>

              <p className="mt-4 text-[12px] text-[#827568]">
                Connects to placeholder number{' '}
                <span className="tabular-nums font-medium text-[#5B5147]">
                  +91 XXXXX XXXXX
                </span>{' '}
                with a prefilled reservation message.
              </p>
            </div>

            {/* Right Interactive Message Composer */}
            <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-[#292520]/10 space-y-6">
              <div>
                <label className="flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] text-[#827568] mb-3">
                  <Users className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Party Size</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {PARTY_SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setPartySize(size)}
                      className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                        partySize === size
                          ? 'bg-[#493426] text-[#F8F5EF]'
                          : 'bg-[#EAE1D5]/70 text-[#4A423A] hover:bg-[#EAE1D5]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] text-[#827568] mb-3">
                  <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Preferred Time</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                        timeSlot === slot
                          ? 'bg-[#493426] text-[#F8F5EF]'
                          : 'bg-[#EAE1D5]/70 text-[#4A423A] hover:bg-[#EAE1D5]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] text-[#827568] mb-3">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Occasion</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOccasion(item)}
                      className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                        occasion === item
                          ? 'bg-[#493426] text-[#F8F5EF]'
                          : 'bg-[#EAE1D5]/70 text-[#4A423A] hover:bg-[#EAE1D5]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#292520]/10">
                <p className="text-[11px] tracking-[0.14em] text-[#827568] mb-1.5">
                  Message Preview
                </p>
                <p className="font-serif italic text-[18px] leading-[1.45] text-[#493426]">
                  “{customMessage}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
