"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { InteriorQuoteModal } from "@/components/InteriorQuoteModal";
import type { InteriorSlug } from "@/lib/booking-validation";

type OpenQuote = (scope?: InteriorSlug[], source?: string) => void;

const QuoteContext = createContext<OpenQuote>(() => {});

/** Opens the interior quote modal from any client component inside <InteriorShell>. */
export const useInteriorQuote = () => useContext(QuoteContext);

/**
 * Page shell for the Interiors section (hub + child pages): Navbar, Footer,
 * MobileStickyBar and the interior quote modal. Page content is passed as
 * server-rendered children; the site-wide "Book" buttons open the quote form here.
 */
export function InteriorShell({
  children,
  defaultScope = [],
  source,
  whatsappText,
}: {
  children: React.ReactNode;
  /** Scope preselected when the quote form is opened from the navbar / sticky bar. */
  defaultScope?: InteriorSlug[];
  /** Lead source label, e.g. "Interiors Hub" or "Interior: Wardrobes". */
  source: string;
  /** Prefilled WhatsApp text for the mobile sticky bar. */
  whatsappText?: string;
}) {
  const [quote, setQuote] = useState<{ scope: InteriorSlug[]; source: string; n: number } | null>(null);

  const open = useCallback<OpenQuote>(
    (scope, from) => setQuote((prev) => ({ scope: scope ?? defaultScope, source: from ?? source, n: (prev?.n ?? 0) + 1 })),
    [defaultScope, source]
  );
  const openDefault = useCallback(() => open(), [open]);

  return (
    <QuoteContext.Provider value={open}>
      <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1F1B18]">
        <Navbar onOpenBooking={openDefault} />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar onOpenBooking={openDefault} bookLabel="Free Quote" whatsappText={whatsappText} />
        {quote && (
          <InteriorQuoteModal
            key={quote.n}
            isOpen
            onClose={() => setQuote(null)}
            preselectedScope={quote.scope}
            source={quote.source}
          />
        )}
      </div>
    </QuoteContext.Provider>
  );
}

/** "Get Free Quote" button usable from server components inside <InteriorShell>. */
export function InteriorQuoteButton({
  scope,
  source,
  className,
  children,
}: {
  scope?: InteriorSlug[];
  source?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const open = useInteriorQuote();
  return (
    <button type="button" onClick={() => open(scope, source)} className={className}>
      {children}
    </button>
  );
}
