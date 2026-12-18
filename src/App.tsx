import { useEffect, useState } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MobileCalloutSection } from './components/MobileCalloutSection';
import { SpecSheetSection } from './components/SpecSheetSection';
import { MaintenancePlansSection } from './components/MaintenancePlansSection';
import { RestorationProofSection } from './components/RestorationProofSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingAndFaqSection } from './components/BookingAndFaqSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { ONE_OFF_PACKAGES, VehicleSize } from './data/streetSpecData';

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'services' || hash === 'gallery' || hash === 'booking') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [vehicleSize, setVehicleSize] = useState<VehicleSize>('hatchSedan');
  const [selectedService, setSelectedService] = useState<string>(ONE_OFF_PACKAGES[1].name);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [estimatedDistanceKm, setEstimatedDistanceKm] = useState<number>(8);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'home' || hash === 'services' || hash === 'gallery' || hash === 'booking') {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }

    requestAnimationFrame(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleSelectServiceForBooking = (serviceName: string, size: VehicleSize) => {
    setSelectedService(serviceName);
    setVehicleSize(size);
    navigateTo(currentPage === 'home' ? 'home' : 'booking', 'booking-form');
  };

  const handleToggleAddOn = (addOnName: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOnName)
        ? prev.filter((item) => item !== addOnName)
        : [...prev, addOnName]
    );
  };

  const handleBookWithDistance = (km: number) => {
    setEstimatedDistanceKm(km);
    navigateTo(currentPage === 'home' ? 'home' : 'booking', 'booking-form');
  };

  const handleBookHeadlights = () => {
    if (!selectedAddOns.includes('Headlight Restoration')) {
      setSelectedAddOns((prev) => [...prev, 'Headlight Restoration']);
    }
    setSelectedService('Headlight Restoration Only (R500/pair)');
    navigateTo(currentPage === 'home' ? 'home' : 'booking', 'booking-form');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050607] text-white">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onBookClick={() => navigateTo('home', 'booking-form')}
              onViewPricelist={() => navigateTo('home', 'pricelist')}
            />
            <MobileCalloutSection onBookWithDistance={handleBookWithDistance} />
            <SpecSheetSection
              vehicleSize={vehicleSize}
              onVehicleSizeChange={setVehicleSize}
              onSelectService={handleSelectServiceForBooking}
              onToggleAddOn={handleToggleAddOn}
              selectedAddOns={selectedAddOns}
            />
            <MaintenancePlansSection
              vehicleSize={vehicleSize}
              onSelectPlan={handleSelectServiceForBooking}
            />
            <RestorationProofSection onBookHeadlights={handleBookHeadlights} />
            <GallerySection
              previewOnly
              onViewAllClick={() => navigateTo('gallery')}
            />
            <ReviewsSection />
            <BookingAndFaqSection
              selectedService={selectedService}
              vehicleSize={vehicleSize}
              selectedAddOns={selectedAddOns}
              estimatedDistanceKm={estimatedDistanceKm}
              onServiceChange={setSelectedService}
              onVehicleSizeChange={setVehicleSize}
              onToggleAddOn={handleToggleAddOn}
            />
          </>
        )}

        {currentPage === 'services' && (
          <>
            <div className="bg-[#050607] border-b border-[#1E262D] py-12 md:py-16">
              <div className="max-w-[1200px] mx-auto px-6 md:px-12">
                <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
                <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
                  Services &amp; Pricing
                </p>
                <h1 className="font-display font-extrabold uppercase text-[46px] md:text-[68px] leading-[0.95] text-white">
                  Official 2026 Pricelist
                </h1>
              </div>
            </div>
            <SpecSheetSection
              vehicleSize={vehicleSize}
              onVehicleSizeChange={setVehicleSize}
              onSelectService={handleSelectServiceForBooking}
              onToggleAddOn={handleToggleAddOn}
              selectedAddOns={selectedAddOns}
            />
            <MaintenancePlansSection
              vehicleSize={vehicleSize}
              onSelectPlan={handleSelectServiceForBooking}
            />
            <RestorationProofSection onBookHeadlights={handleBookHeadlights} />
          </>
        )}

        {currentPage === 'gallery' && (
          <>
            <div className="bg-[#050607] border-b border-[#1E262D] py-12 md:py-16">
              <div className="max-w-[1200px] mx-auto px-6 md:px-12">
                <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
                <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
                  Portfolio
                </p>
                <h1 className="font-display font-extrabold uppercase text-[46px] md:text-[68px] leading-[0.95] text-white">
                  Completed Vehicles
                </h1>
              </div>
            </div>
            <GallerySection previewOnly={false} />
            <ReviewsSection />
          </>
        )}

        {currentPage === 'booking' && (
          <>
            <div className="bg-[#050607] border-b border-[#1E262D] py-12 md:py-16">
              <div className="max-w-[1200px] mx-auto px-6 md:px-12">
                <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
                <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
                  Mobile Scheduling · Alberton &amp; Gauteng
                </p>
                <h1 className="font-display font-extrabold uppercase text-[46px] md:text-[68px] leading-[0.95] text-white">
                  Book Your Mobile Detail
                </h1>
              </div>
            </div>
            <MobileCalloutSection onBookWithDistance={handleBookWithDistance} />
            <BookingAndFaqSection
              selectedService={selectedService}
              vehicleSize={vehicleSize}
              selectedAddOns={selectedAddOns}
              estimatedDistanceKm={estimatedDistanceKm}
              onServiceChange={setSelectedService}
              onVehicleSizeChange={setVehicleSize}
              onToggleAddOn={handleToggleAddOn}
            />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <MobileActionBar onBookClick={() => navigateTo(currentPage === 'home' ? 'home' : 'booking', 'booking-form')} />
    </div>
  );
}
