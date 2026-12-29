"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MapPin, Phone, Building2, Home } from "lucide-react";
import type { AreaData } from "@/data/areas";
import type { Locality } from "@/data/localities";
import { localityPath } from "@/data/localities";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BookingModal } from "@/components/BookingModal";
import type { SelectedOption } from "@/lib/booking-options";
import { siteConfig } from "@/config/site";

export interface LocalityJob {
  href: string;
  label: string;
  price: number;
  img: string;
}

interface Props {
  area: AreaData;
  locality: Locality;
  answer: string;
  homes: string;
  steps: string[];
  related: { inside: Locality[]; partOf: Locality[]; nextTo: Locality[]; sameBuilder: Locality[] };
  jobs: LocalityJob[];
  faqs: { question: string; answer: string }[];
  colonies: Locality[];
  societies: Locality[];
}

const HERO_PHOTOS = ["area-1", "area-2", "area-3", "area-4"];

function heroFor(slug: string, name: string) {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { src: `/images/hero/${HERO_PHOTOS[h % HERO_PHOTOS.length]}.webp`, alt: `Carpenter at work in a home in ${name}, Hyderabad` };
}

function PlaceLinks({ title, items }: { title: string; items: Locality[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A7D71] mb-2">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((l) => (
          <li key={l.slug}>
            <Link
              href={localityPath(l)}
              className="inline-block px-3 py-1.5 rounded-full bg-white border border-[#EFE8DD] text-xs font-semibold text-[#1F1B18] hover:border-[#C59B63] hover:text-[#C59B63] transition-colors"
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const LocalityPageClient: React.FC<Props> = ({ area, locality, answer, homes, steps, related, jobs, faqs, colonies, societies }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [selectedSubService, setSelectedSubService] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);

  const openBooking = (serviceName?: string, skuName?: string, price?: string, _area?: string, options?: SelectedOption[]) => {
    setSelectedService(serviceName || "");
    setSelectedSubService(skuName || "");
    setSelectedPrice(price || "");
    setSelectedOptions(options ?? []);
    setIsBookingOpen(true);
  };

  const pin = locality.pincode || area.pincode;
  const isSociety = locality.kind === "society";

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1F1B18]">
      <Navbar onOpenBooking={() => openBooking()} />

      <main className="flex-1">
        <div className="bg-white border-b border-[#EFE8DD] py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-[#8A7D71]">
                <li><Link href="/" className="hover:text-[#C59B63] transition-colors">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-[#C59B63]" /></li>
                <li><Link href="/hyderabad" className="hover:text-[#C59B63] transition-colors">Hyderabad</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-[#C59B63]" /></li>
                <li><Link href={`/hyderabad/${area.slug}`} className="hover:text-[#C59B63] transition-colors">{area.name}</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-3 h-3 text-[#C59B63]" /></li>
                <li><span aria-current="page" className="font-bold text-[#1F1B18]">{locality.name}</span></li>
              </ol>
            </nav>
          </div>
        </div>

        <HeroSection
          title={
            <>
              Carpenter in <span className="text-[#C59B63]">{locality.name}</span>, {area.name}
            </>
          }
          subtitle={`Doorstep carpenter for ${locality.name}, ${area.name} (PIN ${pin}): doors, wardrobes, kitchen drawers, locks and fitting work, usually at your door in ${area.responseTime}.`}
          areaName={area.name}
          responseTime={area.responseTime}
          landmarks={locality.landmarks.length ? locality.landmarks : area.landmarks}
          onOpenBooking={() => openBooking()}
          heroImage={heroFor(locality.slug, locality.name)}
        />

        <section className="py-8 sm:py-10 bg-white border-b border-[#EFE8DD]" aria-labelledby="loc-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-3xl space-y-3">
              <h2 id="loc-heading" className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">
                Carpenter in <span className="text-[#C59B63]">{locality.name}</span>: what to expect
              </h2>
              <p className="text-sm sm:text-base text-[#5A5046] leading-relaxed">{answer}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 p-5 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase">
                  {isSociety ? <Building2 className="w-3.5 h-3.5" /> : <Home className="w-3.5 h-3.5" />}
                  About {locality.name}
                </div>
                <p className="text-sm text-[#5A5046] leading-relaxed">{locality.fact}</p>
                {locality.details && <p className="text-sm text-[#5A5046] leading-relaxed">{locality.details}</p>}
                <p className="text-sm text-[#5A5046] leading-relaxed">{homes}</p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {isSociety && locality.builder && (
                    <div className="p-2.5 rounded-lg bg-white border border-[#EFE8DD]">
                      <dt className="text-[#8A7D71]">Builder</dt>
                      <dd className="font-bold text-[#1F1B18]">{locality.builder}</dd>
                    </div>
                  )}
                  <div className="p-2.5 rounded-lg bg-white border border-[#EFE8DD]">
                    <dt className="text-[#8A7D71]">Homes</dt>
                    <dd className="font-bold text-[#1F1B18] capitalize">{locality.homeType}</dd>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#EFE8DD]">
                    <dt className="text-[#8A7D71]">Area / PIN</dt>
                    <dd className="font-bold text-[#1F1B18]">{area.name}, {pin}</dd>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#EFE8DD]">
                    <dt className="text-[#8A7D71]">Usual arrival</dt>
                    <dd className="font-bold text-[#1F1B18]">{area.responseTime}</dd>
                  </div>
                </dl>
                {locality.landmarks.length > 0 && (
                  <p className="text-xs text-[#5A5046] flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C59B63] shrink-0 mt-0.5" />
                    <span>Near {locality.landmarks.join(", ")}</span>
                  </p>
                )}
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A7D71] mb-2">
                  Most booked in {locality.name}
                </h3>
                <ul className="grid grid-cols-1 gap-2.5">
                  {jobs.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors group"
                      >
                        <Image src={s.img} alt="" width={48} height={48} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-[#1F1B18] group-hover:text-[#C59B63] leading-snug">{s.label}</span>
                          <span className="block text-xs text-[#8A7D71] mt-0.5">from ₹{s.price.toLocaleString("en-IN")}</span>
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#C59B63] shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="max-w-3xl">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8A7D71] mb-2">
                How to book a carpenter in {locality.name}
              </h3>
              <ol className="space-y-2">
                {steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#5A5046] leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-[#1F1B18] text-[#C59B63] text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1F1B18] text-white font-bold text-sm hover:bg-[#2D2621] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C59B63]" />
                Call {siteConfig.phone}
              </a>
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#C59B63] text-white font-bold text-sm hover:bg-[#B58A52] transition-colors cursor-pointer"
              >
                Book a carpenter in {locality.name}
              </button>
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10 bg-white border-y border-[#EFE8DD]" aria-labelledby="nearby-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h2 id="nearby-heading" className="text-lg sm:text-xl font-black text-[#1F1B18] tracking-tight">
              Also covered near {locality.name}
            </h2>
            <PlaceLinks title={`Apartments & societies in or next to ${locality.name}`} items={related.inside} />
            <PlaceLinks title={`${locality.name} is in`} items={related.partOf} />
            <PlaceLinks title={`Colonies next to ${locality.name}`} items={related.nextTo} />
            {locality.builder && (
              <PlaceLinks title={`Other ${locality.builder} communities we cover`} items={related.sameBuilder} />
            )}
            <PlaceLinks title={`Colonies in ${area.name}`} items={colonies} />
            <PlaceLinks title={`Apartments & gated communities in ${area.name}`} items={societies} />
            <p className="text-sm text-[#5A5046]">
              Full rate card: <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">carpenter price list</Link>. Reviews and area details on the{" "}
              <Link href={`/hyderabad/${area.slug}`} className="font-bold text-[#C59B63] hover:underline">
                carpenter in {area.name}
              </Link>{" "}
              page.
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} areaName={locality.name} heading={`Carpenter in ${locality.name} – FAQs`} />
      </main>

      <Footer />
      <MobileStickyBar onOpenBooking={() => openBooking()} areaName={area.name} />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedArea={area.name}
        preselectedService={selectedService}
        preselectedSubService={selectedSubService}
        preselectedPrice={selectedPrice}
        preselectedOptions={selectedOptions}
      />
    </div>
  );
};
