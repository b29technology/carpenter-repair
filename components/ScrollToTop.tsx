"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * ScrollToTop Component
 * Renders a floating 'Back to Top' button that appears after scrolling down.
 * Route-change scrolling is left to the Next.js router, which already scrolls new
 * navigations to the top (or to the #hash) and preserves position on back/forward.
 */
export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Track scroll position to toggle floating button visibility
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 320) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1F1B18] text-[#C59B63] hover:bg-[#C59B63] hover:text-white border border-[#C59B63]/40 shadow-xl flex items-center justify-center transition-all duration-300 transform active:scale-90 cursor-pointer ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      title="Back to Top"
    >
      <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
