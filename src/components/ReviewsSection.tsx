import React from 'react';
import { Star } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS } from '../data/streetSpecData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="bg-[#050607] border-b border-[#1E262D] py-[72px] md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Editorial Rating Lead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#1E262D]">
          <div>
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
              Verified Google Reviews
            </p>
            <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance]">
              Daily Drivers, Classics &amp; Performance Cars
            </h2>
          </div>

          <div className="shrink-0">
            <div className="flex items-center gap-1 mb-1.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-[#2EC4F1] fill-[#2EC4F1]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="font-display text-[28px] font-bold uppercase text-white leading-none tabular-nums">
              {BUSINESS_INFO.rating.score} Stars · {BUSINESS_INFO.rating.count} Reviews
            </p>
          </div>
        </div>

        {/* Typographic quotes separated by hairline grid lines (no boxed card carousel per brand.md) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 pt-10">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between pb-6 border-b border-[#1E262D]"
            >
              <p className="text-[17px] leading-[1.6] text-white mb-5">
                “{review.quote}”
              </p>
              <footer className="flex items-center gap-2 text-[13px] text-[#9AA5B4]">
                <span className="font-semibold text-white">{review.author}</span>
                {review.vehicleContext && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{review.vehicleContext}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>Google review</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
