"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { sortByPriority } from "@/data/priorityAreas";
import { CARPENTER_SERVICES_MASTER } from "@/data/servicesMaster";
import { Check, ArrowUpRight, ShieldCheck, Clock, Hammer } from "lucide-react";
import { VISIT_FEE, VISIT_FEE_WAIVER_MIN } from "@/lib/booking-options";

const AREAS_BY_PRIORITY = sortByPriority(HYDERABAD_AREAS);

interface RepairOption {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  basePrice: number;
  unit: string;
}

/** Every SKU in the live catalog (new categories appear automatically); price = SKU starting price. */
const REPAIR_OPTIONS: RepairOption[] = CARPENTER_SERVICES_MASTER.flatMap((cat) =>
  cat.skus.map((sku) => ({
    id: sku.id,
    name: sku.name,
    category: cat.shortTitle,
    categorySlug: cat.slug,
    basePrice: sku.numericPrice,
    unit: sku.timeEstimate,
  }))
);

const ESTIMATOR_CATEGORIES = CARPENTER_SERVICES_MASTER.filter((c) => c.skus.length > 0).map((c) => ({
  slug: c.slug,
  label: c.shortTitle,
}));

/** Up to two cheapest SKUs of a category as the starting selection. */
function defaultSelection(categorySlug: string): string[] {
  const picks = REPAIR_OPTIONS.filter((r) => r.categorySlug === categorySlug)
    .sort((x, y) => x.basePrice - y.basePrice)
    .slice(0, 2)
    .map((r) => r.id);
  return picks.length > 0 ? picks : REPAIR_OPTIONS.slice(0, 1).map((r) => r.id);
}

interface PriceEstimatorProps {
  onOpenBooking?: () => void;
  defaultArea?: string;
  /** Category to show first (e.g. the current service page's slug). */
  defaultCategorySlug?: string;
}

