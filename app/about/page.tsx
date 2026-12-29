import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, ClipboardCheck, Clock, Hammer, IndianRupee, MapPin, ShieldCheck, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { SiteShell } from "@/app/_components/SiteShell";
import { PageHeader } from "@/app/_components/PageHeader";
import { ContactButtons } from "@/app/_components/ContactButtons";
import { LOCALITIES_COUNT } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = `About Carpenter Repair – ${siteConfig.experienceYears} Years in Hyderabad`;
const DESCRIPTION = `Carpenter Repair has served ${siteConfig.customersServed} Hyderabad customers for ${siteConfig.experienceYears} years: verified carpenters, fixed-price quotes, 30-day guarantee. Learn how we work.`;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" });

const PROCESS = [
  {
    icon: CalendarCheck,
    title: "1. Book a visit",
    text: `Call, WhatsApp or book online. We confirm your slot and send a carpenter from the hub nearest you — usually within 25–35 minutes.`,
  },
  {
    icon: ClipboardCheck,
    title: "2. Inspection",
    text: `The carpenter inspects the job at your home. A ₹${siteConfig.inspectionFee} visiting charge applies to jobs under ₹${siteConfig.visitFeeWaiverMin}; for jobs of ₹${siteConfig.visitFeeWaiverMin} or more it is adjusted in your bill.`,
  },
  {
    icon: IndianRupee,
    title: "3. Fixed-price quote",
    text: "You get a clear quote based on our published rate card before any work starts. Hardware, if needed, is charged at actual MRP.",
  },
  {
    icon: Hammer,
    title: "4. Work done",
    text: "The job is completed with proper tools and genuine hardware, and the area is cleaned up before the carpenter leaves.",
  },
  {
    icon: ShieldCheck,
    title: "5. 30-day guarantee",
    text: "If the same issue comes back within 30 days, we revisit and fix it at no extra labour cost.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SchemaMarkup
        type="page"
        path="/about"
        pageType="AboutPage"
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "About Us", url: `${siteConfig.url}/about` },
        ]}
      />
      <SiteShell>
        <PageHeader
          image={{ src: "/images/hero/page-about.webp", alt: "Carpenter Repair technicians with tool bags at a Hyderabad apartment" }}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about" },
          ]}
          eyebrow="About Carpenter Repair"
          title={
            <>
              {siteConfig.experienceYears} Years of Carpentry in <span className="text-[#C59B63]">Hyderabad</span>
            </>
          }
          intro={`${siteConfig.name} is a doorstep carpentry service that has been repairing doors, wardrobes, kitchens and furniture in Hyderabad homes for ${siteConfig.experienceYears} years. In that time we have served ${siteConfig.customersServed} customers across Hyderabad and Secunderabad.`}
        >
          <ContactButtons source="About Page" />
        </PageHeader>

        {/* Key facts */}
        <section className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Hammer, label: "Years of experience", value: siteConfig.experienceYears },
                { icon: Users, label: "Customers served", value: siteConfig.customersServed },
                { icon: MapPin, label: "Hyderabad localities", value: `${LOCALITIES_COUNT}` },
                { icon: ShieldCheck, label: "Service guarantee", value: "30 days" },
              ].map((f) => (
                <li key={f.label} className="p-5 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD]">
                  <f.icon className="w-5 h-5 text-[#C59B63]" />
                  <div className="mt-2 text-2xl sm:text-3xl font-black text-[#1F1B18]">{f.value}</div>
                  <div className="text-xs text-[#8A7D71]">{f.label}</div>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-3 text-sm text-[#5A5046] leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">Our story</h2>
                <p>
                  For {siteConfig.experienceYears} years our carpenters have repaired and installed doors, sliding wardrobes, modular kitchens,
                  furniture, wall fittings and wood finishes in Hyderabad homes. Our approach is simple: turn up on time, explain the problem honestly,
                  quote a fixed price from our published rate card and do the job properly.
                </p>
                <p>
                  Today our carpenters work out of dispatch hubs in Begumpet and Miyapur and cover {LOCALITIES_COUNT} localities with dedicated pages, from
                  Miyapur, Kukatpally and Gachibowli to Banjara Hills and Secunderabad.
                </p>
              </div>
              <div className="space-y-3 text-sm text-[#5A5046] leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">Hours &amp; service area</h2>
                <p className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                  <span>{siteConfig.workingHours}, including Sundays and public holidays.</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                  <span>
                    Hyderabad &amp; Secunderabad — see{" "}
                    <Link href="/hyderabad" className="font-bold text-[#C59B63] hover:underline">all areas we serve</Link>.
                  </span>
                </p>
                <p>
                  Questions? <Link href="/contact" className="font-bold text-[#C59B63] hover:underline">Contact us</Link> or check the{" "}
                  <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">rate card</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-10 sm:py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight mb-6">How a job works</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PROCESS.map((step) => (
                <li key={step.title} className="p-5 rounded-2xl bg-white border border-[#EFE8DD]">
                  <step.icon className="w-5 h-5 text-[#C59B63]" />
                  <h3 className="mt-2 text-sm font-black text-[#1F1B18]">{step.title}</h3>
                  <p className="mt-1 text-xs text-[#5A5046] leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
