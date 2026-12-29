"use client";

import React, { useState } from "react";
import { getTestimonialsByArea, type ReviewItem } from "@/data/testimonials";

// Components
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesPricingSheet } from "@/components/ServicesPricingSheet";
import { AboutSection } from "@/components/AboutSection";
import { ServicesGrid } from "@/components/ServicesGrid";
import { PriceEstimator } from "@/components/PriceEstimator";
import { RotatingReviews } from "@/components/RotatingReviews";
import { AreaDirectoryGrid, type TopAreaCard } from "@/components/AreaDirectoryGrid";
import { InteriorsTeaser } from "@/components/InteriorsTeaser";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { LiveProofToaster } from "@/components/LiveProofToaster";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { BookingModal } from "@/components/BookingModal";
import { HOME_FAQS } from "@/data/faqs";
import type { SelectedOption } from "@/lib/booking-options";

const NO_REVIEWS: ReviewItem[] = [];

export function HomePageClient({
  customerReviews = NO_REVIEWS,
  topAreas,
}: {
  customerReviews?: ReviewItem[];
  topAreas?: TopAreaCard[];
}) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedSubService, setSelectedSubService] = useState<string>("");
  const [selectedPrice, setSelectedPrice] = useState<string>("");
  const [selectedArea, setSelectedArea] = useState<string>("");
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);

  const homepageReviews = React.useMemo(() => {
    return [
      ...customerReviews,
      ...getTestimonialsByArea("miyapur", 6),
      ...getTestimonialsByArea("kukatpally", 6),
      ...getTestimonialsByArea("gachibowli", 6),
      ...getTestimonialsByArea("kondapur", 6),
      ...getTestimonialsByArea("secunderabad", 6)
    ];
  }, [customerReviews]);

  const handleOpenBooking = (
    serviceName?: string,
    skuName?: string,
    price?: string,
    areaName?: string,
    options?: SelectedOption[]
  ) => {
    setSelectedOptions(options ?? []);
    setSelectedService(serviceName || "");
    setSelectedSubService(skuName || "");
    setSelectedPrice(price || "");
    setSelectedArea(areaName || "");
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#1F1B18]">
      
      {/* Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        
        {/* 1. Hero Section (Above the fold with integrated instant booking form) */}
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          landmarks={["Miyapur", "Kukatpally", "Gachibowli", "Kondapur", "Manikonda", "Secunderabad"]}
        />

        {/* 2. Master Services & Pricing Sheet (All services & rates in one place with search) */}
        <ServicesPricingSheet onOpenBooking={handleOpenBooking} compact />

        {/* 3. About Section (Your Reliable and Trusted Carpentry Partner) */}
        <AboutSection onOpenBooking={() => handleOpenBooking()} />

        {/* 4. Services Grid (Visual Cards with Real Photography) */}
        <ServicesGrid onOpenBooking={handleOpenBooking} />

        {/* 4b. Interiors teaser (links to /interiors) */}
        <InteriorsTeaser />

        {/* 5. Interactive Cost Estimator */}
        <PriceEstimator onOpenBooking={() => handleOpenBooking()} />

        {/* 6. 20+ Real Customer Reviews with Dynamic Rotator */}
        <RotatingReviews reviews={homepageReviews} areaName="Hyderabad" />

        {/* 7. Hyderabad Area Directory Grid (Crucial for Internal Linking) */}
        <AreaDirectoryGrid topAreas={topAreas} />

        {/* 8. Frequently Asked Questions */}
        <FaqSection faqs={HOME_FAQS} areaName="Hyderabad" heading="Carpenter in Hyderabad – FAQs" />

      </main>

      {/* Footer */}
      <Footer />

      {/* Dynamic Live Proof Notification */}
      <LiveProofToaster />

      {/* Mobile Sticky Bar */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={selectedService}
        preselectedSubService={selectedSubService}
        preselectedPrice={selectedPrice}
        preselectedArea={selectedArea}
        preselectedOptions={selectedOptions}
      />

    </div>
  );
}
