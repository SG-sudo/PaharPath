import React from 'react';
import {
  ArrowRight,
  Star,
  MapPin,
  Calendar,
  Users,
  Search,
  Mountain,
  ShieldCheck,
} from 'lucide-react';
import { HERO_COLLAGE, TRUST_PARTNERS, DESTINATIONS } from '../data/northBengalData';

export default function HeroSection({
  onStartPlanning,
  onSelectCollageItem,
  filters,
  onFilterChange,
  onQuickSearch,
  lang,
}) {
  return (
    <section id="home" className="hero-canvas relative overflow-hidden pt-10 sm:pt-14 pb-12 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Reference-style floating pill badge */}
        <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border border-[#EFE7DD] shadow-[0_6px_22px_-10px_rgba(20,20,20,0.14)] mb-7">
          <Star className="w-3.5 h-3.5 text-[#141414]" />
          <ArrowRight className="w-3 h-3 text-[#8C847C]" />
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FFF0E5] text-[#E55B2D]">
            <Mountain className="w-3 h-3" />
          </span>
          <span className="text-[12.5px] font-semibold text-[#1E1C1A] tracking-tight">
            {lang === 'BN' ? 'উত্তরবঙ্গ ভ্রমণ শুরু করুন' : 'Explore North Bengal'}
          </span>
        </div>

        {/* Hero Headline matching reference sans + brush script terracotta */}
        <h1 className="max-w-4xl mx-auto text-[40px] sm:text-[54px] lg:text-[66px] leading-[1.12] tracking-[-0.028em] font-bold text-[#141414]">
          <span>{lang === 'BN' ? 'আপনার ' : 'Make Your '}</span>
          <span className="font-script font-normal text-[#E55B2D] tracking-normal inline-block pr-1 sm:pr-2 text-[44px] sm:text-[60px] lg:text-[74px] leading-[1.02]">
            {lang === 'BN' ? 'পাহাড়ি ছুটি' : 'North Bengal Trip'}
          </span>
          <br className="hidden sm:block" />
          <span className="block sm:inline mt-1 sm:mt-0">
            {lang === 'BN' ? 'হোক অবিস্মরণীয়!' : 'Unforgettable!'}
          </span>
        </h1>

        <p className="max-w-xl mx-auto mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-[#5C5955] font-normal">
          Get your dream trip planned with expert-guided Darjeeling &amp; Dooars routes,
          homestays, NJP transfers &amp; permits — all in one.
        </p>

        {/* Primary Black Pill CTA with Arrow Circle */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onStartPlanning}
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#141414] text-white text-[14.5px] font-semibold shadow-[0_12px_28px_-10px_rgba(20,20,20,0.45)] hover:bg-[#E55B2D] transition-all duration-250 cursor-pointer"
          >
            <span>Start Planning</span>
            <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-white group-hover:text-[#E55B2D] flex items-center justify-center transition-colors duration-250">
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>

          <a
            href="#packages"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/90 border border-[#E6DCD1] text-[14px] font-semibold text-[#1E1C1A] hover:border-[#E55B2D]/50 hover:text-[#E55B2D] transition cursor-pointer"
          >
            View Packages from ₹5,999
          </a>
        </div>
      </div>

      {/* Subtle Muted Horizontal Marquee Trust Bar (Reference Style) */}
      <div className="relative mt-11 sm:mt-13 border-y border-[#EFE6DC]/70 py-4 overflow-hidden select-none">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FFF8F0] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#FFF8F0] to-transparent z-10" />

        <div className="marquee-track items-center gap-12 sm:gap-16 text-[#9C968F] font-bold tracking-tight text-[15px] sm:text-[17px]">
          {[...TRUST_PARTNERS, ...TRUST_PARTNERS].map((partner, idx) => (
            <div key={idx} className="flex items-center gap-2.5 opacity-65 hover:opacity-100 transition whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 opacity-70" />
              <span>{partner}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Staggered Editorial Photo Collage Strip (Signature Reference Element) */}
      <div className="mt-8 sm:mt-10 px-3 sm:px-6 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 lg:gap-5 items-start">
          {HERO_COLLAGE.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectCollageItem(item.destinationId)}
              className={`group relative w-full overflow-hidden rounded-[26px] shadow-[0_14px_32px_-18px_rgba(20,20,20,0.28)] text-left focus:outline-none cursor-pointer ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/10 to-transparent opacity-85 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 inset-x-0 p-3.5 text-white translate-y-0 lg:translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[13px] font-bold leading-snug">{item.title}</p>
                <p className="text-[11px] text-white/85 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#FF9B75]" /> {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Interactive Trip Finder Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onQuickSearch();
          }}
          className="bg-white rounded-[28px] lg:rounded-full border border-[#EAE0D5] shadow-[0_20px_50px_-24px_rgba(20,20,20,0.18)] p-3 sm:p-2.5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-1"
        >
          {/* Destination */}
          <label className="flex-1 flex items-center gap-3 px-4 py-2 rounded-2xl lg:rounded-full hover:bg-[#FFF9F3] transition cursor-pointer">
            <MapPin className="w-4.5 h-4.5 text-[#E55B2D] shrink-0" />
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8C847C]">
                Destination
              </span>
              <select
                value={filters.destination}
                onChange={(e) => onFilterChange('destination', e.target.value)}
                className="text-[14px] font-semibold text-[#141414] bg-transparent outline-none cursor-pointer truncate"
              >
                <option value="all">All North Bengal</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <div className="hidden lg:block w-px h-9 bg-[#EDE4DA]" />

          {/* Travel Date */}
          <label className="flex-1 flex items-center gap-3 px-4 py-2 rounded-2xl lg:rounded-full hover:bg-[#FFF9F3] transition cursor-pointer">
            <Calendar className="w-4.5 h-4.5 text-[#E55B2D] shrink-0" />
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8C847C]">
                Travel Date
              </span>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={filters.date}
                onChange={(e) => onFilterChange('date', e.target.value)}
                className="text-[13.5px] font-semibold text-[#141414] bg-transparent outline-none cursor-pointer"
              />
            </div>
          </label>

          <div className="hidden lg:block w-px h-9 bg-[#EDE4DA]" />

          {/* Travelers */}
          <label className="lg:w-[155px] flex items-center gap-3 px-4 py-2 rounded-2xl lg:rounded-full hover:bg-[#FFF9F3] transition cursor-pointer">
            <Users className="w-4.5 h-4.5 text-[#E55B2D] shrink-0" />
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#8C847C]">
                Travelers
              </span>
              <select
                value={filters.travelers}
                onChange={(e) => onFilterChange('travelers', Number(e.target.value))}
                className="text-[14px] font-semibold text-[#141414] bg-transparent outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <button
            type="submit"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] text-white text-[14px] font-semibold hover:bg-[#E55B2D] transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Find Tours</span>
          </button>
        </form>

        {/* Compact Key Stats */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-[13px] font-medium text-[#5C5955]">
          <span><strong className="text-[#141414]">14,500+</strong> Indian travelers hosted</span>
          <span className="hidden sm:inline text-[#D6CBBF]">•</span>
          <span className="inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#E55B2D] text-[#E55B2D]" />
            <strong className="text-[#141414]">4.9/5</strong> avg verified rating
          </span>
          <span className="hidden sm:inline text-[#D6CBBF]">•</span>
          <span><strong className="text-[#141414]">Siliguri &amp; NJP</strong> local support desk</span>
        </div>
      </div>
    </section>
  );
}
