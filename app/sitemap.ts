import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { HYDERABAD_AREAS } from "@/data/areas";
import { CARPENTER_SERVICES_MASTER } from "@/data/servicesMaster";
import { getAllSkuRoutes } from "@/app/_lib/catalog";
import { INTERIOR_SERVICES, interiorPath } from "@/data/interiors";
import { LOCALITIES, localityPath, isIndexable } from "@/data/localities";

/**
 * lastModified is a fixed content date (siteConfig.contentLastModified), not the request
 * time — bump it in config/site.ts whenever prices, services or areas change.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const lastModified = siteConfig.contentLastModified;

  const staticPaths = ["/", "/services", "/interiors", "/pricing", "/hyderabad", "/about", "/contact"];

  return [
    ...staticPaths.map((path) => ({
      url: path === "/" ? baseUrl : `${baseUrl}${path}`,
      lastModified,
    })),
    ...CARPENTER_SERVICES_MASTER.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified,
    })),
    ...getAllSkuRoutes().map(({ path }) => ({
      url: `${baseUrl}${path}`,
      lastModified,
    })),
    ...INTERIOR_SERVICES.map((s) => ({
      url: `${baseUrl}${interiorPath(s.slug)}`,
      lastModified,
    })),
    ...HYDERABAD_AREAS.map((area) => ({
      url: `${baseUrl}/hyderabad/${area.slug}`,
      lastModified,
    })),
    ...LOCALITIES.filter(isIndexable).map((l) => ({
      url: `${baseUrl}${localityPath(l)}`,
      lastModified,
    })),
  ];
}
