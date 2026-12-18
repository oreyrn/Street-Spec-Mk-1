import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { MAINTENANCE_PLANS, VehicleSize } from '../data/streetSpecData';

interface MaintenancePlansSectionProps {
  vehicleSize: VehicleSize;
  onSelectPlan: (planName: string, size: VehicleSize) => void;
}

export const MaintenancePlansSection: React.FC<MaintenancePlansSectionProps> = ({
  vehicleSize,
  onSelectPlan,
}) => {
  const [openPlanId, setOpenPlanId] = useState<string | null>('executive-care');

  return (
    <section className="bg-[#0E1215] border-b border-[#1E262D] py-[72px] md:py-[120px]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Top intro + Product strip asymmetric split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7">
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
              Recurring Upkeep
            </p>
            <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance] mb-4">
              Monthly Maintenance Plans
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#9AA5B4] max-w-[60ch]">
              Keep your paint protected and your cabin sharp every month without waiting for heavy
              build-up. First month’s instalment is payable upfront, with 30 days’ notice for
              cancellation.
            </p>
          </div>

          {/* Authentic Product Kit Photo (DetailEase APC, sprayer, bucket) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-5 bg-[#050607] border border-[#1E262D] rounded-[8px] p-4">
              <div className="w-[104px] sm:w-[124px] shrink-0 aspect-[3/4] overflow-hidden rounded-[4px] bg-[#0E1215]">
                <img
                  src="/assets/aistudio/detail-product-used_c43d01ad.jpg"
                  alt="DetailEase All Purpose Cleaner, foam sprayer, and wash bucket on site"
                  loading="lazy"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-eyebrow text-[10px] uppercase tracking-[0.2em] text-[#2EC4F1] mb-1.5">
                  On-Site Kit
                </p>
                <h3 className="font-display text-[22px] font-bold uppercase text-white leading-[1.1]">
                  Quality products, dedicated tools
                </h3>
                <p className="text-[13px] text-[#9AA5B4] leading-[1.5] mt-2">
                  Dedicated microfibre mitts, DetailEase cleaners, and targeted wheel brushes brought
                  straight to your driveway.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Monthly Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {MAINTENANCE_PLANS.map((plan) => {
            const isOpen = openPlanId === plan.id;
            const activePrice =
              vehicleSize === 'hatchSedan' ? plan.hatchSedanPrice : plan.suvBakkiePrice;

            return (
              <article
                key={plan.id}
                className="bg-white text-[#0A0A0A] rounded-[8px] border-t-4 border-[#2EC4F1] p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569] mb-2">
                    <span>Monthly Plan</span>
                    <span>/ Month</span>
                  </div>

                  <h3 className="font-display text-[28px] font-bold uppercase leading-[1.05] text-[#0A0A0A]">
                    {plan.name}
                  </h3>
                  <p className="text-[14px] text-[#475569] leading-[1.55] mt-2 mb-5">
                    {plan.idealFor}
                  </p>

                  {/* Highlighted active price + both vehicle sizes */}
                  <div className="py-4 border-y border-[#D9DEE4] mb-5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-[44px] font-extrabold leading-none text-[#1F5FD6] tabular-nums">
                        R{activePrice}
                      </span>
                      <span className="text-[14px] font-medium text-[#475569]">/ month</span>
                    </div>
                    <p className="text-[12px] text-[#475569] mt-2 tabular-nums">
                      Hatch/Sedan: R{plan.hatchSedanPrice} · SUV/Bakkie: R{plan.suvBakkiePrice}
                    </p>
                  </div>

                  <p className="text-[14px] text-[#1E293B] leading-[1.55] mb-4">{plan.summary}</p>

                  <button
                    type="button"
                    onClick={() => setOpenPlanId(isOpen ? null : plan.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F5FD6] hover:text-[#0A0A0A] mb-5 cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide plan checklist' : 'View plan checklist'}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="space-y-4 pb-6 border-t border-[#D9DEE4] pt-4">
                      {plan.groups.map((group) => (
                        <div key={group.title}>
                          <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#475569] mb-2">
                            {group.title}
                          </h4>
                          <ul className="space-y-2">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-[13px] text-[#1E293B] leading-[1.45]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#1F5FD6] shrink-0 mt-0.5 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(`${plan.name} (Monthly Plan)`, vehicleSize)}
                  className="w-full h-[48px] rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[14px] font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-[#6BE3EA] cursor-pointer"
                >
                  Select {plan.name}
                </button>
              </article>
            );
          })}
        </div>

        <p className="text-[13px] text-[#9AA5B4] mt-6 leading-[1.6]">
          Maintenance plan terms: First month payable upfront with subsequent billing on the
          agreed date. 30 days’ notice required for cancellation. Pricing may be adjusted if
          additional services are requested during the month.
        </p>
      </div>
    </section>
  );
};
