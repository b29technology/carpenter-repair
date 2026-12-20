import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import { INTERIOR_SERVICES, getInteriorBySlug, getRelatedInteriors, interiorPath } from "@/data/interiors";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { InteriorPageClient } from "@/components/InteriorPageClient";
import { getTopAreas } from "@/app/_lib/catalog";
import { pageMetadata } from "@/app/_lib/seo";

interface InteriorPageProps {
  params: Promise<{ slug: string }>;
}

/** One static page per interior service. Unknown slugs 404; mixed case redirects to lowercase. */
export async function generateStaticParams() {
  return INTERIOR_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: InteriorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getInteriorBySlug(slug);
  if (!service) {
    return { title: { absolute: "Page Not Found | Carpenter Repair" } };
  }
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: interiorPath(service.slug),
    image: { url: service.heroImage, alt: service.imageAlt, width: 1200, height: 900 },
  });
}

export default async function InteriorPage({ params }: InteriorPageProps) {
  const { slug } = await params;
  const service = getInteriorBySlug(slug);

  if (!service) {
    notFound();
  }

  // Mixed-case URLs -> canonical lowercase URL
  if (slug !== service.slug) {
    permanentRedirect(interiorPath(service.slug));
  }

  const path = interiorPath(service.slug);
  const related = getRelatedInteriors(service).map(({ slug, shortTitle, cardDescription, heroImage }) => ({
    slug,
    shortTitle,
    cardDescription,
    heroImage,
  }));
  const areas = getTopAreas(8).map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <SchemaMarkup
        type="interior"
        interiorSlug={service.slug}
        path={path}
        pageName={service.h1}
        pageDescription={service.metaDescription}
        faqs={service.faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Interiors", url: `${siteConfig.url}/interiors` },
          { name: service.shortTitle, url: `${siteConfig.url}${path}` },
        ]}
      />
      <InteriorPageClient service={service} related={related} areas={areas} />
    </>
  );
}
