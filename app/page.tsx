import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { HOME_FAQS } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/app/_lib/seo";
import { getCustomerReviews } from "@/lib/customer-reviews";

const TITLE = "Carpenter Near Me in Hyderabad | 30-Min Visit, From ₹39";
const DESCRIPTION =
  "Carpenter at your door in Hyderabad for door, wardrobe, kitchen & furniture repair. Prices from ₹39, 30-day guarantee, open 7 days.";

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
      <HomePageClient customerReviews={customerReviews} />
    </>
  );
}
