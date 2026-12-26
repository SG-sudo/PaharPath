import React from 'react';
import { X, Calendar, MapPin, Users, Trash2, Compass } from 'lucide-react';
import { formatINR } from '../data/northBengalData';

export default function MyBookingsDrawer({
  isOpen,
  bookings,
  onClose,
  onCancelBooking,
  onStartNewBooking,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#EFE6DC] flex items-center justify-between">
          <div>
            <h3 className="text-[19px] font-bold text-[#141414]">My Trip Inquiries</h3>
            <p className="text-[12.5px] text-[#7A746E]">
              {bookings.length} saved inquir{bookings.length === 1 ? 'y' : 'ies'} locally
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-[#E7DDD2] flex items-center justify-center hover:bg-[#FFF5EA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF4EB] text-[#E55B2D] flex items-center justify-center mx-auto mb-3">
                <Compass className="w-6 h-6" />
              </div>
              <p className="text-[16px] font-bold text-[#141414]">No inquiries sent yet</p>
              <p className="text-[13.5px] text-[#6D6761] mt-1">
                Explore Darjeeling, Dooars, or Sandakphu packages to lock your travel dates.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onStartNewBooking();
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#141414] text-white text-[13.5px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer"
              >
                Plan a Trip
              </button>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.refId}
                className="bg-[#FFFBF6] rounded-2xl border border-[#EAE0D5] p-4 space-y-3"
              >
                <div className="flex gap-3">
                  <img
                    src={b.image}
                    alt={b.packageTitle}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-[#E55B2D]">
                        {b.refId}
                      </span>
                      <span className="text-[10.5px] font-bold bg-[#EBF7F0] text-[#1F7048] px-2 py-0.5 rounded-full">
                        Inquiry Sent
                      </span>
                    </div>
                    <h4 className="text-[14.5px] font-bold text-[#141414] truncate mt-0.5">
                      {b.packageTitle}
                    </h4>
                    <p className="text-[12px] text-[#6D6761]">{b.duration}</p>
                  </div>
                </div>

                <div className="text-[12.5px] text-[#4A4540] space-y-1 pt-2 border-t border-[#EFE6DC]">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E55B2D]" /> {b.travelDate}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E55B2D]" /> {b.pickup}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#E55B2D]" /> {b.guestsLabel} · {b.vehicle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EFE6DC]">
                  <div>
                    <p className="text-[11px] text-[#7A746E]">Total Estimate</p>
                    <p className="text-[16px] font-extrabold text-[#141414]">
                      {formatINR(b.grandTotal)}
                    </p>
                  </div>
                  <button
                    onClick={() => onCancelBooking(b.refId)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#C83E18] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