export const PriceEstimator: React.FC<PriceEstimatorProps> = ({
  onOpenBooking,
  defaultArea = "",
  defaultCategorySlug
}) => {
  const initialCategory =
    ESTIMATOR_CATEGORIES.find((c) => c.slug === defaultCategorySlug)?.slug ?? ESTIMATOR_CATEGORIES[0]?.slug ?? "";
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [selectedRepairs, setSelectedRepairs] = useState<string[]>(() => defaultSelection(initialCategory));
  const [userArea, setUserArea] = useState<string>(defaultArea);

  const visibleRepairs = REPAIR_OPTIONS.filter((r) => r.categorySlug === activeCategory);

  const toggleRepair = (id: string) => {
    if (selectedRepairs.includes(id)) {
      if (selectedRepairs.length > 1) {
        setSelectedRepairs(selectedRepairs.filter((item) => item !== id));
      }
    } else {
      setSelectedRepairs([...selectedRepairs, id]);
    }
  };

  const calculatedTotal = selectedRepairs.reduce((sum, id) => {
    const item = REPAIR_OPTIONS.find((r) => r.id === id);
    return sum + (item ? item.basePrice : 0);
  }, 0);
  const visitFeeDue = calculatedTotal > 0 && calculatedTotal < VISIT_FEE_WAIVER_MIN;

  const whatsappText = encodeURIComponent(
    `Hello, I calculated an estimate of ₹${calculatedTotal.toLocaleString("en-IN")} (starting prices${visitFeeDue ? `, plus ₹${VISIT_FEE} visiting charge` : ""}) for ${selectedRepairs.length} carpentry job(s) in ${userArea || "Hyderabad"}. Please confirm booking & technician arrival.`
  );

  return (
    <section id="pricing" className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
            <Hammer className="w-3.5 h-3.5" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1F1B18] tracking-tight">
            Calculate Your <span className="text-[#C59B63]">Custom Repair Bill</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5046]">
            Select multiple repairs below to calculate your estimated labor bill with zero surprises.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Repair Selector Grid */}
          <div className="lg:col-span-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A7D71] mb-3">
              Select Services Needed:
            </h3>
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-3 no-scrollbar" role="group" aria-label="Service category">
              {ESTIMATOR_CATEGORIES.map((cat) => {
                const count = REPAIR_OPTIONS.filter(
                  (r) => r.categorySlug === cat.slug && selectedRepairs.includes(r.id)
                ).length;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    aria-pressed={activeCategory === cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === cat.slug
                        ? "bg-[#C59B63] text-white shadow-2xs font-bold"
                        : "bg-[#F9F6F0] text-[#5A5046] hover:bg-[#EFE8DD] border border-[#EFE8DD]"
                    }`}
                  >
                    {cat.label}
                    {count > 0 && <span className="ml-1.5 text-[10px] font-black">({count})</span>}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleRepairs.map((repair) => {
                const isSelected = selectedRepairs.includes(repair.id);
                return (
                  <div
                    key={repair.id}
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onClick={() => toggleRepair(repair.id)}
                    onKeyDown={(e) => {
                      if (e.key === " " || e.key === "Enter") {
                        e.preventDefault();
                        toggleRepair(repair.id);
                      }
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "border-[#C59B63] bg-[#F9F6F0] shadow-xs"
                        : "border-[#EFE8DD] bg-white hover:border-[#C59B63]/60"
                    }`}
                  >
                    <div className="flex items-start gap-3 pr-2">
                      <div
                        className={`w-5 h-5 mt-0.5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#C59B63] border-[#C59B63] text-white"
                            : "border-[#D8CEBF] bg-white"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#1F1B18]">
                          {repair.name}
                        </div>
                        <div className="text-[11px] text-[#8A7D71]">
                          {repair.unit} • {repair.category}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-black text-[#1F1B18]">
                        <span className="text-[10px] font-semibold text-[#8A7D71] mr-0.5">from</span>₹{repair.basePrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Summary Card (Sticky, Clean Charcoal & Tan) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="bg-[#1F1B18] text-white p-7 rounded-3xl shadow-xl border border-[#3A332C]">
              <div className="text-xs font-bold text-[#C59B63] uppercase tracking-wider mb-1">
                Estimated Summary
              </div>
              <h3 className="text-xl font-bold mb-1">
                Total Repair Quote
              </h3>
              <p className="text-xs text-[#A89C8F] mb-5">
                {selectedRepairs.length} service(s) selected
              </p>

              {/* Area Selection */}
              <div className="mb-5">
                <label htmlFor="estimator-locality" className="block text-xs font-semibold text-[#D8CEBF] mb-1.5">
                  Your Hyderabad Locality:
                </label>
                <select
                  id="estimator-locality"
                  value={userArea}
                  onChange={(e) => setUserArea(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#2D2621] border border-[#4A3E35] text-xs font-medium text-white focus:outline-hidden focus:ring-2 focus:ring-[#C59B63]"
                >
                  <option value="">Select Locality (Optional)</option>
                  {AREAS_BY_PRIORITY.map((a) => (
                    <option key={a.slug} value={a.name}>
                      {a.name} ({a.responseTime})
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Line Items */}
              <div className="space-y-2 mb-4 max-h-44 overflow-y-auto pr-1 text-xs border-y border-[#3A332C] py-3">
                {selectedRepairs.map((id) => {
                  const item = REPAIR_OPTIONS.find((r) => r.id === id);
                  if (!item) return null;
                  return (
                    <div key={id} className="flex justify-between items-center text-[#D8CEBF]">
                      <span className="truncate pr-2">{item.name}</span>
                      <span className="font-bold text-white shrink-0">₹{item.basePrice.toLocaleString("en-IN")}</span>
                    </div>
                  );
                })}
                <div className={`flex justify-between items-center text-[11px] pt-1 border-t border-[#3A332C]/60 ${visitFeeDue ? "text-[#FBBF24]" : "text-[#4ADE80]"}`}>
                  <span>Visiting charge (₹{VISIT_FEE})</span>
                  <span className="font-bold">{visitFeeDue ? `+ ₹${VISIT_FEE} (job under ₹${VISIT_FEE_WAIVER_MIN})` : "Adjusted in bill"}</span>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="flex justify-between items-baseline mb-6">
                <div>
                  <span className="text-xs text-[#A89C8F] block">{visitFeeDue ? "Estimated total (with visit):" : "Total Estimated Labor:"}</span>
                  <span className="text-3xl font-black text-[#C59B63]">
                    ₹{(calculatedTotal + (visitFeeDue ? VISIT_FEE : 0)).toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] text-[#A89C8F] block">Starting prices; final bill after inspection, hardware extra</span>
                </div>
                <div className={`text-right text-[11px] font-semibold ${visitFeeDue ? "text-[#FBBF24]" : "text-[#4ADE80]"}`}>
                  {visitFeeDue ? `Includes ₹${VISIT_FEE} visiting charge` : `✓ ₹${VISIT_FEE} visit charge adjusted`}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-3.5 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white font-bold text-xs shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Technician at This Price</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full bg-[#2D2621] hover:bg-[#3A322B] border border-[#4A3E35] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <span>Send Estimate on WhatsApp</span>
                </a>
              </div>

              {/* Guarantees */}
              <div className="mt-5 pt-4 border-t border-[#3A332C] space-y-2 text-[11px] text-[#A89C8F]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C59B63]" />
                  <span>30-Day Post-Service Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C59B63]" />
                  <span>Exact rate verified prior to commencing work</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
