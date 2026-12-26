import React, { useMemo, useState } from 'react';
import {
  Check,
  MapPin,
  Users,
  CalendarDays,
  ArrowRight,
  Sparkles,
  Car,
} from 'lucide-react';
import { DESTINATIONS, formatINR } from '../data/northBengalData';

const TIERS = [
  { id: 'homestay', label: 'Homestay', rate: 2199, desc: 'Cozy local homes' },
  { id: 'comfort', label: 'Comfort 3★', rate: 3199, desc: 'Boutique hill stays' },
  { id: 'luxury', label: 'Heritage 4★+', rate: 5499, desc: 'Tea bungalows' },
];

export default function CustomTripPlanner({ onBookCustom }) {
  const [selectedIds, setSelectedIds] = useState(['darjeeling', 'mirik']);
  const [days, setDays] = useState(5);
  const [guests, setGuests] = useState(2);
  const [tierId, setTierId] = useState('comfort');

  const toggleDest = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const selectedDests = useMemo(
    () => DESTINATIONS.filter((d) => selectedIds.includes(d.id)),
    [selectedIds]
  );

  const tier = TIERS.find((t) => t.id === tierId) || TIERS[1];

  const estimate = useMemo(() => {
    const vehicleCostPerDay = guests <= 4 ? 3200 : guests <= 6 ? 4400 : 6200;
    const stayAndMeals = tier.rate * days * guests;
    const transferCost = vehicleCostPerDay * days;
    const permitsAndSupport = selectedIds.some((id) =>
      ['sandakphu', 'dooars', 'buxa'].includes(id)
    )
      ? 650 * guests
      : 0;
    const subtotal = stayAndMeals + transferCost + permitsAndSupport;
    const perPerson = Math.round(subtotal / guests / 100) * 100;
    return {
      total: perPerson * guests,
      perPerson,
      vehicleLabel:
        guests <= 4 ? 'Private AC Sedan' : guests <= 6 ? 'Innova Crysta' : 'Tempo Traveller',
      permitsIncluded: permitsAndSupport > 0,
    };
  }, [days, guests, tier.rate, selectedIds]);

  const handleRequestQuote = () => {
    const routeName = selectedDests.map((d) => d.name.split(' ')[0]).join(' + ');
    onBookCustom({
      id: 'custom-' + selectedIds.join('-'),
      title: `Custom Route: ${routeName}`,
      destinations: selectedDests.map((d) => d.name),
      duration: `${days} Days / ${Math.max(1, days - 1)} Nights`,
      nights: Math.max(1, days - 1),
      pricePerPerson: estimate.perPerson,
      originalPrice: Math.round(estimate.perPerson * 1.15),
      rating: 4.9,
      reviews: 0,
      stayType: `${tier.label} (${tier.desc})`,
      mealPlan: 'Breakfast + Dinner included',
      pickup: 'NJP Station / Bagdogra (IXB)',
      image: selectedDests[0].image,
      isCustom: true,
      initialGuests: guests,
    });
  };

  return (
    <section id="custom-planner" className="py-16 sm:py-22 bg-white border-y border-[#EFE6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Configuration Panel */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4EB] border border-[#F5DACB] text-[#E55B2D] text-[12px] font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3 h-3" /> Interactive Trip Builder
            </span>
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] text-[#141414] leading-[1.15]">
              Build Your Own{' '}
              <span className="font-script font-normal text-[#E55B2D] text-[34px] sm:text-[46px]">
                North Bengal Route
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] text-[#5C5955] max-w-xl">
              Mix up to 4 destinations — get an instant transparent ₹ estimate with private cab, stays, and forest permits calculated live.
            </p>

            {/* Step 1: Select Destinations */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <label className="text-[13px] font-bold uppercase tracking-wider text-[#141414]">
                  1. Pick Destinations ({selectedIds.length}/4)
                </label>
                <span className="text-[12px] text-[#7A746E]">Tap to add or swap</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DESTINATIONS.map((dest) => {
                  const selected = selectedIds.includes(dest.id);
                  return (
                    <button
                      key={dest.id}
                      onClick={() => toggleDest(dest.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold transition cursor-pointer ${
                        selected
                          ? 'bg-[#141414] text-white shadow-sm'
                          : 'bg-[#FFF9F2] text-[#2F2C29] border border-[#E6DCD1] hover:border-[#E55B2D]/50'
                      }`}
                    >
                      {selected ? (
                        <Check className="w-3.5 h-3.5 text-[#FF8C61]" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 text-[#9C948B]" />
                      )}
                      <span>{dest.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Sliders */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#FFFBF6] rounded-2xl border border-[#EFE6DC] p-4.5">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414]">
                    <CalendarDays className="w-4 h-4 text-[#E55B2D]" /> Duration
                  </span>
                  <span className="text-[15px] font-extrabold text-[#141414]">
                    {days} Days / {Math.max(1, days - 1)} Nights
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-[#E55B2D] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#8C847C] mt-1">
                  <span>2 days</span>
                  <span>6 days</span>
                  <span>10 days</span>
                </div>
              </div>

              <div className="bg-[#FFFBF6] rounded-2xl border border-[#EFE6DC] p-4.5">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414]">
                    <Users className="w-4 h-4 text-[#E55B2D]" /> Travelers
                  </span>
                  <span className="text-[15px] font-extrabold text-[#141414]">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-[#E55B2D] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#8C847C] mt-1">
                  <span>Solo</span>
                  <span>6 guests</span>
                  <span>12 guests</span>
                </div>
              </div>
            </div>

            {/* Step 3: Stay Tier */}
            <div className="mt-7">
              <label className="block text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-3">
                3. Choose Stay Comfort
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TIERS.map((t) => {
                  const active = tierId === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTierId(t.id)}
                      className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                        active
                          ? 'bg-[#141414] border-[#141414] text-white shadow-md'
                          : 'bg-white border-[#E7DDD2] text-[#141414] hover:border-[#E55B2D]/50'
                      }`}
                    >
                      <p className="text-[14.5px] font-bold">{t.label}</p>
                      <p
                        className={`text-[12px] mt-0.5 ${
                          active ? 'text-white/75' : 'text-[#6D6761]'
                        }`}
                      >
                        {t.desc}
                      </p>
                      <p
                        className={`text-[13px] font-bold mt-2 ${
                          active ? 'text-[#FF9B75]' : 'text-[#E55B2D]'
                        }`}
                      >
                        ~{formatINR(t.rate)}/day
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Quote Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFF9F2] rounded-[30px] border border-[#EAE0D5] p-6 sm:p-7 shadow-[0_24px_55px_-28px_rgba(20,20,20,0.22)] lg:sticky lg:top-24">
              <div className="flex items-center gap-2 mb-4">
                {selectedDests.slice(0, 3).map((d) => (
                  <img
                    key={d.id}
                    src={d.image}
                    alt={d.name}
                    className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm -mr-3 first:ml-0 last:mr-0"
                  />
                ))}
                <div className="pl-4 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E55B2D]">
                    Live Estimate
                  </p>
                  <p className="text-[15px] font-bold text-[#141414] truncate">
                    {days}D/{Math.max(1, days - 1)}N · {guests}{' '}
                    {guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>
              </div>

              {/* Selected Route Sequence */}
              <div className="bg-white rounded-2xl border border-[#EFE6DC] p-4 mb-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C847C] mb-2">
                  Suggested Route
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[#141414]">
                  <span className="text-[#6D6761]">NJP / IXB</span>
                  {selectedDests.map((d) => (
                    <React.Fragment key={d.id}>
                      <span className="text-[#E55B2D]">→</span>
                      <span>{d.name.split(' ')[0]}</span>
                    </React.Fragment>
                  ))}
                  <span className="text-[#E55B2D]">→</span>
                  <span className="text-[#6D6761]">Return</span>
                </div>
              </div>

              {/* Breakdown Pills */}
              <div className="space-y-2.5 text-[13.5px] text-[#3F3B37] mb-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-[#E55B2D]" /> Vehicle Assigned
                  </span>
                  <strong className="text-[#141414]">{estimate.vehicleLabel}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Stay Category</span>
                  <strong className="text-[#141414]">{tier.label}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Meals Included</span>
                  <strong className="text-[#141414]">Breakfast &amp; Dinner</strong>
                </div>
                {estimate.permitsIncluded && (
                  <div className="flex items-center justify-between">
                    <span>Forest / Park Permits</span>
                    <strong className="text-[#2B8A5B]">Included</strong>
                  </div>
                )}
              </div>

              <div className="border-t border-[#E6DCD1] pt-5 flex items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-[12px] text-[#6D6761] font-medium">Estimated per person</p>
                  <p className="text-[32px] font-extrabold tracking-tight text-[#141414] leading-none mt-1">
                    {formatINR(estimate.perPerson)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11.5px] text-[#7A746E]">Total for {guests}</p>
                  <p className="text-[17px] font-bold text-[#E55B2D]">
                    {formatINR(estimate.total)}
                  </p>
                </div>
              </div>

              <button
                onClick={handleRequestQuote}
                className="w-full py-3.5 px-6 rounded-full bg-[#141414] text-white text-[14.5px] font-semibold hover:bg-[#E55B2D] transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11.5px] text-[#7A746E] text-center mt-3">
                No advance payment required · Free customization call from Siliguri
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
