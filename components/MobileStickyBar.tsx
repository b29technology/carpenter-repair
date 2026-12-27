"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { Phone, Calendar } from "lucide-react";
import { trackUserAction } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface MobileStickyBarProps {
  onOpenBooking?: () => void;
  areaName?: string;
  /** Label for the booking button (default "Book Visit"). */
  bookLabel?: string;
  /** Prefilled WhatsApp text (overrides the default / area message). */
  whatsappText?: string;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onOpenBooking,
  areaName,
  bookLabel = "Book Visit",
  whatsappText: customWhatsappText
}) => {
  const whatsappText = customWhatsappText
    ? encodeURIComponent(customWhatsappText)
    : areaName
    ? encodeURIComponent(`Hello, I need carpenter service in ${areaName}, Hyderabad. Please share availability & estimate.`)
    : encodeURIComponent(siteConfig.whatsappMessage);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappText}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE8DD] p-2.5 shadow-lg">
      <div className="grid grid-cols-[1.35fr_1fr_1fr] gap-2">
        {/* Direct Call Button */}
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          onClick={() => {
            trackUserAction({
              eventType: "CALL_CLICK",
              buttonLabel: "Mobile Sticky - Call Now",
              area: areaName,
            });
          }}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-[#C59B63] text-white active:scale-95 transition-all text-center shadow-md"
        >
          <Phone className="w-4 h-4 text-white mb-0.5" />
          <span className="text-xs font-black">Call Now</span>
        </a>

        {/* WhatsApp Direct Chat */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackUserAction({
              eventType: "WHATSAPP_CLICK",
              buttonLabel: "Mobile Sticky - WhatsApp",
              area: areaName,
            });
          }}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-[#25D366] text-white active:scale-95 transition-all text-center"
        >
          <WhatsAppIcon className="w-4 h-4 mb-0.5 text-white" />
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>

        {/* Instant Booking Modal */}
        <button
          type="button"
          onClick={() => {
            trackUserAction({
              eventType: "MODAL_OPEN",
              buttonLabel: `Mobile Sticky - ${bookLabel}`,
              area: areaName,
            });
            onOpenBooking?.();
          }}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-2xl bg-[#1F1B18] text-white active:scale-95 transition-all text-center cursor-pointer"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[11px] font-bold">{bookLabel}</span>
        </button>
      </div>
    </div>
  );
};
