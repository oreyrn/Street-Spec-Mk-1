import React, { useState } from 'react';
import { MapPin, Droplets, Zap, Info } from 'lucide-react';

interface MobileCalloutSectionProps {
  onBookWithDistance?: (km: number) => void;
}

export const MobileCalloutSection: React.FC<MobileCalloutSectionProps> = ({
  onBookWithDistance,
}) => {
  const [distanceKm, setDistanceKm] = useState<number>(8);

  const extraBlocks = distanceKm <= 10 ? 0 : Math.ceil((distanceKm - 10) / 10);
  const callOutFee = extraBlocks * 70;

  return (
    <section className="bg-[#0E1215] border-b border-[#1E262D] py-[72px] md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left 5 columns: Mobile convenience story & practical requirements */}
          <div className="lg:col-span-5">
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
              Mobile Service · Alberton &amp; Gauteng
            </p>
            <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white mb-5 [text-wrap:balance]">
              We bring the workshop to your gate.
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#9AA5B4] mb-8 max-w-[65ch]">
              No dropping your car off or waiting at a crowded wash bay. Our mobile unit sets up on
              your paving in Alberton and surrounding Gauteng suburbs — from quick maintenance washes
              to multi-stage paint correction.
            </p>

            {/* Clean unboxed requirement list separated by 1px hairlines */}
            <div className="border-t border-[#1E262D] divide-y divide-[#1E262D]">
              <div className="py-4 flex items-start gap-3.5">
                <Droplets className="w-5 h-5 text-[#2EC4F1] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">
                    Water &amp; electricity access required
                  </h3>
                  <p className="text-[14px] text-[#9AA5B4] leading-[1.5] mt-1">
                    Customers provide access to a standard water tap and electrical outlet at the
                    service location.
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Zap className="w-5 h-5 text-[#2EC4F1] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">
                    Clear your cabin before arrival
                  </h3>
                  <p className="text-[14px] text-[#9AA5B4] leading-[1.5] mt-1">
                    Please remove all personal or valuable belongings and advise us of any delicate
                    surfaces or existing damage before we begin.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 columns: Interactive Call-Out Radius Explainer */}
          <div className="lg:col-span-7">
            <div className="bg-[#050607] border border-[#1E262D] rounded-[8px] p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1E262D]">
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4]">
                    Mobile Call-Out &amp; Travel Estimator
                  </p>
                  <h3 className="font-display text-[26px] md:text-[32px] font-bold uppercase text-white mt-1">
                    0–10 km free · R70 per extra 10 km
                  </h3>
                </div>
                <MapPin className="w-6 h-6 text-[#2EC4F1] shrink-0 hidden sm:block" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-6">
                {/* Radius diagram */}
                <div className="md:col-span-5 flex justify-center">
                  <svg
                    viewBox="0 0 220 220"
                    className="w-[190px] h-[190px]"
                    role="img"
                    aria-label="Call-out radius zones: 0 to 10 km free, then R70 per additional 10 km"
                  >
                    {/* Outer ring 21-30km */}
                    <circle
                      cx="110"
                      cy="110"
                      r="96"
                      fill="none"
                      stroke={distanceKm > 20 ? '#2EC4F1' : '#1E262D'}
                      strokeWidth={distanceKm > 20 ? '2' : '1.25'}
                      strokeDasharray="4 4"
                    />
                    {/* Middle ring 11-20km */}
                    <circle
                      cx="110"
                      cy="110"
                      r="66"
                      fill="none"
                      stroke={distanceKm > 10 && distanceKm <= 20 ? '#2EC4F1' : '#1E262D'}
                      strokeWidth={distanceKm > 10 && distanceKm <= 20 ? '2' : '1.25'}
                    />
                    {/* Inner ring 0-10km */}
                    <circle
                      cx="110"
                      cy="110"
                      r="36"
                      fill={distanceKm <= 10 ? 'rgba(46, 196, 241, 0.14)' : 'rgba(14, 18, 21, 0.8)'}
                      stroke="#2EC4F1"
                      strokeWidth="2"
                    />
                    {/* Center base point */}
                    <circle cx="110" cy="110" r="5" fill="#2EC4F1" />

                    <text
                      x="110"
                      y="98"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                    >
                      0–10 km
                    </text>
                    <text
                      x="110"
                      y="132"
                      textAnchor="middle"
                      fill="#2EC4F1"
                      fontSize="9"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                    >
                      FREE
                    </text>
                    <text
                      x="110"
                      y="54"
                      textAnchor="middle"
                      fill="#9AA5B4"
                      fontSize="9"
                      fontFamily="Inter, sans-serif"
                    >
                      11–20 km (+R70)
                    </text>
                    <text
                      x="110"
                      y="24"
                      textAnchor="middle"
                      fill="#9AA5B4"
                      fontSize="9"
                      fontFamily="Inter, sans-serif"
                    >
                      21–30 km (+R140)
                    </text>
                  </svg>
                </div>

                {/* Interactive distance slider + fee readout */}
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="callout-distance-slider"
                        className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4]"
                      >
                        Estimated Distance From Base
                      </label>
                      <span className="font-display text-[24px] font-bold text-white tabular-nums">
                        {distanceKm} km
                      </span>
                    </div>

                    <input
                      id="callout-distance-slider"
                      type="range"
                      min={1}
                      max={40}
                      step={1}
                      value={distanceKm}
                      onChange={(e) => setDistanceKm(Number(e.target.value))}
                      className="w-full accent-[#2EC4F1] cursor-pointer h-2 bg-[#1E262D] rounded-[4px]"
                    />
                    <div className="flex justify-between text-[12px] text-[#9AA5B4] mt-1.5 tabular-nums">
                      <span>1 km</span>
                      <span>10 km (Free)</span>
                      <span>20 km</span>
                      <span>30 km</span>
                      <span>40 km</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between pt-4 border-t border-[#1E262D]">
                    <div>
                      <p className="text-[13px] uppercase tracking-[0.06em] text-[#9AA5B4]">
                        Estimated Call-Out Fee
                      </p>
                      <p className="text-[13px] text-[#9AA5B4] mt-0.5">
                        {callOutFee === 0
                          ? 'Within complimentary 0–10 km radius'
                          : `${extraBlocks} × 10 km block${extraBlocks > 1 ? 's' : ''} beyond 10 km`}
                      </p>
                    </div>
                    <div className="font-display text-[44px] font-extrabold leading-none text-[#2EC4F1] tabular-nums">
                      {callOutFee === 0 ? 'FREE' : `R${callOutFee}`}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="inline-flex items-center gap-1.5 text-[12px] text-[#9AA5B4]">
                      <Info className="w-3.5 h-3.5 text-[#2EC4F1] shrink-0" aria-hidden="true" />
                      <span>Exact fee confirmed upon reviewing your address.</span>
                    </p>
                    {onBookWithDistance && (
                      <button
                        type="button"
                        onClick={() => onBookWithDistance(distanceKm)}
                        className="text-[14px] font-medium text-[#2EC4F1] underline underline-offset-4 hover:decoration-2 cursor-pointer"
                      >
                        Use in booking request
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
