import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SiteShell } from "@/app/_components/SiteShell";
import { PageHeader } from "@/app/_components/PageHeader";
import { ContactButtons } from "@/app/_components/ContactButtons";
import { TrackedAnchor } from "@/app/_components/TrackedAnchor";
import { LOCALITIES_COUNT } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = "Contact Carpenter Repair Hyderabad – Call or WhatsApp";
const DESCRIPTION = `Contact Carpenter Repair Hyderabad: call or WhatsApp ${siteConfig.phone}, open 8 AM–9:30 PM all week. Doorstep carpenter across ${LOCALITIES_COUNT} areas. Book a visit today.`;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

export default function ContactPage() {
  const a = siteConfig.address;
  const rows = [
    {
      icon: Phone,
      label: "Phone",
      content: (
        <TrackedAnchor href={`tel:${siteConfig.phoneRaw}`} eventType="CALL_CLICK" label="Contact Page Phone" className="font-bold text-[#C59B63] hover:underline">
          {siteConfig.phone}
        </TrackedAnchor>
      ),
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      content: (
        <TrackedAnchor
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          eventType="WHATSAPP_CLICK"
          label="Contact Page WhatsApp"
          className="font-bold text-[#C59B63] hover:underline"
        >
          {siteConfig.phone}
        </TrackedAnchor>
      ),
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${siteConfig.email}`} className="font-bold text-[#C59B63] hover:underline">
          {siteConfig.email}
        </a>
      ),
    },
    { icon: Clock, label: "Hours", content: <span>{siteConfig.workingHours} (all days, including Sundays)</span> },
    {
      icon: MapPin,
      label: "Address",
      content: <span>{`${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`}</span>,
    },
  ];

  return (
    <>
      <SchemaMarkup
        type="page"
        path="/contact"
        pageType="ContactPage"
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ]}
      />
      <SiteShell>
        <PageHeader
          image={{ src: "/images/hero/page-contact.webp", alt: "Homeowner contacting a Carpenter Repair technician in Hyderabad" }}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]}
          eyebrow="Contact Us"
          title={
            <>
              Contact <span className="text-[#C59B63]">Carpenter Repair</span> Hyderabad
            </>
          }
          intro="The fastest way to book a carpenter is to call or WhatsApp us. Tell us the job and your locality, and we will confirm a visit slot and an estimate."
        >
          <ContactButtons source="Contact Page" />
        </PageHeader>

        <section className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ul className="space-y-3">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-3 p-4 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] text-sm text-[#5A5046]">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#EFE8DD] text-[#C59B63] flex items-center justify-center shrink-0">
                    <r.icon className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8A7D71]">{r.label}</span>
                    {r.content}
                  </span>
                </li>
              ))}
            </ul>
            <div className="p-6 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] text-sm text-[#5A5046] leading-relaxed space-y-3">
              <h2 className="text-xl font-black text-[#1F1B18] tracking-tight">Area served</h2>
              <p>
                We send carpenters to homes and offices across Hyderabad and Secunderabad, with dedicated pages for {LOCALITIES_COUNT} localities
                including Miyapur, Kukatpally, Gachibowli, Kondapur, Manikonda, Banjara Hills and Secunderabad.
              </p>
              <p>
                <Link href="/hyderabad" className="font-bold text-[#C59B63] hover:underline">See all areas</Link> ·{" "}
                <Link href="/services" className="font-bold text-[#C59B63] hover:underline">All services</Link> ·{" "}
                <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">Rate card</Link>
              </p>
            </div>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
