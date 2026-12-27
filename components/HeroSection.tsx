"use client";

import React, { useState, useMemo, useRef } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { CARPENTER_SERVICES } from "@/data/services";
import { CustomDropdown, DropdownOption } from "@/components/CustomDropdown";
import { trackUserAction } from "@/lib/analytics";
import {
  NAME_MAX,
  NOTES_MAX,
  normalizeIndianMobile,
  toPhoneDigits,
  validateName,
  validateNotes,
  validatePhone,
} from "@/lib/booking-validation";
import { 
  Phone, 
  MapPin, 
  Star,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Send,
  Wrench
} from "lucide-react";

interface HeroSectionProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  areaName?: string;
  responseTime?: string;
  landmarks?: string[];
  onOpenBooking?: () => void;
  /** Optional photo for the hero mini feature (defaults to the homepage photo). */
  heroImage?: { src: string; alt: string };
}

/**
 * Property Type Options for Form
 */
const PROPERTY_TYPE_OPTIONS: DropdownOption[] = [
  { value: "gated-apartment", label: "Gated Apartment / Flat", badge: "Most Popular" },
  { value: "independent-villa", label: "Independent Villa / House" },
  { value: "commercial-office", label: "Commercial Office / Workspace" }
];

/**
 * Preferred Arrival Time Slot Options
 */
const TIME_SLOT_OPTIONS: DropdownOption[] = [
  { value: "immediate-30m", label: "Express Doorstep (Within 30 Mins)", badge: "Fastest" },
  { value: "morning", label: "Morning Slot (9:00 AM - 12:00 PM)" },
  { value: "afternoon", label: "Afternoon Slot (12:00 PM - 4:00 PM)" },
  { value: "evening", label: "Evening Slot (4:00 PM - 8:30 PM)" }
];

