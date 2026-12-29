import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PricingPageClient } from "@/components/PricingPageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { PRICING_FAQS } from "@/data/faqs";
import { MIN_PRICE, formatINR } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = "Carpenter Charges Hyderabad – Rate Card | Carpenter Repair";
const DESCRIPTION = `Carpenter rate card for Hyderabad: door, wardrobe, kitchen & furniture work from ${formatINR(MIN_PRICE)}. ₹${siteConfig.inspectionFee} visit charge under ₹${siteConfig.visitFeeWaiverMin}. 30-day guarantee. Book now.`;

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <SchemaMarkup
        type="pricing"
        path="/pricing"
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        faqs={PRICING_FAQS}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Pricing & Rate Card", url: `${siteConfig.url}/pricing` },
        ]}
      />

      <PricingPageClient faqs={PRICING_FAQS} />
    </>
  );
}
