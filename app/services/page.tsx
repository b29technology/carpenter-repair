import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ListChecks, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CARPENTER_SERVICES_MASTER } from "@/data/servicesMaster";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { SiteShell } from "@/app/_components/SiteShell";
import { PageHeader } from "@/app/_components/PageHeader";
import { ContactButtons } from "@/app/_components/ContactButtons";
import { MIN_PRICE, formatINR, getServicePriceRange } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = "Carpenter Services in Hyderabad | Carpenter Repair";
const DESCRIPTION = `All doorstep carpenter services in Hyderabad: doors, wardrobes, kitchens, shelves, furniture & polishing from ${formatINR(MIN_PRICE)}. 30-day guarantee. Book today.`;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/services" });

export default function ServicesHubPage() {
  return (
    <>
      <SchemaMarkup
        type="page"
        path="/services"
        pageType="CollectionPage"
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ]}
        itemList={CARPENTER_SERVICES_MASTER.map((s) => ({ name: s.title, url: `${siteConfig.url}/services/${s.slug}` }))}
      />
      <SiteShell>
        <PageHeader
          image={{ src: "/images/hero/page-services.webp", alt: "Carpentry tools, hinges, locks and drawer channels used by Carpenter Repair" }}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
          ]}
          eyebrow="All Carpentry Services"
          title={
            <>
              Carpenter Services in <span className="text-[#C59B63]">Hyderabad</span>
            </>
          }
          intro={`Every doorstep carpentry job we do, with transparent starting prices. ${siteConfig.experienceYears} years in Hyderabad, ${siteConfig.customersServed} customers served, ₹${siteConfig.inspectionFee} inspection adjusted in your bill and a 30-day service guarantee on all repairs.`}
        >
          <ContactButtons source="Services Hub" />
        </PageHeader>

        <section className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CARPENTER_SERVICES_MASTER.map((service) => {
                const { low } = getServicePriceRange(service);
                return (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex flex-col h-full rounded-2xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors"
                    >
                      <div className="relative aspect-[16/9] bg-[#EFE8DD]">
                        <Image
                          src={service.heroImage}
                          alt={`${service.shortTitle} carpenter service in Hyderabad`}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col flex-1 p-5">
                        <h2 className="text-base sm:text-lg font-black text-[#1F1B18] group-hover:text-[#C59B63] transition-colors">
                          {service.title}
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-[#5A5046] leading-relaxed line-clamp-3">
                          {service.description}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-[#8A7D71]">
                          <span className="inline-flex items-center gap-1">
                            <ListChecks className="w-3.5 h-3.5 text-[#C59B63]" /> {service.skus.length} services
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#C59B63]" /> 30-day guarantee
                          </span>
                        </div>
                        <div className="mt-auto pt-4 flex items-center justify-between">
                          <span className="text-sm font-black text-[#1F1B18]">
                            From <span className="text-[#C59B63]">{formatINR(low)}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B63]">
                            View rates <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 text-xs sm:text-sm text-[#5A5046]">
              Want every price on one page? See the full{" "}
              <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">carpenter rate card</Link>, or find a{" "}
              <Link href="/hyderabad" className="font-bold text-[#C59B63] hover:underline">carpenter in your locality</Link>.
            </p>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
