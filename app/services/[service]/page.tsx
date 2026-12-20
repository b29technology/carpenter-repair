import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CARPENTER_SERVICES, getServiceBySlug, type ServiceCategory } from "@/data/services";
import { siteConfig } from "@/config/site";
import { ServicePageClient } from "@/components/ServicePageClient";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { formatINR, getServicePriceRange } from "@/app/_lib/catalog";
import { clampText, pageMetadata } from "@/app/_lib/seo";

interface ServicePageProps {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return CARPENTER_SERVICES.map((service) => ({
    service: service.slug,
  }));
}

/** metaTitle from data when it fits in 60 chars, otherwise a shorter generated title. */
function serviceTitle(service: ServiceCategory) {
  const candidates = [
    service.metaTitle,
    `${service.shortTitle} Carpenter in Hyderabad | Carpenter Repair`,
    `${service.shortTitle} Carpenter in Hyderabad`,
  ];
  return candidates.find((t) => t && t.length <= 60) ?? clampText(candidates[candidates.length - 1], 60);
}

/** metaDescription from data when it fits in 158 chars, otherwise generated from data. */
function serviceDescription(service: ServiceCategory) {
  if (service.metaDescription && service.metaDescription.length <= 158) return service.metaDescription;
  const { low } = getServicePriceRange(service);
  return clampText(
    `Book a ${service.shortTitle.toLowerCase()} carpenter in Hyderabad from ${formatINR(low)}. Doorstep visit in 30 mins, fixed-price quote & 30-day guarantee. Call or WhatsApp today.`,
    158
  );
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) {
    return { title: { absolute: "Service Not Found | Carpenter Repair" } };
  }

  return pageMetadata({
    title: serviceTitle(service),
    description: serviceDescription(service),
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { service: serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) {
    notFound();
  }

  // Mixed-case URLs (e.g. /services/Door-Repair-And-Installation) -> canonical lowercase URL
  if (serviceSlug !== service.slug) {
    permanentRedirect(`/services/${service.slug}`);
  }

  return (
    <>
      <SchemaMarkup
        type="service"
        serviceSlug={service.slug}
        pageName={serviceTitle(service)}
        pageDescription={serviceDescription(service)}
        faqs={service.faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
          { name: service.shortTitle, url: `${siteConfig.url}/services/${service.slug}` },
        ]}
      />

      <ServicePageClient service={service} />
    </>
  );
}
