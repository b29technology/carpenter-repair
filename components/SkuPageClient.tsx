"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getServiceBySlug, type ServiceSku, type SkuOption } from "@/data/servicesMaster";
import { siteConfig } from "@/config/site";
import type { SelectedOption } from "@/lib/booking-options";
import { optionImageSrc } from "@/data/optionImages";
import {
  formatINR,
  formatSkuPriceRange,
  getRelatedSkus,
  getSkuFaqs,
  getSkuInCategory,
  getSkuInclusions,
  getSkuPriceRange,
  getTopAreas,
  skuPath,
} from "@/app/_lib/catalog";
import { skuH1 } from "@/app/_lib/seo";

// Components
import { Navbar } from "@/components/Navbar";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { LiveProofToaster } from "@/components/LiveProofToaster";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BookingModal } from "@/components/BookingModal";
import { TrackedAnchor } from "@/app/_components/TrackedAnchor";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  Phone,
  ArrowUpRight,
  ArrowRight,
  Hammer,
  ChevronRight,
  Wrench,
  FileText,
  XCircle,
  ListChecks,
  Sliders,
  MapPin,
  Tag,
} from "lucide-react";

interface SkuPageClientProps {
  categorySlug: string;
  skuId: string;
}

interface BookingState {
  subService: string;
  price: string;
  skuId?: string;
  options?: SelectedOption[];
}

const HOW_IT_WORKS = [
  {
    title: "Book in 30 seconds",
    desc: "Pick an option below, or call / WhatsApp us. Choose a time slot that suits you – same-day visits on all days, 8 AM to 9:30 PM.",
  },
  {
    title: "Carpenter arrives",
    desc: `A trained carpenter from the nearest Hyderabad hub reaches you, usually in 25–35 minutes. A ₹${siteConfig.inspectionFee} visiting charge applies to jobs under ₹${siteConfig.visitFeeWaiverMin}; for jobs of ₹${siteConfig.visitFeeWaiverMin} or more it is adjusted in your bill.`,
  },
  {
    title: "Fixed quote, then work",
    desc: "You get a fixed price from this rate card before any work starts. Hardware, if needed, is billed at MRP – or use your own.",
  },
  {
    title: "30-day guarantee",
    desc: "If the same issue comes back within 30 days, the carpenter revisits and fixes it at no extra labour cost.",
  },
];

