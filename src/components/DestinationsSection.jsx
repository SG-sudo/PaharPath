import React, { useState } from 'react';
import { Mountain, Clock, Star, ArrowUpRight, Sparkles } from 'lucide-react';
import { DESTINATIONS, DESTINATION_REGIONS, formatINR } from '../data/northBengalData';

export default function DestinationsSection({ onSelectDestination }) {
  const [activeRegion, setActiveRegion] = useState('all');

  const filtered =
    activeRegion === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === activeRegion);

  return (
    <section id="destinations" className="py-16 sm:py-22 bg-white border-y border-[#EFE6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4EB] border border-[#F5DACB] text-[#E55B2D] text-[12px] font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3 h-3" /> Popular Destinations
            </span>
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] text-[#141414] leading-[1.16]">
              From Misty Tea Hills to{' '}
              <span className="font-script font-normal text-[#E55B2D] text-[34px] sm:text-[46px]">
                Wild Dooars
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] text-[#5C5955]">
              Discover 8 signature North Bengal locations curated with realistic drive times from NJP Station &amp; Bagdogra Airport (IXB).
            </p>
          </div>

          {/* Region Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {DESTINATION_REGIONS.map((reg) => {
              const active = activeRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  onClick={() => setActiveRegion(reg.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#141414] text-white shadow-sm'
                      : 'bg-[#FFF7EF] text-[#3F3B37] border border-[#EDE3D8] hover:border-[#141414]/35'
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((dest) => (
            <article
              key={dest.id}
              onClick={() => onSelectDestination(dest)}
              className="group bg-[#FFFBF6] rounded-[26px] border border-[#EFE6DC] overflow-hidden hover:border-[#E55B2D]/40 hover:shadow-[0_22px_45px_-24px_rgba(20,20,20,0.22)] transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/92 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11.5px] font-bold text-[#141414] shadow-sm">
                  <Star className="w-3 h-3 fill-[#E55B2D] text-[#E55B2D]" />
                  <span>{dest.rating}</span>
                </div>
                <span className="absolute top-3 right-3 bg-[#141414]/78 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                  {dest.bestSeason}
                </span>
              </div>

              <div className="p-4.5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[17px] font-bold text-[#141414] group-hover:text-[#E55B2D] transition">
                    {dest.name}
                  </h3>
                  <span className="w-7 h-7 rounded-full bg-white border border-[#E8DED3] flex items-center justify-center text-[#141414] group-hover:bg-[#E55B2D] group-hover:border-[#E55B2D] group-hover:text-white transition shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <p className="text-[13px] text-[#5C5955] leading-relaxed mt-1.5 line-clamp-2">
                  {dest.tagline}
                </p>

                <div className="mt-4 pt-3.5 border-t border-[#EFE6DC] flex items-center justify-between text-[11.5px] font-medium text-[#6C655E]">
                  <span className="inline-flex items-center gap-1">
                    <Mountain className="w-3.5 h-3.5 text-[#E55B2D]" /> {dest.altitude}
                  </span>
                  <span className="inline-flex items-center gap-1 truncate max-w-[130px]">
                    <Clock className="w-3.5 h-3.5 text-[#8C847C] shrink-0" /> {dest.distanceFromNJP.split('·')[1] || dest.distanceFromNJP}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-[11.5px] text-[#7A746E]">Trips from</span>
                  <span className="text-[16px] font-extrabold text-[#141414]">
                    {formatINR(dest.startingPrice)}
                    <span className="text-[11.5px] font-medium text-[#7A746E]">/person</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
