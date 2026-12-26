import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Globe, Menu, X, Compass, MapPin, CalendarCheck } from 'lucide-react';
import { DESTINATIONS, PACKAGE_CATEGORIES } from '../data/northBengalData';

export function BrandLogo({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2.5 group focus:outline-none cursor-pointer"
      aria-label="PaharPath Home"
    >
      {/* Monoline North Bengal mountain peaks, flag & pine trees logo */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-105 shrink-0"
        aria-hidden="true"
      >
        {/* Left background mountain peak */}
        <path
          d="M10.5 39L20.2 21L23.1 25.5"
          stroke="#141414"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tall main mountain peak */}
        <path
          d="M10.5 45.5L26 14.5L35 31.5"
          stroke="#141414"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Snow-cap zigzag on tall peak */}
        <path
          d="M21 24.5L23.3 27L26 23.8L28.6 26.5L30.8 24.2"
          stroke="#141414"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right summit mountain peak */}
        <path
          d="M31.5 39L40.5 23.5L53.5 46.5"
          stroke="#141414"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Snow-cap zigzag on right peak */}
        <path
          d="M35.4 32.5L37.4 34.8L39.8 31.8L42.1 34.6L44.2 32.4L46.1 34.2"
          stroke="#141414"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Summit flagpole & swallowtail flag in brand terracotta */}
        <path
          d="M40.5 23.5V15.5"
          stroke="#E55B2D"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40.5 16H47.8L45.4 18.8L47.8 21.6H40.5"
          stroke="#E55B2D"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#E55B2D"
          fillOpacity="0.18"
        />
        {/* Left foreground pine tree (tall) */}
        <path
          d="M19.2 31.5V52M15 35.8L19.2 31.5L23.4 35.8M15 40.3L19.2 36L23.4 40.3M15 44.8L19.2 40.5L23.4 44.8"
          stroke="#141414"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Middle foreground pine tree (medium) */}
        <path
          d="M27.8 34.5V52M23.8 38.6L27.8 34.5L31.8 38.6M23.8 43L27.8 38.9L31.8 43M23.8 47.4L27.8 43.3L31.8 47.4"
          stroke="#141414"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right foreground pine tree (small) */}
        <path
          d="M44.2 39.5V52M40.5 43.2L44.2 39.5L47.9 43.2M40.5 46.8L44.2 43.1L47.9 46.8M40.5 50.2L44.2 46.5L47.9 50.2"
          stroke="#141414"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="text-[19px] font-extrabold tracking-tight text-[#141414]">
          PaharPath
        </span>
        <span className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7A746E] mt-0.5">
          North Bengal
        </span>
      </div>
    </button>
  );
}