export const SkuPageClient: React.FC<SkuPageClientProps> = ({ categorySlug, skuId }) => {
  const category = getServiceBySlug(categorySlug);
  const sku = category ? getSkuInCategory(category, skuId) : undefined;

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [booking, setBooking] = useState<BookingState>({
    subService: sku?.name ?? "",
    price: sku?.price ?? "",
  });

  if (!category || !sku) return null;

  const h1 = skuH1(sku);
  const { low, high } = getSkuPriceRange(sku);
  const priceLabel = formatSkuPriceRange(sku);
  const groups = sku.optionGroups?.filter((g) => g.options.length > 0) ?? [];
  const faqs = getSkuFaqs(sku);
  const { included, excluded } = getSkuInclusions(sku);
  const related = getRelatedSkus(category, sku, 6);
  const areas = getTopAreas(8);
  const intro = sku.seo?.intro?.trim() || sku.description;
  // Short answer-first lead in the hero; the rest of the intro goes to "About" below (still server-rendered).
  const introSentences = intro.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? [intro];
  const introLead = introSentences.slice(0, 2).join("").trim();
  const introRest = introSentences.slice(2).join("").trim();
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I need ${sku.name} in Hyderabad. Please share availability & estimate.`
  )}`;

  const openBooking = (next: Partial<BookingState> = {}) => {
    setBooking({ subService: sku.name, price: sku.price, ...next });
    setIsBookingOpen(true);
  };

  const bookOption = (option: SkuOption) =>
    openBooking({
      subService: sku.name,
      price: formatINR(option.price),
      skuId: sku.id,
      options: [{ skuId: sku.id, optionId: option.id, name: option.name, price: option.price, qty: 1 }],
    });

  const bookMultiple = () => openBooking({ skuId: sku.id, options: [] });

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1F1B18]">
      <Navbar onOpenBooking={() => openBooking()} />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="bg-white border-b border-[#EFE8DD] py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-[#8A7D71]">
                <li>
                  <Link href="/" className="hover:text-[#C59B63] transition-colors">Home</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#C59B63]" aria-hidden="true" />
                  <Link href="/services" className="hover:text-[#C59B63] transition-colors">Services</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#C59B63]" aria-hidden="true" />
                  <Link href={`/services/${category.slug}`} className="hover:text-[#C59B63] transition-colors">
                    {category.shortTitle}
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#C59B63]" aria-hidden="true" />
                  <span aria-current="page" className="font-bold text-[#1F1B18]">{sku.name}</span>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="py-6 sm:py-12 lg:py-16 border-b border-[#EFE8DD] bg-[#F9F6F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-3">
                  <Hammer className="w-3.5 h-3.5" />
                  <span>{category.shortTitle} • Starts from {formatINR(low)}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-[#1F1B18] tracking-tight leading-tight">
                  {(() => {
                    const m = h1.match(/^(.*?)\s+(in Hyderabad.*)$/i);
                    return m ? (
                      <>
                        {m[1]} <span className="text-[#C59B63]">{m[2]}</span>
                      </>
                    ) : (
                      h1
                    );
                  })()}
                </h1>

                <p className="mt-4 text-sm sm:text-base text-[#5A5046] leading-relaxed whitespace-pre-line">{introLead}</p>

                {/* Price / time / warranty pills */}
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5A5046]">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#EFE8DD] shadow-2xs">
                    <Tag className="w-4 h-4 text-[#C59B63]" />
                    <span className="font-black text-[#1F1B18]">{priceLabel}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#EFE8DD] shadow-2xs">
                    <Clock className="w-4 h-4 text-[#C59B63]" />
                    <span>{sku.timeEstimate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#EFE8DD] shadow-2xs">
                    <ShieldCheck className="w-4 h-4 text-[#C59B63]" />
                    <span>{sku.warranty} guarantee</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-6">
                  <button
                    type="button"
                    onClick={groups.length > 0 ? bookMultiple : () => openBooking()}
                    className="inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#C59B63] hover:bg-[#B58A52] shadow-sm active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Book now</span>
                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                  <TrackedAnchor
                    href={`tel:${siteConfig.phoneRaw}`}
                    eventType="CALL_CLICK"
                    label={`SKU ${sku.id} Call Button`}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#1F1B18] hover:bg-[#F3ECE1] border border-[#EFE8DD] text-xs sm:text-sm font-bold transition-all shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-[#C59B63]" />
                    <span>Call {siteConfig.phone}</span>
                  </TrackedAnchor>
                  <TrackedAnchor
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventType="WHATSAPP_CLICK"
                    label={`SKU ${sku.id} WhatsApp Button`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-all shadow-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>WhatsApp</span>
                  </TrackedAnchor>
                </div>
              </div>

              <div className="lg:col-span-5 order-first lg:order-none">
                <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#EFE8DD] aspect-16/10 lg:aspect-square bg-white">
                  <Image
                    src={sku.imageUrl}
                    alt={`${sku.name} by a carpenter in Hyderabad`}
                    fill
                    preload
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EFE8DD] shadow-md flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold text-[#8A7D71] uppercase tracking-wider">Fixed labour price</div>
                      <div className="text-base font-black text-[#1F1B18]">Starts from {formatINR(low)}</div>
                    </div>
                    <a
                      href="#prices"
                      className="px-4 py-2 rounded-xl bg-[#C59B63] text-white text-xs font-bold shadow-2xs hover:bg-[#B58A52] transition-colors whitespace-nowrap"
                    >
                      See all prices
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prices & options */}
        <section id="prices" className="py-12 bg-white border-b border-[#EFE8DD] scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Prices & options</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
                  {sku.name} <span className="text-[#C59B63]">price in Hyderabad</span>
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#5A5046]">
                  {high > low
                    ? `Labour charges from ${formatINR(low)} to ${formatINR(high)} depending on the job.`
                    : `Labour charge ${formatINR(low)}.`}{" "}
                  Hardware is billed at MRP. ₹{siteConfig.inspectionFee} visiting charge on jobs under ₹{siteConfig.visitFeeWaiverMin}; adjusted in the bill for ₹{siteConfig.visitFeeWaiverMin}+.
                </p>
              </div>
              {groups.length > 0 && (
                <button
                  type="button"
                  onClick={bookMultiple}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1B18] hover:bg-[#3A332C] text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <ListChecks className="w-4 h-4 text-[#C59B63]" />
                  <span>Book multiple</span>
                </button>
              )}
            </div>

            <div className="space-y-6">
              {(groups.length > 0
                ? groups
                : [
                    {
                      name: sku.name,
                      options: [
                        { id: sku.id, name: sku.name, price: low, duration: sku.timeEstimate } as SkuOption,
                      ],
                      isAddOn: false,
                    },
                  ]
              ).map((group) => (
                <div key={group.name} className="bg-white rounded-2xl border border-[#EFE8DD] overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <caption className="text-left px-4 py-3 bg-[#FAF6F0] border-b border-[#EFE8DD] text-sm font-black text-[#1F1B18]">
                        {group.name}
                        {group.isAddOn && (
                          <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-[#8A7D71]">Add-ons</span>
                        )}
                      </caption>
                      <thead>
                        <tr className="bg-[#F3ECE1]/60 border-b border-[#EFE8DD] text-[#1F1B18] font-bold text-[11px] uppercase tracking-wider">
                          <th scope="col" className="py-3 px-4">Option</th>
                          <th scope="col" className="py-3 px-4 text-right">Price</th>
                          <th scope="col" className="py-3 px-4 hidden sm:table-cell">Time</th>
                          <th scope="col" className="py-3 px-4 text-center"><span className="sr-only">Book</span></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFE8DD]">
                        {group.options.map((option) => (
                          <tr key={option.id} className="hover:bg-[#F9F6F0]/60 transition-colors">
                            <th scope="row" className="py-3 px-4 font-bold text-[#1F1B18]">
                              <span className="flex items-center gap-3">
                                <span className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD]">
                                  <Image src={optionImageSrc(sku.id, option.id, sku.imageUrl)} alt={option.name} fill sizes="56px" className="object-cover" />
                                </span>
                                <span className="min-w-0">
                                  {option.name}
                                  {option.note && (
                                    <span className="block mt-0.5 text-[11px] font-normal text-[#8A7D71]">{option.note}</span>
                                  )}
                                  <span className="sm:hidden block mt-0.5 text-[11px] font-normal text-[#8A7D71]">{option.duration}</span>
                                </span>
                              </span>
                            </th>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <span className="font-black text-sm text-[#1F1B18]">{formatINR(option.price)}</span>
                              {option.unit && <span className="block text-[10px] text-[#8A7D71]">{option.unit}</span>}
                            </td>
                            <td className="py-3 px-4 hidden sm:table-cell text-[#5A5046] whitespace-nowrap">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-[#C59B63]" /> {option.duration}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => (groups.length > 0 ? bookOption(option) : openBooking())}
                                aria-label={`Book ${option.name}`}
                                className="px-3 py-1 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white text-[11px] font-bold shadow-2xs active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                              >
                                Book
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#5A5046] leading-relaxed">
              Need more than one job done? Book them in one visit. See every{" "}
              <Link href={`/services/${category.slug}`} className="font-bold text-[#C59B63] hover:underline">
                {category.shortTitle.toLowerCase()} service and price
              </Link>{" "}
              or the full{" "}
              <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">
                carpenter rate card for Hyderabad
              </Link>
              .
            </p>
          </div>
        </section>

        {introRest && (
          <section className="py-10 bg-white border-b border-[#EFE8DD]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">About {sku.name.toLowerCase()} in Hyderabad</h2>
              <p className="mt-3 text-sm sm:text-base text-[#5A5046] leading-relaxed whitespace-pre-line">{introRest}</p>
            </div>
          </section>
        )}

        {/* What's included / not included */}
        <section className="py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-6">
              What&apos;s <span className="text-[#C59B63]">included</span> in {sku.name.toLowerCase()}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-white border border-[#EFE8DD] shadow-2xs">
                <h3 className="text-sm font-bold text-[#07794C] uppercase tracking-wider mb-3">Included</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#5A5046]">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#07794C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-[#EFE8DD] shadow-2xs">
                <h3 className="text-sm font-bold text-red-700 uppercase tracking-wider mb-3">Not included</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#5A5046]">
                  {excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
                <Sliders className="w-3.5 h-3.5" />
                <span>How it works</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
                How booking {sku.name.toLowerCase()} works
              </h2>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none p-0 m-0">
              {HOW_IT_WORKS.map((step, idx) => (
                <li
                  key={step.title}
                  className="p-5 rounded-2xl bg-[#FCFBF9] border border-[#EFE8DD] hover:border-[#C59B63] transition-all"
                >
                  <span className="text-2xl font-black text-[#C59B63] font-serif">{idx + 1}</span>
                  <h3 className="mt-2 text-sm font-bold text-[#1F1B18] mb-1.5">{step.title}</h3>
                  <p className="text-xs text-[#5A5046] leading-relaxed">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQs */}
        {faqs.length > 0 && <FaqSection faqs={faqs} areaName="Hyderabad" heading={`${sku.name} FAQs – Hyderabad`} />}

        {/* Related services */}
        {related.length > 0 && (
          <section className="py-12 bg-white border-b border-[#EFE8DD]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Related services</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
                    More {category.shortTitle.toLowerCase()} services
                  </h2>
                </div>
                <Link
                  href={`/services/${category.slug}`}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C59B63] hover:underline"
                >
                  All {category.shortTitle.toLowerCase()} services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((r: ServiceSku) => (
                  <li key={r.id}>
                    <Link
                      href={skuPath(category.slug, r.id)}
                      className="group flex gap-4 h-full p-4 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white border border-[#EFE8DD] shrink-0">
                        <Image src={r.imageUrl} alt={r.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <h3 className="text-sm font-bold text-[#1F1B18] group-hover:text-[#C59B63] transition-colors leading-snug">
                          {r.name}
                        </h3>
                        <span className="mt-1 text-xs text-[#5A5046]">
                          From <span className="font-black text-[#1F1B18]">{formatINR(getSkuPriceRange(r).low)}</span> • {r.timeEstimate}
                        </span>
                        <span className="mt-auto pt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#C59B63]">
                          View prices <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Available across Hyderabad */}
        <section className="py-10 bg-[#F9F6F0] border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Service areas</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight mb-4">
              {sku.name} available across <span className="text-[#C59B63]">Hyderabad</span>
            </h2>
            <ul className="flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/hyderabad/${a.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EFE8DD] text-xs font-semibold text-[#5A5046] hover:border-[#C59B63] hover:text-[#C59B63] transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-[#C59B63]" />
                    {sku.name} in {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs sm:text-sm text-[#5A5046]">
              Same prices in every locality.{" "}
              <Link href="/hyderabad" className="font-bold text-[#C59B63] hover:underline">
                See all Hyderabad areas we serve
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />

      <LiveProofToaster />

      <MobileStickyBar onOpenBooking={() => openBooking()} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={category.shortTitle}
        preselectedSubService={booking.subService}
        preselectedPrice={booking.price}
        preselectedSkuId={booking.skuId}
        preselectedOptions={booking.options}
      />
    </div>
  );
};
