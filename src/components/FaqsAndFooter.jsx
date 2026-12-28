import React, { useState } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { FAQS } from '../data/northBengalData';
import { BrandLogo } from './Navbar';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function FaqsAndFooter({ onOpenBooking, onSelectCategory }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submittingSub, setSubmittingSub] = useState(false);
  const [subMessage, setSubMessage] = useState('');
  const [subError, setSubError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const cleaned = email.trim().toLowerCase();
    if (
      !cleaned ||
      cleaned.length > 254 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleaned)
    ) {
      setSubError('Please enter a valid email address.');
      return;
    }

    if (import.meta.env.PROD && (!isSupabaseConfigured || !supabase)) {
      setSubError('Newsletter service is temporarily unavailable.');
      return;
    }

    setSubError('');
    setSubmittingSub(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase
          .from('newsletter_subscribers')
          .insert({ email: cleaned, status: 'active' });

        if (error) {
          if (error.code === '23505') {
            setSubMessage('You’re already subscribed! Watch out for seasonal deals.');
            setSubscribed(true);
            setEmail('');
            return;
          }
          throw error;
        }
      }

      setSubMessage('You’re subscribed! Watch out for seasonal deals.');
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      console.error('Supabase newsletter subscription failed:', err);
      setSubError('Could not save your subscription right now. Please try again.');
    } finally {
      setSubmittingSub(false);
    }
  };

  return (
    <>
      {/* FAQs Accordion */}
      <section id="faqs" className="py-16 sm:py-22 bg-white border-t border-[#EFE6DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex px-3 py-1 rounded-full bg-[#FFF4EB] border border-[#F5DACB] text-[#E55B2D] text-[12px] font-bold uppercase tracking-wider mb-3">
              Good To Know
            </span>
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] text-[#141414]">
              Frequently Asked{' '}
              <span className="font-script font-normal text-[#E55B2D] text-[34px] sm:text-[46px]">
                Questions
              </span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const open = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all ${
                    open
                      ? 'bg-[#FFFBF6] border-[#E8D7C8] shadow-sm'
                      : 'bg-white border-[#EFE6DC] hover:border-[#DED2C5]'
                  }`}
                >
                  <button
                    onClick={() => setOpenIdx(open ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-[16px] font-bold text-[#141414]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E55B2D] shrink-0 transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 sm:px-6 pb-5 text-[14.5px] leading-relaxed text-[#544F4A]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Warm CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 pt-8 bg-white">
        <div className="max-w-7xl mx-auto rounded-[34px] bg-[#141414] text-white px-6 py-12 sm:px-12 sm:py-16 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E55B2D]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#E55B2D]/15 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#FF9B75] mb-2">
                Ready For The Hills?
              </p>
              <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.025em] leading-[1.14]">
                Let Our Local Team Plan Your{' '}
                <span className="font-script font-normal text-[#FF8C61] text-[36px] sm:text-[48px]">
                  Dream Escape
                </span>
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-white/75">
                Use promo code <strong className="text-white">PAHAR10</strong> while reserving online for an instant 10% launch discount on any North Bengal package.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => onOpenBooking(null)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E55B2D] text-white text-[14.5px] font-semibold hover:bg-[#ff6d3d] transition cursor-pointer shadow-lg"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+919832000123"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-white text-[14px] font-semibold hover:bg-white/20 transition"
              >
                <Phone className="w-4 h-4" />
                <span>+91 98320 00123</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FFF9F2] border-t border-[#EAE0D5] pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#EAE0D5]">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <BrandLogo
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              />
              <p className="text-[13.5px] text-[#5C5955] leading-relaxed max-w-sm">
                Siliguri-born travel curators crafting safe, soulful, and seamlessly organized Darjeeling, Kalimpong, Dooars &amp; offbeat Himalayan journeys for Indian travelers.
              </p>
              <div className="space-y-1.5 text-[13px] text-[#3F3B37]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E55B2D] shrink-0" />
                  Hill Cart Road, Siliguri, West Bengal 734001
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#E55B2D] shrink-0" />
                  +91 98320 00123 · Daily 8 AM – 10 PM IST
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#E55B2D] shrink-0" />
                  namaste@paharpath.in
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-4">
                Destinations
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-[#5C5955]">
                {['Darjeeling', 'Dooars & Gorumara', 'Sandakphu', 'Kalimpong', 'Mirik', 'Sittong'].map(
                  (place) => (
                    <li key={place}>
                      <a
                        href="#destinations"
                        className="hover:text-[#E55B2D] transition"
                      >
                        {place}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-4">
                Trip Styles
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-[#5C5955]">
                {[
                  { id: 'family', label: 'Family Tours' },
                  { id: 'honeymoon', label: 'Honeymoon Specials' },
                  { id: 'adventure', label: 'Sandakphu Treks' },
                  { id: 'wildlife', label: 'Dooars Safaris' },
                  { id: 'offbeat', label: 'Offbeat Homestays' },
                  { id: 'weekend', label: 'Weekend Getaways' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onSelectCategory(item.id);
                        document
                          .getElementById('packages')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="hover:text-[#E55B2D] transition cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4">
              <h4 className="text-[13px] font-bold uppercase tracking-wider text-[#141414] mb-3">
                Seasonal Offers &amp; Snow Alerts
              </h4>
              <p className="text-[13px] text-[#5C5955] mb-4">
                Get early-bird Puja/Christmas packages, Toy Train slot alerts, and hidden North Bengal homestay drops.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#2B8A5B] bg-[#EBF7F0] border border-[#C6E8D4] px-4 py-3 rounded-2xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {subMessage || 'You’re subscribed! Watch out for seasonal deals.'}
                </div>
              ) : (
                <div className="space-y-2">
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="pp-newsletter-site">Leave blank</label>
                      <input
                        id="pp-newsletter-site"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 min-w-0 bg-white border border-[#E3D8CC] rounded-full px-4 py-2.5 text-[13.5px] text-[#141414] outline-none focus:border-[#E55B2D]"
                    />
                    <button
                      type="submit"
                      disabled={submittingSub}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#141414] text-white text-[13px] font-semibold hover:bg-[#E55B2D] disabled:opacity-60 transition cursor-pointer shrink-0"
                    >
                      {submittingSub && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{submittingSub ? 'Saving' : 'Subscribe'}</span>
                    </button>
                  </form>
                  {subError && (
                    <p className="text-[12px] font-semibold text-[#C83E18] px-1">
                      {subError}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#6C655E]">
                {['UPI / GPay', 'PhonePe', 'Visa / Mastercard', 'RuPay', 'NetBanking'].map(
                  (pm) => (
                    <span
                      key={pm}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#EAE0D5]"
                    >
                      {pm}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#7A746E]">
            <p>© 2026 PaharPath Travels Pvt. Ltd. · Sample showcase data.</p>
            <p className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2B8A5B]" />
              WB Tourism Registered Style · Crafted for North Bengal travelers
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