/**
 * HeroSection Component
 * Engineered for Above-the-Fold conversion impact.
 * Combines high-ranking H1 keyword typography with an enterprise booking form
 * featuring custom search dropdowns, property types, and service filters.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  areaName,
  responseTime = "30 Mins",
  heroImage = { src: "/images/hero/carpenter-at-work.webp", alt: "Carpenter repairing furniture at a home in Hyderabad" },
}) => {
  // Comprehensive Booking Form State
  const [formData, setFormData] = useState(() => ({
    name: "",
    phone: "",
    area: areaName
      ? HYDERABAD_AREAS.find((a) => a.name.toLowerCase() === areaName.toLowerCase())?.slug ?? ""
      : "",
    serviceSlug: "door-repair-and-installation",
    subService: "",
    propertyType: "gated-apartment",
    timeSlot: "immediate-30m",
    notes: "",
    company: "" // honeypot — must stay empty
  }));

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string; notes?: string }>({});
  const submittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const notesInputRef = useRef<HTMLInputElement>(null);

  // 1. Prepare Area Options for Custom Searchable Dropdown
  const areaDropdownOptions: DropdownOption[] = useMemo(() => {
    return HYDERABAD_AREAS.map((a) => ({
      value: a.slug,
      label: a.name,
      sublabel: `PIN ${a.pincode} • ${a.landmarks.slice(0, 2).join(", ")}`,
      badge: `${a.responseTime.split(" ")[0]}m visit`,
      icon: <MapPin className="w-3.5 h-3.5 text-[#C59B63]" />
    }));
  }, []);

  // 2. Prepare Category Options
  const serviceCategoryOptions: DropdownOption[] = useMemo(() => {
    return CARPENTER_SERVICES.map((s) => ({
      value: s.slug,
      label: s.shortTitle,
      badge: `Starts at ${s.startingPrice.replace(/^Starts at\s*/i, "")}`,
      icon: <Wrench className="w-3.5 h-3.5 text-[#C59B63]" />
    }));
  }, []);

  // 3. Dynamic Sub-Service Options based on selected category
  const subServiceOptions: DropdownOption[] = useMemo(() => {
    const activeCategory = CARPENTER_SERVICES.find((s) => s.slug === formData.serviceSlug);
    if (!activeCategory) return [];

    return (activeCategory.skus.length > 0 ? activeCategory.skus : activeCategory.subServices ?? []).map((sub) => ({
      value: sub.id,
      label: sub.name,
      badge: sub.price,
      sublabel: `${sub.timeEstimate} • ${sub.description.substring(0, 45)}...`
    }));
  }, [formData.serviceSlug]);

  const selectedAreaObj = HYDERABAD_AREAS.find((a) => a.slug === formData.area);
  const selectedAreaName = selectedAreaObj ? selectedAreaObj.name : "Hyderabad";
  const selectedServiceObj = CARPENTER_SERVICES.find((s) => s.slug === formData.serviceSlug);
  const selectedServiceName = selectedServiceObj ? selectedServiceObj.shortTitle : "Carpentry";
  const selectedSubObj = (selectedServiceObj?.skus.length ? selectedServiceObj.skus : selectedServiceObj?.subServices ?? []).find((sub) => sub.id === formData.subService);
  const subServiceName = selectedSubObj ? selectedSubObj.name : "Doorstep Inspection";
  const propertyLabel =
    PROPERTY_TYPE_OPTIONS.find((o) => o.value === formData.propertyType)?.label ?? PROPERTY_TYPE_OPTIONS[0].label;
  const timeSlotLabel =
    TIME_SLOT_OPTIONS.find((o) => o.value === formData.timeSlot)?.label ?? TIME_SLOT_OPTIONS[0].label;

  // Form submission handler with WhatsApp formatting & email dispatch
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const errors: { name?: string; phone?: string; notes?: string } = {};
    const nameErr = validateName(formData.name);
    if (nameErr) errors.name = nameErr;
    const phoneErr = validatePhone(formData.phone);
    if (phoneErr) errors.phone = phoneErr;
    const notesErr = validateNotes(formData.notes);
    if (notesErr) errors.notes = notesErr;
    setFieldErrors(errors);
    setSubmitError("");
    if (errors.name) return nameInputRef.current?.focus();
    if (errors.phone) return phoneInputRef.current?.focus();
    if (errors.notes) return notesInputRef.current?.focus();

    const cleanPhone = normalizeIndianMobile(formData.phone) as string;
    const trimmedName = formData.name.trim();

    // Open WhatsApp synchronously inside the user gesture so popup blockers allow it.
    const payload = [
      "*NEW VERIFIED CARPENTER ORDER (HYDERABAD)*",
      `• *Customer:* ${trimmedName}`,
      `• *Mobile:* +91 ${cleanPhone}`,
      `• *Locality:* ${selectedAreaName} (Hyderabad)`,
      `• *Category:* ${selectedServiceName}`,
      `• *Specific Issue:* ${subServiceName}`,
      `• *Property:* ${propertyLabel}`,
      `• *Preferred Slot:* ${timeSlotLabel}`,
      `• *Notes:* ${formData.notes.trim() || "Standard doorstep visit requested"}`,
      "",
      "_Please dispatch nearest master carpenter with standard toolset & hardware._",
    ].join("\n");
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(payload)}`,
      "_blank",
      "noopener,noreferrer"
    );

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: cleanPhone,
          area: selectedAreaName,
          service: selectedServiceName,
          subService: subServiceName,
          price: selectedSubObj?.price || "",
          preferredDate: "Today (Express)",
          preferredSlot: timeSlotLabel,
          propertyType: propertyLabel,
          notes: formData.notes,
          company: formData.company,
          source: "Homepage / Area Hero Quick Form",
          pageUrl: window.location.href,
          pagePath: window.location.pathname,
          referrer: document.referrer,
          device: window.innerWidth < 768 ? "Mobile" : "Desktop",
        }),
      });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSubmitError(
          data.error ||
            "We couldn't submit your booking online. Please send the WhatsApp message or call us directly."
        );
        return;
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError("Network error — please send the WhatsApp message or call us directly.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative bg-[#F9F6F0] py-6 sm:py-8 border-b border-[#EFE8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Above-The-Fold Grid: Left Typography & Value Proposition | Right Comprehensive Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Heading, Trust Badges, Quick Contact */}
          <div className="lg:col-span-6 space-y-4 pt-1">
            
            {/* Top Pill: Satisfied Clients (Match Reference Style) */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-[#EFE8DD] shadow-2xs">
              <div className="flex -space-x-1.5">
                <div className="w-6 h-6 rounded-full border border-white overflow-hidden relative">
                  <Image 
                    src="/images/avatars/f1.webp" 
                    alt="" 
                    fill 
                    sizes="24px"
                    className="object-cover"
                  />
                </div>
                <div className="w-6 h-6 rounded-full border border-white overflow-hidden relative">
                  <Image 
                    src="/images/avatars/m1.webp" 
                    alt="" 
                    fill 
                    sizes="24px"
                    className="object-cover"
                  />
                </div>
                <div className="w-6 h-6 rounded-full bg-[#C59B63] text-white text-[10px] font-bold flex items-center justify-center border border-white">
                  +
                </div>
              </div>
              <span className="text-xs font-bold text-[#1F1B18]">
                {areaName ? `${areaName} Homes & Gated Societies` : "Verified Hyderabad Carpentry"}
              </span>
              <span className="text-[11px] text-[#8A7D71] flex items-center gap-1 font-medium">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                4.9/5 Rating
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-[#1F1B18] tracking-tight leading-[1.12]">
              {title ? (
                title
              ) : (
                <>
                  Carpenter Repair for <span className="text-[#C59B63]">Homes &amp; Offices</span> in Hyderabad.
                </>
              )}
            </h1>

            {/* Context Subheading */}
            <p className="text-xs sm:text-sm text-[#5A5046] leading-relaxed max-w-xl">
              {subtitle ? (
                subtitle
              ) : (
                "Professional door alignment, sliding wardrobe track repairs, modular kitchen tandem boxes, and furniture restoration. Background-verified master craftsmen at your doorstep within 25-35 minutes."
              )}
            </p>

            {/* Trust Checklist Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs">
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white border border-[#EFE8DD] text-[#1F1B18] font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                <span className="leading-tight">{responseTime} Doorstep Visit</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white border border-[#EFE8DD] text-[#1F1B18] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                <span className="truncate">30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white border border-[#EFE8DD] text-[#1F1B18] font-semibold col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                <span className="truncate">Genuine Hardware</span>
              </div>
            </div>

            {/* Workshop Photo Mini Feature */}
            <div className="relative rounded-2xl overflow-hidden shadow-xs border border-[#EFE8DD] aspect-[16/7] hidden sm:block">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1280px) 592px, (min-width: 1024px) calc(50vw - 48px), calc(100vw - 48px)"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1B18]/70 via-transparent to-transparent flex items-end p-3">
                <div className="text-white text-xs">
                  <div className="font-bold flex items-center gap-1.5">
                    <Wrench className="w-3 h-3 text-[#C59B63]" /> Serving 35+ Hyderabad Localities
                  </div>
                  <div className="text-[10px] text-white/80">
                    Equipped with Makita & Bosch power drills, German soft-close hinges & Godrej locks
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Call Line */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                onClick={() => {
                  trackUserAction({
                    eventType: "CALL_CLICK",
                    buttonLabel: "Hero Direct Urgent Call Line",
                    area: areaName,
                  });
                }}
                className="flex sm:inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3.5 sm:px-4 sm:py-2 rounded-full text-sm sm:text-xs font-bold text-white sm:text-[#1F1B18] bg-[#1F1B18] sm:bg-white hover:bg-[#2D2621] sm:hover:bg-[#F3ECE1] border border-[#1F1B18] sm:border-[#EFE8DD] shadow-md sm:shadow-2xs transition-colors"
              >
                <div className="w-6 h-6 sm:w-5 sm:h-5 rounded-full bg-[#C59B63] text-white flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                </div>
                <span className="sm:hidden">Call {siteConfig.phone}</span>
                <span className="hidden sm:inline">Need Urgent Help? Call: {siteConfig.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Advanced Booking Lead Form (Custom Dropdowns & Above-the-Fold) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md border border-[#EFE8DD]">
              
              {/* Form Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFE8DD]">
                <div>
                  <div className="text-base font-black text-[#1F1B18] tracking-tight">
                    Instant Carpenter Dispatch
                  </div>
                  <p className="text-[11px] text-[#8A7D71]">
                    Fill details below • Master carpenter calls in 5 mins
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F9F6F0] text-[10px] font-bold text-[#C59B63] border border-[#EFE8DD] flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 25-35m Visit
                </span>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-3">
                  {/* Honeypot — hidden from people, bots fill it */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="hero-booking-company">Company</label>
                    <input
                      id="hero-booking-company"
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                  
                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="hero-booking-name" className="block text-[11px] font-bold text-[#1F1B18] mb-1">
                        Full Name <span className="text-[#C59B63]" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="hero-booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={NAME_MAX}
                        placeholder="e.g. Ramesh Varma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        aria-invalid={fieldErrors.name ? true : undefined}
                        aria-describedby={fieldErrors.name ? "hero-booking-name-error" : undefined}
                        className={`w-full px-3 py-2 rounded-xl border ${fieldErrors.name ? "border-red-400" : "border-[#EFE8DD]"} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]`}
                        required
                      />
                      {fieldErrors.name && (
                        <p id="hero-booking-name-error" className="mt-1 text-[11px] font-semibold text-red-600">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hero-booking-phone" className="block text-[11px] font-bold text-[#1F1B18] mb-1">
                        Mobile Number <span className="text-[#C59B63]" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-xs text-[#8A7D71] font-semibold" aria-hidden="true">
                          +91
                        </span>
                        <input
                          ref={phoneInputRef}
                          id="hero-booking-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          placeholder="98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: toPhoneDigits(e.target.value) })}
                          aria-invalid={fieldErrors.phone ? true : undefined}
                          aria-describedby={fieldErrors.phone ? "hero-booking-phone-error" : undefined}
                          className={`w-full pl-11 pr-3 py-2 rounded-xl border ${fieldErrors.phone ? "border-red-400" : "border-[#EFE8DD]"} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]`}
                          required
                        />
                      </div>
                      {fieldErrors.phone && (
                        <p id="hero-booking-phone-error" className="mt-1 text-[11px] font-semibold text-red-600">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Searchable Locality Dropdown */}
                  <CustomDropdown
                    label="Select Hyderabad Locality"
                    options={areaDropdownOptions}
                    value={formData.area}
                    onChange={(val) => setFormData({ ...formData, area: val })}
                    placeholder="Search locality (Miyapur, Kukatpally, Gachibowli...)"
                    searchable
                    required
                  />

                  {/* Row 3: Category & Specific Sub-Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <CustomDropdown
                      label="Service Category"
                      options={serviceCategoryOptions}
                      value={formData.serviceSlug}
                      onChange={(val) => setFormData({ ...formData, serviceSlug: val, subService: "" })}
                      required
                    />

                    <CustomDropdown
                      label="Specific Repair Needed"
                      options={subServiceOptions}
                      value={formData.subService}
                      onChange={(val) => setFormData({ ...formData, subService: val })}
                      placeholder="Choose repair..."
                    />
                  </div>

                  {/* Row 4: Property Type & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <CustomDropdown
                      label="Property Type"
                      options={PROPERTY_TYPE_OPTIONS}
                      value={formData.propertyType}
                      onChange={(val) => setFormData({ ...formData, propertyType: val })}
                    />

                    <CustomDropdown
                      label="Preferred Arrival Slot"
                      options={TIME_SLOT_OPTIONS}
                      value={formData.timeSlot}
                      onChange={(val) => setFormData({ ...formData, timeSlot: val })}
                    />
                  </div>

                  {/* Notes / Society Name */}
                  <div>
                    <label htmlFor="hero-booking-notes" className="block text-[11px] font-bold text-[#1F1B18] mb-1">
                      Apartment / Society Name & Notes (Optional)
                    </label>
                    <input
                      ref={notesInputRef}
                      id="hero-booking-notes"
                      name="notes"
                      type="text"
                      maxLength={NOTES_MAX}
                      placeholder="e.g. My Home Bhooja Flat 502, swollen door scraping floor"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      aria-invalid={fieldErrors.notes ? true : undefined}
                      aria-describedby={fieldErrors.notes ? "hero-booking-notes-error" : undefined}
                      className={`w-full px-3 py-1.5 rounded-xl border ${fieldErrors.notes ? "border-red-400" : "border-[#EFE8DD]"} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]`}
                    />
                    {fieldErrors.notes && (
                      <p id="hero-booking-notes-error" className="mt-1 text-[11px] font-semibold text-red-600">
                        {fieldErrors.notes}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-700">
                      {submitError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="w-full py-3 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white text-xs font-bold shadow-xs active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-1 disabled:opacity-70 disabled:cursor-wait"
                  >
                    <span>{isSubmitting ? "Sending Booking…" : "Confirm Booking & Dispatch Technician"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-between text-[10px] text-[#8A7D71] pt-1">
                    <span>* Standard inspection fee ₹149 (100% adjusted into labor bill)</span>
                    <span className="font-semibold text-[#1F1B18]">Zero Cancellation Charges</span>
                  </div>

                </form>
              ) : (
                /* Success Confirmation Screen */
                <div role="status" className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#F3ECE1] text-[#C59B63] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <h3 className="text-base font-bold text-[#1F1B18]">
                    Technician Dispatched Successfully!
                  </h3>

                  <p className="text-xs text-[#5A5046] max-w-sm mx-auto">
                    Your request has been routed to our nearest Hyderabad team lead. We will call you within 5 minutes on +91 {formData.phone}.
                  </p>

                  <div className="p-3 bg-[#F9F6F0] rounded-xl text-xs text-[#1F1B18] border border-[#EFE8DD] text-left space-y-1">
                    <div><strong>Customer:</strong> {formData.name.trim() || "Verified Customer"}</div>
                    <div><strong>Locality:</strong> {selectedAreaName}</div>
                    <div><strong>Category:</strong> {selectedServiceName}</div>
                    <div><strong>Time Slot:</strong> {timeSlotLabel}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs text-[#C59B63] font-bold underline cursor-pointer pt-1"
                  >
                    Book another repair
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
