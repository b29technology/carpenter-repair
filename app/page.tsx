import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { HOME_FAQS } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/app/_lib/seo";
import { getCustomerReviews } from "@/lib/customer-reviews";
import { getAreaBySlug } from "@/data/areas";
import { getLocalitiesByArea, isIndexable, localityPath } from "@/data/localities";
import { TOP_PRIORITY_AREAS } from "@/data/priorityAreas";
import type { TopAreaCard } from "@/components/AreaDirectoryGrid";

/** HITEC City, Gachibowli, Kondapur cards: societies first, only pages that are indexed. */
function topAreaCards(): TopAreaCard[] {
  return TOP_PRIORITY_AREAS.flatMap((slug) => {
    const area = getAreaBySlug(slug);
    if (!area) return [];
    const all = getLocalitiesByArea(slug);
    const shown = all
      .filter(isIndexable)
      .sort((a, b) => Number(b.kind === "society") - Number(a.kind === "society"))
      .slice(0, 6);
    return [
      {
        slug,
        name: area.name,
        responseTime: area.responseTime,
        landmarks: area.landmarks,
        placeCount: all.length,
        places: shown.map((l) => ({ name: l.name, href: localityPath(l) })),
      },
    ];
  });
}

const TITLE = "Carpenter Near Me in Hyderabad | 30-Min Visit, From ₹49";
const DESCRIPTION =
  "Carpenter at your door in Hyderabad for door, wardrobe, kitchen & furniture repair. Prices from ₹49, 30-day guarantee, open 7 days.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/",
});

export default async function HomePage() {
  const customerReviews = await getCustomerReviews();
  return (
    <>
      <SchemaMarkup
        type="home"
        path="/"
        pageName={TITLE}
        pageDescription={siteConfig.description}
        faqs={HOME_FAQS}
      />
      <HomePageClient customerReviews={customerReviews} topAreas={topAreaCards()} />
    </>
  );
}
