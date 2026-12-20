import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesMaster";
import { siteConfig } from "@/config/site";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { SkuPageClient } from "@/components/SkuPageClient";
import { getAllSkuRoutes, getSkuFaqs, getSkuInCategory, getSkuPriceRange, skuPath } from "@/app/_lib/catalog";
import { pageMetadata, skuDescription, skuH1, skuTitle } from "@/app/_lib/seo";

interface SkuPageProps {
  params: Promise<{ service: string; sku: string }>;
}

/** One static page per category × SKU. Unknown combinations 404; mixed case redirects. */
export async function generateStaticParams() {
  return getAllSkuRoutes().map(({ service, sku }) => ({ service: service.slug, sku: sku.id }));
}

function resolve(serviceSlug: string, skuId: string) {
  const service = getServiceBySlug(serviceSlug);
  const sku = service ? getSkuInCategory(service, skuId) : undefined;
  return service && sku ? { service, sku } : null;
}

export async function generateMetadata({ params }: SkuPageProps): Promise<Metadata> {
  const { service: serviceSlug, sku: skuId } = await params;
  const found = resolve(serviceSlug, skuId);
  if (!found) {
    return { title: { absolute: "Service Not Found | Carpenter Repair" } };
  }
  const { service, sku } = found;
  return pageMetadata({
    title: skuTitle(sku, getSkuPriceRange(sku).low),
    description: skuDescription(sku, service, getSkuPriceRange(sku).low),
    path: skuPath(service.slug, sku.id),
    image: { url: sku.imageUrl, alt: `${sku.name} in Hyderabad` },
  });
}

export default async function SkuPage({ params }: SkuPageProps) {
  const { service: serviceSlug, sku: skuId } = await params;
  const found = resolve(serviceSlug, skuId);

  if (!found) {
    notFound();
  }

  const { service, sku } = found;

  // Mixed-case URLs -> canonical lowercase URL
  if (serviceSlug !== service.slug || skuId !== sku.id) {
    permanentRedirect(skuPath(service.slug, sku.id));
  }

  const path = skuPath(service.slug, sku.id);
  const faqs = getSkuFaqs(sku);

  return (
    <>
      <SchemaMarkup
        type="sku"
        serviceSlug={service.slug}
        skuId={sku.id}
        path={path}
        pageName={skuH1(sku)}
        pageDescription={skuDescription(sku, service, getSkuPriceRange(sku).low)}
        faqs={faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
          { name: service.shortTitle, url: `${siteConfig.url}/services/${service.slug}` },
          { name: sku.name, url: `${siteConfig.url}${path}` },
        ]}
      />

      <SkuPageClient categorySlug={service.slug} skuId={sku.id} />
    </>
  );
}
