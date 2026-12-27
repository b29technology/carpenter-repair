"use client";

import React from "react";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { featuredAreas } from "@/data/premiumAreas";
import { CARPENTER_SERVICES } from "@/data/services";
import { INTERIOR_SCOPE_LABELS, INTERIOR_SLUGS } from "@/lib/booking-validation";
import { trackUserAction } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { 
  Phone, 
  Mail,
  MapPin, 
  Clock, 
  ShieldCheck, 
  Hammer
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
  FaGoogle,
  FaPinterestP,
  FaGlobe
} from "react-icons/fa6";

type SocialProfile = { name: string; url: string };

const SOCIAL_ICONS: { match: string; label: string; icon: IconType }[] = [
  { match: "facebook", label: "Facebook", icon: FaFacebookF },
  { match: "instagram", label: "Instagram", icon: FaInstagram },
  { match: "youtube", label: "YouTube", icon: FaYoutube },
  { match: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
  { match: "twitter", label: "X (Twitter)", icon: FaXTwitter },
  { match: "x.com", label: "X (Twitter)", icon: FaXTwitter },
  { match: "pinterest", label: "Pinterest", icon: FaPinterestP },
  { match: "google", label: "Google Business Profile", icon: FaGoogle },
  { match: "g.page", label: "Google Business Profile", icon: FaGoogle },
  { match: "maps.app.goo.gl", label: "Google Maps", icon: FaGoogle }
];

/** Reads siteConfig.socialProfiles whether it holds URL strings or {name,url} objects (or is absent). */
function getSocialProfiles(): SocialProfile[] {
  const raw: unknown = "socialProfiles" in siteConfig ? siteConfig.socialProfiles : [];
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((entry: unknown): SocialProfile[] => {
    if (typeof entry === "string" && entry.startsWith("http")) {
      const hit = SOCIAL_ICONS.find((s) => entry.toLowerCase().includes(s.match));
      return [{ name: hit?.label ?? "Website", url: entry }];
    }
    if (entry && typeof entry === "object" && "url" in entry && typeof entry.url === "string") {
      const name = "name" in entry && typeof entry.name === "string" ? entry.name : "Profile";
      return [{ name, url: entry.url }];
    }
    return [];
  });
}

function getSocialIcon(profile: SocialProfile): IconType {
  const haystack = `${profile.name} ${profile.url}`.toLowerCase();
  return SOCIAL_ICONS.find((s) => haystack.includes(s.match))?.icon ?? FaGlobe;
}

const FOOTER_NAV_LINKS = [
  { href: "/services", label: "All Services" },
  { href: "/interiors", label: "Interiors" },
  { href: "/hyderabad", label: "Areas We Serve" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" }
];

export const Footer: React.FC = () => {
  const socialProfiles = getSocialProfiles();

  return (
    <footer className="bg-[#1F1B18] text-[#D8CEBF] pt-12 pb-16 sm:pb-10 border-t border-[#3A332C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3A332C]">
          
          {/* Col 1: Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3" aria-label="Carpenter Repair Hyderabad – home">
              <BrandMark className="w-11 h-11 shrink-0" ring />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black text-white tracking-tight">
                  Carpenter <span className="text-[#C59B63]">Repair</span>
                </span>
                <span className="text-[9px] font-bold text-[#A89C8F] tracking-[0.2em] uppercase mt-1">
                  Hyderabad · Home Service
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#A89C8F] leading-relaxed">
              Hyderabad&apos;s dedicated doorstep carpenter repair service. Precision woodwork, sliding door repairs, modular kitchen overhauls, and furniture restoration with a 30-day service warranty across 35+ localities.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <a 
                href={`tel:${siteConfig.phoneRaw}`} 
                onClick={() => {
                  trackUserAction({
                    eventType: "CALL_CLICK",
                    buttonLabel: "Footer Phone Link",
                  });
                }}
                className="flex items-center gap-2 text-[#C59B63] hover:text-white font-bold transition-colors"
              >
                <Phone className="w-4 h-4" /> {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-[#A89C8F] hover:text-[#C59B63] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8A7D71]" /> {siteConfig.email}
              </a>
              <div className="flex items-center gap-2 text-[#A89C8F]">
                <Clock className="w-4 h-4 text-[#8A7D71]" /> {siteConfig.workingHours}
              </div>
              <address className="not-italic flex items-start gap-2 text-[#A89C8F]">
                <MapPin className="w-4 h-4 text-[#8A7D71] shrink-0 mt-0.5" />
                <span>{siteConfig.geo.centralHub}</span>
              </address>
            </div>

            {socialProfiles.length > 0 && (
              <ul className="flex items-center gap-2 pt-1" aria-label="Social profiles">
                {socialProfiles.map((profile) => {
                  const Icon = getSocialIcon(profile);
                  return (
                    <li key={profile.url}>
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${siteConfig.shortName} on ${profile.name}`}
                        title={profile.name}
                        className="w-8 h-8 rounded-full bg-[#2A2420] border border-[#3A332C] text-[#D8CEBF] hover:bg-[#C59B63] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="pt-2">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackUserAction({
                    eventType: "WHATSAPP_CLICK",
                    buttonLabel: "Footer WhatsApp Chat Button",
                  });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C59B63] hover:bg-[#B58A52] text-white text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Carpentry Services
            </h2>
            <ul className="space-y-2 text-xs">
              {CARPENTER_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link 
                    href={`/services/${service.slug}`}
                    className="text-[#A89C8F] hover:text-[#C59B63] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2b: Interiors */}
          <div className="lg:col-span-3 lg:col-start-5 space-y-3 lg:order-last">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              <Link href="/interiors" className="hover:text-[#C59B63] transition-colors">Interiors &amp; Wooden Work</Link>
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {INTERIOR_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/interiors/${slug}`}
                    className="text-[#A89C8F] hover:text-[#C59B63] transition-colors"
                  >
                    {INTERIOR_SCOPE_LABELS[slug]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Localities */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Top Hyderabad Localities
            </h2>
            <ul className="space-y-2 text-xs">
              {featuredAreas(8).map((area) => (
                <li key={area.slug}>
                  <Link 
                    href={`/hyderabad/${area.slug}`}
                    className="text-[#A89C8F] hover:text-[#C59B63] transition-colors flex items-center justify-between"
                  >
                    <span>Carpenter in {area.name}</span>
                    <span className="text-[10px] text-[#8A7D71] font-mono">{area.pincode}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Trust & Guarantees */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Service Guarantees
            </h2>
            <div className="space-y-3 text-xs text-[#A89C8F]">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                <span>30-Day Post Service Guarantee</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                <span>25-35 Min Doorstep Arrival</span>
              </div>
              <div className="flex items-start gap-2">
                <Hammer className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                <span>20+ Years Master Woodcraft Experience</span>
              </div>
              <div className="pt-2 border-t border-[#3A332C]">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B63] hover:text-white transition-colors"
                >
                  <span>Explore Master Rate Card →</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Complete Area Footprint Links (Essential for Programmatic SEO Crawlers) */}
        <div className="py-8 border-b border-[#3A332C]">
          <div className="text-xs font-bold text-[#A89C8F] uppercase tracking-wider mb-4">
            Doorstep Carpenter Coverage Throughout Hyderabad & Secunderabad:
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {HYDERABAD_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/hyderabad/${area.slug}`}
                className="px-3 py-1 rounded-full bg-[#2A2420] hover:bg-[#C59B63] text-[#D8CEBF] hover:text-white border border-[#3A332C] transition-colors"
              >
                Carpenter in {area.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Site navigation links */}
        <nav aria-label="Footer" className="pt-6">
          <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs">
            {FOOTER_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[#A89C8F] hover:text-[#C59B63] font-semibold transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A7D71]">
          <div>
            &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {siteConfig.name}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#C59B63] font-medium">Rating: {siteConfig.rating.score}/5 ★ (Verified Local Customer Reviews)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
