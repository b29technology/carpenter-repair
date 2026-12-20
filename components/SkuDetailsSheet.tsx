"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceSku, SkuOption, SkuOptionGroup } from "@/data/catalogTypes";
import { selectedOptionsTotal, type SelectedOption } from "@/lib/booking-options";
import { optionImageSrc } from "@/data/optionImages";
import { X, Clock, ShieldCheck, Plus, Minus, ArrowUpRight, Check, Info } from "lucide-react";

export interface SkuDetailsSheetProps {
  /** SKU to show; null renders nothing. */
  sku: ServiceSku | null;
  isOpen: boolean;
  onClose: () => void;
  /** Called with the picked options ([] for SKUs without options). */
  onBook: (selected: SelectedOption[]) => void;
}

const MAX_QTY = 10;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Option groups that actually contain options (data may be partially filled). */
export function getSkuOptionGroups(sku: Pick<ServiceSku, "optionGroups">): SkuOptionGroup[] {
  return (sku.optionGroups ?? []).filter((g) => Array.isArray(g.options) && g.options.length > 0);
}

/** Number of selectable options across all groups (0 when the SKU has none). */
export function countSkuOptions(sku: Pick<ServiceSku, "optionGroups">): number {
  return getSkuOptionGroups(sku).reduce((n, g) => n + g.options.length, 0);
}

/**
 * Price range of a SKU's options: min from the base (non add-on) groups so it matches "Starts at",
 * max across every option. Returns null when the SKU has no options.
 */
export function getSkuPriceRange(sku: Pick<ServiceSku, "optionGroups">): { min: number; max: number } | null {
  const groups = getSkuOptionGroups(sku);
  if (groups.length === 0) return null;
  const base = groups.filter((g) => !g.isAddOn);
  const minPrices = (base.length > 0 ? base : groups).flatMap((g) => g.options.map((o) => o.price));
  const allPrices = groups.flatMap((g) => g.options.map((o) => o.price));
  return { min: Math.min(...minPrices), max: Math.max(...allPrices) };
}

/** "₹89–₹449" (or "₹89" when min = max); null when the SKU has no options. */
export function formatSkuPriceRange(sku: Pick<ServiceSku, "optionGroups">): string | null {
  const range = getSkuPriceRange(sku);
  if (!range) return null;
  return range.min === range.max ? formatInr(range.min) : `${formatInr(range.min)}–${formatInr(range.max)}`;
}

/** Customer-facing child page for a SKU. */
export function skuHref(sku: Pick<ServiceSku, "categorySlug" | "id">): string {
  return `/services/${sku.categorySlug}/${sku.id}`;
}

