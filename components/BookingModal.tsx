"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { sortByPriority } from "@/data/priorityAreas";
import { CARPENTER_SERVICES_MASTER, getAllSkus, ServiceSku } from "@/data/servicesMaster";
import { trackUserAction, track } from "@/lib/analytics";
import { selectedOptionsTotal, summarizeSelectedOptions, type SelectedOption, estimatedJobTotal, visitFeeFor, visitFeeLine, VISIT_FEE, VISIT_FEE_WAIVER_MIN } from "@/lib/booking-options";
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
  X, 
  Clock, 
  ShieldCheck, 
  CheckCircle2,
  Hammer,
  MapPin,
  Wrench,
  Tag,
  ArrowUpRight,
  ChevronDown,
  Search,
  Check,
  Zap,
  Calendar,
  Trash2,
  ListChecks
} from "lucide-react";

const AREAS_BY_PRIORITY = sortByPriority(HYDERABAD_AREAS);

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedArea?: string;
  preselectedService?: string;
  preselectedSubService?: string;
  preselectedPrice?: string;
  /** SKU id chosen on a card / View-details sheet (used when preselectedSubService is empty). */
  preselectedSkuId?: string;
  /** Options picked in the SKU's View-details sheet; shown as "Selected services" and sent with the lead. */
  preselectedOptions?: SelectedOption[];
}

