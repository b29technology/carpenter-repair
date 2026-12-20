import React from "react";
import { siteConfig } from "@/config/site";
import { CARPENTER_SERVICES_MASTER, getServiceBySlug } from "@/data/servicesMaster";
import { HYDERABAD_AREAS, getAreaBySlug } from "@/data/areas";
import { PRICE_RANGE, MIN_PRICE, MAX_PRICE, getServicePriceRange } from "@/app/_lib/catalog";

/**
 * SchemaMarkup — one JSON-LD @graph per page.
 *
 * Sitewide entities (identical on every page, stable @ids):
 *   - HomeAndConstructionBusiness  {url}/#business
 *   - Organization                 {url}/#organization
 *   - WebSite                      {url}/#website
 * Page entities (@ids based on the page URL):
 *   - WebPage (or CollectionPage / AboutPage / ContactPage)  {pageUrl}#webpage
 *   - Service (service + area pages)                          {pageUrl}#service
 *   - OfferCatalog (pricing page)                             {pageUrl}#catalog
 *   - ItemList (hub pages)                                    {pageUrl}#list
 *   - FAQPage                                                 {pageUrl}#faq
 *   - BreadcrumbList                                          {pageUrl}#breadcrumbs
 *
 * FAQ text passed in must be the exact text rendered on the page.
 */

type PageSchemaType = "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";

interface SchemaMarkupProps {
  type?: "home" | "area" | "service" | "pricing" | "page";
  /** Site-relative path of the page, e.g. "/services/door-repair-and-installation". Defaults from slugs. */
  path?: string;
  /** Page title / name for the WebPage node. */
  pageName?: string;
  pageDescription?: string;
  pageType?: PageSchemaType;
  areaSlug?: string;
  serviceSlug?: string;
  faqs?: { question: string; answer: string }[];
  breadcrumbs?: { name: string; url: string }[];
  /** Optional ItemList for hub pages. */
  itemList?: { name: string; url: string }[];
}

const BASE = siteConfig.url;
const BUSINESS_ID = `${BASE}/#business`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;

const hyderabadPlace = {
  "@type": "Place",
  name: "Hyderabad, Telangana",
};

const sameAs = siteConfig.socialProfiles.length > 0 ? { sameAs: siteConfig.socialProfiles } : {};

const logo = {
  "@type": "ImageObject",
  "@id": `${BASE}/#logo`,
  url: siteConfig.logo,
  contentUrl: siteConfig.logo,
  width: 512,
  height: 512,
  caption: siteConfig.name,
};

const organizationEntity = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: siteConfig.name,
  url: BASE,
  logo,
  email: siteConfig.email,
  telephone: siteConfig.phoneRaw,
  ...sameAs,
};

const websiteEntity = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: BASE,
  name: siteConfig.name,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

const businessEntity = {
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: siteConfig.name,
  url: BASE,
  description: siteConfig.description,
  telephone: siteConfig.phoneRaw,
  email: siteConfig.email,
  image: siteConfig.ogImage,
  logo: { "@id": `${BASE}/#logo` },
  parentOrganization: { "@id": ORG_ID },
  priceRange: PRICE_RANGE,
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking",
  address: {
    "@type": "PostalAddress",
    ...siteConfig.address,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.openingHours.days,
      opens: siteConfig.openingHours.opens,
      closes: siteConfig.openingHours.closes,
    },
  ],
  areaServed: [
    hyderabadPlace,
    { "@type": "Place", name: "Secunderabad, Telangana" },
    ...HYDERABAD_AREAS.map((a) => ({ "@type": "Place", name: `${a.name}, Hyderabad` })),
  ],
  knowsAbout: CARPENTER_SERVICES_MASTER.map((s) => s.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Doorstep Carpentry Services in Hyderabad",
    url: `${BASE}/services`,
    itemListElement: CARPENTER_SERVICES_MASTER.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `${BASE}/services/${s.slug}`,
      },
    })),
  },
  // Rating values kept exactly as provided by the business owner.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: siteConfig.rating.score.toString(),
    bestRating: "5",
    worstRating: "1",
    ratingCount: siteConfig.rating.reviewCount.toString(),
  },
  ...sameAs,
};