export const SkuDetailsSheet: React.FC<SkuDetailsSheetProps> = ({ sku, isOpen, onClose, onBook }) => {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  // Quantities keyed by option id (ids are unique within a SKU).
  const [qty, setQty] = useState<Record<string, number>>({});

  // Reset selections whenever a (different) SKU is opened — adjusted during render, like BookingModal.
  const openKey = isOpen && sku ? sku.id : null;
  const [appliedKey, setAppliedKey] = useState<string | null>(null);
  if (openKey !== appliedKey) {
    setAppliedKey(openKey);
    if (openKey !== null) setQty({});
  }

  const groups = useMemo(() => (sku ? getSkuOptionGroups(sku) : []), [sku]);
  const hasOptions = groups.length > 0;

  const selected: SelectedOption[] = useMemo(() => {
    if (!sku) return [];
    const out: SelectedOption[] = [];
    for (const g of groups) {
      for (const o of g.options) {
        const q = qty[o.id] ?? 0;
        if (q > 0) out.push({ skuId: sku.id, optionId: o.id, name: o.name, price: o.price, qty: q });
      }
    }
    return out;
  }, [sku, groups, qty]);

  const total = selectedOptionsTotal(selected);
  const canBook = !hasOptions || selected.length > 0;
  const itemCount = selected.reduce((n, o) => n + o.qty, 0);

  // Focus into the dialog on open; return focus to the opener on close.
  useEffect(() => {
    if (!isOpen || !sku) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();
    return () => {
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [isOpen, sku]);

  // Escape closes.
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Lock background scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!isOpen || !sku) return null;

  const clearGroup = (group: SkuOptionGroup) => {
    setQty((prev) => {
      const copy = { ...prev };
      for (const o of group.options) delete copy[o.id];
      return copy;
    });
  };

  const setOptionQty = (group: SkuOptionGroup, option: SkuOption, next: number) => {
    const clamped = Math.max(0, Math.min(MAX_QTY, next));
    setQty((prev) => {
      const copy = { ...prev };
      if (group.selection === "single") {
        for (const o of group.options) delete copy[o.id];
      }
      if (clamped > 0) copy[option.id] = clamped;
      else delete copy[option.id];
      return copy;
    });
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null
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

  const startsAt = (() => {
    const range = getSkuPriceRange(sku);
    return formatInr(range ? range.min : sku.numericPrice);
  })();

  const bookLabel = !hasOptions
    ? `Book now • ${startsAt}`
    : selected.length === 0
      ? "Select an option"
      : "Book now";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-5 bg-[#1F1B18]/75 backdrop-blur-xs transition-opacity duration-200 starting:opacity-0"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        onKeyDown={handleDialogKeyDown}
        className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#EFE8DD] relative overflow-hidden max-h-[90vh] flex flex-col outline-hidden transition-transform duration-300 ease-out starting:translate-y-full sm:starting:translate-y-4"
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-white/80 z-10" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 text-[#5A5046] hover:text-[#1F1B18] border border-[#EFE8DD] shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* ================= SCROLLABLE BODY ================= */}
        <div className="overflow-y-auto overscroll-contain flex-1">
          <div className="relative w-full aspect-16/9 max-h-[26vh] sm:max-h-[30vh] bg-[#F9F6F0]">
            <Image
              src={sku.imageUrl}
              alt={sku.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 576px"
            />
          </div>

          <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EFE8DD]">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#C59B63]">{sku.categoryTitle}</div>
            <h2 id={titleId} className="mt-1 text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight leading-snug">
              {sku.name}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#5A5046]">
              <span className="font-black text-[#1F1B18] text-sm">Starts at {startsAt}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#C59B63]" /> {sku.timeEstimate}
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C59B63]" /> {sku.warranty} warranty
              </span>
            </div>
            <p id={descId} className="mt-3 text-xs sm:text-[13px] text-[#5A5046] leading-relaxed">
              {sku.description}
            </p>
            <Link
              href={skuHref(sku)}
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#C59B63] hover:text-[#B58A52] hover:underline"
            >
              See full details <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* ================= OPTION GROUPS ================= */}
          {hasOptions ? (
            <div className="px-5 sm:px-7 py-4 space-y-6">
              {groups.map((group, gIdx) => {
                const isSingle = group.selection === "single";
                const legend = group.isAddOn ? "Add-ons" : group.name;
                const showSubtitle = group.isAddOn && group.name && group.name.toLowerCase() !== "add-ons";
                const groupHasSelection = group.options.some((o) => (qty[o.id] ?? 0) > 0);
                return (
                  <fieldset key={`${gIdx}-${group.name}`} className="min-w-0 relative">
                    {isSingle && groupHasSelection && (
                      <button
                        type="button"
                        onClick={() => clearGroup(group)}
                        className="absolute right-0 top-0 text-[11px] font-bold text-[#8A7D71] hover:text-[#C59B63] hover:underline cursor-pointer"
                        aria-label={`Clear ${group.name} selection`}
                      >
                        Clear
                      </button>
                    )}
                    <legend className="w-full pr-12">
                      <span className="block text-sm font-black text-[#1F1B18]">{legend}</span>
                      {showSubtitle && <span className="block text-[11px] text-[#8A7D71] mt-0.5">{group.name}</span>}
                      <span className="block text-[11px] text-[#8A7D71] mt-0.5">
                        {isSingle ? (group.isAddOn ? "Optional • choose one" : "Choose one") : group.isAddOn ? "Optional • add any" : "Add one or more"}
                      </span>
                    </legend>

                    <ul className="mt-2.5 divide-y divide-[#F4EFE6] rounded-2xl border border-[#EFE8DD] overflow-hidden">
                      {group.options.map((option) => {
                        const q = qty[option.id] ?? 0;
                        const meta = [option.unit, option.duration].filter(Boolean).join(" • ");
                        if (isSingle) {
                          const checked = q > 0;
                          return (
                            <li key={option.id}>
                              <label
                                className={`flex items-start gap-3 px-3.5 py-3 cursor-pointer transition-colors ${
                                  checked ? "bg-[#F9F6F0]" : "bg-white hover:bg-[#FCFBF8]"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`${sku.id}-group-${gIdx}`}
                                  value={option.id}
                                  checked={checked}
                                  onChange={() => setOptionQty(group, option, 1)}
                                  className="mt-0.5 w-4 h-4 accent-[#C59B63] shrink-0 cursor-pointer self-center"
                                />
                                <span className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD]">
                                  <Image src={optionImageSrc(sku.id, option.id, sku.imageUrl)} alt="" fill sizes="56px" className="object-cover" />
                                </span>
                                <span className="flex-1 min-w-0">
                                  <span className="block text-xs sm:text-[13px] font-bold text-[#1F1B18]">{option.name}</span>
                                  {meta && <span className="block text-[11px] text-[#8A7D71] mt-0.5">{meta}</span>}
                                  {option.note && <span className="block text-[11px] text-[#5A5046] mt-0.5">{option.note}</span>}
                                </span>
                                <span className="text-xs sm:text-sm font-black text-[#1F1B18] shrink-0">
                                  {formatInr(option.price)}
                                </span>
                              </label>
                            </li>
                          );
                        }
                        return (
                          <li key={option.id} className={`flex items-center gap-3 px-3.5 py-3 ${q > 0 ? "bg-[#F9F6F0]" : "bg-white"}`}>
                            <span className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD]">
                                  <Image src={optionImageSrc(sku.id, option.id, sku.imageUrl)} alt="" fill sizes="56px" className="object-cover" />
                                </span>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs sm:text-[13px] font-bold text-[#1F1B18]">{option.name}</div>
                              {meta && <div className="text-[11px] text-[#8A7D71] mt-0.5">{meta}</div>}
                              {option.note && <div className="text-[11px] text-[#5A5046] mt-0.5">{option.note}</div>}
                              <div className="mt-1 text-xs font-black text-[#1F1B18]">{formatInr(option.price)}</div>
                            </div>
                            <div className="w-24 shrink-0">
                              {q === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => setOptionQty(group, option, 1)}
                                  aria-label={`Add ${option.name}`}
                                  className="w-full py-1.5 rounded-lg bg-white border border-[#C59B63] text-[#7A4B1A] hover:bg-[#F9F6F0] text-xs font-bold shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer"
                                >
                                  <span>Add</span>
                                  <Plus className="w-3 h-3 text-[#C59B63]" />
                                </button>
                              ) : (
                                <div className="w-full py-1 rounded-lg bg-[#C59B63] text-white flex items-center justify-between px-1 text-xs font-bold shadow-2xs">
                                  <button
                                    type="button"
                                    onClick={() => setOptionQty(group, option, q - 1)}
                                    className="p-1 rounded hover:bg-white/20 transition-colors cursor-pointer"
                                    aria-label={`Decrease ${option.name} quantity`}
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span aria-live="polite" aria-label={`${option.name} quantity ${q}`}>
                                    {q}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setOptionQty(group, option, q + 1)}
                                    disabled={q >= MAX_QTY}
                                    className="p-1 rounded hover:bg-white/20 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                    aria-label={`Increase ${option.name} quantity`}
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </fieldset>
                );
              })}

              <p className="flex items-start gap-1.5 text-[11px] text-[#8A7D71] leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#C59B63] shrink-0 mt-0.5" />
                <span>Prices are labour charges. Hardware and material are extra at MRP; final bill after inspection.</span>
              </p>
            </div>
          ) : (
            <div className="px-5 sm:px-7 py-4 space-y-3">
              {sku.bullets && sku.bullets.length > 0 && (
                <ul className="space-y-1.5 text-xs text-[#5A5046]">
                  {sku.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#C59B63] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="flex items-start gap-1.5 text-[11px] text-[#8A7D71] leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#C59B63] shrink-0 mt-0.5" />
                <span>Labour charge shown. Hardware and material are extra at MRP; final bill after inspection.</span>
              </p>
            </div>
          )}
        </div>

        {/* ================= STICKY FOOTER ================= */}
        <div className="shrink-0 border-t border-[#EFE8DD] bg-[#FCFBF8] px-5 sm:px-7 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-4">
          <div className="min-w-0" aria-live="polite">
            {hasOptions ? (
              <>
                <div className="text-[11px] text-[#8A7D71]">
                  {itemCount === 0 ? "No options selected" : `${itemCount} item${itemCount > 1 ? "s" : ""} selected`}
                </div>
                <div className="text-lg font-black text-[#1F1B18]">{formatInr(total)}</div>
              </>
            ) : (
              <>
                <div className="text-[11px] text-[#8A7D71]">Starts at</div>
                <div className="text-lg font-black text-[#1F1B18]">{startsAt}</div>
              </>
            )}
          </div>
          <button
            type="button"
            disabled={!canBook}
            onClick={() => onBook(hasOptions ? selected : [])}
            className="inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-[#C59B63] hover:bg-[#B58A52] shadow-sm active:scale-95 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <span>{bookLabel}</span>
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center" aria-hidden="true">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
