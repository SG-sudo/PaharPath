import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DestinationsSection from './components/DestinationsSection';
import PackagesSection from './components/PackagesSection';
import CustomTripPlanner from './components/CustomTripPlanner';
import PricingAndSeasons from './components/PricingAndSeasons';
import FaqsAndFooter from './components/FaqsAndFooter';
import { DestinationModal, PackageDetailModal } from './components/DetailModals';
import BookingModal from './components/BookingModal';
import MyBookingsDrawer from './components/MyBookingsDrawer';
import { DESTINATIONS } from './data/northBengalData';

const STORAGE_KEY = 'paharpath_bookings_v1';

export default function App() {
  const [lang, setLang] = useState('EN');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchFilters, setSearchFilters] = useState({
    destination: 'all',
    date: '',
    travelers: 2,
  });

  // Modals & Drawers
  const [inspectedDestination, setInspectedDestination] = useState(null);
  const [inspectedPackage, setInspectedPackage] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPackage, setBookingPackage] = useState(null);
  const [bookingTierNote, setBookingTierNote] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Persisted local inquiry summaries (strictly validated, capped at 25, omits raw email)
  const [bookings, setBookings] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (item) =>
            item &&
            typeof item === 'object' &&
            typeof item.refId === 'string' &&
            typeof item.packageTitle === 'string'
        )
        .slice(0, 25);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings.slice(0, 25)));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const handleOpenBooking = (pkg, tierNote = '') => {
    setBookingPackage(pkg);
    setBookingTierNote(tierNote);
    setBookingModalOpen(true);
  };

  const handleSelectCollageItem = (destinationId) => {
    const found = DESTINATIONS.find((d) => d.id === destinationId);
    if (found) setInspectedDestination(found);
  };

  const handleQuickSearch = () => {
    setActiveCategory('all');
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (refId) => {
    setBookings((prev) => prev.filter((item) => item.refId !== refId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F2] text-[#141414]">
      <Navbar
        onSelectDestination={setInspectedDestination}
        onSelectCategory={setActiveCategory}
        onOpenBooking={(pkg) => handleOpenBooking(pkg)}
        onOpenBookingsDrawer={() => setDrawerOpen(true)}
        bookingCount={bookings.length}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'EN' ? 'BN' : 'EN'))}
      />

      <main className="flex-1">
        <HeroSection
          onStartPlanning={() =>
            document
              .getElementById('custom-planner')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          onSelectCollageItem={handleSelectCollageItem}
          filters={searchFilters}
          onFilterChange={(key, value) =>
            setSearchFilters((prev) => ({ ...prev, [key]: value }))
          }
          onQuickSearch={handleQuickSearch}
          lang={lang}
        />

        <DestinationsSection onSelectDestination={setInspectedDestination} />

        <PackagesSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          selectedDestinationFilter={searchFilters.destination}
          onClearDestinationFilter={() =>
            setSearchFilters((prev) => ({ ...prev, destination: 'all' }))
          }
          onInspectPackage={setInspectedPackage}
          onBookPackage={(pkg) => handleOpenBooking(pkg)}
        />

        <CustomTripPlanner onBookCustom={(pkg) => handleOpenBooking(pkg)} />

        <PricingAndSeasons
          onSelectTierBooking={(tierName) => handleOpenBooking(null, tierName)}
        />

        <FaqsAndFooter
          onOpenBooking={(pkg) => handleOpenBooking(pkg)}
          onSelectCategory={setActiveCategory}
        />
      </main>

      {/* Modals */}
      <DestinationModal
        destination={inspectedDestination}
        onClose={() => setInspectedDestination(null)}
        onInspectPackage={setInspectedPackage}
        onBookPackage={(pkg) => handleOpenBooking(pkg)}
      />

      <PackageDetailModal
        pkg={inspectedPackage}
        onClose={() => setInspectedPackage(null)}
        onBook={(pkg) => handleOpenBooking(pkg)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        initialPackage={bookingPackage}
        initialDate={searchFilters.date}
        initialGuests={searchFilters.travelers}
        initialTierNote={bookingTierNote}
        onClose={() => setBookingModalOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      <MyBookingsDrawer
        isOpen={drawerOpen}
        bookings={bookings}
        onClose={() => setDrawerOpen(false)}
        onCancelBooking={handleCancelBooking}
        onStartNewBooking={() => handleOpenBooking(null)}
      />
    </div>
  );
}