export const SchemaMarkup: React.FC<SchemaMarkupProps> = ({
  type = "home",
  path,
  pageName,
  pageDescription,
  pageType,
  areaSlug,
  serviceSlug,
  faqs = [],
  breadcrumbs = [],
  itemList = [],
}) => {
  const service = type === "service" && serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const area = type === "area" && areaSlug ? getAreaBySlug(areaSlug) : undefined;

  const resolvedPath =
    path ??
    (service
      ? `/services/${service.slug}`
      : area
      ? `/hyderabad/${area.slug}`
      : type === "pricing"
      ? "/pricing"
      : "/");
  const pageUrl = resolvedPath === "/" ? BASE : `${BASE}${resolvedPath}`;
  // Home page node ids hang off "{BASE}/#..." to match the canonical "https://carpenterrepair.com"
  const idBase = resolvedPath === "/" ? `${BASE}/` : pageUrl;

  const graph: Record<string, unknown>[] = [businessEntity, organizationEntity, websiteEntity];

  const hasBreadcrumbs = breadcrumbs.length > 1;
  const hasFaqs = faqs.length > 0;

  // WebPage
  graph.push({
    "@type": pageType ?? "WebPage",
    "@id": `${idBase}#webpage`,
    url: pageUrl,
    name: pageName ?? service?.title ?? (area ? `Carpenter in ${area.name}, Hyderabad` : siteConfig.name),
    ...(pageDescription ? { description: pageDescription } : {}),
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: siteConfig.ogImage },
    ...(hasBreadcrumbs ? { breadcrumb: { "@id": `${idBase}#breadcrumbs` } } : {}),
  });

  // Service page
  if (service) {
    const { low, high } = getServicePriceRange(service);
    graph.push({
      "@type": "Service",
      "@id": `${idBase}#service`,
      name: service.title,
      serviceType: service.shortTitle,
      description: service.description,
      url: pageUrl,
      provider: { "@id": BUSINESS_ID },
      areaServed: hyderabadPlace,
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: low,
        highPrice: high,
        offerCount: service.skus.length,
        availability: "https://schema.org/InStock",
        url: pageUrl,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.shortTitle} rate card – Hyderabad`,
        itemListElement: service.skus.map((sku) => ({
          "@type": "Offer",
          name: sku.name,
          price: sku.numericPrice,
          priceCurrency: "INR",
          itemOffered: {
            "@type": "Service",
            name: sku.name,
            description: sku.description,
          },
        })),
      },
    });
  }

  // Area page — a Service scoped to the locality, provided by the single sitewide business
  if (area) {
    graph.push({
      "@type": "Service",
      "@id": `${idBase}#service`,
      name: `Carpenter service in ${area.name}, Hyderabad`,
      serviceType: "Carpenter",
      description: area.uniqueDescription,
      url: pageUrl,
      provider: { "@id": BUSINESS_ID },
      areaServed: {
        "@type": "Place",
        name: `${area.name}, Hyderabad`,
        address: {
          "@type": "PostalAddress",
          addressLocality: area.name,
          addressRegion: "Telangana",
          postalCode: area.pincode,
          addressCountry: "IN",
        },
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: MIN_PRICE,
        highPrice: MAX_PRICE,
        availability: "https://schema.org/InStock",
        url: pageUrl,
      },
    });
  }

  // Pricing page — full rate card
  if (type === "pricing") {
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${idBase}#catalog`,
      name: "Carpenter Rate Card – Hyderabad",
      url: pageUrl,
      provider: { "@id": BUSINESS_ID },
      itemListElement: CARPENTER_SERVICES_MASTER.map((s) => ({
        "@type": "OfferCatalog",
        name: s.title,
        url: `${BASE}/services/${s.slug}`,
        itemListElement: s.skus.map((sku) => ({
          "@type": "Offer",
          name: sku.name,
          price: sku.numericPrice,
          priceCurrency: "INR",
          itemOffered: { "@type": "Service", name: sku.name },
        })),
      })),
    });
  }

  // Hub page list
  if (itemList.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${idBase}#list`,
      numberOfItems: itemList.length,
      itemListElement: itemList.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: it.name,
        url: it.url,
      })),
    });
  }

  if (hasFaqs) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${idBase}#faq`,
      url: pageUrl,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  if (hasBreadcrumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${idBase}#breadcrumbs`,
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
};
