import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  ADD_ONS,
  BOOKING_STEPS,
  BUSINESS_INFO,
  FAQS,
  MAINTENANCE_PLANS,
  ONE_OFF_PACKAGES,
  VehicleSize,
} from '../data/streetSpecData';

interface BookingAndFaqSectionProps {
  selectedService: string;
  vehicleSize: VehicleSize;
  selectedAddOns: string[];
  estimatedDistanceKm?: number;
  onServiceChange: (service: string) => void;
  onVehicleSizeChange: (size: VehicleSize) => void;
  onToggleAddOn: (addOnName: string) => void;
}

const ALL_SERVICE_OPTIONS = [
  ...ONE_OFF_PACKAGES.map((p) => p.name),
  ...MAINTENANCE_PLANS.map((m) => `${m.name} (Monthly Plan)`),
  'Headlight Restoration Only (R500/pair)',
];

interface UploadedPhoto {
  name: string;
  previewUrl: string;
}

export const BookingAndFaqSection: React.FC<BookingAndFaqSectionProps> = ({
  selectedService,
  vehicleSize,
  selectedAddOns,
  estimatedDistanceKm,
  onServiceChange,
  onVehicleSizeChange,
  onToggleAddOn,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const [makeModel, setMakeModel] = useState('');
  const [address, setAddress] = useState('');
  const [distanceKm, setDistanceKm] = useState<string>(
    estimatedDistanceKm ? String(estimatedDistanceKm) : '8'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (estimatedDistanceKm !== undefined) {
      setDistanceKm(String(estimatedDistanceKm));
    }
  }, [estimatedDistanceKm]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const nextPhotos: UploadedPhoto[] = Array.from(files)
      .slice(0, 6 - photos.length)
      .map((file) => ({
        name: file.name,
        previewUrl: URL.createObjectURL(file),
      }));

    setPhotos((prev) => [...prev, ...nextPhotos]);
    if (errors.photos) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.photos;
        return copy;
      });
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const numericKm = Number(distanceKm) || 0;
  const callOutFee = numericKm <= 10 ? 0 : Math.ceil((numericKm - 10) / 10) * 70;

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!makeModel.trim()) {
      nextErrors.makeModel = 'Please enter your vehicle make and model (e.g. VW Golf 7).';
    }
    if (!address.trim()) {
      nextErrors.address = 'Please enter your suburb or street address for the mobile unit.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      nextErrors.phone = 'Please enter a valid South African phone or WhatsApp number.';
    }
    if (photos.length === 0) {
      nextErrors.photos =
        'Vehicle photos are required so we can assess condition and provide an accurate quote.';
    }
    if (!agreedToTerms) {
      nextErrors.agreedToTerms =
        'Please acknowledge the booking terms (50% deposit & water/electricity access).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppMessage = () => {
    const sizeLabel = vehicleSize === 'hatchSedan' ? 'Hatch/Sedan' : 'SUV/Bakkie';
    const lines = [
      'Hi Street Spec Detailing, I would like to request a mobile detail booking:',
      `• Service: ${selectedService}`,
      `• Vehicle Size: ${sizeLabel}`,
      `• Vehicle: ${makeModel.trim()}`,
      `• Address / Suburb: ${address.trim()}`,
      `• Estimated Distance: ${numericKm} km (${
        callOutFee === 0 ? 'Call-out free' : `Est. call-out R${callOutFee}`
      })`,
      `• Preferred Date: ${preferredDate}`,
      `• Contact Number: ${phone.trim()}`,
      selectedAddOns.length > 0 ? `• Add-ons: ${selectedAddOns.join(', ')}` : '',
      `• Vehicle Photos Attached/Ready: ${photos.length} photo(s) (${photos
        .map((p) => p.name)
        .join(', ')})`,
      notes.trim() ? `• Notes: ${notes.trim()}` : '',
      '',
      'I understand a 50% deposit with proof of payment confirms the appointment and water/electricity access is required.',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildWhatsAppMessage();
    setSubmittedSummary(message);
  };

  return (
    <section
      id="booking-form"
      className="bg-[#0E1215] border-b border-[#1E262D] py-[72px] md:py-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Booking Process & Terms */}
        <div className="mb-16 pb-16 border-b border-[#1E262D]">
          <div className="w-16 h-[2px] bg-[#2EC4F1] mb-4" aria-hidden="true" />
          <p className="font-eyebrow text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-3">
            Booking Process &amp; Terms
          </p>
          <h2 className="font-display font-bold uppercase text-[34px] md:text-[52px] leading-[1.0] tracking-[0.01em] text-white [text-wrap:balance] mb-10">
            How Booking Works
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="pt-5 border-t border-[#1E262D] flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-[32px] font-extrabold text-[#2EC4F1] leading-none tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-[22px] font-bold uppercase text-white mt-3 mb-2 leading-[1.1]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[#9AA5B4] leading-[1.6]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main 12-column split: Booking Request Form (7 cols) + FAQ Accordion (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 7 columns: Booking Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#050607] border border-[#1E262D] rounded-[8px] p-6 md:p-8">
              <h3 className="font-display text-[30px] md:text-[36px] font-bold uppercase text-white leading-[1.05]">
                Request Your Mobile Detail
              </h3>
              <p className="text-[15px] text-[#9AA5B4] mt-2 mb-6 leading-[1.55]">
                50% deposit confirms your booking. Remaining 50% is paid upon completion.
              </p>

              {submittedSummary ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-3 p-4 rounded-[4px] border border-[#2EC4F1] bg-[#0E1215]">
                    <CheckCircle2 className="w-5 h-5 text-[#2EC4F1] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-[22px] font-bold uppercase text-white">
                        Booking Summary Ready
                      </h4>
                      <p className="text-[14px] text-[#9AA5B4] mt-1 leading-[1.55]">
                        Because this static website has no live server, send your completed request
                        directly to Faeez or Tianna on WhatsApp (remember to attach your selected
                        vehicle photos in the chat).
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#9AA5B4] bg-[#0E1215] border border-[#1E262D] rounded-[4px] p-4">
                    {submittedSummary}
                  </pre>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BUSINESS_INFO.contacts.map((contact) => (
                      <a
                        key={contact.name}
                        href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
                          submittedSummary
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-[52px] px-5 rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[14px] font-semibold uppercase tracking-[0.06em] hover:bg-[#6BE3EA] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Send to {contact.name} ({contact.displayPhone})</span>
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="text-[14px] text-[#9AA5B4] underline underline-offset-4 hover:text-white cursor-pointer"
                  >
                    Edit booking details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Service selector */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                    >
                      Service or Maintenance Plan
                    </label>
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border border-[#1E262D] text-white text-[16px] focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)] outline-none"
                    >
                      {ALL_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Vehicle Type & Make/Model */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <span className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2">
                        Vehicle Type
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onVehicleSizeChange('hatchSedan')}
                          className={`h-[52px] rounded-[4px] border text-[14px] font-semibold transition-colors cursor-pointer ${
                            vehicleSize === 'hatchSedan'
                              ? 'border-[#2EC4F1] bg-[#2EC4F1]/15 text-white'
                              : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:text-white'
                          }`}
                        >
                          Hatch / Sedan
                        </button>
                        <button
                          type="button"
                          onClick={() => onVehicleSizeChange('suvBakkie')}
                          className={`h-[52px] rounded-[4px] border text-[14px] font-semibold transition-colors cursor-pointer ${
                            vehicleSize === 'suvBakkie'
                              ? 'border-[#2EC4F1] bg-[#2EC4F1]/15 text-white'
                              : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:text-white'
                          }`}
                        >
                          SUV / Bakkie
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-make-model"
                        className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                      >
                        Vehicle Make &amp; Model
                      </label>
                      <input
                        id="booking-make-model"
                        type="text"
                        placeholder="e.g. 2020 BMW 320d"
                        value={makeModel}
                        onChange={(e) => setMakeModel(e.target.value)}
                        className={`w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border text-white placeholder-[#9AA5B4] text-[16px] outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)] ${
                          errors.makeModel ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
                        }`}
                      />
                      {errors.makeModel && (
                        <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.makeModel}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Address & Distance */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-address"
                        className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                      >
                        Suburb &amp; Street Address
                      </label>
                      <input
                        id="booking-address"
                        type="text"
                        placeholder="e.g. Brackenhurst, Alberton"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={`w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border text-white placeholder-[#9AA5B4] text-[16px] outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)] ${
                          errors.address ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
                        }`}
                      />
                      {errors.address && (
                        <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-distance"
                        className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                      >
                        Est. Distance (km)
                      </label>
                      <input
                        id="booking-distance"
                        type="number"
                        min={1}
                        max={80}
                        value={distanceKm}
                        onChange={(e) => setDistanceKm(e.target.value)}
                        className="w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border border-[#1E262D] text-white text-[16px] tabular-nums outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)]"
                      />
                      <p className="mt-1 text-[12px] text-[#9AA5B4] tabular-nums">
                        {callOutFee === 0 ? 'Call-out: Free (0–10 km)' : `Est. call-out: R${callOutFee}`}
                      </p>
                    </div>
                  </div>

                  {/* Preferred Date & Phone/WhatsApp */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className={`w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border text-white text-[16px] outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)] ${
                          errors.preferredDate ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        placeholder="e.g. 082 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full h-[52px] px-4 rounded-[4px] bg-[#0E1215] border text-white placeholder-[#9AA5B4] text-[16px] outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)] ${
                          errors.phone ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Add-ons Selector */}
                  <div>
                    <span className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2">
                      Optional Add-Ons
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ADD_ONS.map((addon) => {
                        const active = selectedAddOns.includes(addon.name);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => onToggleAddOn(addon.name)}
                            aria-pressed={active}
                            className={`h-[38px] px-3 rounded-[4px] border text-[13px] font-medium transition-colors cursor-pointer ${
                              active
                                ? 'border-[#2EC4F1] bg-[#2EC4F1]/15 text-white'
                                : 'border-[#1E262D] bg-[#0E1215] text-[#9AA5B4] hover:text-white'
                            }`}
                          >
                            {addon.name} ({addon.priceLabel})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vehicle Photos Upload (Required) */}
                  <div>
                    <label
                      htmlFor="booking-photos"
                      className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                    >
                      Vehicle Photos (Required for Condition Quote)
                    </label>
                    <label
                      htmlFor="booking-photos"
                      className={`flex flex-col items-center justify-center p-5 rounded-[4px] border border-dashed bg-[#0E1215] cursor-pointer hover:border-[#2EC4F1] transition-colors ${
                        errors.photos ? 'border-[#FF5C5C]' : 'border-[#1E262D]'
                      }`}
                    >
                      <Upload className="w-5 h-5 text-[#2EC4F1] mb-2" />
                      <span className="text-[14px] text-white font-medium">
                        Select exterior &amp; interior photos (up to 6)
                      </span>
                      <span className="text-[12px] text-[#9AA5B4] mt-1">
                        Helps us assess condition and confirm accurate pricing
                      </span>
                      <input
                        id="booking-photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>

                    {photos.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mt-3">
                        {photos.map((photo, idx) => (
                          <div
                            key={`${photo.name}-${idx}`}
                            className="relative aspect-square rounded-[4px] overflow-hidden border border-[#1E262D] bg-[#0E1215]"
                          >
                            <img
                              src={photo.previewUrl}
                              alt={`Uploaded vehicle preview ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removePhoto(idx)}
                              aria-label={`Remove photo ${photo.name}`}
                              className="absolute top-1 right-1 w-6 h-6 rounded-[2px] bg-[#050607]/90 text-white flex items-center justify-center hover:text-[#FF5C5C] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {errors.photos && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.photos}</span>
                      </p>
                    )}
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-2"
                    >
                      Condition Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Mention pet hair, heavy stains, delicate trim, or gate access instructions."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-4 rounded-[4px] bg-[#0E1215] border border-[#1E262D] text-white placeholder-[#9AA5B4] text-[16px] outline-none focus:border-[#2EC4F1] focus:shadow-[0_0_0_3px_rgba(46,196,241,0.25)]"
                    />
                  </div>

                  {/* Terms checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#2EC4F1] rounded-[2px] cursor-pointer"
                      />
                      <span className="text-[13px] text-[#9AA5B4] leading-[1.5]">
                        I understand that water and electricity access must be available at the
                        service location, and that an appointment is approved once the 50% deposit
                        is received.
                      </span>
                    </label>
                    {errors.agreedToTerms && (
                      <p className="mt-1.5 text-[13px] text-[#FF5C5C] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.agreedToTerms}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full h-[52px] rounded-[4px] bg-[#2EC4F1] text-[#050607] text-[15px] font-semibold uppercase tracking-[0.06em] transition-all duration-200 hover:bg-[#6BE3EA] hover:-translate-y-px hover:shadow-[0_0_0_4px_rgba(46,196,241,0.2)] active:translate-y-0 active:bg-[#1FA8D3] cursor-pointer"
                  >
                    Prepare Booking Request
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right 5 columns: FAQ Accordion + Direct Contact */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="font-eyebrow text-[11px] uppercase tracking-[0.22em] text-[#9AA5B4] mb-2">
                Before You Book
              </p>
              <h3 className="font-display text-[30px] md:text-[36px] font-bold uppercase text-white leading-[1.05] mb-6">
                Frequently Asked Questions
              </h3>

              <div className="border-t border-[#1E262D] divide-y divide-[#1E262D]">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-[16px] font-semibold text-white group-hover:text-[#2EC4F1] transition-colors">
                          {faq.question}
                        </span>
                        <span className="w-7 h-7 rounded-[4px] border border-[#1E262D] flex items-center justify-center text-[#2EC4F1] shrink-0">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 pr-8 text-[14px] md:text-[15px] text-[#9AA5B4] leading-[1.6]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct WhatsApp & Phone block */}
            <div className="border-t border-[#1E262D] pt-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#9AA5B4] mb-3">
                Prefer to message directly?
              </p>
              <div className="space-y-3">
                {BUSINESS_INFO.contacts.map((contact) => (
                  <a
                    key={contact.name}
                    href={`https://wa.me/${contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-[4px] border border-[#1E262D] bg-[#050607] hover:border-[#2EC4F1] transition-colors"
                  >
                    <div>
                      <p className="text-[15px] font-semibold text-white">
                        WhatsApp {contact.name}
                      </p>
                      <p className="text-[14px] text-[#9AA5B4] tabular-nums">
                        {contact.displayPhone}
                      </p>
                    </div>
                    <MessageCircle className="w-5 h-5 text-[#2EC4F1]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
