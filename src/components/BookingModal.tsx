import React, { useState } from 'react';

interface BookingModalProps {
  hotelName: string;
  price: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  hotelName,
  price,
  onClose,
  onConfirm,
}) => {
  const [guests, setGuests] = useState('2 Guests');
  const [dates, setDates] = useState('Jun 12 - Jun 18');
  const [booked, setBooked] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
    setTimeout(() => {
      onConfirm();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 space-y-6 relative border border-white/10 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#859490] hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {booked ? (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-[#2dd4bf]/20 text-[#57f1db] flex items-center justify-center mx-auto border border-[#2dd4bf]/40">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h2 className="font-sora text-2xl font-bold text-white">Reservation Confirmed!</h2>
            <p className="font-geist text-sm text-[#bacac5]">
              Your luxury booking at <span className="text-white font-semibold">{hotelName}</span> is confirmed. Confirmation details sent to your email.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <span className="font-mono-code text-xs text-[#57f1db] uppercase tracking-wider">
                Instant Luxury Booking
              </span>
              <h2 className="font-sora text-2xl font-bold text-white">{hotelName}</h2>
              <p className="font-geist text-sm text-[#bacac5]">Rate: {price}</p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-code text-xs text-[#bacac5] mb-1">
                  Dates
                </label>
                <input
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  className="w-full bg-[#171c25] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#57f1db]"
                />
              </div>

              <div>
                <label className="block font-mono-code text-xs text-[#bacac5] mb-1">
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-[#171c25] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#57f1db]"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>

              <div className="p-4 bg-[#1b2029] rounded-xl border border-white/5 space-y-2 font-mono-code text-xs">
                <div className="flex justify-between text-[#bacac5]">
                  <span>Nightly Rate</span>
                  <span>{price}</span>
                </div>
                <div className="flex justify-between text-[#bacac5]">
                  <span>AI VIP Access Perks</span>
                  <span className="text-[#57f1db]">Included</span>
                </div>
                <div className="flex justify-between text-white font-bold pt-2 border-t border-white/5 text-sm">
                  <span>Total Est.</span>
                  <span>$2,880</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full horizon-gradient-bg text-black font-sora font-bold py-3.5 rounded-xl text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all"
              >
                Confirm Luxury Reservation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
