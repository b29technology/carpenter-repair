import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { SiteShell } from "@/app/_components/SiteShell";
import { PageHeader } from "@/app/_components/PageHeader";
import { ContactButtons } from "@/app/_components/ContactButtons";
import { LOCALITIES_COUNT, getAreasByZone } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = "Carpenter in Hyderabad – All Areas | Carpenter Repair";
const DESCRIPTION = `Doorstep carpenter in ${LOCALITIES_COUNT} Hyderabad areas – Miyapur, Kukatpally, Gachibowli, Kondapur, Secunderabad & more. 30-min visit, 30-day guarantee. Book now.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/hyderabad",
});

export default function HyderabadHubPage() {
  const groups = getAreasByZone();

  return (
    <>
      <SchemaMarkup
        type="page"
        path="/hyderabad"
        pageType="CollectionPage"
        pageName="Carpenter Service Areas in Hyderabad"
        pageDescription={DESCRIPTION}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Hyderabad", url: `${siteConfig.url}/hyderabad` },
        ]}
        itemList={HYDERABAD_AREAS.map((a) => ({ name: `Carpenter in ${a.name}`, url: `${siteConfig.url}/hyderabad/${a.slug}` }))}
      />
      <SiteShell>
        <PageHeader
          image={{ src: "/images/hero/page-areas.webp", alt: "Carpenter Repair technician arriving at a gated community in Hyderabad" }}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Hyderabad", href: "/hyderabad" },
          ]}
          eyebrow={`${LOCALITIES_COUNT} Localities Covered`}
          title={
            <>
              Carpenter Service Areas in <span className="text-[#C59B63]">Hyderabad</span>
            </>
          }
          intro={`We send verified carpenters to homes across Hyderabad and Secunderabad, ${siteConfig.workingHours}. Pick your locality to see local response times, common repairs and FAQs.`}
        >
          <ContactButtons source="Areas Hub" />
        </PageHeader>

        <section className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {groups.map(({ zone, areas }) => (
              <div key={zone}>
                <h2 className="text-lg sm:text-xl font-black text-[#1F1B18] tracking-tight mb-4">
                  Carpenters in {zone}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {areas.map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={`/hyderabad/${area.slug}`}
                        className="group flex items-start gap-3 p-3 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors h-full"
                      >
                        <span className="w-8 h-8 rounded-xl bg-white border border-[#EFE8DD] text-[#C59B63] flex items-center justify-center shrink-0 group-hover:bg-[#C59B63] group-hover:text-white transition-colors">
                          <MapPin className="w-4 h-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-[#1F1B18] group-hover:text-[#C59B63] transition-colors">
                            Carpenter in {area.name}
                          </span>
                          <span className="block text-[11px] text-[#8A7D71]">
                            PIN {area.pincode} • {area.responseTime} visit
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="text-xs sm:text-sm text-[#5A5046]">
              Don&apos;t see your locality? We cover most of Hyderabad and Secunderabad — call or WhatsApp us to confirm. See all{" "}
              <Link href="/services" className="font-bold text-[#C59B63] hover:underline">carpenter services</Link> and the{" "}
              <Link href="/pricing" className="font-bold text-[#C59B63] hover:underline">rate card</Link>.
            </p>
          </div>
        </section>
      </SiteShell>
    </>
  );
}