export default function Navbar({
  onSelectDestination,
  onSelectCategory,
  onOpenBooking,
  onOpenBookingsDrawer,
  bookingCount,
  lang,
  onToggleLang,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (id) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_30px_-12px_rgba(20,20,20,0.12)] border-b border-[#EDE4DA]/80'
          : 'bg-white border-b border-[#F3ECE3]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo onClick={() => scrollToSection('home')} />

        {/* Desktop Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[13.5px] xl:text-[14px] font-medium text-[#2A2826] whitespace-nowrap">
          <button
            onClick={() => scrollToSection('home')}
            className="px-4 py-1.5 rounded-full border border-[#DDD5CC] bg-white text-[#141414] font-semibold hover:border-[#141414]/40 transition cursor-pointer"
          >
            {lang === 'BN' ? 'হোম' : 'Home'}
          </button>

          {/* Destinations Dropdown */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === 'destinations' ? null : 'destinations')
              }
              className="flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-[#FFF5EA] transition cursor-pointer"
            >
              <span>{lang === 'BN' ? 'গন্তব্য' : 'Destinations'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#6D6761] transition-transform duration-200 ${
                  openDropdown === 'destinations' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'destinations' && (
              <div className="absolute left-0 top-full mt-2 w-[340px] bg-white rounded-2xl border border-[#EDE4DA] shadow-[0_24px_55px_-16px_rgba(20,20,20,0.18)] p-3 animate-modal-in">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C847C] px-2.5 pt-1 pb-2">
                  Explore North Bengal
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {DESTINATIONS.slice(0, 6).map((dest) => (
                    <button
                      key={dest.id}
                      onClick={() => {
                        setOpenDropdown(null);
                        onSelectDestination(dest);
                      }}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#FFF6EC] text-left transition cursor-pointer group"
                    >
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-semibold text-[#141414] group-hover:text-[#E55B2D] transition truncate">
                          {dest.name}
                        </p>
                        <p className="text-[11.5px] text-[#6D6761] truncate">
                          {dest.bestSeason} · {dest.altitude}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => scrollToSection('destinations')}
                  className="w-full mt-2 pt-2 border-t border-[#F0E8DE] text-[12.5px] font-semibold text-[#E55B2D] hover:text-[#CC491D] flex items-center justify-center gap-1.5 py-1.5 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" /> View all 8 destinations
                </button>
              </div>
            )}
          </div>

          {/* Packages Dropdown */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === 'packages' ? null : 'packages')
              }
              className="flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-[#FFF5EA] transition cursor-pointer"
            >
              <span>{lang === 'BN' ? 'প্যাকেজ' : 'Tour Packages'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#6D6761] transition-transform duration-200 ${
                  openDropdown === 'packages' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'packages' && (
              <div className="absolute left-0 top-full mt-2 w-[260px] bg-white rounded-2xl border border-[#EDE4DA] shadow-[0_24px_55px_-16px_rgba(20,20,20,0.18)] p-2.5 animate-modal-in">
                {PACKAGE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setOpenDropdown(null);
                      onSelectCategory(cat.id);
                      scrollToSection('packages');
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[13.5px] font-medium text-[#2A2826] hover:bg-[#FFF6EC] hover:text-[#E55B2D] transition cursor-pointer"
                  >
                    <span>{cat.label}</span>
                    <Compass className="w-3.5 h-3.5 opacity-45" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => scrollToSection('custom-planner')}
            className="px-3.5 py-2 rounded-full hover:bg-[#FFF5EA] transition cursor-pointer"
          >
            {lang === 'BN' ? 'প্ল্যানার' : 'Trip Planner'}
          </button>

          <button
            onClick={() => scrollToSection('pricing')}
            className="px-3.5 py-2 rounded-full hover:bg-[#FFF5EA] transition cursor-pointer"
          >
            {lang === 'BN' ? 'মূল্য' : 'Pricing'}
          </button>

          <button
            onClick={() => scrollToSection('faqs')}
            className="px-3.5 py-2 rounded-full hover:bg-[#FFF5EA] transition cursor-pointer"
          >
            FAQs
          </button>
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          <button
            onClick={onToggleLang}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-medium text-[#3A3633] hover:bg-[#FFF5EA] transition cursor-pointer"
            title="Switch display accent language"
          >
            <Globe className="w-4 h-4 text-[#6D6761]" />
            <span className="hidden xl:inline">{lang === 'BN' ? 'বাংলা · ₹' : 'English · ₹'}</span>
            <span className="xl:hidden">{lang === 'BN' ? 'বাংলা' : 'EN'}</span>
          </button>

          {bookingCount > 0 && (
            <button
              onClick={onOpenBookingsDrawer}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold bg-[#FFF3E8] text-[#E55B2D] border border-[#F4D5C6] hover:bg-[#FFE9D9] transition cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>My Trips ({bookingCount})</span>
            </button>
          )}

          <button
            onClick={() => onOpenBooking(null)}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#141414] text-white text-[13.5px] font-semibold hover:bg-[#E55B2D] transition-colors duration-200 cursor-pointer shadow-sm"
          >
            {lang === 'BN' ? 'ইনকোয়ারি পাঠান' : 'Send Inquiry'}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-full border border-[#E6DDD2] text-[#141414] hover:bg-[#FFF5EA] transition cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#EDE4DA] px-4 pt-3 pb-6 shadow-xl animate-modal-in">
          <div className="flex flex-col gap-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'destinations', label: 'Destinations (8 Places)' },
              { id: 'packages', label: 'Tour Packages' },
              { id: 'custom-planner', label: 'Build Custom Trip' },
              { id: 'pricing', label: 'Pricing Tiers' },
              { id: 'seasons', label: 'Best Time to Visit' },
              { id: 'faqs', label: 'FAQs' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left px-4 py-3 rounded-xl text-[15px] font-medium text-[#1F1D1B] hover:bg-[#FFF6EC] transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#F0E8DE] flex flex-col gap-2.5">
            {bookingCount > 0 && (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookingsDrawer();
                }}
                className="w-full py-3 rounded-full bg-[#FFF3E8] text-[#E55B2D] font-semibold text-[14px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" /> My Trip Inquiries ({bookingCount})
              </button>
            )}
            <div className="flex items-center gap-2">
              <button
                onClick={onToggleLang}
                className="flex-1 py-3 rounded-full border border-[#E5DCD2] text-[13.5px] font-medium text-[#2A2826] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-4 h-4" /> {lang === 'BN' ? 'বাংলা' : 'English'} · ₹
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking(null);
                }}
                className="flex-[1.6] py-3 rounded-full bg-[#141414] text-white font-semibold text-[14px] hover:bg-[#E55B2D] transition cursor-pointer"
              >
                Book Your Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
