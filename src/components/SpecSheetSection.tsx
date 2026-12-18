import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import {
  ADD_ONS,
  ONE_OFF_PACKAGES,
  VehicleSize,
} from '../data/streetSpecData';

interface SpecSheetSectionProps {
  vehicleSize: VehicleSize;
  onVehicleSizeChange: (size: VehicleSize) => void;
  onSelectService: (serviceName: string, size: VehicleSize) => void;
  onToggleAddOn?: (addOnName: string) => void;
  selectedAddOns?: string[];
}

export const SpecSheetSection: React.FC<SpecSheetSectionProps> = ({
  vehicleSize,
  onVehicleSizeChange,
  onSelectService,
  onToggleAddOn,
  selectedAddOns = [],
}) => {
  const [expandedId, setExpandedId] = useState<string | null>('full-mini-valet');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="pricelist"
      className="bg-[#050607] border-b border-[#1E262D] py-[72px] md:py-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Section Header + Global Vehicle Size Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
            <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
              Official Pricelist 2026
            </p>
            <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance]">
              Packages &amp; Specification Sheet
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#9AA5B4] max-w-[60ch] mt-4">
              Every service lists standard pricing for both vehicle classes. Select a package to
              inspect the full step-by-step checklist.
            </p>
          </div>

          {/* Interactive Vehicle Size Toggle */}
          <div className="shrink-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2">
              Highlight Vehicle Size
            </p>
            <div
              role="group"
              aria-label="Select vehicle size"
              className="inline-flex p-1 bg-[#0E1215] border border-[#1E262D] rounded-[4px]"
            >
              <button
                type="button"
                onClick={() => onVehicleSizeChange('hatchSedan')}
                aria-pressed={vehicleSize === 'hatchSedan'}
                className={`h-[40px] px-4 rounded-[2px] text-[13px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  vehicleSize === 'hatchSedan'
                    ? 'bg-[#2EC4F1] text-[#050607]'
                    : 'text-[#9AA5B4] hover:text-white'
                }`}
              >
                Hatch / Sedan
              </button>
              <button
                type="button"
                onClick={() => onVehicleSizeChange('suvBakkie')}
                aria-pressed={vehicleSize === 'suvBakkie'}
                className={`h-[40px] px-4 rounded-[2px] text-[13px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  vehicleSize === 'suvBakkie'
                    ? 'bg-[#2EC4F1] text-[#050607]'
                    : 'text-[#9AA5B4] hover:text-white'
                }`}
              >
                SUV / Bakkie
              </button>
            </div>
          </div>
        </div>

        {/* White Spec Panel matching Instagram Price-List Slides (8px radius, 4px cyan top rule) */}
        <div className="bg-white text-[#0A0A0A] rounded-[8px] border-t-4 border-[#2EC4F1] overflow-hidden">
          {/* Desktop Spec Table Header */}
          <div className="hidden md:grid md:grid-cols-12 gap-6 px-8 py-5 border-b border-[#D9DEE4] bg-[#F7F9FB] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
            <div className="col-span-4">Package</div>
            <div className="col-span-4">Ideal For</div>
            <div
              className={`col-span-2 text-right ${
                vehicleSize === 'hatchSedan' ? 'text-[#1F5FD6]' : ''
              }`}
            >
              Hatch / Sedan
            </div>
            <div
              className={`col-span-2 text-right ${
                vehicleSize === 'suvBakkie' ? 'text-[#1F5FD6]' : ''
              }`}
            >
              SUV / Bakkie
            </div>
          </div>

          <div className="divide-y divide-[#D9DEE4]">
            {ONE_OFF_PACKAGES.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              return (
                <div key={pkg.id} className="transition-colors">
                  {/* Main Spec Row */}
                  <div className="p-6 md:px-8 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center">
                    <div className="md:col-span-4">
                      <h3 className="font-display text-[26px] md:text-[28px] font-bold uppercase leading-[1.08] tracking-[0.01em] text-[#0A0A0A]">
                        {pkg.name}
                      </h3>
                      <p className="text-[14px] text-[#475569] mt-1.5 leading-[1.5]">
                        {pkg.summary}
                      </p>
                    </div>

                    <div className="md:col-span-4">
                      <p className="md:hidden text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569] mb-1">
                        Ideal For
                      </p>
                      <p className="text-[14px] md:text-[15px] text-[#1E293B] leading-[1.55]">
                        {pkg.idealFor}
                      </p>
                    </div>

                    {/* Dual Prices — Stacked on Mobile, Aligned Columns on Desktop */}
                    <div className="md:col-span-4 grid grid-cols-2 gap-4 pt-2 md:pt-0">
                      <div
                        className={`md:text-right p-3 md:p-0 rounded-[4px] border md:border-0 ${
                          vehicleSize === 'hatchSedan'
                            ? 'border-[#1F5FD6] bg-[#F1F6FE] md:bg-transparent'
                            : 'border-[#D9DEE4]'
                        }`}
                      >
                        <span className="block md:hidden text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569] mb-0.5">
                          Hatch / Sedan
                        </span>
                        <span
                          className={`font-display text-[36px] md:text-[40px] font-extrabold leading-none tabular-nums ${
                            vehicleSize === 'hatchSedan' ? 'text-[#1F5FD6]' : 'text-[#0A0A0A]'
                          }`}
                        >
                          R{pkg.hatchSedanPrice}
                        </span>
                      </div>

                      <div
                        className={`md:text-right p-3 md:p-0 rounded-[4px] border md:border-0 ${
                          vehicleSize === 'suvBakkie'
                            ? 'border-[#1F5FD6] bg-[#F1F6FE] md:bg-transparent'
                            : 'border-[#D9DEE4]'
                        }`}
                      >
                        <span className="block md:hidden text-[11px] font-semibold uppercase tracking-[0.06em] text-[#475569] mb-0.5">
                          SUV / Bakkie
                        </span>
                        <span
                          className={`font-display text-[36px] md:text-[40px] font-extrabold leading-none tabular-nums ${
                            vehicleSize === 'suvBakkie' ? 'text-[#1F5FD6]' : 'text-[#0A0A0A]'
                          }`}
                        >
                          R{pkg.suvBakkiePrice}
                        </span>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleExpand(pkg.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`spec-details-${pkg.id}`}
                        className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1F5FD6] hover:text-[#0A0A0A] transition-colors cursor-pointer py-1"
                      >
                        <span>{isExpanded ? 'Hide included checklist' : "See what's included"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectService(pkg.name, vehicleSize)}
                        className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[14px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors hover:bg-[#6BE3EA] cursor-pointer"
                      >
                        <span>Book {pkg.name.split(' ')[0]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Checklist Drawer */}
                  {isExpanded && (
                    <div
                      id={`spec-details-${pkg.id}`}
                      className="px-6 pb-8 pt-2 md:px-8 bg-[#F8FAFC] border-t border-[#D9DEE4]"
                    >
                      <div
                        className={`grid grid-cols-1 gap-8 pt-5 ${
                          pkg.thumbnail ? 'lg:grid-cols-12' : ''
                        }`}
                      >
                        <div
                          className={`${
                            pkg.thumbnail ? 'lg:col-span-8' : ''
                          } grid grid-cols-1 sm:grid-cols-2 gap-6`}
                        >
                          {pkg.groups.map((group) => (
                            <div key={group.title}>
                              <h4 className="font-display text-[20px] font-bold uppercase tracking-[0.03em] text-[#0A0A0A] pb-2 mb-3 border-b border-[#D9DEE4]">
                                {group.title}
                              </h4>
                              <ul className="space-y-2.5">
                                {group.items.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#1E293B]"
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

                        {pkg.thumbnail && (
                          <div className="lg:col-span-4">
                            <div className="rounded-[4px] overflow-hidden border border-[#D9DEE4] bg-white">
                              <img
                                src={pkg.thumbnail}
                                alt={pkg.thumbnailAlt || pkg.name}
                                loading="lazy"
                                className="w-full h-[220px] object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <p className="px-3 py-2 text-[12px] text-[#475569] border-t border-[#D9DEE4]">
                                Process reference · {pkg.name}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {pkg.notes && pkg.notes.length > 0 && (
                        <div className="mt-6 pt-4 border-t border-[#D9DEE4] space-y-1">
                          {pkg.notes.map((note) => (
                            <p key={note} className="text-[13px] font-medium text-[#334155]">
                              • {note}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Honest Condition Assessment Note */}
        <p className="text-[14px] text-[#9AA5B4] mt-6 leading-[1.6] max-w-[78ch]">
          Standard pricing applies to vehicles in average condition. Heavily soiled vehicles,
          excessive pet hair, severe staining, or specialised paint correction may require an
          additional charge discussed prior to commencement.
        </p>

        {/* Add-Ons Specification Block */}
        <div className="mt-16 pt-12 border-t border-[#1E262D]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-eyebrow text-[11px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-2">
                Optional Extras
              </p>
              <h3 className="font-display text-[30px] md:text-[38px] font-bold uppercase text-white leading-[1.05]">
                Add-Ons &amp; Targeted Treatments
              </h3>
            </div>
            <p className="text-[14px] text-[#9AA5B4]">
              Select any add-ons to include in your booking request.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1E262D] border border-[#1E262D] rounded-[4px] overflow-hidden">
            {ADD_ONS.map((addon) => {
              const isSelected = selectedAddOns.includes(addon.name);
              return (
                <div
                  key={addon.id}
                  className="bg-[#0E1215] p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h4 className="font-display text-[22px] font-bold uppercase text-white leading-[1.1]">
                        {addon.name}
                      </h4>
                      <span className="font-display text-[22px] font-extrabold text-[#2EC4F1] whitespace-nowrap tabular-nums">
                        {addon.priceLabel}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#9AA5B4] leading-[1.55]">
                      {addon.description}
                    </p>
                    {addon.note && (
                      <p className="text-[12px] text-[#9AA5B4] mt-2 italic">{addon.note}</p>
                    )}
                  </div>

                  {onToggleAddOn && (
                    <button
                      type="button"
                      onClick={() => onToggleAddOn(addon.name)}
                      aria-pressed={isSelected}
                      className={`h-[40px] px-4 rounded-[4px] text-[13px] font-semibold uppercase tracking-[0.06em] border transition-colors cursor-pointer self-start ${
                        isSelected
                          ? 'bg-[#2EC4F1] text-[#050607] border-[#2EC4F1]'
                          : 'bg-transparent text-white border-[#1E262D] hover:border-[#2EC4F1] hover:text-[#2EC4F1]'
                      }`}
                    >
                      {isSelected ? 'Added to request ✓' : 'Include add-on'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
