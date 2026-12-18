import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface RestorationProofSectionProps {
  onBookHeadlights: () => void;
}

export const RestorationProofSection: React.FC<RestorationProofSectionProps> = ({
  onBookHeadlights,
}) => {
  const [sliderPos, setSliderPos] = useState<number>(50);

  return (
    <section className="bg-[#050607] border-b border-[#1E262D] py-[72px] md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
        <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
          Before &amp; After
        </p>
        <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance] mb-4">
          Headlight Clarity &amp; Paint Correction
        </h2>
        <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#9AA5B4] max-w-[65ch] mb-12">
          Oxidised lenses and wash swirls dull a car’s presence and night-time visibility. Here is
          how targeted polishing and restoration bring clarity back.
        </p>

        {/* Row 1: Two uncropped Headlight Before/After Vertical Stacks (2:3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 pb-16 border-b border-[#1E262D]">
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-[28px] md:text-[32px] font-bold uppercase text-white leading-[1.05]">
              Headlight Restoration
            </h3>
            <p className="font-display text-[36px] font-extrabold text-[#2EC4F1] leading-none tabular-nums">
              R500 <span className="text-[18px] text-[#9AA5B4] font-normal">/ pair</span>
            </p>
            <p className="text-[15px] text-[#9AA5B4] leading-[1.6]">
              Multi-step wet sanding, machine compounding, and protective finishing to strip away
              yellowing and oxidation — included in our Full Machine Polish &amp; Ceramic package or
              available as a standalone add-on.
            </p>
            <button
              type="button"
              onClick={onBookHeadlights}
              className="inline-flex items-center justify-center h-[44px] px-6 rounded-[4px] border-[1.5px] border-white text-white text-[14px] font-semibold uppercase tracking-[0.06em] hover:border-[#2EC4F1] hover:text-[#2EC4F1] transition-colors cursor-pointer"
            >
              Book headlight restoration
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                src: '/assets/aistudio/headlight-restoration-1_cfe8b0b3.jpg',
                alt: 'Before and after headlight restoration comparison on SUV projector lens',
                caption: 'Projector lens oxidation removed',
              },
              {
                src: '/assets/aistudio/headlight-restoration-2_2c30fdee.jpg',
                alt: 'Before and after headlight restoration comparison on clear reflector headlight',
                caption: 'Reflector lens haze & yellowing cleared',
              },
            ].map((item) => (
              <figure
                key={item.src}
                className="relative bg-[#0E1215] border border-[#1E262D] rounded-[4px] overflow-hidden"
              >
                <div className="relative aspect-[2/3] w-full bg-[#050607]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#050607]/90 border border-[#1E262D] font-eyebrow text-[10px] uppercase tracking-[0.18em] text-white">
                    Before
                  </span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#050607]/90 border border-[#2EC4F1] font-eyebrow text-[10px] uppercase tracking-[0.18em] text-[#2EC4F1]">
                    After
                  </span>
                </div>
                <figcaption className="px-4 py-3 text-[13px] text-[#9AA5B4] border-t border-[#1E262D]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Row 2: Paint Correction Split Inspection & Ceramic Wipe Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[4px] border border-[#1E262D] bg-[#0E1215]">
              <div className="relative aspect-[4/5] sm:aspect-[4/3] w-full">
                {/* Base image showing the full 50/50 split hood */}
                <img
                  src="/assets/aistudio/paint-correction_55a508ba.jpg"
                  alt="Paint correction 50/50 hood showing swirl marks on left and corrected gloss on right"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle interactive inspection guide line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#2EC4F1]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#050607] border-2 border-[#2EC4F1] flex items-center justify-center text-[#2EC4F1]">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#050607]/90 font-eyebrow text-[10px] uppercase tracking-[0.18em] text-white">
                  Swirls &amp; Haze
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-[2px] bg-[#050607]/90 border border-[#2EC4F1] font-eyebrow text-[10px] uppercase tracking-[0.18em] text-[#2EC4F1]">
                  Corrected Gloss
                </span>
              </div>

              <div className="p-4 border-t border-[#1E262D] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[13px] text-[#9AA5B4]">
                  Illustrative paint defect comparison · Move marker to inspect surface transition
                </span>
                <input
                  type="range"
                  min={15}
                  max={85}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Move paint inspection divider"
                  className="w-36 accent-[#2EC4F1] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-[28px] md:text-[32px] font-bold uppercase text-white leading-[1.05]">
                Paint Correction &amp; Ceramic Protection
              </h3>
              <p className="text-[15px] text-[#9AA5B4] leading-[1.6] mt-3">
                From 1-stage machine refinement (R3000 / R3500) to multi-stage paint correction with
                ceramic coating (R8000 / R9000), every panel is clayed, masked, polished, and
                inspected under lighting.
              </p>
              <p className="text-[13px] text-[#9AA5B4] mt-3 leading-[1.5]">
                Results vary depending on paint condition, defect depth and previous paintwork.
                Ceramic coating durability depends on the coating selected, vehicle usage,
                environmental conditions and maintenance.
              </p>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-[4px] bg-[#0E1215] border border-[#1E262D]">
              <img
                src="/assets/aistudio/ceramic-protection-2_aa0d0ad6.jpg"
                alt="Gloved detailer applying ceramic coating across dark paintwork"
                loading="lazy"
                className="w-24 h-24 rounded-[4px] object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-[14px] font-semibold text-white">Panel-by-panel curing</p>
                <p className="text-[13px] text-[#9AA5B4] mt-1 leading-[1.45]">
                  Surface wipe-down, even applicator pass, and coverage inspection before handover.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
