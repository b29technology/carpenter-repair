import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HYDERABAD_AREAS, getAreaBySlug, type AreaData } from "@/data/areas";
import { getTestimonialsByArea } from "@/data/testimonials";
import { getCustomerReviews } from "@/lib/customer-reviews";
import { siteConfig } from "@/config/site";
import { AreaPageClient } from "@/components/AreaPageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { pageMetadata } from "@/app/_lib/seo";
import { getPremiumArea, fillTime } from "@/data/premiumAreas";
import { getLocalitiesByArea } from "@/data/localities";

interface AreaPageProps {
  params: Promise<{ area: string }>;
}

export async function generateStaticParams() {
  return HYDERABAD_AREAS.map((area) => ({
    area: area.slug,
  }));
}

function areaTitle(area: AreaData) {
  const full = `Carpenter in ${area.name}, Hyderabad | Doorstep Repair`;
  return full.length <= 60 ? full : `Carpenter in ${area.name}, Hyderabad`;
}

/** Unique per-area description with the phone number, so searchers can call straight from Google. */
function areaDescription(area: AreaData) {
  const time = area.responseTime.replace(/\s*-\s*/, "–");
  const [l1, l2] = area.landmarks;
  const phone = siteConfig.phone;
  const variants = [
    `Carpenter in ${area.name}, Hyderabad ${area.pincode} near ${l1}${l2 ? ` & ${l2}` : ""}. Repairs from ₹99 in ${time}, 30-day guarantee. Call ${phone}.`,
    `Carpenter in ${area.name}, Hyderabad ${area.pincode} near ${l1}. Repairs from ₹99 in ${time}, 30-day guarantee. Call ${phone}.`,
    `Carpenter in ${area.name} (${area.pincode}). Door, wardrobe & kitchen repairs from ₹99, 30-day guarantee. Call ${phone}.`,
  ];
  return variants.find((v) => v.length <= 160) ?? variants[variants.length - 1];
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { area: areaSlug } = await params;
  const area = getAreaBySlug(areaSlug);

  if (!area) {
    return { title: { absolute: "Area Not Found | Carpenter Repair" } };
  }

  return pageMetadata({
    title: areaTitle(area),
    description: areaDescription(area),
    path: `/hyderabad/${area.slug}`,
  });
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { area: areaSlug } = await params;
  const area = getAreaBySlug(areaSlug);

  if (!area) {
    notFound();
  }

  // Mixed-case URLs (e.g. /hyderabad/Miyapur) -> canonical lowercase URL
  if (areaSlug !== area.slug) {
    permanentRedirect(`/hyderabad/${area.slug}`);
  }

  // Generate 20-35 authentic localized reviews for this area (count is seeded per area slug)
  // New areas without a local team record show no generated reviews.
  const reviews = [
    ...(await getCustomerReviews(area.slug)),
    ...(area.leadCarpenter ? getTestimonialsByArea(area.slug) : []),
  ];
  const premium = getPremiumArea(area.slug);
  const faqs = premium
    ? [...area.localFaqs, ...premium.faqs.map((f) => ({ ...f, answer: fillTime(f.answer, area.responseTime) }))]
    : area.localFaqs;

  return (
    <>
      {/* Locality Service node (provided by the single sitewide business), breadcrumbs & FAQs */}
      <SchemaMarkup
        type="area"
        areaSlug={area.slug}
        pageName={areaTitle(area)}
        pageDescription={areaDescription(area)}
        faqs={faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Hyderabad", url: `${siteConfig.url}/hyderabad` },
          { name: area.name, url: `${siteConfig.url}/hyderabad/${area.slug}` },
        ]}
      />

      <AreaPageClient area={area} reviews={reviews} localities={getLocalitiesByArea(area.slug)} />
    </>
  );
}
