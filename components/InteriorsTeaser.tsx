import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Hammer } from "lucide-react";
import { INTERIOR_SCOPE_LABELS, type InteriorSlug } from "@/lib/booking-validation";

/** Highlighted interior pages shown in the one-row homepage teaser. */
const TEASER: InteriorSlug[] = ["modular-kitchen-design", "wardrobe-design", "tv-unit-design", "2bhk-interior-design"];

/**
 * Compact homepage teaser for the Interiors section (one row, links to /interiors).
 * Kept free of data/interiors.ts so the homepage bundle stays small.
 */
export function InteriorsTeaser() {
  return (
    <section className="py-10 sm:py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
              <Hammer className="w-3.5 h-3.5" />
              <span>New • Interiors &amp; Wooden Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
              Planning new interiors? <span className="text-[#C59B63]">We build them too.</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#5A5046]">
              Modular kitchens, wardrobes, TV units and full home woodwork — free site visit and itemised quote.
            </p>
          </div>
          <Link
            href="/interiors"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C59B63] hover:underline"
          >
            Explore interiors <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TEASER.map((slug) => (
            <li key={slug}>
              <Link
                href={`/interiors/${slug}`}
                className="group block rounded-2xl overflow-hidden bg-white border border-[#EFE8DD] hover:border-[#C59B63] transition-colors"
              >
                <div className="relative aspect-4/3 bg-[#EFE8DD]">
                  <Image
                    src={`/images/interiors/${slug}.webp`}
                    alt={`${INTERIOR_SCOPE_LABELS[slug]} – design idea`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-[#1F1B18] group-hover:text-[#C59B63] transition-colors">
                    {INTERIOR_SCOPE_LABELS[slug]}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C59B63] shrink-0" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
