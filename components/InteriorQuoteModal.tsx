"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ClipboardList, Hammer, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { trackUserAction, track } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  INTERIOR_SCOPE_LABELS,
  INTERIOR_SLUGS,
  NAME_MAX,
  NOTES_MAX,
  QUOTE_BUDGETS,
  QUOTE_POSSESSION_STATUSES,
  QUOTE_PROPERTY_TYPES,
  QUOTE_TIMELINES,
  normalizeIndianMobile,
  toPhoneDigits,
  validateName,
  validateNotes,
  validatePhone,
  type InteriorSlug,
} from "@/lib/booking-validation";

interface InteriorQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Interior services ticked when the form opens (e.g. the page's own service). */
  preselectedScope?: InteriorSlug[];
  /** Lead source label sent with the request. */
  source?: string;
}

type Field = "name" | "phone" | "area" | "propertyType" | "scope" | "possession" | "timeline" | "message";
type Errors = Partial<Record<Field, string>>;

const OTHER_AREA = "Other";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const inputClass = (hasError: boolean) =>
  `w-full px-3.5 py-2.5 rounded-xl border ${
    hasError ? "border-red-400" : "border-[#EFE8DD]"
  } text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63] transition-all`;

const pillClass =
  "inline-flex items-center px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-semibold cursor-pointer transition-all border-[#EFE8DD] bg-white text-[#5A5046] hover:bg-[#F9F6F0] peer-checked:bg-[#F9F6F0] peer-checked:border-[#C59B63] peer-checked:text-[#1F1B18] peer-checked:ring-1 peer-checked:ring-[#C59B63] peer-focus-visible:ring-2 peer-focus-visible:ring-[#C59B63]";

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1 text-[11px] font-semibold text-red-600">
      {text}
    </p>
  );
}

/** Single-choice pill group built on native radio inputs (keyboard + screen-reader friendly). */
function PillRadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  required,
}: {
  name: string;
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  const errId = `iq-${name}-error`;
  return (
    <fieldset aria-describedby={error ? errId : undefined}>
      <legend className="block text-xs font-bold text-[#1F1B18] mb-1.5">
        {legend} {required && <span className="text-red-500" aria-hidden="true">*</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <label key={opt} className="relative">
            <input
              type="radio"
              name={`iq-${name}`}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="peer sr-only"
            />
            <span className={pillClass}>{opt}</span>
          </label>
        ))}
      </div>
      <ErrorText id={errId} text={error} />
    </fieldset>
  );
}

/** WhatsApp message with whatever the customer has filled in so far. */
function buildWhatsappText(v: {
  name: string;
  phone: string;
  area: string;
  propertyType: string;
  scope: InteriorSlug[];
  possession: string;
  timeline: string;
  budget: string;
  message: string;
}) {
  const lines = [
    "Hello, I'd like a free quote for interior / wooden work in Hyderabad.",
    v.name.trim() && `Name: ${v.name.trim()}`,
    v.phone && `Phone: +91 ${v.phone}`,
    v.area && `Area: ${v.area}`,
    v.propertyType && `Property: ${v.propertyType}`,
    v.scope.length > 0 && `Work needed: ${v.scope.map((s) => INTERIOR_SCOPE_LABELS[s]).join(", ")}`,
    v.possession && `Possession: ${v.possession}`,
    v.timeline && `Timeline: ${v.timeline}`,
    v.budget && `My approximate budget: ${v.budget}`,
    v.message.trim() && `Details: ${v.message.trim()}`,
    "Please share a free site visit slot.",
  ];
  return lines.filter(Boolean).join("\n");
}

