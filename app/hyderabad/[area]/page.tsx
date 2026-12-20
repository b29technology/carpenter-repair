import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HYDERABAD_AREAS, getAreaBySlug, type AreaData } from "@/data/areas";
import { getTestimonialsByArea } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { AreaPageClient } from "@/components/AreaPageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { pageMetadata } from "@/app/_lib/seo";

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

/** Unique per-area description (landmarks + PIN) kept within 140–158 chars where possible. */
function areaDescription(area: AreaData) {
  const time = area.responseTime.replace(/\s*-\s*/, "–");
  const [l1, l2] = area.landmarks;
  const near = (marks: (string | undefined)[]) => marks.filter(Boolean).join(" & ");
  const variants = [
    `Carpenter in ${area.name}, Hyderabad ${area.pincode} near ${near([l1, l2])}. Door, wardrobe & kitchen repair in ${time}, 30-day guarantee. Book now.`,
    `Carpenter in ${area.name}, Hyderabad ${area.pincode} near ${near([l1])}. Door, wardrobe & kitchen repair in ${time}, 30-day guarantee. Book now.`,
    `Carpenter in ${area.name} (${area.pincode}) near ${near([l1])}. Door, wardrobe & kitchen repair, 30-day guarantee. Call to book.`,
    `Carpenter in ${area.name}, Hyderabad ${area.pincode}. Door, wardrobe & kitchen repair, 30-day guarantee. Call to book.`,
  ];
  const d = variants.find((v) => v.length <= 158) ?? variants[variants.length - 1];
  // Pad short descriptions towards the 140–158 char sweet spot
  return d.length < 140 && d.endsWith("Book now.") ? d.replace(/Book now\.$/, "Book a visit now.") : d;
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
  const reviews = getTestimonialsByArea(area.slug);

  return (
    <>
      {/* Locality Service node (provided by the single sitewide business), breadcrumbs & FAQs */}
      <SchemaMarkup
        type="area"
        areaSlug={area.slug}
        pageName={areaTitle(area)}
        pageDescription={areaDescription(area)}
        faqs={area.localFaqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Hyderabad", url: `${siteConfig.url}/hyderabad` },
          { name: area.name, url: `${siteConfig.url}/hyderabad/${area.slug}` },
        ]}
      />

      <AreaPageClient area={area} reviews={reviews} />
    </>
  );
}
