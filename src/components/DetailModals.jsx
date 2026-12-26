import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  Mountain,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Calendar,
  Utensils,
  BedDouble,
} from 'lucide-react';
import { PACKAGES, formatINR } from '../data/northBengalData';

function ModalBackdrop({ onClose, children, maxWidth = 'max-w-3xl' }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/55 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-white rounded-[28px] shadow-2xl animate-modal-in`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#E7DDD2] flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition shadow-sm cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function DestinationModal({ destination, onClose, onInspectPackage, onBookPackage }) {
  if (!destination) return null;

  const relatedPackages = PACKAGES.filter((pkg) =>
    pkg.destinations.some(
      (d) =>
        d.toLowerCase().includes(destination.name.split(' ')[0].toLowerCase()) ||
        destination.name.toLowerCase().includes(d.split(' ')[0].toLowerCase())
    )
  );

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-3xl">
      <div className="relative h-[220px] sm:h-[290px] overflow-hidden rounded-t-[28px]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute bottom-5 left-6 right-14 text-white">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[12px] font-semibold mb-2">
            <Star className="w-3.5 h-3.5 fill-[#FFAE42] text-[#FFAE42]" />
            {destination.rating} ({destination.reviews} traveler reviews)
          </div>
          <h3 className="text-[28px] sm:text-[34px] font-bold leading-tight">
            {destination.name}
          </h3>
          <p className="text-white/85 text-[14px] mt-0.5">{destination.tagline}</p>
        </div>
      </div>

      <div className="p-6 sm:p-7 space-y-6">
        {/* Quick Metadata Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3">
            <p className="text-[11px] font-bold uppercase text-[#8C847C]">Altitude</p>
            <p className="text-[14px] font-bold text-[#141414] mt-0.5 flex items-center gap-1">
              <Mountain className="w-3.5 h-3.5 text-[#E55B2D]" /> {destination.altitude}
            </p>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3">
            <p className="text-[11px] font-bold uppercase text-[#8C847C]">From NJP / IXB</p>
            <p className="text-[13.5px] font-bold text-[#141414] mt-0.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#E55B2D] shrink-0" />
              <span className="truncate">{destination.distanceFromNJP}</span>
            </p>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3">
            <p className="text-[11px] font-bold uppercase text-[#8C847C]">Best Time</p>
            <p className="text-[13.5px] font-bold text-[#141414] mt-0.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#E55B2D] shrink-0" /> {destination.bestSeason}
            </p>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3">
            <p className="text-[11px] font-bold uppercase text-[#8C847C]">Starts From</p>
            <p className="text-[15px] font-extrabold text-[#E55B2D] mt-0.5">
              {formatINR(destination.startingPrice)}
            </p>
          </div>
        </div>

        <div>
          <p className="text-[14.5px] text-[#3F3B37] leading-relaxed">
            {destination.description}
          </p>
          <p className="text-[13px] text-[#6D6761] mt-2">
            <strong className="text-[#141414]">Best suited for:</strong> {destination.idealFor}
          </p>
        </div>

        {/* Highlights */}
        <div>
          <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-3">
            Must-Do Experiences
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {destination.highlights.map((hl) => (
              <div
                key={hl}
                className="flex items-start gap-2.5 text-[13.5px] text-[#2F2C29] bg-[#FFFBF6] border border-[#EFE6DC] rounded-xl px-3.5 py-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#2B8A5B] shrink-0 mt-0.5" />
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Packages */}
        <div>
          <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-3">
            Packages Covering {destination.name}
          </h4>
          <div className="space-y-3">
            {(relatedPackages.length > 0 ? relatedPackages : PACKAGES.slice(0, 2)).map(
              (pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border border-[#EAE0D5] bg-white hover:border-[#E55B2D]/40 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-[#141414] truncate">
                        {pkg.title}
                      </p>
                      <p className="text-[12.5px] text-[#6D6761]">
                        {pkg.duration} · {formatINR(pkg.pricePerPerson)}/person
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        onClose();
                        onInspectPackage(pkg);
                      }}
                      className="px-3.5 py-2 rounded-full border border-[#E0D6CA] text-[12.5px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                    >
                      Itinerary
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        onBookPackage(pkg);
                      }}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#141414] text-white text-[12.5px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer"
                    >
                      Send Inquiry <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function PackageDetailModal({ pkg, onClose, onBook }) {
  if (!pkg) return null;

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-3xl">
      <div className="relative h-[220px] sm:h-[270px] overflow-hidden rounded-t-[28px]">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-5 left-6 right-14 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-2 text-[12px] font-semibold">
            <span className="bg-[#E55B2D] px-3 py-1 rounded-full">{pkg.badge}</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {pkg.duration}
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#FFAE42] text-[#FFAE42]" /> {pkg.rating}
            </span>
          </div>
          <h3 className="text-[24px] sm:text-[31px] font-bold leading-tight">{pkg.title}</h3>
          <p className="text-white/85 text-[13.5px] mt-1 inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#FF9B75]" /> {pkg.destinations.join(' → ')}
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-7 space-y-6">
        {/* Core Info Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3.5 flex items-center gap-3">
            <BedDouble className="w-5 h-5 text-[#E55B2D] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase text-[#8C847C]">Accommodation</p>
              <p className="text-[13px] font-bold text-[#141414] truncate">{pkg.stayType}</p>
            </div>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3.5 flex items-center gap-3">
            <Utensils className="w-5 h-5 text-[#E55B2D] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase text-[#8C847C]">Meal Plan</p>
              <p className="text-[13px] font-bold text-[#141414] truncate">{pkg.mealPlan}</p>
            </div>
          </div>
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#EFE6DC] p-3.5 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#E55B2D] shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase text-[#8C847C]">Pickup / Drop</p>
              <p className="text-[13px] font-bold text-[#141414] truncate">{pkg.pickup}</p>
            </div>
          </div>
        </div>

        {/* Day by Day Timeline */}
        <div>
          <h4 className="text-[14px] font-bold uppercase tracking-wider text-[#141414] mb-4">
            Day-by-Day Itinerary
          </h4>
          <div className="space-y-4">
            {pkg.itinerary.map((step) => (
              <div key={step.day} className="flex gap-4">
                <div className="flex flex-col items-center shrink-0">
                  <span className="w-9 h-9 rounded-full bg-[#141414] text-white text-[12px] font-bold flex items-center justify-center">
                    D{step.day}
                  </span>
                  {step.day < pkg.itinerary.length && (
                    <span className="w-px flex-1 bg-[#E5D9CC] mt-1.5" />
                  )}
                </div>
                <div className="pb-2">
                  <h5 className="text-[15px] font-bold text-[#141414]">{step.title}</h5>
                  <p className="text-[13.5px] text-[#5C5955] leading-relaxed mt-1">
                    {step.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inclusions / Exclusions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#F2FBF6] border border-[#D4EFE0] rounded-2xl p-4">
            <h5 className="text-[12.5px] font-bold uppercase tracking-wider text-[#1F7048] mb-2.5">
              What’s Included
            </h5>
            <ul className="space-y-1.5 text-[13px] text-[#28382F]">
              {pkg.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2B8A5B] shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FFF6F3] border border-[#F6DDD3] rounded-2xl p-4">
            <h5 className="text-[12.5px] font-bold uppercase tracking-wider text-[#B6401B] mb-2.5">
              Excluded
            </h5>
            <ul className="space-y-1.5 text-[13px] text-[#4B342B]">
              {pkg.exclusions.map((exc) => (
                <li key={exc} className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-[#CC5128] shrink-0 mt-0.5" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky-like Footer Action */}
        <div className="pt-4 border-t border-[#EFE6DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] text-[#7A746E]">
              Next batch: <strong className="text-[#141414]">{pkg.nextBatch}</strong>
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-[26px] font-extrabold text-[#141414]">
                {formatINR(pkg.pricePerPerson)}
              </span>
              <span className="text-[12.5px] text-[#6D6761]">/ person</span>
              <span className="text-[12.5px] line-through text-[#9A938B] ml-1">
                {formatINR(pkg.originalPrice)}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              onBook(pkg);
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] text-white text-[14.5px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer shadow-md"
          >
            <span>Send Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
}
