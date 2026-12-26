import React, { useMemo, useState } from 'react';
import {
  Clock,
  Star,
  MapPin,
  CheckCircle2,
  ArrowRight,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PACKAGES, PACKAGE_CATEGORIES, formatINR } from '../data/northBengalData';

export default function PackagesSection({
  activeCategory,
  onSelectCategory,
  selectedDestinationFilter,
  onClearDestinationFilter,
  onInspectPackage,
  onBookPackage,
}) {
  const [sortBy, setSortBy] = useState('featured');

  const filteredPackages = useMemo(() => {
    let list = [...PACKAGES];

    if (activeCategory && activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (selectedDestinationFilter && selectedDestinationFilter !== 'all') {
      list = list.filter((p) =>
        p.destinations.some(
          (d) =>
            d.toLowerCase().includes(selectedDestinationFilter.toLowerCase()) ||
            selectedDestinationFilter.toLowerCase().includes(d.toLowerCase())
        )
      );
    }

    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
        break;
      case 'duration-short':
        list.sort((a, b) => a.nights - b.nights);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [activeCategory, selectedDestinationFilter, sortBy]);

  return (
    <section id="packages" className="py-16 sm:py-24 bg-[#FFF9F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE0D5] text-[#141414] text-[12px] font-bold uppercase tracking-wider mb-3 shadow-sm">
            Curated Tour Packages
          </span>
          <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#141414] leading-[1.15]">
            Handpicked Itineraries,{' '}
            <span className="font-script font-normal text-[#E55B2D] text-[36px] sm:text-[48px]">
              Zero Stress
            </span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-[#5C5955]">
            Every package includes private NJP/Bagdogra transfers, verified stays, local sightseeing &amp; 24×7 Siliguri trip desk support.
          </p>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {PACKAGE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[#141414] text-white shadow-sm'
                      : 'bg-white text-[#3F3B37] border border-[#E7DDD2] hover:border-[#E55B2D]/45 hover:text-[#E55B2D]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#6C655E]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#E7DDD2] rounded-full px-4 py-2 text-[13px] font-semibold text-[#141414] outline-none cursor-pointer hover:border-[#141414]/40 transition"
            >
              <option value="featured">Sort: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="duration-short">Duration: Shortest First</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Active Search Destination Pill */}
        {selectedDestinationFilter && selectedDestinationFilter !== 'all' && (
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0E6] border border-[#F3D1C0] text-[13px] font-semibold text-[#CC491D]">
              Showing packages for: {selectedDestinationFilter}
              <button
                onClick={onClearDestinationFilter}
                className="p-0.5 rounded-full hover:bg-[#E55B2D]/20 cursor-pointer"
                aria-label="Clear destination filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          </div>
        )}

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="bg-white rounded-[28px] border border-[#EAE0D5] py-16 px-6 text-center">
            <p className="text-[18px] font-bold text-[#141414]">
              No matching packages for this exact filter
            </p>
            <p className="text-[14px] text-[#5C5955] mt-1.5">
              Try clearing your filters or build a custom North Bengal itinerary below.
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                onClearDestinationFilter();
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#141414] text-white text-[13.5px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredPackages.map((pkg) => {
              const savings = pkg.originalPrice - pkg.pricePerPerson;
              return (
                <article
                  key={pkg.id}
                  className="group bg-white rounded-[28px] border border-[#EAE0D5] overflow-hidden shadow-[0_12px_34px_-24px_rgba(20,20,20,0.18)] hover:shadow-[0_24px_50px_-24px_rgba(20,20,20,0.26)] hover:border-[#E55B2D]/35 transition-all duration-300 flex flex-col"
                >
                  {/* Image Header */}
                  <div
                    onClick={() => onInspectPackage(pkg)}
                    className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#141414] text-[11.5px] font-bold px-3 py-1 rounded-full shadow-sm">
                      {pkg.badge}
                    </span>
                    <span className="absolute top-3.5 right-3.5 bg-[#E55B2D] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      Save {formatINR(savings)}
                    </span>
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-[12px] font-semibold">
                      <span className="inline-flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Star className="w-3.5 h-3.5 fill-[#FFAE42] text-[#FFAE42]" /> {pkg.rating} ({pkg.reviews})
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#E55B2D] mb-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{pkg.destinations.join(' · ')}</span>
                    </div>

                    <h3
                      onClick={() => onInspectPackage(pkg)}
                      className="text-[19px] font-bold text-[#141414] group-hover:text-[#E55B2D] transition leading-snug cursor-pointer"
                    >
                      {pkg.title}
                    </h3>

                    <p className="text-[12.5px] text-[#6D6761] mt-1.5">
                      {pkg.stayType} · {pkg.mealPlan}
                    </p>

                    {/* Inclusion Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pkg.inclusions.map((inc) => (
                        <span
                          key={inc}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF7EF] border border-[#F1E6DA] text-[11.5px] font-medium text-[#3A3530]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#2B8A5B] shrink-0" />
                          {inc}
                        </span>
                      ))}
                    </div>

                    {/* Price & CTAs */}
                    <div className="mt-auto pt-5">
                      <div className="border-t border-[#F0E8DE] pt-4 flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[12px] line-through text-[#9A938B]">
                            {formatINR(pkg.originalPrice)}
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-[22px] font-extrabold text-[#141414] tracking-tight">
                              {formatINR(pkg.pricePerPerson)}
                            </span>
                            <span className="text-[12px] text-[#6D6761] font-medium">
                              / person
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onInspectPackage(pkg)}
                            className="px-3.5 py-2.5 rounded-full border border-[#E0D6CA] text-[12.5px] font-semibold text-[#141414] hover:border-[#141414] transition cursor-pointer"
                          >
                            Itinerary
                          </button>
                          <button
                            onClick={() => onBookPackage(pkg)}
                            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-[#141414] text-white text-[12.5px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer whitespace-nowrap"
                          >
                            Send Inquiry
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
