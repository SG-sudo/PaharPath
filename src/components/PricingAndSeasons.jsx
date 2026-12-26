import React, { useState } from 'react';
import {
  Check,
  Star,
  Thermometer,
  Eye,
  Users,
  Luggage,
  Quote,
} from 'lucide-react';
import {
  PRICING_TIERS,
  SEASON_GUIDE,
  TESTIMONIALS,
  formatINR,
} from '../data/northBengalData';

export default function PricingAndSeasons({ onSelectTierBooking }) {
  const [groupMode, setGroupMode] = useState('solo'); // 'solo' | 'family4'
  const [activeSeasonId, setActiveSeasonId] = useState('autumn');

  const activeSeason =
    SEASON_GUIDE.find((s) => s.id === activeSeasonId) || SEASON_GUIDE[0];

  return (
    <>
      {/* Pricing Tiers Section */}
      <section id="pricing" className="py-16 sm:py-22 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="inline-flex px-3 py-1 rounded-full bg-white border border-[#EAE0D5] text-[#141414] text-[12px] font-bold uppercase tracking-wider mb-3 shadow-sm">
              Transparent Pricing
            </span>
            <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#141414] leading-[1.15]">
              Clear ₹ Plans for{' '}
              <span className="font-script font-normal text-[#E55B2D] text-[36px] sm:text-[48px]">
                Every Budget
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] text-[#5C5955]">
              No surprise hill-station surcharges or hidden parking fees. Pick the comfort level that matches your group.
            </p>

            {/* Toggle */}
            <div className="mt-6 inline-flex items-center p-1 rounded-full bg-white border border-[#E7DDD2] shadow-sm">
              <button
                onClick={() => setGroupMode('solo')}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition cursor-pointer ${
                  groupMode === 'solo'
                    ? 'bg-[#141414] text-white'
                    : 'text-[#5C5955] hover:text-[#141414]'
                }`}
              >
                Per Person / Day
              </button>
              <button
                onClick={() => setGroupMode('family4')}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition cursor-pointer ${
                  groupMode === 'family4'
                    ? 'bg-[#141414] text-white'
                    : 'text-[#5C5955] hover:text-[#141414]'
                }`}
              >
                4-Day Family (4 Guests)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const displayPrice =
                groupMode === 'solo'
                  ? tier.pricePerDay
                  : Math.round(tier.pricePerDay * 4 * 4 * 0.9); // 10% group savings

              return (
                <div
                  key={tier.id}
                  className={`relative rounded-[28px] p-6 sm:p-8 flex flex-col transition-all duration-300 ${
                    tier.featured
                      ? 'bg-[#141414] text-white shadow-[0_26px_60px_-24px_rgba(20,20,20,0.48)] lg:-translate-y-2'
                      : 'bg-white text-[#141414] border border-[#EAE0D5] hover:border-[#E55B2D]/40'
                  }`}
                >
                  {tier.badge && (
                    <span className="absolute -top-3.5 left-7 bg-[#E55B2D] text-white text-[11.5px] font-bold px-3.5 py-1 rounded-full shadow-md">
                      {tier.badge}
                    </span>
                  )}

                  <h3 className="text-[22px] font-bold">{tier.name}</h3>
                  <p
                    className={`text-[13.5px] mt-1.5 ${
                      tier.featured ? 'text-white/75' : 'text-[#5C5955]'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-[38px] font-extrabold tracking-tight leading-none">
                      {formatINR(displayPrice)}
                    </span>
                    <span
                      className={`text-[13px] font-medium ${
                        tier.featured ? 'text-white/65' : 'text-[#7A746E]'
                      }`}
                    >
                      {groupMode === 'solo' ? '/ person / day' : 'total est.'}
                    </span>
                  </div>
                  <p
                    className={`text-[12px] font-semibold mt-2 ${
                      tier.featured ? 'text-[#FF9B75]' : 'text-[#E55B2D]'
                    }`}
                  >
                    {tier.groupDiscount}
                  </p>

                  <ul className="mt-6 space-y-3 flex-1">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug"
                      >
                        <span
                          className={`mt-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0 ${
                            tier.featured
                              ? 'bg-[#E55B2D]/25 text-[#FF9B75]'
                              : 'bg-[#EBF7F0] text-[#2B8A5B]'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span
                          className={
                            tier.featured ? 'text-white/88' : 'text-[#3A3633]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onSelectTierBooking(tier.name)}
                    className={`mt-8 w-full py-3.5 rounded-full text-[14px] font-semibold transition cursor-pointer ${
                      tier.featured
                        ? 'bg-[#E55B2D] text-white hover:bg-[#ff6d3d]'
                        : 'bg-[#141414] text-white hover:bg-[#E55B2D]'
                    }`}
                  >
                    Plan With {tier.name}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seasonal North Bengal Guide */}
      <section id="seasons" className="py-16 sm:py-20 bg-white border-y border-[#EFE6DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <span className="inline-flex px-3 py-1 rounded-full bg-[#FFF4EB] border border-[#F5DACB] text-[#E55B2D] text-[12px] font-bold uppercase tracking-wider mb-3">
                Seasonal Planner
              </span>
              <h2 className="text-[30px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#141414]">
                When Should You Visit{' '}
                <span className="font-script font-normal text-[#E55B2D] text-[34px] sm:text-[44px]">
                  North Bengal?
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {SEASON_GUIDE.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSeasonId(s.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition cursor-pointer ${
                    activeSeasonId === s.id
                      ? 'bg-[#E55B2D] text-white shadow-sm'
                      : 'bg-[#FFF7EF] text-[#3F3B37] border border-[#EDE3D8] hover:border-[#E55B2D]/40'
                  }`}
                >
                  {s.label} · {s.months}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#FFF9F2] rounded-[28px] border border-[#EAE0D5] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="bg-white rounded-2xl border border-[#EFE6DC] p-4">
                <Thermometer className="w-4.5 h-4.5 text-[#E55B2D] mb-2" />
                <p className="text-[11px] font-bold uppercase text-[#8C847C]">Temperature</p>
                <p className="text-[16px] font-bold text-[#141414] mt-0.5">{activeSeason.temp}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#EFE6DC] p-4">
                <Users className="w-4.5 h-4.5 text-[#E55B2D] mb-2" />
                <p className="text-[11px] font-bold uppercase text-[#8C847C]">Crowd Level</p>
                <p className="text-[15px] font-bold text-[#141414] mt-0.5">{activeSeason.crowd}</p>
              </div>
              <div className="bg-white rounded-2xl border border-[#EFE6DC] p-4 col-span-2">
                <Eye className="w-4.5 h-4.5 text-[#E55B2D] mb-1.5" />
                <p className="text-[11px] font-bold uppercase text-[#8C847C]">Visibility &amp; Vibe</p>
                <p className="text-[15px] font-bold text-[#141414] mt-0.5">
                  {activeSeason.skyClarity}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#E55B2D] mb-2">
                  Top Recommended Places ({activeSeason.months})
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeSeason.bestPlaces.map((place) => (
                    <span
                      key={place}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#E7DDD2] text-[13px] font-semibold text-[#141414]"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[14.5px] text-[#3F3B37] leading-relaxed">
                <strong className="text-[#141414]">Local Insider Tip:</strong> {activeSeason.tip}
              </p>

              <p className="inline-flex items-start gap-2 text-[13.5px] text-[#5C5955] bg-white px-4 py-3 rounded-2xl border border-[#EFE6DC]">
                <Luggage className="w-4 h-4 text-[#E55B2D] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#141414]">What to pack:</strong> {activeSeason.packing}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Traveler Testimonials */}
      <section className="py-16 sm:py-22 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-[#EAE0D5] text-[#141414] text-[12px] font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Star className="w-3 h-3 fill-[#E55B2D] text-[#E55B2D]" /> Loved Across India
            </span>
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] text-[#141414]">
              Stories From Real{' '}
              <span className="font-script font-normal text-[#E55B2D] text-[34px] sm:text-[46px]">
                Travelers
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="bg-white rounded-[26px] border border-[#EAE0D5] p-5.5 flex flex-col justify-between shadow-[0_12px_30px_-24px_rgba(20,20,20,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#E55B2D] text-[#E55B2D]"
                        />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#E6D7CB]" />
                  </div>
                  <p className="text-[13.5px] text-[#3A3633] leading-relaxed">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F2E9DF] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FFF0E5] text-[#E55B2D] font-bold text-[12.5px] flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#141414] truncate">
                      {t.name}
                    </p>
                    <p className="text-[11.5px] text-[#7A746E] truncate">
                      {t.city} · {t.trip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