export const InteriorQuoteModal: React.FC<InteriorQuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedScope = [],
  source = "Interior Quote Form",
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [areaChoice, setAreaChoice] = useState("");
  const [otherArea, setOtherArea] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [scope, setScope] = useState<InteriorSlug[]>(() => preselectedScope.filter((s) => INTERIOR_SLUGS.includes(s)));
  const [possession, setPossession] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — must stay empty

  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const submittingRef = useRef(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLSelectElement>(null);
  const otherAreaRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);

  const areaNames = useMemo(() => [...HYDERABAD_AREAS.map((a) => a.name)].sort((a, b) => a.localeCompare(b)), []);
  const area = areaChoice === OTHER_AREA ? otherArea.trim() : areaChoice;

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsappText({ name, phone, area, propertyType, scope, possession, timeline, budget, message })
  )}`;

  // Track open (external system only)
  useEffect(() => {
    if (!isOpen) return;
    trackUserAction({ eventType: "MODAL_OPEN", buttonLabel: `Interior Quote Modal (${source})` });
  }, [isOpen, source]);

  // Focus into the dialog on open, back to the opener on close
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    return () => {
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen]);

  // Escape closes; lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleScope = (slug: InteriorSlug) =>
    setScope((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const next: Errors = {};
    const nameErr = validateName(name);
    if (nameErr) next.name = nameErr;
    const phoneErr = validatePhone(phone);
    if (phoneErr) next.phone = phoneErr;
    if (area.length < 2) next.area = areaChoice === OTHER_AREA ? "Please type your area or locality." : "Please choose your area.";
    if (!propertyType) next.propertyType = "Please choose a property type.";
    if (scope.length === 0) next.scope = "Please tick at least one type of work.";
    if (!possession) next.possession = "Please choose the possession status.";
    if (!timeline) next.timeline = "Please choose when you want to start.";
    const msgErr = validateNotes(message);
    if (msgErr) next.message = msgErr;

    setErrors(next);
    setSubmitError("");
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();
    if (next.area) return (areaChoice === OTHER_AREA ? otherAreaRef : areaRef).current?.focus();
    if (next.propertyType || next.scope || next.possession || next.timeline) {
      const first = dialogRef.current?.querySelector<HTMLElement>("fieldset[aria-describedby] input");
      return first?.focus();
    }
    if (next.message) return messageRef.current?.focus();

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadType: "interior-quote",
          name: name.trim(),
          phone: normalizeIndianMobile(phone),
          area,
          propertyType,
          scope,
          possession,
          timeline,
          ...(budget ? { budget } : {}),
          message,
          company,
          source,
          pageUrl: window.location.href,
          pagePath: window.location.pathname,
          referrer: document.referrer,
          device: window.innerWidth < 768 ? "Mobile" : "Desktop",
        }),
      });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "We couldn't send your request online. Please send it on WhatsApp or call us.");
        return;
      }
      track("interior_quote_submit");
      setIsSubmitted(true);
      formTopRef.current?.scrollIntoView({ block: "start" });
    } catch {
      setSubmitError("Network error — please send your request on WhatsApp or call us directly.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  // Keep Tab / Shift+Tab inside the dialog
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null || el.classList.contains("sr-only")
    );
    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === dialogRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const whatsappButton = (label: string) => (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackUserAction({ eventType: "WHATSAPP_CLICK", buttonLabel: `Interior Quote WhatsApp (${source})` })}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-all shadow-xs"
    >
      <WhatsAppIcon className="w-4 h-4 text-white" />
      <span>{label}</span>
    </a>
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-5 bg-[#1F1B18]/75 backdrop-blur-xs transition-opacity duration-200 starting:opacity-0"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="interior-quote-title"
        aria-describedby="interior-quote-desc"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#EFE8DD] relative overflow-hidden max-h-[92vh] flex flex-col outline-hidden"
      >
        {/* Header */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[#EFE8DD] flex items-start justify-between gap-4 bg-[#FCFBF8] shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9F6F0] text-[#C59B63] text-xs font-bold mb-2 border border-[#EFE8DD]">
              <Hammer className="w-3.5 h-3.5" />
              <span>Interiors &amp; Wooden Work</span>
            </div>
            <h2 id="interior-quote-title" className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">
              Get a Free Quote
            </h2>
            <p id="interior-quote-desc" className="text-xs text-[#5A5046] mt-0.5">
              Free site visit &amp; measurement • Itemised quote • No obligation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#8A7D71] hover:text-[#1F1B18] hover:bg-white transition-all cursor-pointer shrink-0 border border-[#EFE8DD] shadow-2xs"
            aria-label="Close quote form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-5 text-xs">
          <div ref={formTopRef} />
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot — hidden from people, bots fill it */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="iq-company">Company</label>
                <input
                  id="iq-company"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="iq-name" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                    Your name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="iq-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={NAME_MAX}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "iq-name-error" : undefined}
                    placeholder="e.g. Priya Reddy"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass(!!errors.name)}
                  />
                  <ErrorText id="iq-name-error" text={errors.name} />
                </div>
                <div>
                  <label htmlFor="iq-phone" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                    Mobile number <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-[#8A7D71]" aria-hidden="true">
                      +91
                    </span>
                    <input
                      ref={phoneRef}
                      id="iq-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? "iq-phone-error" : undefined}
                      placeholder="91008 24567"
                      value={phone}
                      onChange={(e) => setPhone(toPhoneDigits(e.target.value))}
                      className={`${inputClass(!!errors.phone)} pl-12 font-semibold`}
                    />
                  </div>
                  <ErrorText id="iq-phone-error" text={errors.phone} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="iq-area" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                    Area / locality <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={areaRef}
                    id="iq-area"
                    name="area"
                    required
                    aria-invalid={errors.area && areaChoice !== OTHER_AREA ? true : undefined}
                    aria-describedby={errors.area ? "iq-area-error" : undefined}
                    value={areaChoice}
                    onChange={(e) => setAreaChoice(e.target.value)}
                    className={`${inputClass(!!errors.area && areaChoice !== OTHER_AREA)} cursor-pointer`}
                  >
                    <option value="">Choose your area</option>
                    {areaNames.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                    <option value={OTHER_AREA}>Other (type below)</option>
                  </select>
                  {areaChoice === OTHER_AREA && (
                    <>
                      <label htmlFor="iq-area-other" className="sr-only">
                        Your area or locality
                      </label>
                      <input
                        ref={otherAreaRef}
                        id="iq-area-other"
                        type="text"
                        maxLength={100}
                        autoComplete="address-level2"
                        placeholder="Type your area, e.g. Kollur"
                        aria-invalid={errors.area ? true : undefined}
                        aria-describedby={errors.area ? "iq-area-error" : undefined}
                        value={otherArea}
                        onChange={(e) => setOtherArea(e.target.value)}
                        className={`${inputClass(!!errors.area)} mt-2`}
                      />
                    </>
                  )}
                  <ErrorText id="iq-area-error" text={errors.area} />
                </div>
                <div className="sm:pt-0.5">
                  <PillRadioGroup
                    name="propertyType"
                    legend="Property type"
                    required
                    options={QUOTE_PROPERTY_TYPES}
                    value={propertyType}
                    onChange={setPropertyType}
                    error={errors.propertyType}
                  />
                </div>
              </div>

              {/* Scope */}
              <fieldset aria-describedby={errors.scope ? "iq-scope-error" : undefined}>
                <legend className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                  What do you need? <span className="text-red-500" aria-hidden="true">*</span>{" "}
                  <span className="font-normal text-[#8A7D71]">(tick all that apply)</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INTERIOR_SLUGS.map((slug) => (
                    <label key={slug} className="relative">
                      <input
                        type="checkbox"
                        name="iq-scope"
                        value={slug}
                        checked={scope.includes(slug)}
                        onChange={() => toggleScope(slug)}
                        className="peer sr-only"
                      />
                      <span className={pillClass}>{INTERIOR_SCOPE_LABELS[slug]}</span>
                    </label>
                  ))}
                </div>
                <ErrorText id="iq-scope-error" text={errors.scope} />
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <PillRadioGroup
                  name="possession"
                  legend="Possession status"
                  required
                  options={QUOTE_POSSESSION_STATUSES}
                  value={possession}
                  onChange={setPossession}
                  error={errors.possession}
                />
                <PillRadioGroup
                  name="timeline"
                  legend="When do you want to start?"
                  required
                  options={QUOTE_TIMELINES}
                  value={timeline}
                  onChange={setTimeline}
                  error={errors.timeline}
                />
              </div>

              <PillRadioGroup
                name="budget"
                legend="Your approximate budget (optional)"
                options={QUOTE_BUDGETS}
                value={budget}
                onChange={setBudget}
              />

              <div>
                <label htmlFor="iq-message" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                  Anything else? <span className="font-normal text-[#8A7D71]">(optional)</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="iq-message"
                  name="message"
                  rows={2}
                  maxLength={NOTES_MAX}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "iq-message-error" : undefined}
                  placeholder="e.g. Society name, possession date, or a reference photo you'll share on WhatsApp"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass(!!errors.message)}
                />
                <ErrorText id="iq-message-error" text={errors.message} />
              </div>

              {submitError && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[11px] font-semibold text-red-700 space-y-2">
                  <p>{submitError}</p>
                  {whatsappButton("Send on WhatsApp instead")}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="flex-1 py-3.5 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                >
                  <span>{isSubmitting ? "Sending…" : "Get Free Quote"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                {whatsappButton("Get quote on WhatsApp")}
              </div>
              <p className="text-[10.5px] text-[#8A7D71] text-center">
                We call back within working hours ({siteConfig.workingHours}) to fix a free site visit.
              </p>
            </form>
          ) : (
            <div role="status" className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#07794C] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#1F1B18]">Quote request received</h3>
              <p className="text-xs text-[#5A5046] max-w-sm mx-auto leading-relaxed">
                Thank you, {name.trim().split(" ")[0]}. We&apos;ll call you on +91 {phone} to fix a free site visit in{" "}
                <span className="font-bold text-[#1F1B18]">{area}</span>. Want a faster reply or to share photos and floor plans?
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                {whatsappButton("Send details on WhatsApp")}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 rounded-full bg-[#1F1B18] text-white text-xs font-bold hover:bg-[#3A332C] transition-all cursor-pointer shadow-sm"
                >
                  Close
                </button>
              </div>
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[#8A7D71]">
                <ClipboardList className="w-3.5 h-3.5 text-[#C59B63]" /> You&apos;ll get an itemised quote after the site visit.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
