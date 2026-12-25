import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/restaurant.js';
import { WhatsAppIcon } from './Icons.jsx';

export function ReservationModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid contact number.');
      return;
    }
    if (!date) {
      setError('Please choose a preferred date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const whatsappSummary = `Hello The Urban Kitchen! I'd like to enquire about reserving a table for ${guests} guests on ${date || 'an upcoming date'} at ${time}. Name: ${name || 'Guest'}. Phone: ${phone || 'Not shared'}.${notes.trim() ? ` Notes: ${notes.trim()}` : ''}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#292520]/55 backdrop-blur-xs"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
    >
      <div
        className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto bg-[#F8F5EF] rounded-[22px] p-6 sm:p-9 shadow-2xl border border-[#292520]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close reservation form"
          className="absolute top-4 right-4 w-10 h-10 rounded-full hover:bg-[#EAE1D5] inline-flex items-center justify-center text-[#292520] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {!submitted ? (
          <>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#654735] mb-2">
              RESERVE A TABLE
            </p>
            <h2
              id="reservation-modal-title"
              className="font-serif text-[32px] font-medium text-[#292520] leading-tight"
            >
              Book Your Evening
            </h2>
            <p className="mt-2 text-[14px] text-[#827568] leading-relaxed">
              This is a demo booking preview. Submitting prepares a summary you
              can send straight via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] placeholder:text-[#827568]/65 focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] placeholder:text-[#827568]/65 focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                  >
                    Time
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent tabular-nums"
                  >
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="6:00 PM">6:00 PM</option>
                    <option value="7:30 PM">7:30 PM</option>
                    <option value="9:00 PM">9:00 PM</option>
                    <option value="10:00 PM">10:00 PM</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                  >
                    Guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent tabular-nums"
                  >
                    {['2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} Guests
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-[12px] font-medium text-[#5B5147] mb-1.5"
                >
                  Occasion or Notes (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Window seat, birthday dessert, high chair..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#292520]/15 text-[14px] text-[#292520] placeholder:text-[#827568]/65 focus:outline-none focus:ring-2 focus:ring-[#654735] focus:border-transparent resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-[13px] font-medium text-[#8B2E24]"
                >
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3.5 px-6 bg-[#493426] text-[#F8F5EF] text-[13.5px] font-medium rounded-full hover:bg-[#35251B] transition-colors cursor-pointer"
                >
                  Preview Table Request
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#1F6B45] text-[#F8F5EF] text-[13.5px] font-medium rounded-full hover:bg-[#175335] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-[#1F6B45]/12 text-[#1F6B45] inline-flex items-center justify-center mb-5">
              <Check className="w-7 h-7" strokeWidth={2} />
            </div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#654735]">
              DEMO REQUEST PREPARED
            </p>
            <h2
              id="reservation-modal-title"
              className="font-serif text-[32px] font-medium text-[#292520] mt-2 leading-tight"
            >
              We’d Love to Host You, {name}.
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5B5147] max-w-[40ch] mx-auto">
              Table enquiry preview for{' '}
              <strong className="font-medium text-[#292520]">
                {guests} guests
              </strong>{' '}
              on{' '}
              <strong className="font-medium text-[#292520] tabular-nums">
                {date}
              </strong>{' '}
              at{' '}
              <strong className="font-medium text-[#292520] tabular-nums">
                {time}
              </strong>
              . No live reservation has been stored in this demo.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1F6B45] text-[#F8F5EF] text-[13.5px] font-medium rounded-full hover:bg-[#175335] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-7 py-3.5 border border-[#493426]/25 text-[#292520] text-[13.5px] font-medium rounded-full hover:bg-[#EAE1D5] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
