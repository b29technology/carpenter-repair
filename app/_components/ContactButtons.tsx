import React from "react";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { TrackedAnchor } from "@/app/_components/TrackedAnchor";

/** Call + WhatsApp CTA pair in the site's button style. */
export function ContactButtons({ source }: { source: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-6">
      <TrackedAnchor
        href={`tel:${siteConfig.phoneRaw}`}
        eventType="CALL_CLICK"
        label={`${source} Call Button`}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#1F1B18] hover:bg-[#3A332C] transition-all shadow-md active:scale-95"
      >
        <Phone className="w-4 h-4 text-[#C59B63]" />
        <span>Call {siteConfig.phone}</span>
      </TrackedAnchor>
      <TrackedAnchor
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        eventType="WHATSAPP_CLICK"
        label={`${source} WhatsApp Button`}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-all shadow-md active:scale-95"
      >
        <WhatsAppIcon className="w-4 h-4 text-white" />
        <span>WhatsApp Us</span>
      </TrackedAnchor>
    </div>
  );
}
