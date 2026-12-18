import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/streetSpecData';

export type PageRoute = 'home' | 'services' | 'gallery' | 'booking';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'booking', label: 'FAQ & Booking' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[60px] md:h-[72px] w-full bg-[#050607]/90 backdrop-blur-md border-b border-[#1E262D]">
        <div className="max-w-[1200px] mx-auto h-full px-6 md:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="Street Spec Detailing home"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-[#6BE3EA]"
          >
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Street Spec Detailing"
              className="h-[40px] md:h-[52px] w-auto object-contain block"
            />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#9AA5B4] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#2EC4F1]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action CTA (desktop) + Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('booking', 'booking-form')}
              className="hidden md:inline-flex items-center justify-center h-[44px] px-7 rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[15px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#6BE3EA] hover:-translate-y-px hover:shadow-[0_0_0_4px_rgba(46,196,241,0.2)] active:translate-y-0 active:bg-[#1FA8D3] cursor-pointer"
            >
              Book Your Detail
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white hover:border-[#2EC4F1] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden bg-[#050607] flex flex-col justify-between px-6 pt-5 pb-8"
        >
          <div className="flex items-center justify-between border-b border-[#1E262D] pb-4">
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Street Spec Detailing"
              className="h-[40px] w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex flex-col gap-5 my-auto py-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`font-display text-[36px] font-bold uppercase leading-[1.05] tracking-[0.02em] transition-colors ${
                    isActive ? 'text-[#2EC4F1]' : 'text-white hover:text-[#2EC4F1]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="border-t border-[#1E262D] pt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {BUSINESS_INFO.contacts.map((contact) => (
                <a
                  key={contact.name}
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-[48px] rounded-[4px] border border-[#1E262D] bg-[#0E1215] text-white text-[14px] font-medium hover:border-[#2EC4F1] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#2EC4F1]" />
                  <span>{contact.name}</span>
                </a>
              ))}
            </div>

            <a
              href={`tel:${BUSINESS_INFO.contacts[0].tel}`}
              className="flex items-center justify-center gap-2 text-[14px] text-[#9AA5B4] hover:text-white"
            >
              <Phone className="w-4 h-4 text-[#2EC4F1]" />
              <span>
                Call Faeez ({BUSINESS_INFO.contacts[0].displayPhone}) · Tianna (
                {BUSINESS_INFO.contacts[1].displayPhone})
              </span>
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('booking', 'booking-form')}
              className="w-full h-[52px] rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[15px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
            >
              Book a mobile detail
            </button>
          </div>
        </div>
      )}
    </>
  );
};
