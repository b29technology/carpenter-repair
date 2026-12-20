"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BookingModal } from "@/components/BookingModal";

/**
 * Client wrapper for server-rendered pages (hub pages, about, contact):
 * renders the site Navbar/Footer/MobileStickyBar and owns the booking-modal state.
 * Page content is passed as server-rendered children.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const open = () => setIsBookingOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1F1B18]">
      <Navbar onOpenBooking={open} />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileStickyBar onOpenBooking={open} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}
