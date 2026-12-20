import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { HOME_FAQS } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/app/_lib/seo";

const TITLE = "Carpenter Repair Hyderabad | Doorstep Carpenter in 30 Min";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <SchemaMarkup
        type="home"
        path="/"
        pageName={TITLE}
        pageDescription={siteConfig.description}
        faqs={HOME_FAQS}
      />
      <HomePageClient />
    </>
  );
}