const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type FieldErrors = { name?: string; phone?: string; notes?: string; customDate?: string };

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Today's date in the visitor's local timezone as YYYY-MM-DD (for the date picker min). */
function todayLocalIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Resolves the preselected props into form values (pure — no state access). */
function resolvePreselection(
  preselectedArea: string,
  preselectedService: string,
  preselectedSubService: string,
  preselectedPrice: string
): { area?: string; service?: string; subService?: string; price?: string } {
  const out: { area?: string; service?: string; subService?: string; price?: string } = {};
  if (preselectedArea) out.area = preselectedArea;

  let resolvedCategory = preselectedService;
  if (preselectedService) {
    const cat = CARPENTER_SERVICES_MASTER.find(
      (c) =>
        c.shortTitle.toLowerCase() === preselectedService.toLowerCase() ||
        c.slug.toLowerCase() === preselectedService.toLowerCase() ||
        c.title.toLowerCase() === preselectedService.toLowerCase()
    );
    if (cat) resolvedCategory = cat.shortTitle;
    out.service = resolvedCategory;
  }

  if (preselectedSubService) {
    const skuObj = getAllSkus().find(
      (s) =>
        s.name.toLowerCase() === preselectedSubService.toLowerCase() ||
        s.id.toLowerCase() === preselectedSubService.toLowerCase()
    );
    if (skuObj) {
      out.subService = skuObj.name;
      out.price = preselectedPrice || skuObj.price;
      if (!resolvedCategory) out.service = skuObj.categoryTitle;
    } else {
      out.subService = preselectedSubService;
      if (preselectedPrice) out.price = preselectedPrice;
    }
  } else if (resolvedCategory) {
    // If only category was provided, select starting repair SKU
    const cat = CARPENTER_SERVICES_MASTER.find(
      (c) => c.shortTitle.toLowerCase() === resolvedCategory.toLowerCase()
    );
    if (cat && cat.skus.length > 0) {
      const defaultSku = cat.skus.find((s) => s.numericPrice <= 200) || cat.skus[0];
      out.subService = defaultSku.name;
      out.price = defaultSku.price;
    }
  } else if (preselectedPrice) {
    out.price = preselectedPrice;
  }
  return out;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedArea = "",
  preselectedService = "",
  preselectedSubService = "",
  preselectedPrice = "",
  preselectedSkuId = "",
  preselectedOptions
}) => {
  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(preselectedArea);
  const [service, setService] = useState(preselectedService);
  const [subService, setSubService] = useState(preselectedSubService);
  const [price, setPrice] = useState(preselectedPrice);
  const [notes, setNotes] = useState("");
  const [company, setCompany] = useState(""); // honeypot — must stay empty
  const [options, setOptions] = useState<SelectedOption[]>([]);
  
  // Date & Time states
  const [visitDate, setVisitDate] = useState("Today");
  const [customDate, setCustomDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("Immediate (Within 30-45 Mins)");
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const submittingRef = useRef(false);

  // Active custom dropdown controller ("area" | "service" | "subService" | null)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Search filters
  const [areaSearch, setAreaSearch] = useState("");
  const [skuSearch, setSkuSearch] = useState("");

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);
  const customDateInputRef = useRef<HTMLInputElement>(null);

  // Apply preselected values whenever the modal opens or its preselection changes.
  // Adjusting state during render (instead of in an effect) avoids a cascading re-render.
  const openKey = isOpen
    ? [
        preselectedArea,
        preselectedService,
        preselectedSubService,
        preselectedPrice,
        preselectedSkuId,
        JSON.stringify(preselectedOptions ?? []),
      ].join("\u0001")
    : null;
  const [appliedKey, setAppliedKey] = useState<string | null>(null);
  if (openKey !== appliedKey) {
    const justOpened = appliedKey === null;
    setAppliedKey(openKey);
    if (openKey !== null) {
      const pre = resolvePreselection(
        preselectedArea,
        preselectedService,
        preselectedSubService || preselectedSkuId,
        preselectedPrice
      );
      setOptions((preselectedOptions ?? []).slice(0, 20));
      if (pre.area !== undefined) setArea(pre.area);
      if (pre.service !== undefined) setService(pre.service);
      if (pre.subService !== undefined) setSubService(pre.subService);
      if (pre.price !== undefined) setPrice(pre.price);
      if (justOpened) {
        setIsSubmitted(false);
        setSubmitError("");
        setFieldErrors({});
        setOpenDropdown(null);
      }
    }
  }

  // Track modal open event (external system only — no state updates here)
  useEffect(() => {
    if (!isOpen) return;
    trackUserAction({
      eventType: "MODAL_OPEN",
      buttonLabel: preselectedSubService ? `Modal Opened for ${preselectedSubService}` : "Booking Modal Triggered",
      service: preselectedService,
      subService: preselectedSubService,
      price: preselectedPrice,
      area: preselectedArea,
    });
  }, [isOpen, preselectedArea, preselectedService, preselectedSubService, preselectedPrice]);

  // Move focus into the dialog on open and return it to the opener on close
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    return () => {
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen]);

  // Outside click handler to close open custom dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    if (openDropdown) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [openDropdown]);

  // Escape key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) {
          setOpenDropdown(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, openDropdown, onClose]);

  // All SKUs for global search
  const allMasterSkus = useMemo(() => getAllSkus(), []);

  // Filtered areas for search
  const filteredAreas = useMemo(() => {
    if (!areaSearch.trim()) return AREAS_BY_PRIORITY;
    const q = areaSearch.toLowerCase();
    return AREAS_BY_PRIORITY.filter(
      (a) => a.name.toLowerCase().includes(q) || a.zone.toLowerCase().includes(q) || a.pincode.includes(q)
    );
  }, [areaSearch]);

  // Filtered SKUs for search: Search across ALL services or display current category first
  const filteredSkus = useMemo(() => {
    if (skuSearch.trim()) {
      const q = skuSearch.toLowerCase();
      return allMasterSkus.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.categoryTitle.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      );
    }
    return allMasterSkus;
  }, [allMasterSkus, skuSearch]);

  // Grouped SKUs for dropdown: Current category first, then other categories
  const groupedSkus = useMemo(() => {
    if (skuSearch.trim()) {
      return [{ category: "Matching Services", skus: filteredSkus }];
    }
    
    // Put current category at the top if selected
    const groups: { category: string; skus: ServiceSku[] }[] = [];
    if (service) {
      const currentCatObj = CARPENTER_SERVICES_MASTER.find(
        (c) => c.shortTitle.toLowerCase() === service.toLowerCase()
      );
      if (currentCatObj) {
        groups.push({
          category: `${currentCatObj.shortTitle} (Selected Category)`,
          skus: currentCatObj.skus,
        });
      }
    }

    // Add remaining categories
    CARPENTER_SERVICES_MASTER.forEach((cat) => {
      if (!service || cat.shortTitle.toLowerCase() !== service.toLowerCase()) {
        groups.push({
          category: cat.shortTitle,
          skus: cat.skus,
        });
      }
    });

    return groups;
  }, [filteredSkus, service, skuSearch]);

  // Quick Date Options
  const DATE_OPTIONS = [
    { id: "Today", label: "Today", isRapid: true, badge: "⚡ 30-Min Rapid" },
    { id: "Tomorrow", label: "Tomorrow", isRapid: false },
    { id: "Day After Tomorrow", label: "Day After", isRapid: false },
    { id: "Custom Date", label: "Pick Date", isRapid: false },
  ];

  // Time Slot Options
  const TIME_SLOT_OPTIONS = [
    { label: "Immediate (Within 30-45 Mins)", badge: "Fastest", isImmediate: true },
    { label: "09:00 AM - 12:00 PM", badge: "Morning", isImmediate: false },
    { label: "12:00 PM - 03:00 PM", badge: "Afternoon", isImmediate: false },
    { label: "03:00 PM - 06:00 PM", badge: "Late Noon", isImmediate: false },
    { label: "06:00 PM - 09:00 PM", badge: "Evening", isImmediate: false },
  ];

  // Handle service category change
  const handleServiceChange = (newService: string) => {
    const cat = CARPENTER_SERVICES_MASTER.find(
      (c) =>
        c.shortTitle.toLowerCase() === newService.toLowerCase() ||
        c.slug.toLowerCase() === newService.toLowerCase() ||
        c.title.toLowerCase() === newService.toLowerCase()
    );
    const canonical = cat ? cat.shortTitle : newService;
    setService(canonical);
    setOptions([]);

    // Auto-select starting repair SKU for this category
    if (cat && cat.skus.length > 0) {
      const defaultSku = cat.skus[0];
      setSubService(defaultSku.name);
      setPrice(defaultSku.price);
    } else {
      setSubService("");
      setPrice("");
    }
    setOpenDropdown(null);
  };

  // Handle subService change
  const handleSubServiceChange = (sku: ServiceSku) => {
    // Options belong to one SKU; drop them if the customer switches to another SKU.
    setOptions((prev) => prev.filter((o) => o.skuId === sku.id));
    setSubService(sku.name);
    setPrice(sku.price);
    setService(sku.categoryTitle);
    setOpenDropdown(null);
  };

  // Safe early return strictly AFTER all hooks
  if (!isOpen) return null;

  const optionsTotal = selectedOptionsTotal(options);
  // ₹149 visiting charge: charged when the estimate is under ₹500, adjusted at ₹500+, unknown without a price.
  const jobTotal = estimatedJobTotal(options, price);
  const visitFee = visitFeeFor(jobTotal);
  // With options picked, the lead carries the estimated total instead of the SKU's "Starts at" label.
  const effectivePrice = options.length > 0 ? `Est. ${formatInr(optionsTotal)}` : price;

  const removeOption = (o: SelectedOption) =>
    setOptions((prev) => prev.filter((x) => !(x.skuId === o.skuId && x.optionId === o.optionId)));

  // Optional quick option picker for the selected SKU (customers can also just book the visit).
  const currentSku = allMasterSkus.find((s) => s.name === subService) ?? null;
  const allQuickOptions = currentSku?.optionGroups?.flatMap((g) => g.options) ?? [];
  const quickOptions = allQuickOptions.length > 1 ? allQuickOptions : [];
  const toggleQuickOption = (opt: { id: string; name: string; price: number }) => {
    if (!currentSku) return;
    setOptions((prev) => {
      const exists = prev.some((x) => x.skuId === currentSku.id && x.optionId === opt.id);
      if (exists) return prev.filter((x) => !(x.skuId === currentSku.id && x.optionId === opt.id));
      if (prev.length >= 20) return prev;
      return [...prev, { skuId: currentSku.id, optionId: opt.id, name: opt.name, price: opt.price, qty: 1 }];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const finalDate = visitDate === "Custom Date" ? customDate : visitDate;

    // Inline validation (the server re-validates everything)
    const errors: FieldErrors = {};
    const nameErr = validateName(name);
    if (nameErr) errors.name = nameErr;
    const phoneErr = validatePhone(phone);
    if (phoneErr) errors.phone = phoneErr;
    const notesErr = validateNotes(notes);
    if (notesErr) errors.notes = notesErr;
    if (visitDate === "Custom Date" && !/^\d{4}-\d{2}-\d{2}$/.test(customDate)) {
      errors.customDate = "Please pick a visit date.";
    }
    setFieldErrors(errors);
    setSubmitError("");
    if (errors.name) return nameInputRef.current?.focus();
    if (errors.phone) return phoneInputRef.current?.focus();
    if (errors.customDate) return customDateInputRef.current?.focus();
    if (errors.notes) return notesInputRef.current?.focus();

    const cleanPhone = normalizeIndianMobile(phone) as string;
    const trimmedName = name.trim();
    const finalArea = area || "Hyderabad Central Hub";
    const finalService = service || "General Carpentry";
    const finalSubService = subService || "Doorstep Inspection & Diagnosis";

    // Open WhatsApp synchronously inside the user gesture so popup blockers allow it.
    const message = [
      "*NEW VERIFIED CARPENTER BOOKING (HYDERABAD)*",
      `• *Customer Name:* ${trimmedName}`,
      `• *Mobile Number:* +91 ${cleanPhone}`,
      `• *Locality / Area:* ${finalArea}`,
      `• *Category:* ${finalService}`,
      `• *Selected Repair / Product:* ${finalSubService}`,
      ...(options.length > 0
        ? [
            `• *Selected Options:* ${summarizeSelectedOptions(options)}`,
            `• *Estimated Total:* ${formatInr(optionsTotal)} (final bill after inspection; hardware extra)`,
          ]
        : price
          ? [`• *Estimated Labor Rate:* ${price}`]
          : []),
      `• *Preferred Visit Date:* ${finalDate}`,
      `• *Arrival Time Slot:* ${preferredSlot}`,
      `• *Society / Landmark / Notes:* ${notes.trim() || "Doorstep visit requested"}`,
      `• *Visiting Charge:* ${visitFeeLine(jobTotal)}`,
      "",
      "_Please confirm carpenter dispatch & arrival time._",
    ].join("\n");
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`,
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
          area: finalArea,
          service: finalService,
          subService: finalSubService,
          price: effectivePrice || "",
          ...(options.length > 0 ? { options } : {}),
          preferredDate: finalDate,
          preferredSlot,
          notes,
          company,
          source: "Booking Modal (Global CTA / Rate Card)",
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
      track("booking_submit");
      setIsSubmitted(true);
    } catch {
      setSubmitError("Network error — please send the WhatsApp message or call us directly.");
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  // Basic focus trap: keep Tab / Shift+Tab inside the dialog
  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((el) => el.offsetParent !== null);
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

  const inputErrorClass = (hasError: boolean) => (hasError ? "border-red-400" : "border-[#EFE8DD]");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1F1B18]/75 backdrop-blur-xs transition-opacity duration-200 starting:opacity-0">
      {/* Modal Container */}
      <div 
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        tabIndex={-1}
        onKeyDown={handleDialogKeyDown}
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-[#EFE8DD] relative overflow-hidden max-h-[92vh] flex flex-col outline-hidden"
      >
        
        {/* ================= FIXED MODAL HEADER ================= */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[#EFE8DD] flex items-start justify-between gap-4 bg-[#FCFBF8] shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9F6F0] text-[#C59B63] text-xs font-bold mb-2 border border-[#EFE8DD]">
              <Hammer className="w-3.5 h-3.5" />
              <span>30-Minute Doorstep Visit Across Hyderabad</span>
            </div>
            <h2 id="booking-modal-title" className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">
              Book a Verified Master Carpenter
            </h2>
            <p className="text-xs text-[#5A5046] mt-0.5">
              Transparent upfront rates • Genuine hardware • 30-Day service warranty
            </p>
          </div>

          {/* Clean Close Button outside scroll container */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#8A7D71] hover:text-[#1F1B18] hover:bg-white transition-all cursor-pointer shrink-0 border border-[#EFE8DD] shadow-2xs hover:scale-105 active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ================= SCROLLABLE BODY ================= */}
        <div className="overflow-y-auto px-5 sm:px-7 py-5 space-y-4 text-xs">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot — hidden from people, bots fill it */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="booking-modal-company">Company</label>
                <input
                  id="booking-modal-company"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              
              {/* Selected options from the View-details sheet */}
              {options.length > 0 && quickOptions.length === 0 && (
                <section aria-labelledby="booking-modal-selected-title" className="rounded-2xl border border-[#EFE8DD] bg-white overflow-hidden shadow-2xs">
                  <div className="px-3.5 py-2.5 bg-[#F9F6F0] border-b border-[#EFE8DD] flex items-center justify-between gap-2">
                    <h3 id="booking-modal-selected-title" className="flex items-center gap-1.5 text-xs font-black text-[#1F1B18]">
                      <ListChecks className="w-3.5 h-3.5 text-[#C59B63]" />
                      <span>Selected services</span>
                    </h3>
                    <span className="text-[10.5px] text-[#8A7D71] truncate">{subService}</span>
                  </div>
                  <ul className="divide-y divide-[#F4EFE6]">
                    {options.map((o) => (
                      <li key={`${o.skuId}:${o.optionId}`} className="px-3.5 py-2 flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-[#1F1B18] truncate">{o.name}</div>
                          <div className="text-[10.5px] text-[#8A7D71]">
                            {formatInr(o.price)} × {o.qty}
                          </div>
                        </div>
                        <span className="text-xs font-black text-[#1F1B18] shrink-0">{formatInr(o.price * o.qty)}</span>
                        <button
                          type="button"
                          onClick={() => removeOption(o)}
                          className="p-1.5 rounded-lg text-[#8A7D71] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                          aria-label={`Remove ${o.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="px-3.5 py-2.5 border-t border-[#EFE8DD] bg-[#FCFBF8]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5A5046]">Estimated total</span>
                      <span className="text-sm font-black text-[#07794C]">{formatInr(optionsTotal)}</span>
                    </div>
                    {visitFee !== null && visitFee > 0 ? (
                      <>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#9A5B13]">+ Visiting charge (job under ₹{VISIT_FEE_WAIVER_MIN})</span>
                          <span className="text-xs font-black text-[#9A5B13]">{formatInr(VISIT_FEE)}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between border-t border-[#EFE8DD] pt-1">
                          <span className="text-xs font-bold text-[#1F1B18]">Estimate with visit</span>
                          <span className="text-sm font-black text-[#1F1B18]">{formatInr(optionsTotal + VISIT_FEE)}</span>
                        </div>
                      </>
                    ) : (
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#07794C]">Visiting charge ₹{VISIT_FEE}</span>
                        <span className="text-xs font-bold text-[#07794C]">Adjusted in bill</span>
                      </div>
                    )}
                    <p className="mt-0.5 text-[10.5px] text-[#8A7D71]">Final bill after inspection; hardware extra.</p>
                  </div>
                </section>
              )}

              {/* Selected Product / Service Auto-Selected Banner */}
              {(subService || service) && (
                <div className="p-3.5 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] flex items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#EFE8DD] flex items-center justify-center text-[#C59B63] shrink-0 shadow-2xs">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-[#1F1B18] text-xs sm:text-sm truncate">
                        <span>{subService || service}</span>
                        {effectivePrice && <span className="text-[#07794C] ml-2 font-black">({effectivePrice})</span>}
                      </div>
                      <div className="text-[11px] text-[#8A7D71] flex items-center gap-1.5 mt-0.5 truncate">
                        {service && subService && subService !== service && (
                          <span className="font-semibold text-[#5A5046]">{service} •</span>
                        )}
                        <span>{area ? `Assigned local dispatch for ${area}` : "Doorstep dispatch across Hyderabad"}</span>
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#EFE8DD] text-[10px] font-black text-[#07794C] shrink-0 uppercase tracking-wider">
                    Auto-Selected
                  </span>
                </div>
              )}

              {quickOptions.length > 0 && currentSku && (
                <fieldset className="rounded-2xl border border-[#EFE8DD] bg-white p-3.5 shadow-2xs">
                  <legend className="px-1 text-xs font-black text-[#1F1B18]">
                    What needs to be done? <span className="font-medium text-[#8A7D71]">(optional)</span>
                  </legend>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {quickOptions.map((opt) => {
                      const on = options.some((x) => x.skuId === currentSku.id && x.optionId === opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleQuickOption(opt)}
                          className={`px-2.5 py-1.5 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${
                            on
                              ? "bg-[#1F1B18] border-[#1F1B18] text-white"
                              : "bg-[#F9F6F0] border-[#EFE8DD] text-[#5A5046] hover:border-[#C59B63]"
                          }`}
                        >
                          {opt.name} · {formatInr(opt.price)}
                        </button>
                      );
                    })}
                  </div>
                  {options.length > 0 ? (
                    <p className="mt-2 text-xs font-bold text-[#1F1B18]">
                      Estimated: <span className="text-[#07794C]">{formatInr(optionsTotal)}</span>
                      <span className="ml-1 font-normal text-[10.5px] text-[#8A7D71]">· final bill after inspection, hardware extra</span>
                      {visitFee !== null && visitFee > 0 ? (
                        <span className="mt-1 block text-[11px] font-bold text-[#9A5B13]">
                          + Visiting charge {formatInr(VISIT_FEE)} (job under ₹{VISIT_FEE_WAIVER_MIN}) · Estimate with visit {formatInr(optionsTotal + VISIT_FEE)}
                        </span>
                      ) : (
                        <span className="mt-1 block text-[11px] font-bold text-[#07794C]">
                          Visiting charge {formatInr(VISIT_FEE)}: adjusted in bill
                        </span>
                      )}
                    </p>
                  ) : (
                    <p className="mt-2 text-[10.5px] text-[#8A7D71]">Not sure? Skip this — the carpenter will check and quote on visit.</p>
                  )}
                </fieldset>
              )}

              {/* Row 1: Name & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="booking-modal-name" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                    Your Name: <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="booking-modal-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={NAME_MAX}
                    aria-invalid={fieldErrors.name ? true : undefined}
                    aria-describedby={fieldErrors.name ? "booking-modal-name-error" : undefined}
                    placeholder="e.g. Suresh Varma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${inputErrorClass(!!fieldErrors.name)} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63] transition-all`}
                  />
                  {fieldErrors.name && (
                    <p id="booking-modal-name-error" className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="booking-modal-phone" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                    Mobile Number: <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-xs font-bold text-[#8A7D71]" aria-hidden="true">+91</span>
                    <input
                      ref={phoneInputRef}
                      id="booking-modal-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      aria-invalid={fieldErrors.phone ? true : undefined}
                      aria-describedby={fieldErrors.phone ? "booking-modal-phone-error" : undefined}
                      placeholder="91008 24567"
                      value={phone}
                      onChange={(e) => setPhone(toPhoneDigits(e.target.value))}
                      className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl border ${inputErrorClass(!!fieldErrors.phone)} text-xs font-semibold text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63] transition-all`}
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p id="booking-modal-phone-error" className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Custom Dropdowns (Locality & Service Category) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                
                {/* 1. CUSTOM LOCALITY DROPDOWN */}
                <div className="relative">
                  <label htmlFor="booking-modal-area" className="block text-xs font-bold text-[#1F1B18] mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C59B63]" />
                    <span>Locality in Hyderabad:</span>
                  </label>
                  
                  <button
                    id="booking-modal-area"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={openDropdown === "area"}
                    onClick={() => {
                      setOpenDropdown(openDropdown === "area" ? null : "area");
                      setAreaSearch("");
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-left bg-[#F9F6F0] hover:bg-white focus:bg-white transition-all flex items-center justify-between cursor-pointer ${
                      openDropdown === "area" ? "border-[#C59B63] ring-1 ring-[#C59B63] bg-white shadow-xs" : "border-[#EFE8DD]"
                    }`}
                  >
                    <span className={`truncate font-medium flex items-center gap-1.5 ${area ? "text-[#1F1B18] font-bold" : "text-[#8A7D71]"}`}>
                      {area ? (
                        <>
                          <MapPin className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                          <span>{area}</span>
                        </>
                      ) : (
                        "-- Choose Locality / Area --"
                      )}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#8A7D71] transition-transform duration-200 shrink-0 ${openDropdown === "area" ? "rotate-180" : ""}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {openDropdown === "area" && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#EFE8DD] shadow-xl z-50 overflow-hidden transition-opacity duration-150 starting:opacity-0">
                      <div className="p-2 border-b border-[#EFE8DD] bg-[#FCFBF8]">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-[#8A7D71] absolute left-2.5 top-2.5" />
                          <input
                            type="text"
                            placeholder="Search area (e.g. Miyapur, Tellapur, Narsingi)..."
                            aria-label="Search localities"
                            value={areaSearch}
                            onChange={(e) => setAreaSearch(e.target.value)}
                            className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#EFE8DD] text-xs bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]"
                            autoFocus
                          />
                        </div>
                      </div>
                      <div className="max-h-52 overflow-y-auto divide-y divide-[#F4EFE6]">
                        {filteredAreas.length > 0 ? (
                          filteredAreas.map((a) => (
                            <button
                              key={a.slug}
                              type="button"
                              onClick={() => {
                                setArea(a.name);
                                setOpenDropdown(null);
                              }}
                              className={`w-full pl-3.5 pr-2.5 py-2.5 text-left text-xs hover:bg-[#F9F6F0] transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                area === a.name ? "bg-[#F9F6F0] font-bold text-[#C59B63]" : "text-[#1F1B18]"
                              }`}
                            >
                              <div className="min-w-0 pr-1">
                                <span className="font-semibold block truncate">{a.name}</span>
                                <span className="text-[10.5px] text-[#8A7D71] block">{a.responseTime} response</span>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[10px] text-[#8A7D71] px-1.5 py-0.5 rounded-md bg-[#F4EFE6] border border-[#EFE8DD] whitespace-nowrap">
                                  {a.zone}
                                </span>
                                <span className="w-4 h-4 flex items-center justify-center shrink-0">
                                  {area === a.name && <Check className="w-4 h-4 text-[#C59B63] shrink-0" />}
                                </span>
                              </div>
                            </button>
                          ))
                        ) : (
                          <div className="p-4 text-center text-xs text-[#8A7D71]">
                            No areas matching &quot;{areaSearch}&quot;
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. CUSTOM SERVICE CATEGORY DROPDOWN */}
                <div className="relative">
                  <label htmlFor="booking-modal-service" className="block text-xs font-bold text-[#1F1B18] mb-1.5 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-[#C59B63]" />
                    <span>Service Category:</span>
                  </label>
                  
                  <button
                    id="booking-modal-service"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={openDropdown === "service"}
                    onClick={() => setOpenDropdown(openDropdown === "service" ? null : "service")}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-left bg-[#F9F6F0] hover:bg-white focus:bg-white transition-all flex items-center justify-between cursor-pointer ${
                      openDropdown === "service" ? "border-[#C59B63] ring-1 ring-[#C59B63] bg-white shadow-xs" : "border-[#EFE8DD]"
                    }`}
                  >
                    <span className={`truncate font-medium flex items-center gap-1.5 ${service ? "text-[#1F1B18] font-bold" : "text-[#8A7D71]"}`}>
                      {service ? (
                        <>
                          <Wrench className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                          <span>{service}</span>
                        </>
                      ) : (
                        "-- Choose Category --"
                      )}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-[#8A7D71] transition-transform duration-200 shrink-0 ${openDropdown === "service" ? "rotate-180" : ""}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {openDropdown === "service" && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#EFE8DD] shadow-xl z-50 overflow-hidden transition-opacity duration-150 starting:opacity-0">
                      <div className="max-h-56 overflow-y-auto divide-y divide-[#F4EFE6]">
                        {CARPENTER_SERVICES_MASTER.map((cat) => (
                          <button
                            key={cat.slug}
                            type="button"
                            onClick={() => handleServiceChange(cat.shortTitle)}
                            className={`w-full pl-3.5 pr-2.5 py-2.5 text-left text-xs hover:bg-[#F9F6F0] transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${
                              service === cat.shortTitle ? "bg-[#F9F6F0] font-bold text-[#C59B63]" : "text-[#1F1B18]"
                            }`}
                          >
                            <div className="min-w-0 pr-1">
                              <span className="font-semibold block truncate">{cat.shortTitle}</span>
                              <span className="text-[10.5px] text-[#8A7D71] block">{cat.skus.length} specialized repairs</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[11px] font-bold text-[#07794C] px-2 py-0.5 rounded-md bg-[#E8F5E9] border border-[#C8E6C9] whitespace-nowrap">
                                Starts at {cat.startingPrice.replace(/^Starts at\s*/i, "")}
                              </span>
                              <span className="w-4 h-4 flex items-center justify-center shrink-0">
                                {service === cat.shortTitle && <Check className="w-4 h-4 text-[#C59B63] shrink-0" />}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Row 3: CUSTOM SPECIFIC REPAIR / PRODUCT SKU DROPDOWN (searchable across every SKU in the catalog) */}
              <div className="relative">
                <label htmlFor="booking-modal-subservice" className="block text-xs font-bold text-[#1F1B18] mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-[#C59B63]" />
                    <span>Specific Repair / Product (Upfront Labor Rate):</span>
                  </span>
                  <span className="text-[11px] text-[#8A7D71]">
                    {allMasterSkus.length} total services available
                  </span>
                </label>

                <button
                  id="booking-modal-subservice"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={openDropdown === "subService"}
                  onClick={() => {
                    setOpenDropdown(openDropdown === "subService" ? null : "subService");
                    setSkuSearch("");
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-left bg-[#F9F6F0] hover:bg-white focus:bg-white transition-all flex items-center justify-between cursor-pointer ${
                    openDropdown === "subService" ? "border-[#C59B63] ring-1 ring-[#C59B63] bg-white shadow-xs" : "border-[#EFE8DD]"
                  }`}
                >
                  <span className={`truncate font-medium flex items-center gap-1.5 ${subService ? "text-[#1F1B18] font-bold" : "text-[#8A7D71]"}`}>
                    {subService ? (
                      <>
                        <Tag className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                        <span className="truncate">{subService}</span>
                        {effectivePrice && <span className="text-[#07794C] font-black shrink-0">({effectivePrice})</span>}
                      </>
                    ) : (
                      "-- Select Specific Repair or Package --"
                    )}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-[#8A7D71] transition-transform duration-200 shrink-0 ${openDropdown === "subService" ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                {openDropdown === "subService" && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl border border-[#EFE8DD] shadow-xl z-50 overflow-hidden transition-opacity duration-150 starting:opacity-0">
                    <div className="p-2 border-b border-[#EFE8DD] bg-[#FCFBF8]">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-[#8A7D71] absolute left-2.5 top-2.5" />
                        <input
                          type="text"
                          placeholder={`Search all ${allMasterSkus.length} services (e.g. combo, hinge, lock, curtain, bed, shelf)...`}
                          aria-label="Search repairs and services"
                          value={skuSearch}
                          onChange={(e) => setSkuSearch(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#EFE8DD] text-xs bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]"
                          autoFocus
                        />
                      </div>
                    </div>
                    
                    <div className="max-h-64 overflow-y-auto divide-y divide-[#F4EFE6]">
                      {groupedSkus.length > 0 ? (
                        groupedSkus.map((group, gIdx) => (
                          <div key={gIdx}>
                            <div className="px-3 py-1.5 bg-[#FAF7F2] text-[10px] font-black uppercase tracking-wider text-[#8A7D71] sticky top-0 border-b border-[#EFE8DD] flex items-center justify-between">
                              <span>{group.category}</span>
                              <span className="font-normal">{group.skus.length} services</span>
                            </div>
                            {group.skus.map((sku) => (
                              <button
                                key={sku.id}
                                type="button"
                                onClick={() => handleSubServiceChange(sku)}
                                className={`w-full pl-3.5 pr-2.5 py-2.5 text-left text-xs hover:bg-[#F9F6F0] transition-colors flex items-center justify-between gap-2.5 cursor-pointer ${
                                  subService === sku.name ? "bg-[#F9F6F0] font-bold text-[#C59B63]" : "text-[#1F1B18]"
                                }`}
                              >
                                <div className="min-w-0 pr-2">
                                  <div className="font-semibold block truncate">{sku.name}</div>
                                  <div className="text-[10.5px] text-[#8A7D71] block truncate">
                                    {sku.categoryTitle} • {sku.timeEstimate} • {sku.warranty}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="text-xs font-black text-[#07794C] px-2 py-0.5 rounded-md bg-[#E8F5E9] border border-[#C8E6C9] whitespace-nowrap">
                                    {sku.price}
                                  </span>
                                  <span className="w-4 h-4 flex items-center justify-center shrink-0">
                                    {subService === sku.name && <Check className="w-4 h-4 text-[#C59B63] shrink-0" />}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-xs text-[#8A7D71]">
                          No repairs matching &quot;{skuSearch}&quot;
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* ================= ROW 4: INTERACTIVE VISIT DATE SELECTION ================= */}
              <div role="group" aria-labelledby="booking-modal-date-label">
                <div id="booking-modal-date-label" className="block text-xs font-bold text-[#1F1B18] mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C59B63]" />
                  <span>Preferred Visit Date:</span>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {DATE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={visitDate === opt.id}
                      onClick={() => setVisitDate(opt.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                        visitDate === opt.id
                          ? "bg-[#F9F6F0] border-[#C59B63] text-[#7A4B1A] ring-1 ring-[#C59B63] shadow-xs"
                          : "bg-white border-[#EFE8DD] text-[#5A5046] hover:bg-[#F9F6F0]"
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        {opt.isRapid && <Zap className="w-3 h-3 text-[#C59B63]" />}
                        <span>{opt.label}</span>
                      </span>
                      {opt.badge && (
                        <span className="text-[9.5px] font-semibold text-[#07794C]">
                          30-Min Rapid
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Custom Date Input if Custom selected */}
                {visitDate === "Custom Date" && (
                  <div className="mt-2">
                    <input
                      ref={customDateInputRef}
                      type="date"
                      required
                      aria-label="Pick a visit date"
                      aria-invalid={fieldErrors.customDate ? true : undefined}
                      aria-describedby={fieldErrors.customDate ? "booking-modal-date-error" : undefined}
                      min={todayLocalIso()}
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                      className={`w-full px-3.5 py-2 rounded-xl border ${inputErrorClass(!!fieldErrors.customDate)} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63]`}
                    />
                    {fieldErrors.customDate && (
                      <p id="booking-modal-date-error" className="mt-1 text-[11px] font-semibold text-red-600">
                        {fieldErrors.customDate}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* ================= ROW 5: INTERACTIVE TIME SLOT SELECTION ================= */}
              <div role="group" aria-labelledby="booking-modal-slot-label">
                <div id="booking-modal-slot-label" className="block text-xs font-bold text-[#1F1B18] mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C59B63]" />
                  <span>Preferred Arrival Time Slot:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TIME_SLOT_OPTIONS.map((slot) => (
                    <button
                      key={slot.label}
                      type="button"
                      aria-pressed={preferredSlot === slot.label}
                      onClick={() => setPreferredSlot(slot.label)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                        preferredSlot === slot.label
                          ? "bg-[#F9F6F0] border-[#C59B63] text-[#1F1B18] font-bold ring-1 ring-[#C59B63] shadow-xs"
                          : "bg-white border-[#EFE8DD] text-[#5A5046] hover:bg-[#F9F6F0]"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        {slot.isImmediate ? (
                          <Zap className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[#8A7D71] shrink-0" />
                        )}
                        <span className="truncate">{slot.label}</span>
                      </span>
                      {preferredSlot === slot.label ? (
                        <Check className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                      ) : (
                        <span className="text-[10px] text-[#8A7D71] px-1.5 py-0.5 rounded-md bg-[#F4EFE6] shrink-0">
                          {slot.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 6: Notes & Society Landmark */}
              <div>
                <label htmlFor="booking-modal-notes" className="block text-xs font-bold text-[#1F1B18] mb-1.5">
                  Apartment / Society Name & Issue Details:
                </label>
                <textarea
                  ref={notesInputRef}
                  id="booking-modal-notes"
                  name="notes"
                  rows={2}
                  maxLength={NOTES_MAX}
                  aria-invalid={fieldErrors.notes ? true : undefined}
                  aria-describedby={fieldErrors.notes ? "booking-modal-notes-error" : undefined}
                  placeholder="e.g. Janapriya Nile Valley flat 402, 2 sliding wardrobe doors stuck"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={`w-full px-3.5 py-2 rounded-xl border ${inputErrorClass(!!fieldErrors.notes)} text-xs text-[#1F1B18] bg-[#F9F6F0] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C59B63] transition-all`}
                />
                {fieldErrors.notes && (
                  <p id="booking-modal-notes-error" className="mt-1 text-[11px] font-semibold text-red-600">
                    {fieldErrors.notes}
                  </p>
                )}
              </div>

              {/* ================= VISITING CHARGE POLICY CLARIFICATION ================= */}
              <div className="rounded-2xl bg-[#FFF9F0] border border-[#E8D7C3] p-3.5 flex items-start gap-3">
                <div className="p-1.5 rounded-lg bg-[#C59B63]/15 text-[#C59B63] shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#1F1B18] flex items-center gap-2 flex-wrap">
                    <span>Visiting charge: ₹{VISIT_FEE}</span>
                    {visitFee !== null && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          visitFee > 0 ? "bg-[#9A5B13]/15 text-[#9A5B13]" : "bg-[#07794C]/15 text-[#07794C]"
                        }`}
                      >
                        {visitFee > 0 ? `Applies to this job` : "Adjusted in bill"}
                      </span>
                    )}
                  </div>
                  <p className="text-[#5A5046] mt-1 leading-relaxed text-[11px] sm:text-[11.5px]">
                    Jobs under <span className="font-bold text-[#1F1B18]">₹{VISIT_FEE_WAIVER_MIN}</span>: <span className="font-bold text-[#9A5B13]">₹{VISIT_FEE} visiting charge</span> is added. Jobs of ₹{VISIT_FEE_WAIVER_MIN} or more: the ₹{VISIT_FEE} is <span className="font-bold text-[#07794C]">adjusted in your bill</span>. If no work is done after the inspection, the ₹{VISIT_FEE} is still payable.
                    </p>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-between py-1 text-[11px] text-[#8A7D71] border-t border-[#EFE8DD]">
                <span className="flex items-center gap-1.5 text-[#C59B63] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> 30-Day Work Warranty
                </span>
                <span className="flex items-center gap-1.5 text-[#1F1B18] font-bold">
                  <Clock className="w-3.5 h-3.5 text-[#C59B63]" /> 30-Min Rapid Arrival
                </span>
              </div>

              {submitError && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[11px] font-semibold text-red-700">
                  {submitError}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
              >
                <span>{isSubmitting ? "Sending Booking…" : "Confirm & Book Carpenter Visit"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

            </form>
          ) : (
            /* Submission Success State */
            <div role="status" className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#07794C] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#1F1B18]">
                Carpenter Visit Booked Successfully!
              </h3>
              <p className="text-xs text-[#5A5046] max-w-sm mx-auto leading-relaxed">
                We have assigned our lead technician for <span className="font-bold text-[#1F1B18]">{area || "your locality"}</span>. Details have been transferred to your WhatsApp dispatch thread.
              </p>
              
              <div className="p-3.5 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] text-xs text-[#1F1B18] inline-block font-semibold">
                Estimated Technician Arrival: <span className="text-[#C59B63] font-bold">25 - 35 Minutes</span>
              </div>
              
              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-8 py-2.5 rounded-full bg-[#1F1B18] text-white text-xs font-bold hover:bg-[#3A332C] transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
