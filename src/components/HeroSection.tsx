import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/streetSpecData';

interface HeroSectionProps {
  onBookClick: () => void;
  onViewPricelist: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookClick,
  onViewPricelist,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#050607] border-b border-[#1E262D]">
      {/* Faint bubble pattern on hero background zone only (<= 6% opacity per brand.md) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bubble-backdrop opacity-90"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left column: Typography + Primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-5" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-4">
              {BUSINESS_INFO.tagline}
            </p>

            <h1 className="font-display font-extrabold uppercase text-[46px] sm:text-[62px] lg:text-[80px] leading-[0.95] tracking-[0.01em] text-white [text-wrap:balance] mb-6">
              Showroom finish.{' '}
              <span className="italic text-[#2EC4F1]">At your driveway.</span>
            </h1>

            <p className="text-[17px] md:text-[19px] leading-[1.6] text-[#9AA5B4] max-w-[56ch] mb-8">
              {BUSINESS_INFO.valueProposition}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[15px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#6BE3EA] hover:-translate-y-px hover:shadow-[0_0_0_4px_rgba(46,196,241,0.2)] active:translate-y-0 active:bg-[#1FA8D3] cursor-pointer"
              >
                <span>Book a mobile detail</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onViewPricelist}
                className="inline-flex items-center justify-center h-[52px] px-7 rounded-[4px] border-[1.5px] border-white text-white text-[15px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#2EC4F1] hover:text-[#2EC4F1] cursor-pointer"
              >
                View 2026 pricelist
              </button>
            </div>

            {/* Clean unboxed metadata strip (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-6 border-t border-[#1E262D] text-[14px] text-[#9AA5B4]">
              <span className="text-white font-medium">Alberton &amp; Gauteng</span>
              <span aria-hidden="true">·</span>
              <span>0–10 km call-out free</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-white font-medium tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#2EC4F1] fill-[#2EC4F1]" aria-hidden="true" />
                5.0 (13 Google reviews)
              </span>
            </div>
          </div>

          {/* Right column: Authentic Audi A1 photo with STREET SPEC DETAILING plate in frame */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="relative w-full overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#0E1215] aspect-[4/5] lg:aspect-auto lg:min-h-[540px]">
              <img
                src="/assets/aistudio/detailed-audi-a1-1_466b1ec4.jpg"
                alt="Detailed grey Audi A1 parked on brick paving showing the Street Spec Detailing number plate and mirror paint reflections"
                className="w-full h-full object-cover object-[center_65%] hero-slow-zoom"
                referrerPolicy="no-referrer"
              />
              {/* Subtle gradient scrim at bottom edge only for legible photo caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050607]/90 via-[#050607]/45 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-[13px] text-white">
                <span className="font-medium">Audi A1 · Mobile Valet &amp; Gloss Finish</span>
                <span className="text-[#9AA5B4] whitespace-nowrap">Client driveway</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
