import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/streetSpecData';

interface MobileActionBarProps {
  onBookClick: () => void;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ onBookClick }) => {
  return (
    <div
      aria-label="Quick actions"
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden h-[54px] bg-[#050607]/95 backdrop-blur-md border-t border-[#1E262D] grid grid-cols-3"
    >
      <button
        type="button"
        onClick={onBookClick}
        className="flex items-center justify-center gap-1.5 bg-[#2EC4F1] text-[#050607] text-[13px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap cursor-pointer"
      >
        <CalendarCheck className="w-4 h-4 shrink-0" />
        <span>Book</span>
      </button>

      <a
        href={`https://wa.me/${BUSINESS_INFO.contacts[0].whatsappNumber}?text=${encodeURIComponent(
          'Hi Street Spec Detailing, I would like to enquire about booking a mobile detail.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 bg-[#0E1215] text-white text-[13px] font-semibold uppercase tracking-[0.05em] border-l border-[#1E262D] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-[#2EC4F1] shrink-0" />
        <span>WhatsApp</span>
      </a>

      <a
        href={`tel:${BUSINESS_INFO.contacts[0].tel}`}
        className="flex items-center justify-center gap-1.5 bg-[#0E1215] text-white text-[13px] font-semibold uppercase tracking-[0.05em] border-l border-[#1E262D] whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-[#2EC4F1] shrink-0" />
        <span>Call</span>
      </a>
    </div>
  );
};
