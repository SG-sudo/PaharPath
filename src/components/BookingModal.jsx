import React, { useMemo, useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  MapPin,
  Tag,
  ShieldCheck,
  Car,
  Loader2,
} from 'lucide-react';
import { PACKAGES, VEHICLE_OPTIONS, formatINR } from '../data/northBengalData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const PICKUP_POINTS = [
  'Bagdogra Airport (IXB)',
  'New Jalpaiguri Station (NJP)',
  'Siliguri Bus Terminus / City',
  'Alipurduar Junction (APDJ)',
];

export default function BookingModal({
  isOpen,
  initialPackage,
  initialDate,
  initialGuests,
  initialTierNote,
  onClose,
  onConfirmBooking,
}) {
  const [step, setStep] = useState(1);
  const [pkgId, setPkgId] = useState(PACKAGES[0].id);
  const [customPkg, setCustomPkg] = useState(null);
  const [travelDate, setTravelDate] = useState('');
  const [pickup, setPickup] = useState(PICKUP_POINTS[1]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [vehicleId, setVehicleId] = useState('sedan');
  const [addonToyTrain, setAddonToyTrain] = useState(false);
  const [addonSafari, setAddonSafari] = useState(false);

  // Guest Details
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    setStep(1);
    setConfirmedRef(null);
    setErrorMsg('');

    if (initialPackage?.isCustom) {
      setCustomPkg(initialPackage);
      setAdults(initialPackage.initialGuests || 2);
    } else {
      setCustomPkg(null);
      setPkgId(initialPackage?.id || PACKAGES[0].id);
      setAdults(initialGuests || 2);
    }

    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 14);
    setTravelDate(initialDate || defaultDate.toISOString().split('T')[0]);
    setNotes(initialTierNote ? `Preferred comfort tier: ${initialTierNote}` : '');

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialPackage, initialDate, initialGuests, initialTierNote]);

  const activePackage = useMemo(() => {
    if (customPkg) return customPkg;
    return PACKAGES.find((p) => p.id === pkgId) || PACKAGES[0];
  }, [customPkg, pkgId]);

  const vehicle = VEHICLE_OPTIONS.find((v) => v.id === vehicleId) || VEHICLE_OPTIONS[0];

  const pricing = useMemo(() => {
    const days = Math.max(2, activePackage.nights + 1);
    const adultTotal = activePackage.pricePerPerson * adults;
    const childTotal = Math.round(activePackage.pricePerPerson * 0.55) * children;
    const vehicleUpgrade = vehicle.extraPerDay * days;
    const toyTrainCost = addonToyTrain ? 1400 * (adults + children) : 0;
    const safariCost = addonSafari ? 2600 : 0;

    const gross = adultTotal + childTotal + vehicleUpgrade + toyTrainCost + safariCost;
    const discount = appliedCoupon === 'PAHAR10' ? Math.round(gross * 0.1) : 0;
    const afterDiscount = gross - discount;
    const gst = Math.round(afterDiscount * 0.05);
    const grandTotal = afterDiscount + gst;

    return {
      adultTotal,
      childTotal,
      vehicleUpgrade,
      toyTrainCost,
      safariCost,
      discount,
      gst,
      grandTotal,
    };
  }, [activePackage, adults, children, vehicle, addonToyTrain, addonSafari, appliedCoupon]);

  if (!isOpen) return null;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'PAHAR10') {
      setAppliedCoupon('PAHAR10');
      setCouponMsg('10% launch discount applied!');
    } else {
      setAppliedCoupon('');
      setCouponMsg('Try code PAHAR10 for 10% off.');
    }
  };

  const generateInquiryRef = () => {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = new Uint8Array(8);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    const suffix = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
    return `PP-${new Date().getFullYear()}-${suffix}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step === 1) {
      const today = new Date().toISOString().split('T')[0];
      if (!travelDate || travelDate < today) {
        setErrorMsg('Please select a valid upcoming travel date.');
        return;
      }
      setErrorMsg('');
      setStep(2);
      return;
    }

    // Silently ignore obvious automated spam bots filling hidden honeypot field
    if (honeypot.trim().length > 0) {
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (
      !fullName.trim() ||
      fullName.trim().length > 120 ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 15 ||
      phone.trim().length > 25
    ) {
      setErrorMsg('Please enter your full name and a valid 10–15 digit mobile number.');
      return;
    }

    const cleanedEmail = email.trim().toLowerCase();
    if (
      cleanedEmail &&
      (cleanedEmail.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanedEmail))
    ) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    if (import.meta.env.PROD && (!isSupabaseConfigured || !supabase)) {
      setErrorMsg('Inquiry service is temporarily unavailable. Please call +91 98320 00123.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    const refId = generateInquiryRef();

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('tour_inquiries').insert({
          inquiry_ref: refId,
          package_id: String(activePackage.id).slice(0, 120),
          package_title: String(activePackage.title).slice(0, 200),
          is_custom_route: Boolean(activePackage.isCustom),
          destinations: (activePackage.destinations || []).slice(0, 10),
          duration: String(activePackage.duration).slice(0, 60),
          travel_date: travelDate,
          pickup_point: String(pickup).slice(0, 120),
          adults,
          children,
          vehicle_type: String(vehicle.name).slice(0, 100),
          addon_toy_train: addonToyTrain,
          addon_extra_safari: addonSafari,
          traveler_name: fullName.trim().slice(0, 120),
          departure_city: city.trim().slice(0, 100) || null,
          phone: phone.trim().slice(0, 25),
          email: cleanedEmail || null,
          special_requests: notes.trim().slice(0, 1500) || null,
          promo_code: appliedCoupon ? appliedCoupon.slice(0, 32) : null,
          discount_amount: pricing.discount,
          gst_amount: pricing.gst,
          total_estimate: pricing.grandTotal,
          source_section: activePackage.isCustom ? 'custom_trip_planner' : 'package_inquiry',
          status: 'new',
        });

        if (error) {
          throw error;
        }
      }

      const record = {
        refId,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        packageTitle: activePackage.title,
        duration: activePackage.duration,
        travelDate,
        pickup,
        guestsLabel: `${adults} Adult${adults > 1 ? 's' : ''}${
          children > 0 ? `, ${children} Child` : ''
        }`,
        vehicle: vehicle.name,
        travelerName: fullName.trim().slice(0, 120),
        city: city.trim().slice(0, 100) || 'India',
        phone: phone.trim().slice(0, 25),
        grandTotal: pricing.grandTotal,
        status: 'Inquiry Sent',
        image: activePackage.image,
      };

      onConfirmBooking(record);
      setConfirmedRef(record);
      setStep(3);
    } catch (err) {
      console.error('Supabase inquiry submission failed:', err);
      setErrorMsg(
        'Could not save your inquiry right now. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/55 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-[28px] shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FFF9F2] border border-[#E7DDD2] flex items-center justify-center text-[#141414] hover:bg-[#141414] hover:text-white transition cursor-pointer"
          aria-label="Close booking dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 3 && confirmedRef ? (
          <div className="p-8 sm:p-12 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#EBF7F0] text-[#2B8A5B] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E55B2D]">
              Inquiry Received
            </p>
            <h3 className="text-[28px] sm:text-[32px] font-bold text-[#141414] mt-1.5">
              We’ve got your trip request!
            </h3>
            <p className="text-[14.5px] text-[#5C5955] mt-2">
              Our Siliguri trip specialist will call/WhatsApp{' '}
              <strong className="text-[#141414]">{confirmedRef.phone}</strong> within 30 minutes
              with your exact itinerary &amp; personalized quote.
            </p>

            <div className="mt-6 bg-[#FFF9F2] rounded-2xl border border-[#EAE0D5] p-5 text-left space-y-2.5 text-[13.5px]">
              <div className="flex justify-between">
                <span className="text-[#6D6761]">Inquiry ID</span>
                <strong className="text-[#141414] font-mono">{confirmedRef.refId}</strong>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6D6761]">Package</span>
                <strong className="text-[#141414] text-right">{confirmedRef.packageTitle}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6D6761]">Start Date</span>
                <strong className="text-[#141414]">{confirmedRef.travelDate}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6D6761]">Travelers</span>
                <strong className="text-[#141414]">{confirmedRef.guestsLabel}</strong>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#E8DDD1]">
                <span className="text-[#6D6761]">Total Package Estimate</span>
                <strong className="text-[16px] text-[#141414]">
                  {formatINR(confirmedRef.grandTotal)}
                </strong>
              </div>
            </div>

            <p className="text-[12px] text-[#7A746E] mt-4">
              Saved inside <strong>My Trips</strong> in the header (demo inquiry stored locally in your browser).
            </p>

            <button
              onClick={onClose}
              className="mt-6 px-8 py-3.5 rounded-full bg-[#141414] text-white text-[14px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer"
            >
              Done &amp; Return Home
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Form Area */}
            <div className="lg:col-span-7 p-6 sm:p-8">
              <div className="mb-6 pr-8">
                <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#E55B2D] mb-1.5">
                  <span>Step {step} of 2</span>
                  <span className="text-[#DDD2C6]">•</span>
                  <span>{step === 1 ? 'Trip Preferences' : 'Traveler Details'}</span>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-bold text-[#141414]">
                  Send a Trip Inquiry
                </h3>
              </div>

              {step === 1 ? (
                <div className="space-y-5">
                  {/* Package Selector */}
                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                      Selected Tour Package
                    </label>
                    {customPkg ? (
                      <div className="flex items-center justify-between gap-2 bg-[#FFF6EC] border border-[#F0D5C2] rounded-xl px-4 py-3 text-[14px] font-semibold text-[#141414]">
                        <span>{customPkg.title} ({customPkg.duration})</span>
                        <button
                          type="button"
                          onClick={() => setCustomPkg(null)}
                          className="text-[12px] text-[#E55B2D] underline cursor-pointer shrink-0"
                        >
                          Switch
                        </button>
                      </div>
                    ) : (
                      <select
                        value={pkgId}
                        onChange={(e) => setPkgId(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-3 text-[14px] font-semibold text-[#141414] outline-none focus:border-[#E55B2D] cursor-pointer"
                      >
                        {PACKAGES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} ({p.duration}) — {formatINR(p.pricePerPerson)}/person
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Date + Pickup */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#E55B2D]" />
                        Preferred Start Date
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] font-medium text-[#141414] outline-none focus:border-[#E55B2D]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        <MapPin className="w-3.5 h-3.5 inline mr-1 text-[#E55B2D]" />
                        Pickup Point
                      </label>
                      <select
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] font-medium text-[#141414] outline-none focus:border-[#E55B2D] cursor-pointer"
                      >
                        {PICKUP_POINTS.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guests Counter */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#FFFBF6] border border-[#EFE6DC] rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] font-bold text-[#141414]">Adults</p>
                        <p className="text-[11px] text-[#7A746E]">12+ yrs</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-7 h-7 rounded-full border border-[#DFD5CA] bg-white font-bold text-[#141414] hover:border-[#141414] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-bold text-[15px] w-4 text-center">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults(Math.min(16, adults + 1))}
                          className="w-7 h-7 rounded-full border border-[#DFD5CA] bg-white font-bold text-[#141414] hover:border-[#141414] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#FFFBF6] border border-[#EFE6DC] rounded-xl p-3 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] font-bold text-[#141414]">Children</p>
                        <p className="text-[11px] text-[#7A746E]">5–11 yrs (45% off)</p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-7 h-7 rounded-full border border-[#DFD5CA] bg-white font-bold text-[#141414] hover:border-[#141414] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-bold text-[15px] w-4 text-center">{children}</span>
                        <button
                          type="button"
                          onClick={() => setChildren(Math.min(8, children + 1))}
                          className="w-7 h-7 rounded-full border border-[#DFD5CA] bg-white font-bold text-[#141414] hover:border-[#141414] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Choice */}
                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] mb-2">
                      <Car className="w-3.5 h-3.5 inline mr-1 text-[#E55B2D]" />
                      Private Vehicle Option
                    </label>
                    <div className="space-y-2">
                      {VEHICLE_OPTIONS.map((v) => {
                        const selected = vehicleId === v.id;
                        return (
                          <button
                            type="button"
                            key={v.id}
                            onClick={() => setVehicleId(v.id)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                              selected
                                ? 'border-[#141414] bg-[#141414] text-white'
                                : 'border-[#EAE0D5] bg-white hover:border-[#E55B2D]/45'
                            }`}
                          >
                            <div>
                              <p className="text-[13.5px] font-bold">{v.name}</p>
                              <p className={`text-[11.5px] ${selected ? 'text-white/75' : 'text-[#7A746E]'}`}>
                                {v.capacity}
                              </p>
                            </div>
                            <span className={`text-[12.5px] font-bold ${selected ? 'text-[#FF9B75]' : 'text-[#E55B2D]'}`}>
                              {v.extraPerDay === 0 ? 'Included' : `+${formatINR(v.extraPerDay)}/day`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Add-ons */}
                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] mb-2">
                      Popular Optional Add-ons
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#EAE0D5] bg-[#FFFBF6] cursor-pointer hover:border-[#E55B2D]/40">
                        <input
                          type="checkbox"
                          checked={addonToyTrain}
                          onChange={(e) => setAddonToyTrain(e.target.checked)}
                          className="mt-0.5 accent-[#E55B2D]"
                        />
                        <span className="text-[12.5px]">
                          <strong className="text-[#141414] block">Toy Train Joy Ride</strong>
                          <span className="text-[#6D6761]">+₹1,400 / guest</span>
                        </span>
                      </label>
                      <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#EAE0D5] bg-[#FFFBF6] cursor-pointer hover:border-[#E55B2D]/40">
                        <input
                          type="checkbox"
                          checked={addonSafari}
                          onChange={(e) => setAddonSafari(e.target.checked)}
                          className="mt-0.5 accent-[#E55B2D]"
                        />
                        <span className="text-[12.5px]">
                          <strong className="text-[#141414] block">Extra Jeep Safari</strong>
                          <span className="text-[#6D6761]">+₹2,600 / jeep</span>
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Invisible spam honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="pp-company-website">Leave this field empty</label>
                    <input
                      id="pp-company-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        placeholder="e.g. Arindam Chatterjee"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-[#E55B2D]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        Departure City
                      </label>
                      <input
                        type="text"
                        maxLength={100}
                        placeholder="Kolkata / Delhi / Mumbai"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-[#E55B2D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        WhatsApp / Mobile (+91) *
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={25}
                        placeholder="98300 12345"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-[#E55B2D]"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        maxLength={254}
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-[#E55B2D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                      Special Requests (Veg/Jain meals, senior citizen room, honeymoon decor)
                    </label>
                    <textarea
                      rows={3}
                      maxLength={1500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Let us know anything that helps make your trip effortless..."
                      className="w-full bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-[#E55B2D] resize-none"
                    />
                  </div>

                  {/* Promo Code */}
                  <div>
                    <label className="block text-[12.5px] font-bold text-[#141414] mb-1.5">
                      <Tag className="w-3.5 h-3.5 inline mr-1 text-[#E55B2D]" />
                      Promo Code (try <span className="font-mono text-[#E55B2D]">PAHAR10</span>)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={32}
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter PAHAR10"
                        className="flex-1 bg-[#FFFBF6] border border-[#E5DAD0] rounded-xl px-4 py-2.5 text-[14px] uppercase outline-none focus:border-[#E55B2D]"
                      />
                      <button
                        type="button"
                        onClick={applyCoupon}
                        className="px-5 py-2.5 rounded-xl bg-[#141414] text-white text-[13px] font-semibold hover:bg-[#E55B2D] transition cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponMsg && (
                      <p
                        className={`text-[12px] font-semibold mt-1.5 ${
                          appliedCoupon ? 'text-[#2B8A5B]' : 'text-[#E55B2D]'
                        }`}
                      >
                        {couponMsg}
                      </p>
                    )}
                  </div>

                  {errorMsg && (
                    <p className="text-[13px] font-semibold text-[#C83E18] bg-[#FFF0EC] border border-[#F4CEC3] rounded-xl px-4 py-2.5">
                      {errorMsg}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-7 flex items-center justify-between gap-3">
                {step === 2 ? (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#DFD5CA] text-[13.5px] font-semibold text-[#141414] hover:border-[#141414] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] text-white text-[14px] font-semibold hover:bg-[#E55B2D] disabled:opacity-60 disabled:cursor-not-allowed transition shadow-md cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>{step === 1 ? 'Continue to Details' : 'Send Inquiry'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Price Breakdown Sidebar */}
            <div className="lg:col-span-5 bg-[#FFF9F2] border-t lg:border-t-0 lg:border-l border-[#EFE6DC] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 pb-5 border-b border-[#EAE0D5]">
                  <img
                    src={activePackage.image}
                    alt={activePackage.title}
                    className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#E55B2D]">
                      Summary
                    </p>
                    <h4 className="text-[15.5px] font-bold text-[#141414] leading-snug">
                      {activePackage.title}
                    </h4>
                    <p className="text-[12px] text-[#6D6761] mt-0.5">
                      {activePackage.duration}
                    </p>
                  </div>
                </div>

                <div className="py-5 space-y-2.5 text-[13.5px] border-b border-[#EAE0D5]">
                  <div className="flex justify-between">
                    <span className="text-[#5C5955]">
                      {adults} Adult{adults > 1 ? 's' : ''} × {formatINR(activePackage.pricePerPerson)}
                    </span>
                    <span className="font-semibold text-[#141414]">
                      {formatINR(pricing.adultTotal)}
                    </span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#5C5955]">{children} Child (45% off)</span>
                      <span className="font-semibold text-[#141414]">
                        {formatINR(pricing.childTotal)}
                      </span>
                    </div>
                  )}
                  {pricing.vehicleUpgrade > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#5C5955]">Vehicle upgrade</span>
                      <span className="font-semibold text-[#141414]">
                        {formatINR(pricing.vehicleUpgrade)}
                      </span>
                    </div>
                  )}
                  {pricing.toyTrainCost > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#5C5955]">Toy Train Joy Ride</span>
                      <span className="font-semibold text-[#141414]">
                        {formatINR(pricing.toyTrainCost)}
                      </span>
                    </div>
                  )}
                  {pricing.safariCost > 0 && (
                    <div className="flex justify-between">
                      <span className="text-[#5C5955]">Extra Jeep Safari</span>
                      <span className="font-semibold text-[#141414]">
                        {formatINR(pricing.safariCost)}
                      </span>
                    </div>
                  )}
                  {pricing.discount > 0 && (
                    <div className="flex justify-between text-[#2B8A5B] font-semibold">
                      <span>Promo (PAHAR10)</span>
                      <span>−{formatINR(pricing.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#5C5955]">GST (5% tour tax)</span>
                    <span className="font-semibold text-[#141414]">
                      {formatINR(pricing.gst)}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[14px] font-bold text-[#141414]">Total Estimate</span>
                    <span className="text-[24px] font-extrabold text-[#141414]">
                      {formatINR(pricing.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EAE0D5] flex items-start gap-2 text-[12px] text-[#5C5955]">
                <ShieldCheck className="w-4 h-4 text-[#2B8A5B] shrink-0 mt-0.5" />
                <span>
                  No payment required right now. Send your inquiry and our local team will share availability and your customized final quote on WhatsApp or call.
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
