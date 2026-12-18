import React from 'react';
import { Phone, MessageCircle, Globe, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/streetSpecData';
import { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative bg-[#050607] pb-[70px] md:pb-0">
      <div className="cyan-blue-rule h-[2px] w-full" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E262D]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Street Spec Detailing"
              className="h-[52px] w-auto object-contain"
            />
            <p className="font-eyebrow text-[11px] uppercase tracking-[0.2em] text-[#2EC4F1]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-[14px] text-[#9AA5B4] leading-[1.6] max-w-[42ch]">
              Mobile car detailing and automotive care serving {BUSINESS_INFO.area} and
              surrounding Gauteng areas.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#9AA5B4]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#2EC4F1] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-[#2EC4F1] transition-colors"
                >
                  2026 Pricelist &amp; Plans
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery');
                  }}
                  className="hover:text-[#2EC4F1] transition-colors"
                >
                  Work Gallery
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('booking');
                  }}
                  className="hover:text-[#2EC4F1] transition-colors"
                >
                  Booking &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
              Contact &amp; Socials
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#9AA5B4]">
              {BUSINESS_INFO.contacts.map((contact) => (
                <li key={contact.name} className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#2EC4F1] shrink-0" aria-hidden="true" />
                  <span>
                    {contact.name}:{' '}
                    <a
                      href={`tel:${contact.tel}`}
                      className="text-white hover:text-[#2EC4F1] tabular-nums"
                    >
                      {contact.displayPhone}
                    </a>{' '}
                    ·{' '}
                    <a
                      href={`https://wa.me/${contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#2EC4F1] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#2EC4F1] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.instagramHandle} / {BUSINESS_INFO.instagramSecondary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#2EC4F1] shrink-0" aria-hidden="true" />
                <span>TikTok: </span>
                <a
                  href={BUSINESS_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.tiktokHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#9AA5B4]">
          <p>© {new Date().getFullYear()} Street Spec Detailing · {BUSINESS_INFO.website}</p>
          <p>Alberton, Gauteng · Mobile Car Detailing</p>
        </div>
      </div>
    </footer>
  );
};
